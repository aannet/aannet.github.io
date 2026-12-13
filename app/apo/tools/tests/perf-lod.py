# D-49 / D-50 : mode foule (ombres réelles pour les 10 plus proches, résolution plafonnée à ×1,2), retour au calme,
# animation et squelette à mi-régime pour un zombie lointain.
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

async def gwait(pg, s):
    t0 = await pg.evaluate("__apo.time")
    await pg.wait_for_function(f"__apo.time > {t0 + s}", timeout=180000)

async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False, url='index.html?level=3')
        ev = lambda js: pg.evaluate(js)
        await ev("""(()=>{const A=__apo; A.director.update=()=>{}; A.horde.on=false; A.hero.damage=()=>{};
          for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; }
          A.renderer.setPixelRatio(1.5); A.basePR=1.5; A.crowd=false; A._crowdT=9;})()""")
        await tp(pg, 0, 232); await gwait(pg, 0.4)
        # foule : 24 marcheurs immobiles dans le champ
        await ev("""(()=>{const A=__apo, g=A.director.group('c'); window.C=[]; for(let i=0;i<24;i++){ const e=A.spawn(['walker', -5+(i%6)*2, 236+Math.floor(i/6)*1.6], g); e.update=function(){}; C.push(e);} })()""")
        await gwait(pg, 4.5)
        crowd = await ev("({foule: __apo.crowd, pr: __apo.renderer.getPixelRatio(), ombres: __apo.enemies.filter(e=>!e.dead && e._shadowOn).length})")
        # zombie lointain (35 m) : squelette tenu une frame sur deux à quatre
        await ev("""(()=>{const A=__apo; window.F=A.spawn(['walker', 0, 266], A.director.group('f')); F.wake?.(); F.update=function(){}; window.H=[0,0];
          const sk=F._findSkins()[0].skeleton; const f0=A.frame.bind(A); A.frame=function(dt){ f0(dt); H[sk._hold?0:1]++; };})()""")
        await gwait(pg, 1.5)
        hold = await ev("H")
        # calme : la foule tombe, ombres et résolution reviennent
        await ev("(()=>{ for(const e of C){ e._byHero=true; e.damage(9999,null,false); } })()")
        await gwait(pg, 4.5)
        calm = await ev("({foule: __apo.crowd, pr: __apo.renderer.getPixelRatio()})")
        print('foule', crowd, '| lointain : frames tenues / recalculées', hold, '| calme', calm)
        ok = crowd['foule'] and abs(crowd['pr'] - 1.2) < 0.01 and crowd['ombres'] <= 10 and hold[0] > 0 and hold[1] > 0 and not calm['foule'] and abs(calm['pr'] - 1.5) < 0.01
        errs = [l for l in logs if 'PAGEERROR' in l]
        print('erreurs', errs or 'no errors')
        print('LOD', 'OK' if ok and not errs else 'KO')
        await b.close()
        if not ok or errs: sys.exit(1)
asyncio.run(main())
