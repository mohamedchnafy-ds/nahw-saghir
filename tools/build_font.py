"""Fabrique app/fonts/nahw-voyelles.woff2 : Amiri Bold dont les voyelles ont leur propre couleur (or).

Sert aux titres arabes (classe .hk, fonction harakat() de js/core.js). Un seul texte, une seule police :
les lettres prennent la couleur du texte, les ḥarakât celle de la palette de la police (0 = Nuit, 1 = Jour).
Deux calques superposés ne marchent pas : Amiri change la forme des lettres selon la voyelle qu'elles portent.

À relancer seulement pour changer l'or ou les caractères gardés.
Usage : python3 tools/build_font.py chemin/vers/amiri-arabic-700-normal.woff2   (paquet npm @fontsource/amiri)
Prérequis : pip install fonttools brotli
"""
import pathlib, sys
from fontTools import subset
from fontTools.colorLib.builder import buildCOLR, buildCPAL
from fontTools.ttLib import TTFont

OUT = pathlib.Path(__file__).resolve().parent.parent / "app" / "fonts" / "nahw-voyelles.woff2"
NUIT, JOUR = (0xD2, 0xB4, 0x7C), (0xB0, 0x84, 0x25)
VOYELLES = [*range(0x064B, 0x0654), 0x0670]
TEXTE = [0x20, 0x2D, 0xA0, 0xB7, 0x060C, *range(0x0621, 0x064B), *VOYELLES, 0x0671]

font = TTFont(sys.argv[1])
opts = subset.Options(layout_features=["*"], notdef_outline=True, glyph_names=True, name_IDs=["*"])
sub = subset.Subsetter(opts)
sub.populate(unicodes=TEXTE)
sub.subset(font)

# Les voyelles, plus toutes les formes que la police leur substitue (petites, ligaturées avec la chadda…).
cmap = font.getBestCmap()
marks = {cmap[c] for c in VOYELLES if c in cmap}
grew = True
while grew:
    before = len(marks)
    for lookup in font["GSUB"].table.LookupList.Lookup:
        for st in lookup.SubTable:
            st = getattr(st, "ExtSubTable", st)
            if st.LookupType == 1:
                marks |= {o for i, o in st.mapping.items() if i in marks}
            elif st.LookupType == 4:
                for first, ligs in st.ligatures.items():
                    marks |= {l.LigGlyph for l in ligs if first in marks and all(c in marks for c in l.Component)}
    grew = len(marks) > before

rgba = lambda c: tuple(v / 255 for v in c) + (1.0,)
font["COLR"] = buildCOLR({g: [(g, 0)] for g in sorted(marks)}, version=0)
font["CPAL"] = buildCPAL([[rgba(NUIT)], [rgba(JOUR)]])
# Licence OFL : une version modifiée porte un autre nom que l'original.
for rec in font["name"].names:
    if rec.nameID in (1, 3, 4, 6, 16):
        rec.string = "NahwVoyelles" if rec.nameID == 6 else "Nahw Voyelles"
font.flavor = "woff2"
OUT.parent.mkdir(exist_ok=True)
font.save(OUT)
print(f"{OUT.name} : {len(font.getGlyphOrder())} glyphes, {len(marks)} voyelles colorées, {OUT.stat().st_size // 1024} Ko")
