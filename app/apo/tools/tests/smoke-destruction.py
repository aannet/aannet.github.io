import asyncio, sys
from playwright.async_api import async_playwright
PORT = 8765
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':915,'height':412})
        logs=[]; pg.on('pageerror', lambda e: logs.append('PAGEERROR: '+str(e)))
        await pg.goto(f'http://localhost:{PORT}/index.html')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(400)
        r = await pg.evaluate("""(()=>{const g=__apo, d=g.dest; const V=g.hero.aimDir.constructor;
          const cars=d.covers.filter(c=>c.type==='car'); const c=cars[0];
          for(const ch of c.chunks) d.damageChunk(ch, 999, new V(1,0,0));
          const crate=d.covers.find(c=>c.type==='crate'); for(const ch of crate.chunks.slice(0,4)) d.damageChunk(ch, 999, new V(0,0,1));
          const p=new V(cars[2].x+1, cars[2].baseY+0.5, cars[2].z); g.explode(p);
          const w=g.psx.wrecks[4]; g.explode(new V(w.position.x+1, w.position.y, w.position.z));
          return {crushed:c.chunks.map(x=>x.state).join(','), crateStates:crate.chunks.map(x=>x.state).join(','), debris:d.debris.length, burning:g.burning.length, hops:d.hops.length}})()""")
        print(r)
        await pg.wait_for_timeout(2500)
        print(await pg.evaluate("({debris:__apo.dest.debris.length, hops:__apo.dest.hops.length, bodies:__apo.stats().bodies})"))
        await pg.evaluate("__apo.start()"); await pg.wait_for_timeout(500)
        print('restart ok', await pg.evaluate("__apo.dest.covers.length"))
        print('\n'.join(logs[:5]) or 'no page errors')
        await b.close()
asyncio.run(main())
