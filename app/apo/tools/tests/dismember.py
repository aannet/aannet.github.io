# Démembrement : membres détachés à la main sur des marcheurs figés, puis par des tirs (salves et tête), et par une explosion.
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=True)
        await pg.evaluate("__apo.director.update=()=>{}")
        await tp(pg, 0, 60); await pg.wait_for_timeout(800)
        await pg.evaluate("(()=>{const g=__apo, grp=g.director.group('d'); for (let i=0;i<6;i++) g.spawn(['walker', -5+i*2, 64.5, i%2], grp, false); g.enemies.filter(e=>e.encounter===grp).forEach(e=>{e.update=function(dt){ if(this.dead) return this.updateDead(dt); this.move(0,0); this.faceTo(3.14,dt,10)}}); })()")
        await pg.wait_for_timeout(1200)
        await pg.evaluate("(()=>{const g=__apo, W=g.enemies.filter(e=>e.encounter===g.director.group('d')); const D=new g.hero.pos.constructor(0,0,1); g.dismember.detach(W[0],'armL',D,1); g.dismember.detach(W[1],'armR',D,1); g.dismember.detach(W[1],'armL',D,1); g.dismember.detach(W[2],'head',D,1); g.dismember.detach(W[3],'legL',D,1); })()")
        await pg.wait_for_timeout(400)
        await pg.evaluate("""(()=>{const A=__apo; A._camera=()=>{}; for (const id of ['ui','touch']) { const e=document.getElementById(id); if(e) e.style.display='none'; }
          const H=(x,z)=>A.terrain.heightAt(x,z); A.hero.char.root.visible=false; A.camera.fov=55; A.camera.updateProjectionMatrix(); A.camera.position.set(-1,H(0,67.5)+1.5,67.8); A.camera.lookAt(-1.5,H(0,64)+0.8,64.5); })()""")
        await pg.wait_for_timeout(1500); await pg.screenshot(path=SHOTS + '/dm_manual.png')
        print('limbs', await pg.evaluate("__apo.dismember.list.length"), await pg.evaluate("__apo.enemies.filter(e=>e.encounter===__apo.director.group('d')).map(e=>[e.pos.x.toFixed(1),e.pos.z.toFixed(1)])"))
        # tirs : salve sur le bras de W[4], tir dans la tête qui achève W[5]
        r = await pg.evaluate("""(()=>{const g=__apo, W=g.enemies.filter(e=>e.encounter===g.director.group('d')); const V=g.hero.pos.constructor, D=new V(0,0,1), N=new V(0,0,-1); let n0=g.dismember.list.length;
          for (let k=0;k<20 && !W[4].dead;k++){ const p=W[4].char.bones.lowerarm_r.getWorldPosition(new V()); g.time+=0.2; g.hitEnemy(W[4], p, N, D, 12, {power:1, splash:2}); }
          for (let k=0;k<40 && !W[5].dead;k++){ const p=W[5].char.bones.Head.getWorldPosition(new V()); p.y+=0.08; g.time+=0.2; g.hitEnemy(W[5], p, N, D, 25, {power:0}); }
          return [g.dismember.list.length-n0, W[4].dead, [...(W[4].cut||[])], W[5].dead, [...(W[5].cut||[])]]})()""")
        print('tirs', r)
        await pg.wait_for_timeout(2500); await pg.screenshot(path=SHOTS + '/dm_shots.png')
        # explosion : baril
        r = await pg.evaluate("(()=>{const g=__apo; const V=g.hero.pos.constructor; for (let i=0;i<5;i++) g.spawn(['walker', -2+i, 72, 0], g.director.group('x'), false); return g.enemies.length})()")
        await pg.wait_for_timeout(800)
        r = await pg.evaluate("(()=>{const g=__apo; const W=g.enemies.filter(e=>e.encounter===g.director.group('x')); const n0=g.dismember.list.length; W.forEach(e=>e.damage(999, new g.hero.pos.constructor(0,0,1), true)); return [g.dismember.list.length-n0, W.map(e=>[...(e.cut||[])].join('+'))]})()")
        print('explosion', r)
        await pg.wait_for_timeout(3000); print('après', await pg.evaluate("__apo.dismember.list.length"))
        print('\n'.join(logs) or 'no errors'); await b.close()
asyncio.run(main())
