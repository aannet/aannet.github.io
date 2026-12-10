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
        await pg.wait_for_timeout(800)
        r = await pg.evaluate("""(()=>{const g=__apo; const L1=g.def; const out=[];
          const seq = window.__L2 ? [L1, __L2, L1, __L2, L1, L1] : [undefined, undefined, undefined, undefined, undefined, undefined];
          for (const d of seq) { const t=performance.now(); g.start(d); const dt=Math.round(performance.now()-t);
            for (const e of g.enemies) e.damage(999); for (let i=0;i<10;i++) g.frame(0.05); g.render(); const m=g.renderer.info.memory; out.push([g.def ? g.def.id : 'l1', dt, m.textures, m.geometries]); }
          return out;})()""")
        print(r); print('\n'.join(logs[:4]) or 'no page errors')
        await b.close()
asyncio.run(main())
