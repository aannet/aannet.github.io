# v0.37.0 (D-52) : échantillons chargés, ambiance en boucle, limite de voix des zombies, pas du héros, signal d'objectif,
# repli procédural pour une clé sans fichier.
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

async def gwait(pg, s):
    t0 = await pg.evaluate("__apo.time")
    await pg.wait_for_function(f"__apo.time > {t0 + s}", timeout=180000)

async def main():
    async with async_playwright() as p:
        b, pg, logs = await boot(p, freeze=False)
        ev = lambda js: pg.evaluate(js)
        await pg.wait_for_function("__apo.sfxLoaded !== undefined", timeout=60000)
        n = await ev("__apo.sfxLoaded")
        amb = await ev("!!__apo.audio.amb")
        await ev("""(()=>{const A=__apo, au=A.audio; window.P=[]; const p0=au.play.bind(au); au.play=(k,o)=>{ P.push(k); return p0(k,o); };
          A.director.update=()=>{}; A.horde.on=false; A.hero.damage=()=>{};})()""")
        # limite de voix : 10 grognements d'un coup, 6 au plus en même temps
        voices = await ev("(()=>{const au=__apo.audio; for(let i=0;i<10;i++) au.play('zombie',{bus:'voice', gap:0}); return au.voices;})()")
        # pas du héros : 2 s de marche
        await pg.keyboard.down('KeyW'); await gwait(pg, 2.0); await pg.keyboard.up('KeyW')
        steps = await ev("P.filter(k=>k==='step_walk').length")
        # signal d'objectif et rechargement
        await ev("__apo.director._run({do:[{objective:'Test du son'}]})")
        st = await ev("P.includes('stinger')")
        rel = await ev("!!__apo.audio.play('reload')")
        fb = await ev("__apo.audio.play('inconnu')")  # clé absente : false, le code appelant joue le son procédural
        print('échantillons', n, '| ambiance', amb, '| voix', voices, '| pas', steps, '| signal objectif', st, '| rechargement', rel, '| repli', fb)
        ok = n >= 20 and amb and voices <= 6 and steps >= 2 and st and rel and fb is False
        errs = [l for l in logs if 'PAGEERROR' in l]
        print('erreurs', errs or 'no errors')
        print('SON', 'OK' if ok and not errs else 'KO')
        await b.close()
        if not ok or errs: sys.exit(1)
asyncio.run(main())
