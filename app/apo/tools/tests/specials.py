# Lot 3 « Les spéciaux » : nuage du Gonflé, bond du Bondisseur (et esquive à la roulade), résistances du Colosse,
# et réserve de personnages (un zombie recyclé après un ragdoll s'anime de nouveau).
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

async def gwait(pg, s):
    t0 = await pg.evaluate("__apo.time")
    await pg.wait_for_function(f"__apo.time > {t0 + s}", timeout=180000)

async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False)
        ev = lambda js: pg.evaluate(js)
        await ev("""(()=>{const A=__apo; A.director.update=()=>{}; A.horde.on=false;
          for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; }
          window.mk=(k,x,z,frozen)=>{ const e=A.spawn([k,x,z], A.director.group('t')); e.wake?.(); if(frozen) e.update=function(){}; return e; };
          window.clearT=()=>{ for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; } };})()""")
        await tp(pg, 0, 4); await gwait(pg, 0.3)
        # 1) Gonflé tué à 1,5 m : nuage, le héros et un marcheur dans le nuage perdent des PV
        await ev("(()=>{const A=__apo,h=A.hero; h.hp=100; window.bl=mk('bloater',0,5.5,true); window.wk=mk('walker',1.2,6.2,true); const V=h.pos.constructor; A.hitEnemy(bl, bl.pos.clone(), new V(0,0,-1), new V(0,0,1), 200, {});})()")
        await gwait(pg, 0.4); await pg.screenshot(path=SHOTS + '/sp_cloud.png')
        await gwait(pg, 1.6)
        print('gonflé', await ev("({nuages: __apo.hazards.list.length, heros: Math.round(__apo.hero.hp), marcheur: [Math.round(wk.hp), wk.dead]})"))
        await ev("(()=>{ __apo.hazards.dispose(); clearT(); __apo.hero.hp=100; })()")
        await tp(pg, 0, 4); await gwait(pg, 0.5)
        # 2) Bondisseur à 6 m : bond, héros à terre
        await ev("(()=>{window.lp=mk('leaper',0.3,10); lp.leapCd=0;})()")
        await pg.wait_for_function("window.lp.phase==='leap' || __apo.hero.downT>0", timeout=120000)
        await pg.screenshot(path=SHOTS + '/sp_leap.png')
        await pg.wait_for_function("window.lp.phase==='recover'", timeout=120000)
        print('bond', await ev("({aTerre: __apo.hero.downT>0, hp: Math.round(__apo.hero.hp)})"))
        # 3) même bond, roulade pendant le vol : esquive
        await ev("(()=>{ clearT(); const h=__apo.hero; h.downT=0; h.hp=100; })()")
        await tp(pg, 0, 4); await gwait(pg, 0.3)
        await ev("(()=>{window.lp=mk('leaper',0.3,10); lp.leapCd=0;})()")
        await pg.wait_for_function("window.lp.phase==='leap'", timeout=120000)
        await ev("__apo.input.slideTap = true")
        await pg.wait_for_function("window.lp.phase==='recover'", timeout=120000)
        print('esquive', await ev("({aTerre: __apo.hero.downT>0, hp: Math.round(__apo.hero.hp)})"))
        await ev("clearT()")
        # 4) Colosse : balle × 0,5, salve rapprochée × 1,3, mêlée × 0,6, explosion × 2,5 ; pas de ragdoll
        r = await ev("""(()=>{const A=__apo, br=mk('brute',0,9,true), V=br.pos.constructor, d=[], hit=(o)=>{const h0=br.hp; A.hitEnemy(br, br.pos.clone(), new V(0,0,-1), new V(0,0,1), 24, o); d.push(+(h0-br.hp).toFixed(1));};
          hit({}); hit({power:0.5, close:true}); hit({melee:true, power:0.3}); const h0=br.hp; br._byHero=true; br.damage(24, new V(0,0,1), true); d.push(+(h0-br.hp).toFixed(1));
          window.br=br; return {degats:d, stun: br.stun||0}})()""")
        print('colosse', r)
        await gwait(pg, 0.3); await pg.screenshot(path=SHOTS + '/sp_brute.png')
        await ev("(()=>{ br._byHero=true; br.damage(9999, null, false); })()")
        await gwait(pg, 0.3)
        print('colosse mort', await ev("({mort: br.dead, ragdoll: !!br.ragdoll})"))
        # 4b) charge du Colosse (v0.30.0) : il se ramasse, fonce, le héros immobile tombe ; sonné contre un mur, il prend × 1,5
        await ev("(()=>{ clearT(); const h=__apo.hero; h.hp=100; h.downT=0; window.bc=mk('brute',0,12); bc.chargeCd=0; })()")
        await tp(pg, 0, 4)
        await pg.wait_for_function("bc.phase==='wind' || bc.phase==='charge'", timeout=120000)
        await pg.wait_for_function("__apo.hero.downT>0 || bc.phase==='recover'", timeout=120000)
        ch = await ev("({aTerre: __apo.hero.downT>0, hp: Math.round(__apo.hero.hp), phase: bc.phase})")
        sonne = await ev("""(()=>{const A=__apo, V=bc.pos.constructor, h0=bc.hp; bc.dazed=true; A.hitEnemy(bc, bc.pos.clone(), new V(0,0,-1), new V(0,0,1), 24, {}); bc.dazed=false; return +(h0-bc.hp).toFixed(1)})()""")
        print('charge colosse', ch, 'sonné (24 → 18 attendu)', sonne)
        await ev("(()=>{ bc._byHero=true; bc.damage(99999, null, false); __apo.hero.downT=0; __apo.hero.hp=100; })()")
        await gwait(pg, 0.5)
        # 5) réserve : un marcheur mort en ragdoll, recyclé, s'anime de nouveau
        r = await ev("""(async()=>{const A=__apo; clearT(); const w=mk('walker',0,8); const V=w.pos.constructor; A.hitEnemy(w, w.pos.clone(), new V(0,0,-1), new V(0,0,1), 999, {}); return !!w.ragdoll})()""")
        await gwait(pg, 3.5)
        await ev("(()=>{ const A=__apo; for(const e of A.enemies) if(e.dead) e.deadT=99; })()")
        await gwait(pg, 0.5)
        r2 = await ev("""(()=>{const A=__apo, n=A.charPool.free.m.length+A.charPool.free.f.length; const w=mk('walker',0,7); window.w2=w;
          let own=false; w.char.root.traverse(o=>{ if(o.isSkinnedMesh && Object.prototype.hasOwnProperty.call(o.skeleton,'update')) own=true; });
          return {reserve: n, squeletteFige: own}})()""")
        q0 = await ev("(()=>{const b=w2.char.bones.spine_02||w2.char.bones.neck_01; return b.quaternion.toArray()})()")
        await gwait(pg, 0.6)
        q1 = await ev("(()=>{const b=w2.char.bones.spine_02||w2.char.bones.neck_01; return b.quaternion.toArray()})()")
        print('réserve', {'ragdoll': r, **r2, 'anime': any(abs(a - b) > 1e-4 for a, b in zip(q0, q1))})
        print('erreurs', [l for l in logs if 'glb' not in l][:5] or 'no errors')
        await b.close()
asyncio.run(main())
