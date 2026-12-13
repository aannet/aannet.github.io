# Pause (bouton, temps figé, reprise, retour au menu) et difficulté (facile / moyen / difficile : horde, PV, dégâts, munitions).
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

PROBE = """(()=>{const A=__apo, h=A.hero; const w=A.spawn(['walker',0,30], A.director.group('d')); const hp0=w.hp; w.dead=true; w.removePhysics(); w.char.root.visible=false;
  const h0=h.hp; h.damage(10, h.pos); const lost=+(h0-h.hp).toFixed(1); h.hp=h0;
  return {diff:A.difficulty, label:A.D.label, coureurs:A.horde.C.runners, hurleur:A.horde.C.screamRunners, grace:A.horde.C.grace, petards:h.lures, reserve:h.inv.pistol.reserve, pvMarcheur:hp0, degats10:lost}})()"""

async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False)
        print('moyen', await pg.evaluate(PROBE))
        # pause : bouton, temps figé, écran affiché, reprise
        await pg.wait_for_selector('#btnPause.show', timeout=30000)
        await pg.click('#btnPause'); await pg.wait_for_timeout(300)
        t0 = await pg.evaluate("__apo.time"); await pg.wait_for_timeout(2500); t1 = await pg.evaluate("__apo.time")
        shown = await pg.evaluate("document.getElementById('pause').classList.contains('show')")
        await pg.screenshot(path=SHOTS + '/pause.png')
        await pg.click('#btnResume'); await pg.wait_for_timeout(2500); t2 = await pg.evaluate("__apo.time")
        print('pause', {'ecran': shown, 'figé': abs(t1 - t0) < 1e-6, 'reprise': t2 > t1})
        # Échap : pause ; Menu : retour à l'accueil
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        await pg.click('#btnPauseMenu'); await pg.wait_for_timeout(1500)
        print('menu', await pg.evaluate("({etat: __apo.state, accueil: !document.getElementById('title').classList.contains('hide')})"))
        # difficulté changée depuis l'accueil : niveau reconstruit, relancé
        await pg.click('[data-tab=tabOptions]'); await pg.click('#btnDiff'); await pg.wait_for_timeout(800)  # moyen -> difficile
        print('bouton', await pg.evaluate("document.getElementById('btnDiff').textContent"))
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(1500)
        print('difficile', await pg.evaluate(PROBE))
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=120000)
        await pg.click('[data-tab=tabOptions]'); await pg.click('#btnDiff'); await pg.wait_for_timeout(800)  # difficile -> facile (mémorisée)
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(1500)
        print('facile', await pg.evaluate(PROBE))
        await pg.evaluate("localStorage.setItem('apo.difficulty','moyen')")
        print('erreurs', [l for l in logs if 'glb' not in l][:5] or 'no errors')
        await b.close()
asyncio.run(main())
