# L'escalier du niveau 3 se monte à pied (contrôleur du héros) ; captures de l'escalier
import asyncio, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, url='index.html?level=3')
        await pg.evaluate("__apo.director.update=()=>{}")
        await tp(pg, 0, 172); await pg.wait_for_timeout(800)
        await pg.keyboard.down('KeyW')
        for i in range(90):  # temps réel : le jeu headless avance lentement
            await pg.wait_for_timeout(1000)
            z, y = await pg.evaluate("[__apo.hero.pos.z, __apo.hero.pos.y]")
            if z > 200: break
        await pg.keyboard.up('KeyW')
        print('montée', round(z, 1), round(y, 2), 'sol plateau', await pg.evaluate("__apo.terrain.groundAt(0,200).toFixed(2)"))
        await tp(pg, 0, 176); await pg.wait_for_timeout(1500); await pg.screenshot(path=SHOTS + '/st_game.png')
        await pg.evaluate("""(()=>{const A=__apo; A._camera=()=>{}; for (const id of ['ui','touch']) { const e=document.getElementById(id); if(e) e.style.display='none'; } })()""")
        for name, c, t in [('bas', (5, 1.8, 168), (-1, 4, 196)), ('haut', (-6, 2.2, 202), (3, 0, 176))]:
            await pg.evaluate(f"""(()=>{{const A=__apo, H=(x,z)=>A.terrain.heightAt(x,z); A.camera.fov=62; A.camera.updateProjectionMatrix();
              A.camera.position.set({c[0]},H({c[0]},{c[2]})+{c[1]},{c[2]}); A.camera.lookAt({t[0]},H({t[0]},{t[2]})+{t[1]},{t[2]});
              A.camTarget.set({t[0]},H({t[0]},{t[2]}),{t[2]}); const so=A.sunOffset; A.sun.position.set({t[0]}+so[0],H({t[0]},{t[2]})+so[1],{t[2]}+so[2]); A.sun.target.position.copy(A.camTarget); }})()""")
            await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{SHOTS}/st_{name}.png')
        print('\n'.join(logs) or 'no errors'); await b.close()
asyncio.run(main())
