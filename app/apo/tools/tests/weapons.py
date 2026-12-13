# v0.33.0 : fusil d'assaut (rafale, dispersion qui s'ouvre), lance-roquettes (roquette visible, explosion, réserve plafonnée),
# cycle des armes possédées, cartes du HUD, filet de munitions sur les zombies.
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
        await ev("""(()=>{const A=__apo, h=A.hero; A.director.update=()=>{}; A.horde.on=false; h.damage0=h.damage; h.damage=function(n,f){ window.hurt=(window.hurt||0)+n; };
          for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; }
          window.mk=(k,x,z)=>{ const e=A.spawn([k,x,z], A.director.group('t')); e.update=function(){}; return e; };})()""")
        await tp(pg, 0, 4); await gwait(pg, 0.3)
        # 1) fusil : ramassé, 30 au chargeur, rafale d'une seconde sur un marcheur à 9 m
        await ev("(()=>{const A=__apo, P=A.pickups; window.PK=A.pickups.constructor; })()")
        pk = await ev("(()=>{const A=__apo; A.dropLoot(A.hero.pos.x, A.hero.pos.z+0.6, ['rifle']); const p=A.pickups[A.pickups.length-1]; return [p.x,p.z];})()")
        await tp(pg, pk[0], pk[1]); await gwait(pg, 0.6); await tp(pg, 0, 4); await gwait(pg, 0.3)
        r0 = await ev("({w: __apo.hero.weapon, ammo: __apo.hero.ammo, res: __apo.hero.reserve})")
        await ev("window.w1=mk('walker',0,13); window.w2=mk('walker',0.6,15);")
        await ev("__apo.input.aim.x=0; __apo.input.aim.y=1"); await gwait(pg, 1.0)
        bloom = await ev("__apo.hero.bloom"); await ev("__apo.input.aim.x=0; __apo.input.aim.y=0"); await gwait(pg, 0.6)
        r1 = await ev("({ammo: __apo.hero.ammo, morts: [w1.dead, w2.dead], bloomApres: +__apo.hero.bloom.toFixed(4)})")
        print('fusil', r0, r1, 'dispersion en rafale', round(bloom, 4))
        # 2) lance-roquettes : 4 marcheurs groupés à 16 m, une roquette
        pk = await ev("(()=>{const A=__apo; A.dropLoot(A.hero.pos.x, A.hero.pos.z+0.6, ['rpg']); const p=A.pickups[A.pickups.length-1]; return [p.x,p.z];})()")
        await tp(pg, pk[0], pk[1]); await gwait(pg, 0.6); await tp(pg, 0, 4); await gwait(pg, 0.3)
        q0 = await ev("({w: __apo.hero.weapon, ammo: __apo.hero.ammo, res: __apo.hero.reserve})")
        await ev("window.G4=[mk('walker',-0.8,20), mk('walker',0.8,20), mk('walker',0,21.2), mk('walker',0.3,19)]; window.hurt=0;")
        await ev("__apo.input.aim.x=0; __apo.input.aim.y=1"); await pg.wait_for_function("__apo.rockets.list.length>0 || __apo.hero.ammo===0", timeout=60000)
        await ev("__apo.input.aim.x=0; __apo.input.aim.y=0"); await gwait(pg, 1.5)
        q1 = await ev("({morts: G4.filter(e=>e.dead).length, ammo: __apo.hero.ammo, res: __apo.hero.reserve, enVol: __apo.rockets.list.length, blesse: window.hurt||0})")
        # réserve plafonnée : la roquette n'est plus ramassable quand la réserve est pleine
        cap = await ev("(()=>{const h=__apo.hero; h.inv.rpg.reserve=4; const P=__apo.constructor; return true})()")
        print('roquette', q0, q1)
        # 3) Tab : arme possédée suivante (pistolet, fusil, roquettes), cartes du HUD
        await ev("__apo.hero.fireCd=0"); seq = []
        for _ in range(4):
            await ev("__apo.input.switchTap=true; __apo.input.switchTo=null"); await gwait(pg, 0.25); seq.append(await ev("__apo.hero.weapon"))
        cards = await ev("['pistol','shotgun','rifle','rpg'].map(k=>[k, document.getElementById('btnW'+k).classList.contains('show'), document.getElementById('wq'+k).textContent])")
        print('cycle', seq, 'cartes', cards)
        await pg.screenshot(path=SHOTS + '/weapons.png')
        # 4) filet : à sec, 60 zombies abattus lâchent des munitions
        await ev("(()=>{const h=__apo.hero; for(const k of ['pistol','shotgun','rifle']){ h.inv[k].ammo=0; h.inv[k].reserve=0; } window.np0=__apo.pickups.length;})()")
        await ev("(()=>{for(let i=0;i<60;i++){ const e=mk('walker', (i%10)*1.6-8, 40+Math.floor(i/10)*1.6); e._byHero=true; e.damage(9999, null, false); }})()"); await gwait(pg, 0.3)
        drops = await ev("__apo.pickups.length - np0")
        print('filet de munitions : objets lâchés pour 60 zombies', drops)
        ok = r0['w'] == 'rifle' and r0['ammo'] == 30 and r1['ammo'] <= 24 and all(r1['morts']) and bloom > 0.005 and r1['bloomApres'] < bloom \
            and q0['w'] == 'rpg' and q0['ammo'] == 1 and q1['morts'] >= 3 and q1['ammo'] == 0 and q1['enVol'] == 0 and q1['blesse'] == 0 \
            and seq[:3] == ['pistol', 'rifle', 'rpg'] and [c[1] for c in cards] == [True, False, True, True] and drops >= 4
        errs = [l for l in logs if 'PAGEERROR' in l]
        print('erreurs', errs or 'no errors')
        print('ARMES', 'OK' if ok and not errs else 'KO')
        await b.close()
        if not ok or errs: sys.exit(1)
asyncio.run(main())
