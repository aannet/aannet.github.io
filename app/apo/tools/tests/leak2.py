import asyncio, re
from playwright.async_api import async_playwright
INIT = """(()=>{const P=WebGL2RenderingContext.prototype; const c=P.createTexture, d=P.deleteTexture; window.__tex={live:new Map(),n:0};
P.createTexture=function(){const t=c.call(this); __tex.live.set(t,new Error().stack); return t;};
P.deleteTexture=function(t){__tex.live.delete(t); return d.call(this,t);};})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':915,'height':412})
        await pg.add_init_script(INIT)
        await pg.goto('http://localhost:8765/index.html')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        await pg.wait_for_timeout(1000)
        r = await pg.evaluate("""(()=>{const g=__apo; g.render(); const before=new Set(__tex.live.keys());
          g.start(); g.render(); g.start(); g.render();
          const out=[]; for(const [t,s] of __tex.live) if(!before.has(t)) out.push(s); return {nBefore:before.size, nAfter:__tex.live.size, newStacks:out};})()""")
        print('before', r['nBefore'], 'after', r['nAfter'], 'new', len(r['newStacks']))
        src = open('/home/claude/work/archi/apo-copy/game.js').read()
        lines = src.split('\n')
        from collections import Counter
        cnt = Counter()
        for s in r['newStacks']:
            fr = re.findall(r'game\.js:(\d+):(\d+)', s)
            ctx = []
            for ln, col in fr[:8]:
                L = lines[int(ln)-1]; c = int(col)
                ctx.append(L[max(0,c-60):c+40].replace('\n',' '))
            cnt[' || '.join(ctx[3:6])] += 1
        for k,v in cnt.most_common(10): print(v, k[:600]); print('---')
        await b.close()
asyncio.run(main())
