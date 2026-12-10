import asyncio, sys
sys.path.insert(0, '/home/claude/work/ld')
import common
from common import *
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/work/v052/l2'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':915,'height':412}); logs=[]
        pg.on('pageerror', lambda e: logs.append(str(e)))
        await pg.add_init_script('window.__apoNoAutoQ = true')
        await pg.goto('http://localhost:8765/index.html?level=2')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        await pg.click('#btnPlay'); await pg.wait_for_timeout(500)
        await pg.evaluate("(()=>{const g=__apo; g.enemies.forEach(e=>{e.update=()=>{}}); g.renderer.shadowMap.enabled=true; g.sun.castShadow=true;})()")
        for x, z, n in [(0, -4, 'a'), (0, 20, 'b'), (0, 46, 'c'), (0, 70, 'd')]:
            await tp(pg, x, z); await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{OUT}_{n}.png')
        print('\n'.join(logs) or 'no errors'); await b.close()
asyncio.run(main())
