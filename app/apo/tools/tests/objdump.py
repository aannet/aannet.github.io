# Inventaire de la scène : type/nom/nb de sommets ou d'instances, pour diff entre deux builds
import asyncio, sys
sys.path.insert(0, '/home/claude/work/ld')
from common import *
async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=True)
        print(await pg.evaluate("""(()=>{const out=[]; __apo.scene.traverse(o=>{out.push([o.type,o.name||'',o.isInstancedMesh?'i'+o.count:(o.geometry?.attributes?.position?.count||0)].join(' '))}); return out.sort().join('\\n')})()"""))
        await b.close()
asyncio.run(main())
