"""Vérifie que chaque citation coranique des leçons est mot pour mot dans le verset indiqué.

Compare les fichiers app/lessons/*.js au texte Tanzil « quran-simple » (6236 versets),
pris dans le paquet npm `ar.tanzil.quran-simple.txt` et gardé dans .cache/.
Contrôle : les versets du Coran (étape 4), les questions, et toute paire [texte, 'S:V'].
Seuls les signes de pause et le tatweel (ـ) sont ignorés ; les voyelles doivent être exactes.

Usage : python3 tools/check_coran.py   (depuis la racine du projet)
"""
import io, json, pathlib, re, sys, tarfile, unicodedata, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "quran-simple.json"
URL = "https://registry.npmjs.org/ar.tanzil.quran-simple.txt/-/ar.tanzil.quran-simple.txt-1.0.0.tgz"
AYAT = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,
        227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,
        78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,
        22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6]


def load():
    if not CACHE.exists():
        raw = urllib.request.urlopen(URL, timeout=60).read()
        with tarfile.open(fileobj=io.BytesIO(raw)) as t:
            data = t.extractfile("package/content.json").read()
        CACHE.parent.mkdir(exist_ok=True)
        CACHE.write_bytes(data)
    verses = json.loads(CACHE.read_text(encoding="utf-8"))
    assert len(verses) == sum(AYAT) == 6236, "texte coranique incomplet"
    return verses


VERSES = load()


def ayah(ref):
    s, v = map(int, ref.split(":"))
    assert 1 <= s <= 114 and 1 <= v <= AYAT[s - 1], f"référence inexistante : {ref}"
    return VERSES[sum(AYAT[:s - 1]) + v - 1]


def norm(t):
    # NFC : même ordre pour « chadda + voyelle », qui varie selon la source.
    t = unicodedata.normalize("NFC", t)
    t = re.sub(r"[\u06d6-\u06ed\u0640]", "", t)
    return re.sub(r"\s+", " ", t.replace("…", " ")).strip()


STR = r"'((?:[^'\\]|\\.)*)'"
REF = r"\d{1,3}:\d{1,3}"
AR = r"'([\u0600-\u06ff][\u0600-\u06ff \u0670]*)'"


def citations(src):
    """Donne (référence, texte cité, position)."""
    # Étape 4 : {ref:'S:V', … words:[ W('…',…), M('…',…) ]}
    for m in re.finditer(r"\{ref:'(" + REF + r")',.*?words:\[(.*?)\]\}(?=,?\s*\n)", src, re.S):
        yield m[1], " ".join(re.findall(r"\b[WM]\('([^']*)'", m[2])), m.start()
    # Questions à choix : C1('S:V', avant, mot, après…) ou C2('set','S:V', …)
    for m in re.finditer(r"\bC\d+\((?:'\w+',)?'(" + REF + r")'," + ",".join([STR] * 3), src):
        yield m[1], m[2] + m[3] + m[4], m.start()
    # Questions « touche le mot »
    for m in re.finditer(r"k:'tap', ref:'(" + REF + r")', words:\[(.*?)\]", src):
        yield m[1], " ".join(re.findall(r"'([^']*)'", m[2])), m.start()
    # Même question écrite T23('S:V', [mots], …)
    for m in re.finditer(r"\bT\d+\('(" + REF + r")',\s*\[(.*?)\]", src):
        yield m[1], " ".join(re.findall(r"'([^']*)'", m[2])), m.start()
    # Exemples isolés : ['texte','S:V'] ou ['texte','traduction','S:V']
    for m in re.finditer(r"\[(?:\[[^\]]*\],)?" + AR + r",(?:'[^'\u0600-\u06ff]*',)?'(" + REF + r")'", src):
        yield m[2], m[1], m.start()
    # Puces : ${ar('texte')} … · ${AN('S:V')}
    for m in re.finditer(r"<span class=\"chip[^\"]*\">\$\{ar\(" + AR + r"\)\}[^\n]*?\$\{AN\('(" + REF + r")'\)\}", src):
        yield m[2], m[1], m.start()
    # Lignes animées : ['mot<b>lettre</b>', {fr:…} ou 'raf' ou 'الفتح', 'S:V']
    for m in re.finditer(r"\['([^'\n]*<b>[^'\n]*)',(?:'[^'\n]*',|\{[^}\n]*\},)+?'(" + REF + r")'", src):
        yield m[2], re.sub(r"</?b>", "", m[1]), m.start()
    # Lignes d'annexion : [['a','b'],null,…,'S:V']
    for m in re.finditer(r"\[\[" + AR + "," + AR + r"\],null,[^\n]*?'(" + REF + r")'\]", src):
        a, b = m[1], m[2]
        yield m[3], a + b if a.endswith("ـ") else a + " " + b, m.start()


def main():
    total, bad = 0, []
    core = (ROOT / "app" / "js" / "core.js").read_text(encoding="utf-8")
    named = set(re.findall(r"(\d+):'", re.search(r"const SURA = \{(.*?)\};", core)[1]))
    for f in sorted((ROOT / "app" / "lessons").glob("[0-9]*.js")):
        src = f.read_text(encoding="utf-8")
        n = 0
        for s in sorted({m.split(":")[0] for m in re.findall(r"'(" + REF + r")'", src)} - named, key=int):
            bad.append(f"{f.name} : sourate {s} absente de SURA (js/core.js)")
        for ref, text, at in citations(src):
            n += 1
            # « خَلَقَ ← خَلَقَتْ » : un côté de la flèche est la citation, l'autre la transformation.
            parts = [norm(p) for p in text.split("←")]
            text = parts[0]
            if not any(p and p in norm(ayah(ref)) for p in parts):
                line = src.count("\n", 0, at) + 1
                bad.append(f"{f.name}:{line} {ref} : « {text} »\n      verset : {norm(ayah(ref))}")
        print(f"{f.name} : {n} citations contrôlées")
        total += n
    if bad:
        print("ÉCHEC :", *bad, sep="\n  ")
        sys.exit(1)
    print(f"OK : {total} citations conformes au texte Tanzil.")


if __name__ == "__main__":
    main()
