# Parcours du niveau 3 « La Traversée » : chaque zone, ses rencontres, la grille, le parvis, l'évacuation.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':915,'height':412})
        logs=[]; pg.on('pageerror', lambda e: logs.append('PAGEERROR: '+str(e))); pg.on('console', lambda m: m.type in ('error','warning') and logs.append('CONSOLE: '+m.text))
        await pg.add_init_script("window.__apoNoAutoQ = true")
        await pg.goto('http://localhost:8765/index.html?level=3')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=120000)
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(1500)
        st = "JSON.stringify({lvl:__apo.def.id,z:__apo.hero.pos.z.toFixed(1),hp:Math.round(__apo.hero.hp),alive:__apo.enemies.filter(e=>!e.dead).length,q:__apo.spawnQ.length,state:__apo.state,ev:__apo.director.events.filter(e=>e.done).map(e=>e.id).join(',')})"
        tp = lambda x,z: f"(()=>{{const h=__apo.hero; const y=__apo.terrain.heightAt({x},{z})+h.y0; h.body.setTranslation({{x:{x},y,z:{z}}},true); h.body.setNextKinematicTranslation({{x:{x},y,z:{z}}});}})()"
        kill = "__apo.hero.hp=100; __apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })"
        god = "__apo.hero.damage=()=>{}"
        await pg.evaluate(god)
        print('start', await pg.evaluate(st)); await pg.screenshot(path='shots/l3_start.png')
        for (z, name, fire) in [(30, 'E1', None), (106, 'E2', 'E2.wave2'), (216, 'E3', None), (302, 'E4', 'E4.wave2'), (396, 'F', 'F.w1')]:
            await pg.evaluate(tp(0, z)); await pg.wait_for_timeout(3000)
            print(name, await pg.evaluate(st)); await pg.screenshot(path=f'shots/l3_{name}.png')
            if name == 'E3': await pg.evaluate("(()=>{const d=__apo.director.doors.get('gate'); d.t=Math.min(d.t,0.5)})()")
            if fire: await pg.evaluate(f"__apo.director.fire('{fire}')")
            if name == 'F': await pg.wait_for_timeout(500); await pg.evaluate("__apo.director.fire('F.w2')")
            for _ in range(8):
                await pg.wait_for_timeout(1200); await pg.evaluate(kill)
                if await pg.evaluate("__apo.spawnQ.length===0 && __apo.enemies.every(e=>e.dead)"): break
            await pg.wait_for_timeout(1500); print(name+' ok', await pg.evaluate(st))
        await pg.evaluate(tp(0, 428)); await pg.keyboard.down('KeyW')
        try: await pg.wait_for_function("__apo.state==='won'", timeout=30000)
        except Exception: pass
        await pg.keyboard.up('KeyW'); await pg.wait_for_timeout(300)
        print('end', await pg.evaluate(st), await pg.evaluate("document.getElementById('endTitle').textContent"))
        print('\n'.join(logs[:12]) or 'no page errors')
        await b.close()
asyncio.run(main())
