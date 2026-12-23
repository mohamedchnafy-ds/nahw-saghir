"""Test de fumée de l'app Nahw Saghîr.

Ouvre app/index.html dans Chromium (Playwright). Dans les deux langues, de nuit puis de jour :
les trois onglets et les réglages, puis pour CHAQUE leçon enregistrée : déplie toute la carte,
parcourt les écrans du prof et le cours complet, ouvre le laboratoire, touche tous les mots de tous les versets,
répond à tous les exercices, série par série (avec une fermeture en plein milieu), termine la leçon
depuis la fiche et revient à l'onglet de départ. Puis la révision des erreurs, dates comprises.
La moitié des passages se fait avec le texte arabe au plus grand.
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


async def session(browser, lang, mode, size, errors):
    where = f"[{lang}, {mode}, arabe × {size}]"
    ctx = await browser.new_context(viewport={"width": 390, "height": 844})
    pg = await ctx.new_page()
    pg.on("pageerror", lambda e: errors.append(f"{where} {e}"))
    pg.on("console", lambda m: m.type == "error" and "favicon" not in str(m.location) and errors.append(f"{where} {m.text}"))
    await pg.goto(f"http://127.0.0.1:{PORT}/index.html")

    async def fits(name):
        """Aucun débordement horizontal, sur un téléphone courant puis sur un très petit écran."""
        for w in (320, 390):
            await pg.set_viewport_size({"width": w, "height": 844})
            over = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            if over > 1:
                errors.append(f"{where} débordement horizontal, {name}, {w} px : {over}px")

    async def step(name):
        await click(pg, f'[data-step="{name}"]')

    # réglages : langue et apparence
    await click(pg, "#setBtn")
    await click(pg, f'[data-lang-set="{lang}"]')
    await click(pg, f'[data-mode-set="{mode}"]')
    await click(pg, f'[data-size-set="{size}"]')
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
        await step("carte")
        await click(pg, '[data-act="treeall"]')
        boxes = await pg.eval_on_selector_all(".mm-box", "els => els.length")
        await fits(f"{name}, carte")
        # 2. prof
        await step("prof")
        subs = await pg.evaluate("cur.prof.length")
        for n in range(subs):
            await fits(f"{name}, prof {n + 1}")
            if n < subs - 1:
                await click(pg, "#nextBtn")
        # 3. le cours complet, s'il existe : sommaire, puis chaque partie avec ses réponses ouvertes
        parts = await pg.evaluate("COURS[cur.id] ? COURS[cur.id].parts.length : 0")
        if parts:
            await step("cours")
            for n in range(parts + 1):
                await pg.evaluate("document.querySelectorAll('details').forEach(d => { d.open = true; })")
                await fits(f"{name}, cours, partie {n}")
                if n == 4:  # on ferme l'app au milieu : on doit retrouver la même partie
                    await pg.reload()
                    await click(pg, '[data-gostep="cours"]')
                    if await pg.evaluate("[pos(cur).step, state.sub].join()") != "cours,4":
                        errors.append(f"{where} {name} : le cours n'a pas repris à la même partie")
                if n < parts:
                    await click(pg, "#nextBtn")
            await click(pg, "#nextBtn")
            read = await pg.evaluate("Object.keys(saved.read[cur.id]).length")
            if read != parts:
                errors.append(f"{where} {name} : {read} parties lues sur {parts}")
        # 4. labo (rendu seulement)
        await step("labo")
        await fits(f"{name}, labo")
        # 5. versets
        await step("coran")
        nv = await pg.evaluate("cur.verses.length")
        words = 0
        for v in range(nv):
            await click(pg, f'[data-v="{v}"]')
            for k in await pg.eval_on_selector_all("[data-ex]", "els => els.map(e => e.dataset.ex)"):
                await click(pg, f'[data-ex="{k}"]')
                words += 1
            await fits(f"{name}, verset {v + 1}")
        # 6. exercices
        await step("exos")
        total = await pg.evaluate("cur.Q.length")
        nq = 0
        while await pg.evaluate("unseen(cur).length"):
            if nq == 13:  # on ferme l'app au milieu d'une série : on doit retrouver la même question
                before = await pg.evaluate("[serieOf(cur).i, serieOf(cur).keys.join()].join()")
                await pg.reload()
                await click(pg, '[data-gostep="exos"]')
                if await pg.evaluate("[serieOf(cur).i, serieOf(cur).keys.join()].join()") != before:
                    errors.append(f"{where} {name} : la série n'a pas repris où elle en était")
            await click(pg, "[data-ans]")
            await fits(f"{name}, question {nq + 1}")
            await click(pg, '[data-act="qnext"]')
            nq += 1
            if await pg.query_selector(".ring"):
                await fits(f"{name}, score")
                await click(pg, '[data-act="qrestart"]')
            if nq > 200:
                raise SystemExit("exercices sans fin")
        if nq > total + 10:
            errors.append(f"{where} {name} : {nq} réponses pour voir {total} questions")
        # 7. fiche, fin de leçon, retour à l'onglet de départ
        await step("fiche")
        await fits(f"{name}, fiche")
        await click(pg, "#nextBtn")
        await fits(f"{name}, fin")
        await click(pg, "dialog.fin [data-close]")
        if not await pg.evaluate("isDone(cur)"):
            errors.append(f"{where} {name} n'est pas marquée terminée")
        await click(pg, "#mapBtn")
        if not await pg.evaluate("isTab()"):
            errors.append(f"{where} {name} : la croix ne quitte pas la leçon")
        await click(pg, '[data-tab="parcours"]')
        print(f"{where} {name} : carte {boxes} cases, {subs} écrans prof, {parts} parties de cours, {nv} versets / {words} mots, {nq} questions")
    # révision : rien aujourd'hui, tout demain ; une bonne réponse repousse la question, une mauvaise la ramène à demain
    missed = await pg.evaluate("revKeys().length")
    if not missed or await pg.evaluate("dueKeys().length"):
        errors.append(f"{where} les questions ratées devraient revenir demain ({missed})")
    await click(pg, '[data-tab="reviser"]')
    await fits("réviser, rien aujourd'hui")
    await pg.evaluate("Object.values(saved.rev).forEach(r => { r.due = today(); }); render()")
    await fits("réviser, à faire")
    await click(pg, '[data-act="review"]')
    n = await pg.evaluate("review.keys.length")
    for i in range(n):
        good = i % 2 == 0
        key = await pg.evaluate("review.keys[review.i]")
        await pg.evaluate('''good => { const {q} = QMAP[review.keys[review.i]];
            [...document.querySelectorAll('[data-ans]')].find(b => isRight(q, b.dataset.ans) === good).click(); }''', good)
        days = await pg.evaluate("k => daysUntil(saved.rev[k].due)", key)
        if days != (3 if good else 1):
            errors.append(f"{where} révision : question {'réussie' if good else 'ratée'} reportée de {days} jour(s)")
        await fits(f"révision {i + 1}")
        await click(pg, '[data-act="qnext"]')
    await fits("révision terminée")
    await click(pg, "#nextBtn")
    if await pg.evaluate("view") != "reviser":
        errors.append(f"{where} la révision ne ramène pas à l'onglet Réviser")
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
        runs = [("fr", "nuit", 1), ("fr", "jour", 1.3), ("ar", "nuit", 1.3), ("ar", "jour", 1)]
        await asyncio.gather(*(session(b, *r, errors) for r in runs))
        await b.close()
    httpd.shutdown()
    if errors:
        print("ÉCHEC :", *errors, sep="\n  ")
        sys.exit(1)
    print("OK : aucune erreur.")


asyncio.run(run())
