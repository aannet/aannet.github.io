import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':915,'height':412})
        logs=[]; pg.on('pageerror', lambda e: logs.append('PAGEERROR: '+str(e))); pg.on('console', lambda m: m.type=='error' and logs.append('CONSOLE: '+m.text))
        await pg.add_init_script("window.__apoNoAutoQ = true")
        await pg.goto('http://localhost:8765/index.html?level=2')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(1200)
        st = "JSON.stringify({lvl:__apo.def.id,z:__apo.hero.pos.z.toFixed(1),y:__apo.hero.pos.y.toFixed(2),hp:Math.round(__apo.hero.hp),alive:__apo.enemies.filter(e=>!e.dead).length,state:__apo.state,obj:document.getElementById('objective').textContent,ev:__apo.director.events.filter(e=>e.done).map(e=>e.id).join(',')})"
        tp = lambda x,z: f"(()=>{{const h=__apo.hero; const y=__apo.terrain.heightAt({x},{z})+h.y0; h.body.setTranslation({{x:{x},y,z:{z}}},true); h.body.setNextKinematicTranslation({{x:{x},y,z:{z}}});}})()"
        print('start', await pg.evaluate(st))
        await pg.screenshot(path='shots/l2_start.png')
        await pg.evaluate(tp(0,14)); await pg.wait_for_timeout(2500); print('E1', await pg.evaluate(st))
        await pg.screenshot(path='shots/l2_e1.png')
        await pg.evaluate("__apo.hero.hp=100; __apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })")
        await pg.evaluate(tp(0,48)); await pg.wait_for_timeout(2500); print('E2', await pg.evaluate(st))
        await pg.screenshot(path='shots/l2_e2.png')
        await pg.evaluate("__apo.hero.hp=100; __apo.director.fire('E2.wave2'); __apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })")
        await pg.wait_for_timeout(1500); await pg.evaluate("__apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })") # apparitions étalées : la vague arrive en plusieurs frames
        await pg.wait_for_timeout(800); print('cleared', await pg.evaluate(st))
        await pg.evaluate(tp(0,80)); await pg.keyboard.down('KeyW')
        try: await pg.wait_for_function("__apo.state==='won'", timeout=20000)
        except Exception: pass
        await pg.keyboard.up('KeyW'); await pg.wait_for_timeout(300)
        print('end', await pg.evaluate(st), await pg.evaluate("document.getElementById('endTitle').textContent"))
        await pg.screenshot(path='shots/l2_end.png')
        # retour au niveau 1 sans recharger la page (chargement / déchargement)
        r = await pg.evaluate("""(async()=>{const m=await Promise.resolve(); const g=__apo; const before=g.renderer.info.memory.textures; return before})()""")
        print('\n'.join(logs[:8]) or 'no page errors')
        await b.close()
asyncio.run(main())
