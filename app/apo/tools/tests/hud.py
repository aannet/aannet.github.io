# HUD v2 (D-43) : roulade au double tap (et ses garde-fous), cartes d'arme, icônes Jet / Frappe, roue de réglages, perfs, aides.
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS)
        ctx = await b.new_context(viewport={'width': 780, 'height': 360}, has_touch=True)
        pg = await ctx.new_page(); logs = []
        pg.on('pageerror', lambda e: logs.append('PAGEERROR: ' + str(e)))
        await pg.add_init_script("window.__apoNoAutoQ = true; try{localStorage.removeItem('apo.hints'); localStorage.removeItem('apo.perf')}catch(e){}")
        await pg.goto('http://localhost:8765/index.html')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=120000)
        await pg.click('#btnPlay')
        await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000)
        ev = lambda js: pg.evaluate(js)
        cdp = await ctx.new_cdp_session(pg)
        # horloge d'événements simulée : SwiftShader rend à ~10 fps, les écarts réels entre appuis seraient faussés
        clk = {'t': __import__('time').time()}
        async def touch(kind, x=0, y=0):
            await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'timestamp': clk['t'], 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y, 'id': 1}]})
        async def adv(ms):
            clk['t'] += ms / 1000; await pg.wait_for_timeout(20)
        async def gwait(s):
            t0 = await ev("__apo.time"); await pg.wait_for_function(f"__apo.time > {t0 + s}", timeout=120000)
        await ev("""(()=>{const A=__apo,h=A.hero; h.damage=()=>{}; A.director.update=()=>{}; A.horde.on=false;
          for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; }
          window.__rolls=0; const s=h.startRoll.bind(h); h.startRoll=(...a)=>{ window.__rolls++; return s(...a); };})()""")
        print('aides au lancement', await ev("document.getElementById('ui').classList.contains('hints')"), 'perfs masquées', await ev("document.getElementById('debug').textContent===''"))
        res = {}
        async def rolls_after(label, steps):
            await ev("window.__rolls=0; __apo.hero.rollCd=0; __apo.hero.slide=null"); await adv(1000)
            await steps(); await gwait(0.5)
            res[label] = await ev("window.__rolls")
        X, Y = 150, 260
        async def single():
            await touch('touchStart', X, Y); await adv(60); await touch('touchEnd')
        async def dbl():
            await single(); await adv(90); await touch('touchStart', X + 6, Y); await adv(60); await touch('touchEnd')
        async def dbl_drag():
            await single(); await adv(90); await touch('touchStart', X, Y)
            for i in range(1, 6): await adv(16); await touch('touchMove', X + i * 9, Y)
            await gwait(0.2); res['dir'] = await ev("__apo.hero.slide ? +__apo.hero.slide.dx.toFixed(2) : null"); await touch('touchEnd')
        async def regrip():  # tenir le stick, lâcher, reprendre vite : pas de roulade
            await touch('touchStart', X, Y); await adv(400); await touch('touchEnd'); await adv(90)
            await touch('touchStart', X, Y); await adv(60); await touch('touchEnd')
        async def slow():  # deux taps trop espacés
            await single(); await adv(450); await single()
        await rolls_after('tap simple', single)
        await rolls_after('double tap', dbl)
        await rolls_after('double tap + glisser', dbl_drag)
        await rolls_after('reprise du stick', regrip)
        await rolls_after('taps espacés', slow)
        print('roulades', res)
        ok_roll = res['tap simple'] == 0 and res['double tap'] == 1 and res['double tap + glisser'] == 1 and res['reprise du stick'] == 0 and res['taps espacés'] == 0 and abs(res.get('dir') or 0) > 0.5  # glisser vers la droite : roulade latérale (x monde inversé par la caméra)
        # cartes d'arme : sélection directe
        await ev("(()=>{const h=__apo.hero; h.inv.shotgun.owned=true; h.reloading=0;})()"); await gwait(0.2)
        async def tap_el(sel):
            bx = await pg.locator(sel).bounding_box(); await touch('touchStart', bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2); await adv(40); await touch('touchEnd')
        await tap_el('#btnWshotgun'); await gwait(0.3); w1 = await ev("__apo.hero.weapon")
        await tap_el('#btnWshotgun'); await gwait(0.3); w2 = await ev("__apo.hero.weapon")  # un second appui ne rebascule pas
        await tap_el('#btnWpistol'); await gwait(0.3); w3 = await ev("__apo.hero.weapon")
        sel = await ev("document.getElementById('btnWpistol').classList.contains('sel')")
        print('cartes arme', w1, w2, w3, 'sel pistolet', sel)
        # Jet et Frappe : icône et légende suivent l'objet tenu et l'arme de mêlée
        await ev("(()=>{const h=__apo.hero; h.held='bouteille'; h.meleeW={kind:'hache',dur:5};})()"); await gwait(0.2)
        ico = await ev("[document.getElementById('lureIco').getAttribute('href'), document.getElementById('lureTxt').textContent, document.getElementById('meleeIco').getAttribute('href'), document.getElementById('meleeTxt').textContent]")
        await ev("(()=>{const h=__apo.hero; h.held=null; h.lures=0; h.meleeW=null;})()"); await gwait(0.2)
        ico0 = await ev("[document.getElementById('lureTxt').textContent, document.getElementById('btnLure').classList.contains('off'), document.getElementById('meleeTxt').textContent]")
        print('jet/frappe', ico, ico0)
        await pg.screenshot(path=SHOTS + '/hud_v2.png')
        # roue crantée : pause « Réglages », bouton Perfs
        await tap_el('#btnGear'); await pg.wait_for_timeout(300)
        gear = await ev("[document.getElementById('pause').classList.contains('show'), document.getElementById('pauseTitle').textContent]")
        await pg.click('#btnPerf'); await pg.click('#btnResume'); await gwait(1.2)
        perf = await ev("document.getElementById('debug').textContent")
        print('réglages', gear, 'perfs', perf)
        # objectif chiffré (director, action objective + track) et affichage complet par défaut
        await ev("""(()=>{const A=__apo, D=A.director; delete D.update; D._run({do:[{objective:'Élimine-les. Restants : {n}', track:'T'}]});
          window.t1=A.spawn(['walker',0,30], D.group('T')); window.t2=A.spawn(['walker',2,30], D.group('T'));})()"""); await gwait(0.3)
        o1 = await ev("document.getElementById('objtxt').textContent")
        await ev("(()=>{ t1._byHero=true; t1.damage(9999, null, false); })()"); await gwait(0.3)
        o2 = await ev("document.getElementById('objtxt').textContent")
        await gwait(6.5); mini = await ev("document.getElementById('objective').classList.contains('mini')")
        await ev("(()=>{ t2._byHero=true; t2.damage(9999, null, false); })()")
        print('objectif chiffré', o1, '|', o2, '| réduit tout seul', mini, '| bouton plein écran', await ev("!!document.getElementById('btnFull')"))
        ok_obj = o1.endswith(': 2') and o2.endswith(': 1') and not mini
        await ev("__apo.hud.hintT = 0.05"); await gwait(0.3)
        hints_off = not await ev("document.getElementById('ui').classList.contains('hints')")
        print('aides effacées', hints_off)
        ok = ok_roll and (w1, w2, w3) == ('shotgun', 'shotgun', 'pistol') and sel and ico == ['#i-bouteille', 'Bouteille', '#i-hache', 'Hachette 5'] and ico0 == ['Vide', True, 'Crosse'] \
            and gear == [True, 'Réglages'] and 'fps' in perf and hints_off and ok_obj
        errs = [l for l in logs if 'PAGEERROR' in l]
        print('erreurs', errs or 'no errors')
        print('HUD', 'OK' if ok and not errs else 'KO')
        await b.close()
        if not ok or errs: sys.exit(1)

asyncio.run(main())
