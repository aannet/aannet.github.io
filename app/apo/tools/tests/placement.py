# Placement des ramassables : hors grille, dans un collider, ou hors d'atteinte depuis le départ (portes ouvertes). Trois niveaux.
# Sortie attendue : « placement ok » pour chaque niveau. Repris de la revue des bugs v0.24.0 (B05).
import asyncio, sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

PROBE = r"""(()=>{
  const A=__apo, g=A.grid, def=A.def, W=A.phys.world;
  const blk0=g.block.slice(); for(const t of g.tags.keys()) g.openTag(t);
  const D=new Int32Array(g.dist.length); g.compute(def.start.x, def.start.z, D); g.block.set(blk0);
  const FLT=(0xffff<<16)|(1|2); // STATIC|COVER
  const inCol=(x,z,dy)=>{ let n=0; const y=A.terrain.heightAt(x,z)+dy; W.intersectionsWithPoint({x,y,z},()=>{n++; return true;},undefined,FLT); return n>0; };
  const reach=(x,z,r)=>{ for(let dx=-r;dx<=r;dx+=0.25) for(let dz=-r;dz<=r;dz+=0.25){ if(dx*dx+dz*dz>r*r) continue; const k=g.idx(x+dx,z+dz); if(k>=0 && D[k]>=0) return true; } return false; };
  const cell=(x,z)=>{ const k=g.idx(x,z); return k<0?'hors grille':g.block[k]?'bloquée':g.dyn[k]?'couvert':'libre'; };
  const out={level:def.id||def.name, pickups:[], spawns:[], loot:[]};
  for(const [k,x,z] of def.pickups||[]){ const c=cell(x,z), col=inCol(x,z,0.3)||inCol(x,z,0.9), r=reach(x,z,0.9); if(c!=='libre'||col||!r) out.pickups.push({k,x,z,cell:c,collider:col,reach:r}); }
  // apparitions du script (spawn d'événements)
  const list=[]; for(const e of def.script) for(const a of [].concat(e.do||[])) if(a.spawn) for(const s of a.spawn) list.push([e.id||'?', ...s]);
  // v0.31.0 : Game.spawn déplace un point d'apparition pris dans un obstacle (freeSpot) ; on teste le point final
  for(const [id,kind,x0,z0] of list){ const [x,z]=A.freeSpot(x0,z0), col=inCol(x,z,1.0), k=g.idx(x,z); const r=k>=0 && (D[k]>=0 || reach(x,z,1.2)); if(col||!r) out.spawns.push({id,kind,x0,z0,x:+x.toFixed(1),z:+z.toFixed(1),collider:col,reach:r}); }
  out.nspawn=list.length;
  // butin des pillards : même tirage que Game.dropLoot (4 objets max), 400 tirages par pillard
  for(const [id,kind,x,z] of list.filter(s=>s[1]==='raider')){ let bad=0,n=0; for(let t=0;t<100;t++) for(let i=0;i<4;i++){ const a=i*2.1+Math.random(), r=0.5+0.25*i, [px,pz]=A.freeSpot(x+Math.cos(a)*r, z+Math.sin(a)*r, 2); n++; if(cell(px,pz)!=='libre'||inCol(px,pz,0.3)||!reach(px,pz,0.9)) bad++; } out.loot.push({id,x,z,bad:+(bad/n*100).toFixed(0)+'%'}); }
  return out;
})()"""

async def main():
    async with async_playwright() as p:
        bad = 0
        for lv in (1, 2, 3):
            b, pg, logs = await boot(p, freeze=False, url=f'index.html?level={lv}')
            await pg.wait_for_timeout(1500)
            r = await pg.evaluate(PROBE)
            r['pickups'] = [q for q in r['pickups'] if q['collider'] or not q['reach']]  # cellule bloquée par l'épaisseur de la grille mais atteignable : accepté
            if r['pickups']: bad += 1; print('niveau', lv, 'ramassables mal placés', json.dumps(r['pickups'], ensure_ascii=False))
            if r['spawns']: bad += 1; print('niveau', lv, 'apparitions dans un obstacle ou hors d\'atteinte', json.dumps(r['spawns'], ensure_ascii=False))
            if r.get('loot'): print('niveau', lv, 'butin (info)', json.dumps(r['loot'], ensure_ascii=False)[:300])
            if not r['pickups'] and not r['spawns']: print('niveau', lv, 'placement ok', r.get('nspawn'), 'apparitions')
            await b.close()
        print('no errors' if not bad else f'{bad} niveau(x) en défaut')
asyncio.run(main())
