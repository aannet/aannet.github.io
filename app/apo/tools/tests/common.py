import os
import asyncio
from playwright.async_api import async_playwright

ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']

FREEZE = """(()=>{__apo.hero.damage=()=>{}; __apo.enemies.forEach(e=>{const u=e.update.bind(e); e.update=function(dt){ if(this.dead) return u(dt); this.move(0,0)}}); __apo.director.groups.forEach(e=>e.started=true)})()"""

async def boot(p, freeze=True, url='index.html', vp=None):
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS)
    pg = await b.new_page(viewport=vp or {'width': 915, 'height': 412})
    logs = []
    pg.on('pageerror', lambda e: logs.append('PAGEERROR: ' + str(e)))
    pg.on('console', lambda m: logs.append(m.text) if m.type == 'error' else None)
    await pg.add_init_script('window.__apoNoAutoQ = true'); await pg.goto('http://localhost:8765/' + url)
    await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=120000)
    await pg.click('#btnPlay')
    await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000)  # l'accueil construit le niveau au lancement
    await pg.wait_for_timeout(600)
    if freeze:
        await pg.evaluate(FREEZE)
    # laisser la qualite auto basculer (swiftshader ~10 fps), puis remettre les ombres comme sur S23
    await pg.wait_for_timeout(6000)
    await pg.evaluate("(()=>{const A=__apo; A.renderer.shadowMap.enabled=true; A.sun.castShadow=true; A.scene.traverse(o=>{ if(o.material) [].concat(o.material).forEach(m=>m.needsUpdate=true); });})()")
    return b, pg, logs

async def tp(pg, x, z):
    await pg.evaluate(f"(()=>{{const h=__apo.hero; const y=__apo.terrain.heightAt({x},{z})+h.y0; h.body.setTranslation({{x:{x},y,z:{z}}},true); h.body.setNextKinematicTranslation({{x:{x},y,z:{z}}});}})()")


# captures des tests (hors dépôt)
SHOTS = os.environ.get('APO_SHOTS', '/tmp/apo-shots'); os.makedirs(SHOTS, exist_ok=True)
