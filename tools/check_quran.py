"""Vérifie les versets cités dans les cours : chaque vs('S:V', '…') doit être, mot pour mot et voyelle
pour voyelle, un extrait du texte de référence (Tanzil simple, par api.alquran.cloud). Même chose pour
un mot arabe suivi de sa référence : « كُوِّرَتْ (81:1) » ou « أَعُوذُ ${rf('113:1')} ».

« … » dans l'extrait marque une coupure. Les signes de pause (ۖ ۚ ۗ ۛ) et le trait d'allongement « ـ »,
simple aide à la mise en couleur, ne comptent pas.
Usage : python3 tools/check_quran.py      (depuis la racine du projet, demande internet)
"""
import concurrent.futures, html, json, pathlib, re, sys, unicodedata, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
API = "https://api.alquran.cloud/v1/ayah/{}/quran-simple"


def clean(t):
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    t = re.sub(r"[\u06D6-\u06DC\u06DE\u06E9\u0640\u200C\u200D]", "", t)
    # chadda + voyelle : deux ordres d'écriture, un seul texte
    return unicodedata.normalize("NFC", re.sub(r"\s+", " ", t).strip())


def fetch(ref):
    req = urllib.request.Request(API.format(ref), headers={"User-Agent": "quran-text-check"})
    for attempt in range(3):
        try:
            return ref, clean(json.load(urllib.request.urlopen(req, timeout=25))["data"]["text"])
        except Exception as e:  # réseau capricieux : on réessaie
            err = e
    return ref, err


quotes = []
for f in sorted((ROOT / "app" / "lessons").glob("*-cours.js")):
    for ref, text in re.findall(r"vs\('(\d+:\d+)','((?:[^'\\]|\\.)*)'", f.read_text(encoding="utf-8")):
        quotes.append((f.name, ref, text, True))
    for word, a, b in re.findall(r"([\u0621-\u0652\u0670\u0640]+(?: [\u0621-\u0652\u0670\u0640]+)*)(?:</b>)? (?:\((\d+:\d+)\)|\$\{rf\('(\d+:\d+)'\)\})", f.read_text(encoding="utf-8")):
        quotes.append((f.name, ":".join(str(int(n)) for n in (a or b).split(":")), word, False))
with concurrent.futures.ThreadPoolExecutor(5) as ex:
    verses = dict(ex.map(fetch, sorted({r for _, r, _, _ in quotes})))

bad = 0
for name, ref, text, whole in quotes:
    v = verses[ref]
    if isinstance(v, Exception):
        print(f"? {name} {ref} : texte de référence injoignable ({v})"); bad += 1; continue
    missing = [p for p in map(str.strip, clean(text).split("…")) if p and (f" {p} " not in f" {v} " if whole else p not in v)]
    if missing:
        print(f"✗ {name} {ref}\n    cité : {missing[0]}\n    Tanzil : {v}"); bad += 1
print("OK" if not bad else "ÉCHEC", f": {len(quotes)} citations, {len(verses)} versets, {bad} problème(s)")
sys.exit(bool(bad))
