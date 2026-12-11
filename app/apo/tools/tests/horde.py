# Lot 1 « La horde répond » : jauge de bruit -> appel de Coureurs, leurre, Hurleur (cri -> appel), captures.
import asyncio, sys, json
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *

async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False)
        ev = lambda js: pg.evaluate(js)
        await ev("(()=>{const A=__apo; A.hero.damage=()=>{}; A.director.update=()=>{}; for(const e of A.enemies) if(!e.dead) e.state='dormant'; A.horde.cd=0;})()")
        await tp(pg, 0, 4); await pg.wait_for_timeout(800)
        # 1) six tirs rapprochés : la jauge déclenche un appel
        r = await ev("(()=>{const A=__apo; for(let i=0;i<7;i++) A.horde.noise(A.hero.pos.x,A.hero.pos.z,1); A.horde.update(0.016); return [A.horde.calls, A.spawnQ.length, +A.horde.meter.toFixed(2)]})()")
        print('appel', r)
        await pg.wait_for_timeout(1500)
        r = await ev("(()=>{const A=__apo, h=A.hero; return A.enemies.filter(e=>e.constructor.name.length && !e.dead && e.C && e.C.recoil).map(e=>+Math.hypot(e.pos.x-h.pos.x,e.pos.z-h.pos.z).toFixed(1))})()")
        print('coureurs (distance)', r)
        t0 = await ev("__apo.time"); await pg.wait_for_timeout(3000); t1 = await ev("__apo.time"); print('temps de jeu écoulé', round(t1-t0,2))
        r2 = await ev("(()=>{const A=__apo, h=A.hero; return A.enemies.filter(e=>!e.dead && e.C && e.C.recoil).map(e=>+Math.hypot(e.pos.x-h.pos.x,e.pos.z-h.pos.z).toFixed(1))})()")
        print('coureurs 3 s plus tard', r2)
        await pg.screenshot(path=SHOTS + '/horde_runners.png')
        # 2) leurre : 6 marcheurs éveillés, pétard lancé à 8 m ; ils doivent s'en approcher
        await ev("(()=>{const A=__apo; for(const e of A.enemies) if(!e.dead){ e.dispose(); e.dead=true; e.gone=true; e.removePhysics?.(); } A.enemies=A.enemies.filter(e=>!e.gone); const g=A.director.group('t'); for(let i=0;i<6;i++){ const w=A.spawn(['walker', -4+i*1.6, 18+(i%2)], g); w.wake(); } A.hero.lures=2; A.input.aim.active=false; A.hero.yaw=Math.PI/2;})()")
        await pg.wait_for_timeout(300)
        await ev("__apo.hero.throwLure()")
        await pg.wait_for_timeout(2600)
        r = await ev("(()=>{const A=__apo, L=A.horde.lure; if(!L) return 'pas de leurre'; return {lure:[+L.p.x.toFixed(1),+L.p.z.toFixed(1)], lured:A.enemies.filter(e=>e.lure===L).length, d:A.enemies.filter(e=>!e.dead&&e.kind==='zombie').map(e=>+Math.hypot(e.pos.x-L.p.x,e.pos.z-L.p.z).toFixed(1))}})()")
        print('leurre', r)
        await pg.screenshot(path=SHOTS + '/horde_lure.png')
        # 3) Hurleur en vue à 9 m : il hurle et appelle
        await pg.wait_for_timeout(3500)
        await ev("(()=>{const A=__apo; A.horde.cd=0; const n=A.horde.calls; const s=A.spawn(['screamer', 0, 13], A.director.group('s')); s.wake(); window.__n=n; window.__s=s;})()")
        await pg.wait_for_function("__apo.horde.calls > window.__n || window.__s.screamT > 1.2", timeout=30000)
        await pg.screenshot(path=SHOTS + '/horde_screamer.png')
        await pg.wait_for_function("__apo.horde.calls > window.__n", timeout=30000)
        r = await ev("(()=>({calls:__apo.horde.calls-window.__n, cut:[...(window.__s.cut||[])], scream:window.__s.screamT>0||window.__s.screamCd>5}))()")
        print('hurleur', r)
        # 4) tir pendant le cri : interrompu
        await ev("(()=>{const s=window.__s; s.screamCd=0; s.screamT=0;})()")
        await pg.wait_for_timeout(400)
        r = await ev("(()=>{const s=window.__s, n=__apo.horde.calls; s.damage(5, null); return {interrupted: s.screamT<=0, cd:+s.screamCd.toFixed(1)}})()")
        print('interruption', r)
        print('erreurs', [l for l in logs if 'glb' not in l][:5] or 'no errors')
        await b.close()
asyncio.run(main())
