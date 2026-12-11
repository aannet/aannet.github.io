# Métriques de parité du niveau : colliders, cellules bloquées, objets de scène, ennemis, ramassables
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=True)
        print(await pg.evaluate("""(()=>{const g=__apo; let objs=0, verts=0; g.scene.traverse(o=>{objs++; if(o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes.position) verts+=o.geometry.attributes.position.count});
          const grid=g.level.grid; let blocked=0; for(const v of grid.blocked||grid.block||[]) if(v) blocked++;
          return JSON.stringify({colliders:g.phys.world.colliders.len(), bodies:g.phys.world.bodies.len(), blocked, objs, verts, enemies:g.enemies.length, pickups:g.pickups.length, covers:g.dest.covers.length, barrels:g.dest.barrels.length, fires:g.fires.length})})()"""))
        print('\n'.join(logs) or 'no errors'); await b.close()
asyncio.run(main())
