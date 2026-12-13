# Niveau 3, retours v0.30.0 : escalier sans relief en travers (décor posé sur les marches), halle peuplée,
# embuscades hors champ autour du héros, rappel des derniers restants trop loin.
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
        await gwait(pg, 0.5)
        # 1) escalier : relief plat en travers, sous le dessus des marches (écart max entre x = 0 et les côtés)
        st = await ev("""(()=>{const T=__apo.terrain; let dx=0, over=0; for(let z=180.2; z<195.8; z+=0.37){ const g0=T.heightAt(0,z); for(let x=-9; x<=9; x+=0.5){ const h=T.heightAt(x,z); dx=Math.max(dx, Math.abs(h-g0)); const k=Math.floor((z-180)/0.32), top=T.groundAt(0, Math.min(196, 180+(k+1)*0.32))+0.04; over=Math.max(over, h-top); } } return {ecartTravers:+dx.toFixed(3), auDessusMarche:+over.toFixed(3)}})()""")
        # 1b) aucune plante (prop texturé) au-dessus des marches : boîtes englobantes en espace monde (v0.32.0, variantes recentrées)
        flo = await ev("""(()=>{const A=__apo, T=A.terrain, out=[]; const V=A.camera.position.constructor, m=new A.camera.matrix.constructor(), q=[...Array(8)].map(()=>new V());
          const top=(z)=>{const k=Math.floor((z-180)/0.32); return T.groundAt(0, Math.min(196,180+(k+1)*0.32));};
          A.scene.traverse(o=>{ if(!o.isInstancedMesh || !o.material?.map || o.userData.own) return; o.geometry.computeBoundingBox(); const g=o.geometry.boundingBox;
            for(let i=0;i<o.count;i++){ o.getMatrixAt(i,m); m.premultiply(o.matrixWorld); let k=0; for(const x of [g.min.x,g.max.x]) for(const y of [g.min.y,g.max.y]) for(const z of [g.min.z,g.max.z]) q[k++].set(x,y,z).applyMatrix4(m);
              const mn=new V(1e9,1e9,1e9), mx=new V(-1e9,-1e9,-1e9); for(const p of q){mn.min(p); mx.max(p);} const cx=(mn.x+mx.x)/2, cz=(mn.z+mx.z)/2;
              if(Math.abs(cx)<9.4 && cz>180.3 && cz<195.7 && mn.y-top(cz)>0.5) out.push([+cx.toFixed(1), +cz.toFixed(1), +(mn.y-top(cz)).toFixed(2)]); } });
          return out;})()""")
        # 2) halle : dormants entre les étals dès le départ
        hall = await ev("(()=>{const g=__apo.director.groups.get('E3'); return g ? g.members.filter(m=>!m.dead && m.pos.z>198 && m.pos.z<265).length : 0})()")
        await ev("""(()=>{const A=__apo; A.director.update=()=>{}; A.horde.on=false; A.hero.damage=()=>{};
          for(const e of A.enemies) if(!e.dead){ e.dead=true; e.removePhysics(); e.char.root.visible=false; }})()""")
        await tp(pg, 0, 232); await gwait(pg, 0.5)
        # 3) embuscade : 6 apparitions hors champ, atteignables, entre 10 et 30 m
        await ev("(()=>{const A=__apo; A.grid.compute(A.hero.pos.x, A.hero.pos.z); A.director._run({do:[{group:'Z', ambush:{n:6, r:[12,22]}}]});})()")
        await gwait(pg, 0.6)
        amb = await ev("""(()=>{const A=__apo, h=A.hero, g=A.director.groups.get('Z'); const G=A.grid, ok=(x,z)=>{ for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++){ const k=G.idx(x+dx*G.cell,z+dz*G.cell); if(k>=0&&G.dist[k]>=0) return true; } return false; }; return g.members.map(m=>[+Math.hypot(m.pos.x-h.pos.x, m.pos.z-h.pos.z).toFixed(1), ok(m.pos.x,m.pos.z)])})()""")
        # 4) rappel : un restant à 190 m derrière, objectif chiffré sur son groupe ; il doit revenir près du héros, hors champ
        await ev("""(()=>{const A=__apo, D=A.director; window.lost=A.spawn(['walker',0,42], D.group('R')); lost.wake?.(); D.track={text:'Restants : {n}', grp:D.group('R'), n:-1};
          delete D.update; for(const e of D.events) e.done=true; for(const d of D.doors.values()) d.opening=false; // seul le suivi tourne
        })()""")
        await gwait(pg, 5)
        rec = await ev("({d: +Math.hypot(lost.pos.x-__apo.hero.pos.x, lost.pos.z-__apo.hero.pos.z).toFixed(1), vu: __apo.inView(lost.pos), obj: document.getElementById('objtxt').textContent})")
        print('escalier', st, '| flottants', flo, '| halle dormants', hall, '| embuscade', amb, '| rappel', rec)
        ok = not flo and st['ecartTravers'] < 0.02 and st['auDessusMarche'] <= 0.01 and hall >= 12 and len(amb) == 6 and all(10 <= d <= 32 and r for d, r in amb) and rec['d'] < 30 and rec['obj'].endswith(': 1')
        errs = [l for l in logs if 'glb' not in l and 'PAGEERROR' in l]
        print('erreurs', errs or 'no errors')
        print('L3', 'OK' if ok and not errs else 'KO')
        await b.close()
        if not ok or errs: sys.exit(1)
asyncio.run(main())
