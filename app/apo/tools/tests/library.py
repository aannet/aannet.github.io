# Bibliothèque des textures et modèles : ouverture depuis l'accueil, onglets, filtres, aperçus, retour, puis partie sans erreur.
# Captures dans $APO_SHOTS/lib/ (paysage 915x412 et portrait 412x915). Variante « sans .glb » : échec propre des modèles.
import asyncio, sys, os, json, os
from playwright.async_api import async_playwright
SHOTS = os.environ.get('APO_SHOTS', '/tmp/apo-shots'); os.makedirs(SHOTS, exist_ok=True)
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
OUT = SHOTS + '/lib'
os.makedirs(OUT, exist_ok=True)

async def page(b, w, h, block_glb=False):
    pg = await b.new_page(viewport={'width': w, 'height': h})
    logs, reqs = [], []
    pg.on('pageerror', lambda e: logs.append('PAGEERROR: ' + str(e)))
    pg.on('console', lambda m: logs.append(m.text) if m.type == 'error' else None)
    pg.on('request', lambda r: reqs.append(r.url))
    if block_glb:
        await pg.route('**/*.glb', lambda r: r.abort())
    await pg.add_init_script('window.__apoNoAutoQ = true')
    await pg.goto('http://localhost:8765/index.html')
    await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=120000)
    return pg, logs, reqs

async def thumbs(pg, n, t=60000):
    await pg.wait_for_function(f"[...document.querySelectorAll('.lb-card .lb-th')].filter(e=>e.style.backgroundImage||e.textContent.length>3).length>={n}", timeout=t)

async def card(pg, name):
    await pg.evaluate(f"""[...document.querySelectorAll('.lb-card')].find(c=>c.querySelector('.lb-nm').textContent==={json.dumps(name)}).click()""")

async def run(b, w, h, tag, full):
    pg, logs, reqs = await page(b, w, h)
    assert not any('library.js' in u for u in reqs), 'library.js chargé au démarrage'
    mem0 = await pg.evaluate("JSON.stringify(__apo.renderer.info.memory)")
    await pg.click('[data-tab=tabOptions]'); await pg.click('#btnLib')
    await pg.wait_for_selector('.lb-card', timeout=60000)
    stats = await pg.evaluate("""(()=>{const tabs={}; for(const t of ['tex','model']){document.querySelector(`[data-tab=${t}]`).click();
        const cards=[...document.querySelectorAll('.lb-card')]; tabs[t]={n:cards.length, used:cards.filter(c=>!c.classList.contains('off')).length,
        unused:cards.filter(c=>c.classList.contains('off')).map(c=>c.querySelector('.lb-nm').textContent)}}
        document.querySelector('[data-tab=tex]').click(); return tabs;})()""")
    print(tag, 'inventaire', json.dumps(stats, ensure_ascii=False))
    await thumbs(pg, 8); await pg.wait_for_timeout(500)
    await pg.screenshot(path=f'{OUT}/{tag}-textures.png')
    await pg.click('[data-filter=unused]'); await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'{OUT}/{tag}-textures-nonutilisees.png')
    await pg.click('[data-filter=all]')
    await card(pg, 'brick'); await pg.wait_for_selector('.lb-tex', timeout=10000); await pg.wait_for_timeout(800)
    await pg.screenshot(path=f'{OUT}/{tag}-apercu-texture.png')
    await pg.click('.lb-pvback')
    await pg.click('[data-tab=model]')
    await thumbs(pg, 6, 120000); await pg.wait_for_timeout(500)
    await pg.screenshot(path=f'{OUT}/{tag}-modeles.png')
    await card(pg, 'shrub_02'); await pg.wait_for_selector('.lb-view canvas', timeout=30000); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=f'{OUT}/{tag}-apercu-modele.png')
    if full:
        await pg.click('[aria-label="Variante suivante"]'); await pg.wait_for_selector('.lb-view canvas', timeout=30000); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f'{OUT}/{tag}-apercu-modele-v2.png')
        # orbite au doigt (souris ici)
        bb = await (await pg.query_selector('.lb-view canvas')).bounding_box()
        await pg.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2); await pg.mouse.down(); await pg.mouse.move(bb['x'] + bb['width'] / 2 + 120, bb['y'] + bb['height'] / 2 + 30, steps=6); await pg.mouse.up()
        await pg.click('.lb-pvback')
        await pg.click('.lb-chip[data-cat="Personnages"]'); await thumbs(pg, 2, 120000)
        await card(pg, 'Personnage homme'); await pg.wait_for_selector('.lb-view canvas', timeout=60000); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=f'{OUT}/{tag}-apercu-personnage.png')
        await pg.click('.lb-pvback')
        await pg.click('.lb-chip[data-cat="Kit PSX"]'); await thumbs(pg, 6, 120000); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{OUT}/{tag}-kit-psx.png')
        await pg.click('[data-filter=unused]'); await pg.click('.lb-chip[data-cat=""]'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=f'{OUT}/{tag}-modeles-nonutilises.png')
    if not full: await pg.click('.lb-pvback')
    # retour à l'accueil : bibliothèque retirée, ressources libérées, puis partie
    await pg.click('[data-close]'); await pg.wait_for_timeout(500)
    st = await pg.evaluate("({lib: !!document.getElementById('lib'), title: !document.getElementById('title').classList.contains('hide'), state: __apo.state})")
    print(tag, 'retour', st); assert not st['lib'] and st['title']
    await pg.screenshot(path=f'{OUT}/{tag}-accueil.png')
    if full: # seconde ouverture : tout est rechargé proprement après libération
        await pg.click('[data-tab=tabOptions]'); await pg.click('#btnLib'); await pg.wait_for_selector('.lb-card', timeout=60000)
        await pg.click('[data-tab=model]'); await thumbs(pg, 6, 120000)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
        assert await pg.evaluate("!document.getElementById('lib') && APO_LIBRARY.state === null")
        print(tag, 'réouverture ok')
    print(tag, 'mémoire GPU du jeu avant/après', mem0, await pg.evaluate("JSON.stringify(__apo.renderer.info.memory)"))
    await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(4000)
    st = await pg.evaluate("({state: __apo.state, hp: __apo.hero.hp, fps: Math.round(1)})")
    print(tag, 'partie', st); assert st['state'] == 'play'
    print(tag, '\n'.join(logs) or 'no errors')
    await pg.close()
    return not logs

async def noglb(b):
    pg, logs, _ = await page(b, 915, 412, block_glb=True)
    await pg.click('[data-tab=tabOptions]'); await pg.click('#btnLib'); await pg.wait_for_selector('.lb-card', timeout=60000)
    await pg.click('[data-tab=model]'); await thumbs(pg, 4, 60000)
    await card(pg, 'shrub_02'); await pg.wait_for_selector('.lb-msg', timeout=30000); await pg.wait_for_timeout(500)
    m = await pg.text_content('.lb-msg'); print('sans .glb :', m); assert 'indisponible' in m
    await pg.screenshot(path=f'{OUT}/sans-glb-apercu.png')
    await pg.click('.lb-pvback'); await pg.click('[data-close]'); await pg.wait_for_timeout(300)
    await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(2500)
    errs = [l for l in logs if 'glb' not in l.lower() and 'ERR_FAILED' not in l]
    print('sans .glb', 'état', await pg.evaluate('__apo.state'), '\n'.join(errs) or 'no errors (hors échecs réseau .glb attendus)')
    await pg.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS)
        ok1 = await run(b, 915, 412, 'paysage', True)
        ok2 = await run(b, 412, 915, 'portrait', False)
        await noglb(b)
        await b.close()
        print('no errors' if ok1 and ok2 else 'ERREURS')
asyncio.run(main())
