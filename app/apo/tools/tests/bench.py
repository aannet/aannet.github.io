# Banc de horde : vérifie que ?bench=1 tourne (N=30) et produit une ligne de résultat. Les chiffres headless ne valent rien.
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False, url='index.html?bench=1')
        await pg.evaluate("[...document.querySelectorAll('#bench button')].find(b=>b.textContent==='30').click()")
        for i in range(120):
            await pg.wait_for_timeout(2000)
            t = await pg.evaluate("document.getElementById('bOut').textContent")
            if 'N=30 (' in t: break
        await pg.screenshot(path=SHOTS + '/bench.png')
        print(t); print(await pg.evaluate("[__apo.state, __apo.enemies.length, __apo.hero.pos.z.toFixed(1)]"))
        print('\n'.join(logs) or 'no errors'); await b.close()
asyncio.run(main())
