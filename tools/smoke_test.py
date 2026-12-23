"""Test de fumée de l'app Nahw Saghîr.

Ouvre app/index.html dans Chromium (Playwright). Dans les deux langues, de nuit puis de jour :
les trois onglets et les réglages, puis pour CHAQUE leçon enregistrée : déplie toute la carte,
parcourt les écrans du prof, ouvre le laboratoire, touche tous les mots de tous les versets,
répond à tout le quiz, termine la leçon depuis la fiche et revient à l'onglet de départ.
Échoue s'il y a la moindre erreur JavaScript ou un débordement horizontal, sur n'importe
quel écran, à 390 px et à 320 px.

Usage :  python3 tools/smoke_test.py            (depuis la racine du projet)
Prérequis : pip install playwright && python3 -m playwright install chromium
(ou CHROMIUM=/chemin/vers/chromium pour utiliser un navigateur déjà installé)
"""
import asyncio, http.server, threading, functools, os, sys, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent / "app"
PORT = 8765


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve():
    handler = functools.partial(Quiet, directory=str(ROOT))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


async def click(pg, sel):
    await pg.eval_on_selector(sel, "el => el.dispatchEvent(new MouseEvent('click', {bubbles:true}))")


async def session(browser, lang, mode, errors):
    where = f"[{lang}, {mode}]"
    ctx = await browser.new_context(viewport={"width": 390, "height": 844})
    pg = await ctx.new_page()
    pg.on("pageerror", lambda e: errors.append(f"{where} {e}"))
    # Les polices Google peuvent être bloquées hors ligne : on ignore ces échecs réseau.
    pg.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errors.append(f"{where} {m.text}"))
    await pg.goto(f"http://127.0.0.1:{PORT}/index.html")

    async def fits(name):
        """Aucun débordement horizontal, sur un téléphone courant puis sur un très petit écran."""
        for w in (320, 390):
            await pg.set_viewport_size({"width": w, "height": 844})
            over = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            if over > 1:
                errors.append(f"{where} débordement horizontal, {name}, {w} px : {over}px")

    async def step(i):
        await click(pg, f'[data-step="{i}"]')

    # réglages : langue et apparence
    await click(pg, "#setBtn")
    await click(pg, f'[data-lang-set="{lang}"]')
    await click(pg, f'[data-mode-set="{mode}"]')
    await fits("réglages")
    await click(pg, "dialog [data-close]")
    if await pg.evaluate("document.documentElement.lang") != lang:
        errors.append(f"{where} la langue n'a pas changé")
    if await pg.evaluate("document.documentElement.dataset.mode || 'nuit'") != mode:
        errors.append(f"{where} l'apparence n'a pas changé")
    for tab in ("lecon", "reviser", "parcours"):
        await click(pg, f'[data-tab="{tab}"]')
        await fits(f"onglet {tab}")

    for idx in await pg.evaluate("LESSONS.map(l => l.idx)"):
        await click(pg, f'[data-open="{idx}"]')
        name = f"leçon {idx + 1}"
        # 1. carte
        await step(0)
        await click(pg, '[data-act="treeall"]')
        boxes = await pg.eval_on_selector_all(".mm-box", "els => els.length")
        await fits(f"{name}, carte")
        # 2. prof
        await step(1)
        subs = await pg.evaluate("stepsOf(cur)[1].subs")
        for n in range(subs):
            await fits(f"{name}, prof {n + 1}")
            if n < subs - 1:
                await click(pg, "#nextBtn")
        # 3. labo (rendu seulement)
        await step(2)
        await fits(f"{name}, labo")
        # 4. versets
        await step(3)
        nv = await pg.evaluate("cur.verses.length")
        words = 0
        for v in range(nv):
            await click(pg, f'[data-v="{v}"]')
            for k in await pg.eval_on_selector_all("[data-ex]", "els => els.map(e => e.dataset.ex)"):
                await click(pg, f'[data-ex="{k}"]')
                words += 1
            await fits(f"{name}, verset {v + 1}")
        # 5. quiz
        await step(4)
        nq = 0
        while not await pg.query_selector(".ring"):
            await click(pg, "[data-ans]")
            if nq < 6:
                await fits(f"{name}, question {nq + 1}")
            await click(pg, '[data-act="qnext"]')
            nq += 1
            if nq > 200:
                raise SystemExit("quiz sans fin")
        await fits(f"{name}, score")
        await click(pg, '[data-act="qrestart"]')
        # 6. fiche, fin de leçon, retour à l'onglet de départ
        await step(5)
        await fits(f"{name}, fiche")
        await click(pg, "#nextBtn")
        await fits(f"{name}, fin")
        await click(pg, "dialog.fin [data-close]")
        if not await pg.evaluate("isDone(cur)"):
            errors.append(f"{where} {name} n'est pas marquée terminée")
        await click(pg, "#mapBtn")
        if await pg.evaluate("view") != "parcours":
            errors.append(f"{where} {name} : quitter ne ramène pas au parcours")
        print(f"{where} {name} : carte {boxes} cases, {subs} écrans prof, {nv} versets / {words} mots, {nq} questions")
    # tout retrouver après fermeture
    await pg.reload()
    if not await pg.evaluate("LESSONS.every(isDone)"):
        errors.append(f"{where} la progression n'a pas survécu au rechargement")
    await ctx.close()


async def run():
    httpd = serve()
    errors = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        await asyncio.gather(*(session(b, lang, mode, errors) for lang in ("fr", "ar") for mode in ("nuit", "jour")))
        await b.close()
    httpd.shutdown()
    if errors:
        print("ÉCHEC :", *errors, sep="\n  ")
        sys.exit(1)
    print("OK : aucune erreur.")


asyncio.run(run())
