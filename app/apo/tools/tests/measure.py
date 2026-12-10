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
        await pg.wait_for_timeout(1500)
        r = await pg.evaluate("""(()=>{const g=__apo; const out=[]; for(let i=0;i<5;i++){const t=performance.now(); g.start(); const dt=Math.round(performance.now()-t); g.render(); const m=g.renderer.info.memory; out.push([dt, m.textures, m.geometries]);}
          const inf=g.renderer.info; return {runs:out, calls:inf.render.calls, tris:inf.render.triangles, programs:(inf.programs||[]).length}})()""")
        print(r); print('\n'.join(logs[:5]))
        await b.close()
asyncio.run(main())
