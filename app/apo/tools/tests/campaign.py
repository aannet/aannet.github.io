# Campagne : gagner l1 → « Niveau suivant » → l2 jouable → gagner → progression gardée au rechargement
import asyncio
from playwright.async_api import async_playwright
ST = "JSON.stringify({lvl:__apo.def?.id, state:__apo.state, z:__apo.hero ? +__apo.hero.pos.z.toFixed(1) : null, next:document.getElementById('btnNext').style.display, title:document.getElementById('endTitle').textContent, levels:[...document.querySelectorAll('#levels button')].map(b=>b.textContent+(b.disabled?' (fermé)':'')+(b.classList.contains('sel')?' *':'')), prog:localStorage.getItem('apo.progress'), alive:(__apo.enemies||[]).filter(e=>!e.dead).length})"
WIN = "(()=>{const g=__apo; g.enemies.forEach(e=>{ if(!e.dead) e.damage(999) }); g.win(); })()"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx = await b.new_context(viewport={'width':915,'height':412}); pg = await ctx.new_page(); logs=[]
        pg.on('pageerror', lambda e: logs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html')
        await pg.evaluate("localStorage.removeItem('apo.progress')"); await pg.reload()
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        print('menu', await pg.evaluate(ST))
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(600)
        await pg.evaluate(WIN); await pg.wait_for_timeout(400)
        print('l1 won', await pg.evaluate(ST))
        await pg.click('#btnNext'); await pg.wait_for_timeout(1500)
        print('l2 start', await pg.evaluate(ST))
        await pg.keyboard.down('KeyW'); await pg.wait_for_timeout(1500); await pg.keyboard.up('KeyW')
        print('l2 move', await pg.evaluate(ST))
        await pg.evaluate(WIN); await pg.wait_for_timeout(400)
        print('l2 won', await pg.evaluate(ST))
        await pg.click('#btnRestart'); await pg.wait_for_timeout(1200)
        print('l2 restart', await pg.evaluate(ST))
        await pg.reload(); await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        print('reload', await pg.evaluate(ST))
        await pg.click('#levels button:first-child'); await pg.wait_for_timeout(800)
        print('choose l1 (accueil sans construction)', await pg.evaluate(ST))
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000)
        print('play l1', await pg.evaluate(ST))
        print('\n'.join(logs) or 'no page errors'); await b.close()
asyncio.run(main())
