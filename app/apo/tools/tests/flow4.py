import asyncio, sys, os
from playwright.async_api import async_playwright
SHOTS = os.environ.get('APO_SHOTS', '/tmp/apo-shots'); os.makedirs(SHOTS, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':915,'height':412})
        logs=[]; pg.on('pageerror', lambda e: logs.append('PAGEERROR: '+str(e)))
        await pg.goto(f'http://localhost:{sys.argv[1] if len(sys.argv)>1 else 8765}/index.html')
        await pg.wait_for_function("!document.getElementById('btnPlay').disabled", timeout=90000)
        await pg.click('#btnPlay'); await pg.wait_for_function("window.__apo && __apo.state === 'play' && document.getElementById('title').classList.contains('hide')", timeout=120000); await pg.wait_for_timeout(400)
        st = "JSON.stringify({z:__apo.hero.pos.z.toFixed(1),y:__apo.hero.pos.y.toFixed(2),hp:Math.round(__apo.hero.hp),alive:__apo.enemies.filter(e=>!e.dead).length,near:__apo.enemies.filter(e=>!e.dead).map(e=>Math.hypot(e.pos.x-__apo.hero.pos.x,e.pos.z-__apo.hero.pos.z)).sort((a,b)=>a-b).slice(0,3).map(d=>d.toFixed(1)).join(','),state:__apo.state,gate:__apo.director.doors.get('gate').open})"
        tp = lambda x,z: f"(()=>{{const h=__apo.hero; const y=__apo.terrain.heightAt({x},{z})+h.y0; h.body.setTranslation({{x:{x},y,z:{z}}},true); h.body.setNextKinematicTranslation({{x:{x},y,z:{z}}});}})()"
        await pg.evaluate(tp(0,15)); await pg.wait_for_timeout(500)
        print('E1 start', await pg.evaluate(st))
        await pg.wait_for_timeout(7000); print('E1 +7s', await pg.evaluate(st))
        await pg.screenshot(path=SHOTS + '/f_e1.png')
        # tir continu vers le haut
        await pg.mouse.move(457, 80); await pg.mouse.down(); await pg.wait_for_timeout(3500); await pg.mouse.up()
        print('E1 shooting', await pg.evaluate(st))
        # explosion d'un baril au plateau pour tester ragdoll sur relief
        await pg.evaluate("(()=>{const g=__apo; const b=g.dest.barrels.find(b=>!b.dead && b.body.translation().z>45 && b.body.translation().z<55); if(b) g.dest.damageBarrel(b,999)})()")
        await pg.wait_for_timeout(500)
        await pg.evaluate("__apo.hero.hp=100; __apo.enemies.forEach(e=>{ if(!e.dead && e.encounter===__apo.director.group('E1')) e.damage(999, new __apo.hero.aimDir.constructor(0,0,1), true) })")
        await pg.wait_for_timeout(1500); print('E1 cleared', await pg.evaluate(st))
        await pg.screenshot(path=SHOTS + '/f_rag.png')
        await pg.evaluate(tp(-2,74.5)); await pg.wait_for_timeout(300)
        await pg.keyboard.press('Space'); await pg.wait_for_timeout(5000)
        print('E2 in cover 5s', await pg.evaluate(st))
        await pg.screenshot(path=SHOTS + '/f_e2.png')
        await pg.evaluate("__apo.hero.hp=100; (()=>{const w=__apo.director.byId.get('E2.wave2'); w.done=true; w.at=__apo.director.t})(); __apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })")
        await pg.wait_for_timeout(800); print('E2 cleared', await pg.evaluate(st), await pg.evaluate("[__apo.director.doors.get('gate').t.toFixed(1), document.getElementById('objective').textContent]"))
        await pg.evaluate("(()=>{const d=__apo.director.doors.get('gate'); d.t=Math.min(d.t,0.5); __apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })})()"); await pg.wait_for_timeout(1500)
        await pg.evaluate("__apo.enemies.forEach(e=>{ if(!e.dead) e.damage(999) })")
        await pg.evaluate(tp(0,113)); await pg.keyboard.down('KeyW')
        try: await pg.wait_for_function("__apo.state==='won'", timeout=20000)
        except Exception: pass
        await pg.keyboard.up('KeyW')
        await pg.wait_for_timeout(400); print('end', await pg.evaluate(st), await pg.evaluate("document.getElementById('endTitle').textContent"))
        print('\n'.join(logs[:6]))
        await b.close()
asyncio.run(main())
