# Lot 2 « Tout est une arme » : crosse, arme de fortune (durabilité, casse), objets lancés (brique, bonbonne, extincteur, bouteille), Blindé.
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *

async def gwait(pg, s):  # attendre s secondes de temps de jeu
    t0 = await pg.evaluate("__apo.time")
    await pg.wait_for_function(f"__apo.time > {t0 + s}", timeout=120000)

async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False)
        ev = lambda js: pg.evaluate(js)
        await ev("""(()=>{const A=__apo; A.hero.damage=()=>{}; A.director.update=()=>{}; A.horde.on=false;
          for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; }
          window.mk=(k,x,z)=>{ const e=A.spawn([k,x,z], A.director.group('t')); e.wake?.(); e.update=function(){}; return e; };
          window.clearT=()=>{ for(const e of A.enemies) if(!e.dead && e.encounter===A.director.group('t')){ e.dead=true; e.removePhysics(); e.char.root.visible=false; } };})()""")
        await tp(pg, 0, 4); await gwait(pg, 0.3)
        # 1) crosse : un marcheur à 1,2 m devant, trois coups
        await ev("(()=>{const A=__apo,h=A.hero; h.yaw=0; h.char.root.rotation.y=0; window.w=mk('walker',0,5.3);})()")
        for i in range(3):
            await ev("__apo.hero.melee()"); await gwait(pg, 0.65)
        print('crosse : marcheur mort en 3 coups', await ev("[window.w.dead, window.w.hp]"))
        # 2) batte ramassée : durabilité qui baisse, casse au 8e coup
        await ev("(()=>{const h=__apo.hero; h.meleeW={kind:'batte',dur:2};})()")
        await ev("window.w2=mk('walker',0.3,5.4)")
        await ev("__apo.hero.melee()"); await gwait(pg, 0.12)
        await pg.screenshot(path=SHOTS + '/melee_swing.png')
        await gwait(pg, 0.7)
        r1 = await ev("[__apo.hero.meleeW && __apo.hero.meleeW.dur, window.w2.hp]")
        await ev("__apo.hero.melee()"); await gwait(pg, 0.8)
        print('batte : dur après 1 coup, PV ; après 2 coups', r1, await ev("[__apo.hero.meleeW, window.w2.dead]"))
        await ev("clearT()")
        # 3) objets lancés
        for typ, extra in [('brique', ''), ('bonbonne', ''), ('extincteur', ''), ('bouteille', '')]:
            await ev(f"(()=>{{const h=__apo.hero; h.yaw=0; h.char.root.rotation.y=0; h.held='{typ}'; window.tg=mk('walker',0.2,11); window.tg2=mk('walker',1.6,11.5);}})()")
            await ev("__apo.hero.throwHeld()"); await gwait(pg, 0.15)
            if typ == 'brique': await pg.screenshot(path=SHOTS + '/melee_throw.png')
            await gwait(pg, 1.0)
            r = await ev("({hp:[window.tg.hp, window.tg2.hp], dead:[window.tg.dead, window.tg2.dead], stun:+(window.tg.stun||0).toFixed(1), lure:!!__apo.horde.lure, vol:__apo.thrown.list.length})")
            print('lancer', typ, r)
            await ev("clearT(); __apo.horde._endLure()")
        # 4) Blindé : balle de face (ricoche), balle de dos, coup de crosse
        r = await ev("""(()=>{const A=__apo, T=A.THREE||null; const a=mk('armored',0,9); a.yaw=Math.PI; const V=a.pos.constructor;
            const hp0=a.hp; A.hitEnemy(a, a.pos.clone(), new V(0,0,-1), new V(0,0,1), 24, {});
            const hpFront=a.hp; a.yaw=0; A.hitEnemy(a, a.pos.clone(), new V(0,0,-1), new V(0,0,1), 24, {});
            const hpBack=a.hp; a.yaw=Math.PI; A.hitEnemy(a, a.pos.clone(), new V(0,0,-1), new V(0,0,1), 24, {melee:true});
            return {hp0, front: +(hp0-hpFront).toFixed(1), back: +(hpFront-hpBack).toFixed(1), melee: +(hpBack-a.hp).toFixed(1)}})()""")
        print('blindé (dégâts reçus)', r)
        await ev("(()=>{const a=mk('armored',-1.5,8); a.yaw=Math.PI; a.char.root.rotation.y=Math.PI; const r=mk('runner',1.5,8); r.char.root.rotation.y=Math.PI; const s=mk('screamer',0,10); s.char.root.rotation.y=Math.PI;})()")
        await gwait(pg, 0.4)
        await pg.screenshot(path=SHOTS + '/melee_types.png')
        print('erreurs', [l for l in logs if 'glb' not in l][:5] or 'no errors')
        await b.close()
asyncio.run(main())
