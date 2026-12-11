# Factions : des marcheurs près des pillards du niveau 1 ; les pillards se défendent, les marcheurs les attaquent, un pillard tué lâche son butin.
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False)
        await pg.evaluate("__apo.hero.damage=()=>{}")
        await tp(pg, 0, 60); await pg.wait_for_timeout(1000)
        r0 = await pg.evaluate("__apo.enemies.filter(e=>e.kind==='raider').map(e=>[e.pos.x.toFixed(1),e.pos.z.toFixed(1),e.hp,e.state,e.gun])")
        print('raiders', r0)
        await pg.evaluate("(()=>{const g=__apo, grp=g.director.group('t'); for (const r of g.enemies.filter(e=>e.kind==='raider')) for (let i=0;i<4;i++) g.queueSpawn(['walker', r.pos.x+(i%2?2.5:-2.5), r.pos.z+(i<2?2:-2)], grp); })()")
        n0 = await pg.evaluate("__apo.pickups.length")
        for t in range(4):
            await pg.wait_for_timeout(2500)
            st = await pg.evaluate("JSON.stringify({raiders:__apo.enemies.filter(e=>e.kind==='raider').map(e=>[Math.round(e.hp),e.dead,e.threat?1:0]), walkers:__apo.enemies.filter(e=>e.kind!=='raider'&&!e.dead).length, wdead:__apo.enemies.filter(e=>e.kind!=='raider'&&e.dead).length, preyRaider:__apo.enemies.filter(e=>e.kind!=='raider'&&!e.dead&&e.target&&e.target.kind==='raider').length, pickups:__apo.pickups.length})")
            print(t, st)
            if await pg.evaluate("__apo.enemies.filter(e=>e.kind==='raider').every(e=>e.dead)"): break
        await pg.evaluate("__apo.enemies.filter(e=>e.kind==='raider'&&!e.dead).forEach(e=>e.damage(999, new __apo.hero.pos.constructor(0,0,1)))")
        await pg.wait_for_timeout(4000)
        print('loot', await pg.evaluate(f"__apo.pickups.slice({n0}).map(p=>p.kind)"))
        print('\n'.join(logs) or 'no errors'); await b.close()
asyncio.run(main())
