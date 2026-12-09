# APO 0.10.2 : revue d'architecture avant d'ajouter des niveaux

Périmètre : `/home/claude/apo/src` (20 fichiers, 3 597 lignes) et `index.html`, version 0.10.2. Les références `fichier:ligne` renvoient au code 0.10.2 d'origine, sauf mention « maquette ».

## Verdict

- Le moteur (physique, acteurs, destruction, FX, décalques, ragdoll) est sain et générique. Ce qui bloque le multi-niveaux tient en trois fichiers : `game.js` importe `LEVEL` et `FINALE` en dur et contient toute la fin du niveau 1 (textes, portail, vagues, `exitZ`), `level.js` mélange les données, le code propre au niveau 1 et environ 125 lignes génériques (27 %), et le cycle de vie fuit (textures d'os des personnages, `setTimeout` qui survivent à un redémarrage).
- J'ai fait les trois premières étapes de la migration dans une maquette (`/home/claude/work/archi/apo-copy`). Le niveau 1 passe `flow3.py` de bout en bout avec un directeur de script déclaratif et un chargeur générique. Les métriques de scène sont identiques à l'original : 399 colliders, 2 983 cellules de grille bloquées, 112 731 sommets, 92 draw calls, 251 964 triangles. Un niveau 2 de nuit (82 lignes, que des données) se joue jusqu'à la victoire.
- Il y a 166 lignes de code mort certain, surtout dans `kit.js` (−113) et `psxkit.js` (−25).
- Deux bugs ont été trouvés au passage. `physics.js:12-14` fixe le solveur à 6 itérations puis le remet à 4 (le README annonce 6). Chaque redémarrage laisse aussi 16 textures GPU de plus (squelettes jamais libérés, `actors.js:60`).

---

## 0. Méthode et preuves

- Code mort : grep de chaque symbole exporté ou déclaré sur `src/*.js`, puis vérification à la main des branches inatteignables (champs jamais écrits ou jamais lus).
- Maquette : copie de travail `apo-copy/`, servie sur le port 8777, avec l'original servi sur le 8778, et rebuild esbuild (`build-copy.mjs`). Rien n'a été modifié dans `/home/claude/apo` ni dans `aannet.github.io`.
- Tests (scripts dans `/home/claude/work/archi/maquette/tests/`) :
  - `flow3.py` (repointé sur le port) : niveau 1 joué de bout en bout, à chaque étape ;
  - `flow4.py` : flow3 qui attend `state === 'won'` au lieu de marcher 6 s à l'aveugle. flow3 a échoué 1 fois sur 7 sur la maquette (héros à z 115,8 après 6 s), ce qui ressemble au pas fixe plafonné à 4 sous-pas en rendu logiciel. flow4 passe à chaque fois ;
  - `smoke-destruction.py` : voiture écrasée, caisses en débris, deux explosions sur couvert et sur épave, puis redémarrage ;
  - `probe.py` : métriques de scène pour comparer l'original et la maquette ;
  - `switch.py` : enchaîne 6 chargements de niveau et suit `renderer.info.memory` ;
  - `leak2.py` : intercepte `gl.createTexture` pour trouver l'origine des fuites.

---

## 1. Code mort

### 1.1 Mort certain (supprimé dans la maquette, flow3 et smoke au vert)

| Fichier:lignes | Élément | Preuve |
|---|---|---|
| `kit.js:47-98` | `PROFILES`, `clipX`, `extrude`, `weather`, `_v1` (voitures procédurales) | utilisés seulement par `carModel` |
| `kit.js:100-134` | `carModel()` | seul appelant : `kit.carStatic` (`kit.js:230`) |
| `kit.js:228-244` | `carStatic()` du kit | `level.js` appelle `psx.carStatic` (`level.js:277,282,283,289,346,347`) ; `kit.carStatic` n'est pas importé (`level.js:6`) |
| `kit.js:179-184` | `fence()` | aucune importation ni appel ; les clôtures sont des pièces PSX (`run(['metal_fence'…])`) |
| `kit.js:3`, `kit.js:6` | import `vnoise`, `_c`, `_c2` | ne servaient qu'à `weather` et `carModel` |
| `psxkit.js:107-115` | `carPieces().pieces[k].make` | grep `\.make\b` : seule occurrence, la définition (plus d'appel depuis la voiture d'un seul tenant, v0.9.1) |
| `psxkit.js:44-45` | `has()`, `size()` | aucun appel |
| `destruction.js:17` | `this.carMat` | jamais lu |
| `destruction.js:49,52,169,288` | `cover.alive` | écrit, jamais lu |
| `destruction.js:158,173,194,202` | branches `ch.mesh` | `mesh` vaut toujours `null` ou `undefined` (`destruction.js:91,375`, blocs sans champ `mesh`) : vestige des voitures en 3 pièces |
| `destruction.js:365,367,382` | paramètre `ch` de `_hop` | aucun appelant ne le passe (`324,334`) |
| `destruction.js:315,327,337` | `groupsHit` renvoyé par `crumpleCars` | valeur de retour ignorée (`destruction.js:270`) |
| `level.js:354-360` | boucle des roues (`cv.wheels`, `cv.rot`) | `addCover` ne pose jamais `wheels` |
| `level.js:4`, `level.js:5` | imports `G`, `Terrain` | jamais utilisés dans le fichier |
| `level.js:59` | `ambiance.fires` | jamais lu |
| `level.js:365` / `game.js:154` | `fire.light` | toujours `null`, la branche `if (f.light)` ne s'exécute jamais |
| `level.js:234` | commentaire orphelin « garde-corps » | aucun code derrière |
| `game.js:27` | `groundPlane` | `screenToGround` crée son propre plan (`game.js:121`) |
| `game.js:315`, `game.js:2` | `export { RAPIER, G }`, import `RAPIER` | `main.js:4` n'importe que `Game` |
| `game.js:79` | `finale.started` | jamais lu |
| `physics.js:88-92` | `overlapSphere()` | aucun appel |
| `input.js:8,133` | `coverTap` | plus de bouton Couvert depuis v0.3.1 |
| `hud.js:13` | `onRestart` | jamais lu |
| `fx.js:170` | `_m`, `_v`, `_q`, `_s`, `_up` | seuls `_c` et `_w` servent |
| `config.js:17` | `HERO.reloadTime` | la recharge lit `this.W.reloadTime` (`actors.js:247`) |
| `proctex.js:108` | `MAT` | cité seulement dans un commentaire (`kit.js:20`) ; le code écrit `mat: 1`, `mat: 4`… en dur |

Bilan maquette : de 3 597 à 3 431 lignes (−166), bundle −1,8 Ko. Diff : `maquette/etape1-code-mort.diff`.

Sur-ingénierie retirée au passage : `psxkit.js:85-103` découpait chaque voiture en 3 `BufferGeometry` (copie triangle par triangle de tous les attributs) uniquement pour calculer 3 boîtes englobantes. La maquette accumule directement les boîtes (−25 lignes, moins de travail au chargement). `psxkit.js:120` recopiait aussi une géométrie déjà fraîche (`g.clone()`).

### 1.2 Probablement mort (à confirmer d'un coup d'œil)

| Fichier:lignes | Élément | Remarque |
|---|---|---|
| `actors.js:71` | `Hero.cover` | jamais relu (vestige v0.3.1) |
| `actors.js:73-74` | `lastAlong`, `Hero.kills`, `hurtT` | écrits, jamais lus (les éliminations sont comptées dans `game.kills`) |
| `destruction.js:48` | `spec.rot` | aucune donnée n'utilise `rot` ; le README (« Couverts alignés sur les axes uniquement ») est périmé depuis `yaw` (v0.5.0) |
| `config.js:23` | `WEAPONS.pistol.damage/fireDelay/range/pellets` | le pistolet tire avec `HERO.fireDelay`, `HERO.damage` et `HERO.range` (`actors.js:288-297`) : deux sources de vérité, voir 2 |
| `game.js:20-21`, `game.js:40-46` | fond, brouillard et lumières par défaut | toujours écrasés par `applyAmbiance` (`game.js:67`) |
| `fx.js:24` | `ParticlePool.mat` | jamais lu |
| exports `paint` (`kit.js:8`), `TEX` (`terrain.js:27`), `CAR_SCALE` (`psxkit.js:6`), `quatY` (`physics.js:98`), `blotches`/`grain` (`proctex.js:8,19`) | exportés pour rien | usage interne seulement |

### 1.3 Bugs et écarts trouvés au passage

1. **Solveur Rapier** : `physics.js:12` fixe `numSolverIterations = 6` (« articulations des ragdolls plus tenues »), puis `physics.js:14` le remet à 4. Mesuré en jeu : 4. Le README annonce 6. À trancher : soit les ragdolls ont été validés à 4 et on supprime la ligne 12, soit on supprime la 14 et on remesure le temps de step.
2. **Fuite GPU à chaque redémarrage** : +16 textures par `start()` (59, 75, 91, 107, 123, 139 sur 6 chargements). L'origine a été trouvée en interceptant `gl.createTexture` : ce sont les `boneTexture` des `SkinnedMesh` (2 par personnage). `Actor.dispose()` (`actors.js:60`) retire le modèle de la scène sans `skeleton.dispose()` ni `material.dispose()`. La fuite existe aussi en cours de partie : chaque zombie mort laisse sa texture d'os. Avec le correctif (5 lignes, maquette `actors.js`), le compteur reste stable entre 43 et 45 textures sur l1, l2, l1, l2, l1, l1.
3. **`setTimeout` hors horloge de jeu** : `actors.js:295,329,335,504`, `destruction.js:247`, `game.js:301`. Après un redémarrage ou un changement de niveau, ils s'exécutent sur des objets d'un monde libéré. `damageBarrel` se protège avec `this.dead`, mais pas `game.js:301` : relancer dans les 1,6 s qui suivent la mort fait apparaître l'écran de fin sur la nouvelle partie.
4. **Textures procédurales régénérées pour rien** : `decorMaterial()` est appelé deux fois par chargement (`level.js:325` pour le portail, `level.js:371` pour le décor), soit 10 canevas 512² dessinés là où 5 suffisent. Ceux du portail ne sont même pas envoyés au GPU tant qu'il n'est pas à l'écran. `coverAtlas()` (`destruction.js:23`) et `TEX.*` (`terrain.js:96`) sont aussi redessinés à chaque chargement. Au premier « Jouer », le niveau est construit deux fois (`main.js:51` pour le décor du menu, `main.js:90`).
5. **Commentaire faux** : `terrain.js:5` dit « aucun Math.random : le terrain est identique à chaque partie », mais `TEX.asphalt/concrete/grass` (`terrain.js:24-45`) utilisent `Math.random`.
6. **Libération de ressources partagées** : `game.js:95` libère la géométrie de bibliothèque des épaves PSX (`psxkit.js:133` partage `p.geo`) et celle de `shotgunParts` (ramassable). Three la renvoie au GPU au chargement suivant, donc rien ne casse, mais les quatre conventions de partage (`userData.own`, `geometry.userData.shared`, `map.userData.psx`, `userData.u`) sont fragiles.
7. **README périmé** : 6 itérations de solveur, `rot: 1`, « voitures en 3 pièces » dans `kit.js` et `psxkit.js`.

---

## 2. Redondances et factorisations

| # | Redondance | Où | Cible | Gain |
|---|---|---|---|---|
| R1 | générateur `rng` (LCG) | `coverTex.js:9`, `proctex.js:5` | `engine/render/canvas.js` | 3 l. |
| R2 | `grain` (3 variantes) | `coverTex.js:21`, `proctex.js:19-21`, `terrain.js:24-26` | `canvas.js` : `grain(x, w, h, r, a, n)` | 5 l. |
| R3 | canevas vers `CanvasTexture` (sRGB, anisotropie 4, repeat) | `terrain.js:16-23`, `proctex.js:33-37`, `coverTex.js:96-104`, `decals.js:50,58` | `canvasTexture(w, h, draw, { repeat })` | 12 l. |
| R4 | construction d'atlas en grille (translate, clip, flipY, rng par tuile) | `coverTex.js:95-105`, `decals.js:49-60` | `atlas(cols, rows, T, drawTile, seed)` | 10 l. |
| R5 | matériau d'atlas par instance (`attribute float aTile` + recadrage `vMapUv`) | `coverTex.js:108-117`, `decals.js:71-74` | `tileMaterial(map, cols, rows, { inset })` | 8 l. |
| R6 | 7 injections `onBeforeCompile`, dont 3 qui recréent la même varying de position monde | `terrain.js:102,154`, `proctex.js:113`, `coverTex.js:110`, `decals.js:71`, `psxkit.js:13`, `assets.js:59` | `patchMaterial(mat, { key, uniforms, vertex, fragment })` + bloc `worldPos` ; `userData.u` posé par le helper (le nettoyage en dépend) | 10 l. et une seule convention |
| R7 | shader des trottoirs | `terrain.js:153-162` | sous-cas de `decorMaterial` (béton, triplanaire) : les trottoirs passent en `aMat = concrete` | 12 l., un shader et une texture béton en moins (il en existe trois : `terrain.js:34`, `proctex.js:39`, tuile `coverTex.js:72`) |
| R8 | `decorMaterial()`, `coverAtlas()` et `TEX` recréés à chaque chargement | `level.js:325,371`, `destruction.js:23`, `terrain.js:96` | cache de session (`Shared`) | 0 l., mais 16 canevas par chargement économisés |
| R9 | hash et bruit : `hash2`, `vnoise`, `smooth` rangés dans `terrain.js`, `hash3` dans `destruction.js:12` | importés par `kit.js` et `level.js` depuis `terrain.js` | `engine/util/noise.js` | dépendances assainies |
| R10 | ombres de contact : tailles par type de couvert recodées, positions copiées en double | `level.js:120-136` ; poubelles en dur `level.js:135` qui doublent `level.js:311-314` | registre d'empreintes rempli par le placement (maquette `levelkit.js` : `foot`, `paintContact`, `contactList`) | −15 l. et plus de dérive possible |
| R11 | mêmes coordonnées saisies 2 ou 3 fois | `FURNITURE` (`level.js:41`) duplique `level.js:296,310-312` ; `OTHER_WRECKS` (`level.js:39`) duplique en littéraux `level.js:277,282-283` | `clear()` dérivé des empreintes, épaves en données (`wrecks: [...]`) | −10 l. |
| R12 | deux chemins d'apparition d'ennemis | `game.js:74-77` (dormants, pillards) et `game.js:106-111` (`_spawnList`) | `game.spawn(spec, group, dormant)` (maquette) | −6 l. |
| R13 | formule de teinte des voitures (usure × brûlure) | `destruction.js:157,158,363` | `_carTint(u)` | 3 l. |
| R14 | repère local vers monde d'un couvert | `destruction.js:51,121,139` | `cover.toWorld(lx, lz)` | 4 l. |
| R15 | boîte tournée vers boîte englobante | `level.js:399-402`, `destruction.js:119-123` | `obbToAabb()` | 4 l. |
| R16 | caractéristiques du pistolet en double | `config.js:16-18` (`HERO.mag/fireDelay/damage/range`) et `config.js:23` | `WEAPONS.pistol` seul ; `fire()` lit `this.W` ; garder `HERO.aimAssistRange` | une source de vérité |
| R17 | quatre conventions de partage dans le nettoyage | `game.js:92-97` | registre de propriété explicite (`scope.own(obj)`), voir 4.7 | lisibilité, fin des libérations à tort |
| R18 | découpe des voitures en géométries pour n'en tirer que des boîtes | `psxkit.js:85-103` | boîtes directes (fait dans la maquette) | −25 l. |
| R19 | numéros de matière en dur (`mat: 1`, `mat: 4`) | `level.js`, `kit.js` | `MAT.concrete`, `MAT.metal` (la constante existe déjà, `proctex.js:108`) | lisibilité |

Gain total en lignes : R1 à R7 et R10 à R18 font environ 130 lignes, en plus des 166 de la partie 1. Le vrai gain est ailleurs : une seule façon de créer une texture, un atlas, un matériau patché ou une libération.

---

## 3. Séparation niveau / moteur

### 3.1 Du niveau 1 dans le moteur

| Fichier:lignes | Ce qui est propre au niveau 1 |
|---|---|
| `game.js:6` | `import { buildLevel, LEVEL, FINALE }` : couplage statique à un seul niveau |
| `game.js:56,67,69-70` | `LEVEL.terrain`, `LEVEL.ambiance`, `LEVEL.start`, `hero.yaw = 0` (progression supposée vers +Z) |
| `game.js:72-77` | modèle de rencontre figé : `idle`, `raiders`, `spawn`, et une seule `wave2` |
| `game.js:84` | objectif « Monte la côte, traverse le parking, trouve la sortie. » |
| `game.js:188` | toast « Des renforts descendent la rampe » |
| `game.js:191-209` | fin de niveau : « dernière rencontre nettoyée → portail en `FINALE.gateTime` » ; coulissement `-k * 6.2` en X ; vagues finales ; textes « Le portail s'ouvre : tiens bon », « Ils descendent la rampe », « Encore eux, par la rampe et le quai », compte à rebours |
| `game.js:212-219` | `openGate()` : « La sortie est ouverte », « Monte la rampe et rejoins le fourgon… » |
| `game.js:173` | victoire `h.pos.z > LEVEL.exitZ` (axe Z codé) |
| `game.js:147` | fumigène d'extraction câblé dans la boucle |
| `game.js:80,113-116,225` | caméra placée derrière en −Z, avance de +2 et +0,6 en Z : un niveau qui progresserait vers X serait filmé de travers |
| `actors.js:451` | `Raider.yaw = Math.PI` : le pillard regarde vers −Z, donc suppose un joueur qui arrive de −Z |
| `actors.js:422,468` | rayons de réveil 8 m et 15 m en dur (à ranger dans `config.js` `WALKER`/`RAIDER`, réglables par rencontre) |
| `actors.js:177-186` | effets des ramassables en dur dans `Hero.update` (acceptable, mais à sortir dans une table) |
| `hud.js:55` | « Tu as quitté la rue » |
| `hud.js:40` | compteur couplé à `e.encounter?.started` |
| `terrain.js:96,111` | les 3 canaux de la carte de matières sont figés (asphalte, béton, herbe) avec leurs échelles : un niveau en terre ou en dallage ne peut pas changer de palette |
| `main.js:51,90` | `game.start()` sans niveau ; pas de progression ni de choix de niveau |
| `destruction.js:209-215` | définitions des accessoires (`box`, `bin`, `cone`, `barrel`, `tire`) dans le moteur (kit, acceptable) |

### 3.2 Du générique enfoui dans `level.js`

| `level.js` lignes | Générique | Destination |
|---|---|---|
| 204-205 | `low()`, `clear()` | `engine/level/placement.js` |
| 236-249 | `put()`, `run()` (pièces PSX le long d'un segment) | `placement.js` |
| 105-109, 115 | `grime()`, `hgrime()` | `engine/level/paint.js` |
| 120-125 | `contact()` (ombre de contact) | `paint.js` + registre d'empreintes |
| 352-363 | couverts, barils, accessoires | chargeur |
| 365-373 | braseros, `psx.build`, fusion, colliders statiques | chargeur |
| 375-392 | ramassables (maillages, matériaux) | `engine/pickups.js` |
| 395-405 | NavGrid construite depuis les colliders, porte étiquetée | chargeur + `navgrid.js` |
| 410-459 | classe `NavGrid` (`openGate` en dur) | `engine/level/navgrid.js`, `openTag(tag)` |
| 209-213, 321-327 | murs de soutènement, portail coulissant | kit `structures` (paramétrés) |

### 3.3 Verdict

La séparation n'existe pas encore : `game.js` est le script du niveau 1 et `level.js` en est la scène, avec la boîte à outils dedans. Le moteur, lui, est découplé (`Destruction`, `Actor`, `FX`, `Ragdolls`, `Terrain` ne connaissent pas le niveau, à l'axe Z près). La migration est donc surtout un déménagement, pas une réécriture. La maquette le montre : dans `game.js`, les références au niveau tombent à `def.*` dans `start(def)`, et il n'y reste aucun texte de jeu (`game.js` maquette : 268 lignes contre 315).

---

## 4. Architecture cible pour N niveaux

### 4.1 Arborescence

```
src/
  main.js                      boot, menus, qualité, boucle ; choix de niveau et progression
  engine/
    config.js  physics.js
    game.js                    monde courant : boucle à pas fixe, caméra, combat ; start(def), unload()
    combat.js                  resolveHit, hitEnemy, explode (sortis de game.js)
    clock.js                   game.after(s, fn) : remplace setTimeout, purgé à chaque déchargement
    shared.js                  ressources de session : GLB, PSXKit, textures procédurales, atlas
    level/
      loader.js                buildLevel(def, ctx) → LevelInstance  (maquette : levelkit.js)
      director.js              script déclaratif : conditions, actions, portes   (maquette : director.js)
      navgrid.js               NavGrid, openTag(tag)                              (maquette : navgrid.js)
      placement.js             put, run, low, clear, wreck, decor, registre d'empreintes
      paint.js                 peinture du sol en coordonnées monde : rect, line, dashes, grime, contact
      terrain.js               heightfield + sol peint, palette de matières par niveau
    render/
      canvas.js                rng, grain, blotches, vignette, canvasTexture, atlas
      materials.js             patchMaterial, decorMaterial (en cache), tileMaterial, terrainMaterial
    util/noise.js              hash2, hash3, vnoise, smooth
  game/                        gameplay générique
    actors.js  ragdoll.js  destruction.js  fx.js  decals.js  pickups.js
    assets.js  hud.js  input.js  audio.js  haptics.js
  kits/
    builder.js                 Builder (fusion, aMat, colliders)
    urban.js                   tree, lamp, bench, dumpster, building, streetRow… + registre KIT
    structures.js              retainingWall, dock, stairs, warehouse, container, slidingGate
    psxkit.js                  pièces PSX, voitures de couvert, épaves
    covers.js                  registre des types de couverts (sandbags, crate, concrete, car), extensible
  levels/
    index.js                   ordre de la campagne
    l1-cote-marceau.js         données + build() pour le décor qui reste du code
    l2-halles-nuit.js          données seules
```

L'IIFE esbuild embarque tous les niveaux. Un niveau pèse quelques Ko (l2 : 82 lignes), donc pas besoin de chargement paresseux. Seuls les assets lourds (GLB) méritent d'être découpés par niveau, et ce sera un problème d'`apo-assets.json` le jour où un niveau apportera ses propres modèles.

### 4.2 Interfaces

```js
// engine/game.js
class Game {
  start(def = this.def)            // décharge le niveau courant puis construit def
  unload()                         // libère tout ce qui appartient au niveau (scope), garde Shared
  spawn([kind, x, z, female], group, dormant = false) → Enemy
  after(seconds, fn) → handle      // horloge de jeu (pas fixe), purgée par unload()
  win() ; onHeroDead()
}

// engine/level/loader.js
buildLevel(def, { scene, phys, dest, terrain, psx, shared }) → {
  root, pickups, fires, doors: { [id]: { mesh, col, slide, rect } }, grid, emitters
}

// contexte passé à def.build(ctx) : le minimum pour du décor procédural
ctx = { b /* Builder */, root, phys, dest, terrain, psx, hAt, gAt, low, clear, foot,
        put(name, x, z, opts), run(names, x0, z0, x1, z1, opts),
        wreck({ model, x, z, yaw, sink, roll, tint }), decor({ k, x, z, yaw, … }) }

// engine/level/director.js
class Director {
  constructor(game, script, doors)
  update(dt)                        // évalue chaque événement non joué, exécute ses actions une fois
  fire(id)                          // déclenche à la main (tests, debug)
  group(id) → { id, members, started }
  events[] / byId / doors           // état lisible par les tests
}

// kits/urban.js : signature unique pour le décor en données
KIT[name] = { make(b, x, y, z, d), foot?: { hl, hw, a } }

// kits/covers.js (étape 9) : Destruction.addCover délègue au registre
COVERS[type] = { build(cover, add, ctx), hp, tile, foot }
```

### 4.3 Format d'un niveau

```js
export default {
  id, name,
  start: { x, z, yaw },                       // yaw de départ (la caméra suit camera.forward)
  camera: { forward: 0 },                     // axe de progression : la caméra se place derrière
  ambiance: { bg, fog: [col, near, far], hemi: [sky, ground, i], sun: { color, intensity, offset, shadow }, exposure,
              lights?: [{ x, z, y, color, intensity, range }] },  // nuit : 2 ou 3 PointLight au maximum
  terrain: {
    x0, x1, z0, z1, res, curb,
    ground: (x, z) => h,                      // ou heightmap: { url | data, scale, offset }
    sidewalks: [{ x0, x1, z0, z1 }],
    palette: ['asphalt', 'concrete', 'grass'],// canaux R, G, B de la carte de matières
    paintMaterials(ctx, P) | materials: [op…],// fonction ou liste d'opérations de paint.js
    paintMarks(ctx, P)     | marks: [op…],
    autoContact: true,                        // ombres de contact tirées des empreintes
  },
  nav: { bounds: [x0, x1, z0, z1], cell: 1, walkable: [[x0, z0, x1, z1]…], blocked: [...] },
  streetRows: [{ side, x, z0, z1, h: [min, var], seed }],
  runs: [[['picket'], x0, z0, x1, z1, { seg, skip, broken, brokenP, seed, step }]],
  wrecks: [{ model, x, z, yaw, sink, roll }],
  decor: [{ k: 'lamp', x, z, dir, walk: true }, { k: 'tree', x, z, clear: 1.6 }],
  covers: [{ type: 'car', model, x, z, yaw }, { type: 'sandbags', x, z, len, yaw }],
  barrels: [[x, z]], props: [[kind, x, z]], pickups: [[kind, x, z]], fires: [[x, z]],
  doors: { gate: { kit: 'slidingGate', x, z, y, hx, hz, h, slide: [dx, dz] } },
  emitters: [{ fx: 'flareSmoke', rate: 22, at: [x, y, z] }],
  script: [ { id, when, do } … ],
  build?(ctx) { … }                           // facultatif : décor procédural propre au niveau
};
```

### 4.4 Script déclaratif (implémenté dans `maquette/src-etape3/director.js`, 75 lignes)

- Conditions, combinables par `all` :
  - `start` ;
  - `zone: { x: [a, b], z: [a, b] }` ou `{ at: [x, z], r }` ;
  - `after: 'id', delay: s` ;
  - `cleared: 'groupe'` (tous les membres morts) ;
  - `doorOpen: 'id'` ;
  - `doorElapsed: ['id', s]` (temps écoulé depuis le début de l'ouverture : les vagues finales du niveau 1 sont calées sur le portail, comme dans l'original).
- Actions :
  - `objective`, `banner`, `toast`, `sfx` ;
  - `spawn: [...]` avec `group` et `dormant` ;
  - `engage: 'groupe'` (marque la rencontre démarrée et réveille ses membres) ;
  - `openDoor: 'id'` avec `time` et `countdown: '… {s} s'` ;
  - `win` ;
  - `call: (game, director) => …` comme échappatoire en code.
- Sucre syntaxique : `encounter({ id, triggerZ, label, idle, raiders, spawn, wave2 })` produit les événements `id.setup`, `id` et `id.wave2`. Les données du niveau 1 gardent leur forme actuelle.

À ajouter quand le besoin se présente : `zone` en polygone, `count: { group, alive: '<=', n }`, `timer` global, `checkpoint` (sauvegarde M3), `music`. Le format de données ne change pas.

### 4.5 Niveau 1 réécrit (extrait de `maquette/src-etape3/levels/l1.js`)

```js
const LEVEL1 = {
  id: 'l1', name: 'La côte Marceau',
  start: { x: 0.8, z: -4.5 },
  ambiance: { bg: 0xaab0b2, fog: [0xaab0b2, 26, 70], hemi: [0xd6dee6, 0x4a463c, 0.85],
              sun: { color: 0xfff0dc, intensity: 2.8, offset: [-9, 16, -8], shadow: 1.0 }, exposure: 1.0 },
  terrain: { x0: -30, x1: 30, z0: -16, z1: 124, res: 0.5, curb: 0.15, ground, sidewalk: sidewalkAt, sidewalks: SIDEWALKS,
             paintMaterials: (x, P) => { /* inchangé */ }, paintMarks: (x, P) => { /* inchangé */ } },
  covers: [ /* inchangé */ ], barrels: [ … ], props: [ … ], pickups: [ … ], fires: [[-14.5, 50], [11.2, 98.5]],
  doors: { gate: { kit: 'slidingGate', x: 0, z: 102, y: PIT, hx: 3.1, hz: 0.3, h: 2.6, slide: [-6.2, 0] } },
  nav: { bounds: [-19, 19, -16, 116],
         walkable: [[-9.5, -14, 9.5, 58], [-16, 42, 16, 58], [-5, 58, 5, 67], [-12, 67, 12, 100], [-3, 100, 3, 114]],
         blocked: [[-5.6, 58, -5, 67], [5, 58, 5.6, 67]] },
  emitters: [{ fx: 'flareSmoke', rate: 22, at: [-0.6, TOP + 0.35, 117.6] }],
  script: [
    { id: 'intro', when: { start: true }, do: [{ objective: 'Monte la côte, traverse le parking, trouve la sortie.' }] },
    ...encounter({ id: 'E1', triggerZ: 14, label: 'Ils descendent la côte', idle: [ … ], spawn: [ … ] }),
    ...encounter({ id: 'E2', triggerZ: 70, label: 'Pillards sur le quai', raiders: [ … ], spawn: [ … ],
                   wave2: { delay: 15, toast: 'Des renforts descendent la rampe', list: [ … ] } }),
    { id: 'finale', when: { all: [{ after: 'E2.wave2' }, { cleared: 'E2' }] },
      do: [{ banner: 'Le portail s\'ouvre : tiens bon' }, { sfx: 'groan' },
           { openDoor: 'gate', time: 25, countdown: 'Ouverture du portail : {s} s' }] },
    { id: 'finale.w1', when: { doorElapsed: ['gate', 0] },  do: [{ group: 'finale', spawn: [ … ] }, { toast: 'Ils descendent la rampe' }] },
    { id: 'finale.w2', when: { doorElapsed: ['gate', 11] }, do: [{ group: 'finale', spawn: [ … ] }, { toast: 'Encore eux, par la rampe et le quai' }] },
    { id: 'exit', when: { doorOpen: 'gate' }, do: [{ banner: 'La sortie est ouverte' }, { objective: 'Monte la rampe et rejoins le fourgon au fumigène rouge.' }] },
    { id: 'extract', when: { all: [{ after: 'exit' }, { zone: { z: [117, Infinity] } }] }, do: [{ win: true }] },
  ],
  // code propre au niveau : murs de la fosse, quai, escalier, façades, entrepôt, conteneurs, épaves sur la pente
  build({ b, root, psx, hAt, gAt, low, put, run }) { … },
};
```

Dans la maquette, `build()` du niveau 1 fait encore environ 110 lignes : c'est le code d'origine déplacé tel quel pour garantir la parité. Les étapes 6 et 7 le réduisent :

- `COAST_WRECKS`, `OTHER_WRECKS`, les épaves de fin, les clôtures et le mobilier passent en données (`wrecks`, `runs`, `decor`) ;
- `FURNITURE` et les ombres en dur disparaissent au profit des empreintes ;
- murs de soutènement, quai, escalier, entrepôt et conteneurs deviennent des structures paramétrées du kit (`retainingWall`, `dock`, `stairs`, `warehouse`, `container`).

Il restera du code par niveau pour `ground()` et `pitHeight()` (le relief par fonctions) et pour les deux boucles de façades. Ces boucles peuvent passer en `streetRows`, au prix d'un tirage différent (les graines changent) : à décider à l'œil.

### 4.6 Niveau 2 minimal (`maquette/src-etape3/levels/l2.js`, 82 lignes, aucune fonction de construction)

```js
export default {
  id: 'l2', name: 'Les Halles, de nuit',
  start: { x: 0, z: -6 },
  ambiance: { bg: 0x0b1020, fog: [0x0b1020, 12, 46], hemi: [0x40507a, 0x121016, 0.6],
              sun: { color: 0xa8bcff, intensity: 1.1, offset: [-6, 18, 6], shadow: 0.85 }, exposure: 1.2 },
  terrain: { x0: -24, x1: 24, z0: -12, z1: 92, res: 0.5, curb: 0.15, ground, sidewalk: onWalk, sidewalks: SIDEWALKS,
             autoContact: true, paintMaterials: …, paintMarks: … },     // ground(): 6 lignes de relief
  nav: { bounds: [-13, 13, -12, 92], walkable: [[-8.5, -10, 8.5, 90], [-12, 40, 12, 52]] },
  streetRows: [{ side: -1, x: 9, z0: -12, z1: 40, seed: 101 }, …],
  wrecks: [{ model: 'car3', x: -3.6, z: 6, yaw: -1.4, sink: 0.08 }, …],
  decor: [ …lampadaires tous les 12 m, { k: 'dumpster', x: -7.4, z: 14, yaw: Math.PI / 2, low: 1 }, … ],
  covers: [ …9 couverts… ], barrels: [ … ], props: [ … ], pickups: [ … ], fires: [ … ],
  emitters: [{ fx: 'flareSmoke', rate: 22, at: [0, -0.85, 86] }],
  script: [
    { id: 'intro', when: { start: true }, do: [{ objective: 'Descends vers les Halles et rejoins le fumigène rouge.' }] },
    ...encounter({ id: 'E1', triggerZ: 12, label: 'Ça grouille sur la place', idle: [ … ], spawn: [ … ] }),
    ...encounter({ id: 'E2', triggerZ: 47, label: 'Barrage de pillards', raiders: [ … ], spawn: [ … ],
                   wave2: { delay: 12, toast: 'Ils arrivent dans ton dos', list: [ … ] } }),
    { id: 'clear', when: { all: [{ after: 'E2.wave2' }, { cleared: 'E2' }] }, do: [{ banner: 'La voie est libre' }, { objective: 'Rejoins le fumigène rouge au bout de la rue.' }] },
    { id: 'extract', when: { all: [{ after: 'clear' }, { zone: { z: [84, Infinity] } }] }, do: [{ win: true }] },
  ],
};
```

Joué par `flow-l2.py` avec `?level=2` : objectifs, E1, E2, renforts, « voie libre », victoire à z 84,1, aucune erreur de page. Captures : `shots/l2_e1.png`, `shots/l2_e2.png`. La nuit se résume ici à une ambiance (fond, brouillard, hémisphère, lune). Les vrais lampadaires allumés demandent `ambiance.lights` (2 ou 3 `PointLight` au plus sur S23, ou des halos peints au sol dans `paintMarks`, qui ne coûtent rien) : c'est l'étape 7.

### 4.7 Chargement, déchargement, ressources partagées

- **`Shared`, créé une fois par session** : GLB (personnages, animations), `PSXKit` avec ses matériaux, textures procédurales (`decorMaterial`, atlas des couverts, atlas des décalques, asphalte, béton, herbe, générées de façon paresseuse avec un `rng` à graine), géométries des ramassables, `shotgunParts`, pools FX. Tout objet partagé porte `userData.shared = true`, que le nettoyage ne libère jamais.
- **Portée du niveau (`LevelScope`)** : tout ce que construit `buildLevel` (root, colliders via un nouveau `Physics`, canevas du terrain, matériaux clonés des voitures, personnages) est enregistré par `scope.own(obj)`. `unload()` parcourt le registre au lieu de deviner. Le monde Rapier est recréé à chaque niveau, comme aujourd'hui, ce qui reste la façon la plus simple de tout vider.
- **Personnages** : `Actor.dispose()` libère le squelette et les matériaux (correctif dans la maquette).
- **Temps** : `game.after()` remplace les 6 `setTimeout` ; `unload()` purge la file. `queueMicrotask` (`destruction.js:176`) peut rester : il s'exécute dans la même frame.
- **Menu** : charger le niveau du menu une seule fois, puis faire de « Jouer » une simple réinitialisation des acteurs et du directeur (ou garder le double chargement, qui coûte 150 à 400 ms en rendu logiciel, à mesurer sur S23).
- **Progression** : `LEVELS[i]` ; l'action `win` du dernier événement mène à « Niveau suivant » sur l'écran de fin, et `localStorage['apo.progress']` retient le niveau atteint (M3).

### 4.8 Ce qui reste du code par niveau

1. Le relief : `ground(x, z)` en fonctions pures (10 à 20 lignes), ou une heightmap si un éditeur arrive un jour.
2. La peinture du sol hors cas génériques : marquages particuliers, s'ils ne s'expriment pas avec les opérations de `paint.js`.
3. Un `build(ctx)` facultatif pour un décor vraiment unique (l'entrepôt du niveau 1, tant qu'il n'est pas une structure du kit).
4. `call: (game) => …` dans le script, pour un événement hors catalogue (un boss, par exemple).

---

## 5. Plan de migration

Chaque étape est livrable seule et testée par `flow3.py` (ou `flow4.py`). Les étapes 1 à 3 existent déjà dans la maquette et peuvent être reportées telles quelles depuis les diffs. Les estimations sont en heures de session de développement, relecture sur S23 comprise.

| # | Étape | Contenu | Test | Effort | Maquette |
|---|---|---|---|---|---|
| 0 | Filet de tests | flow4 (attend `won`), smoke destruction, sonde de métriques, switch (mémoire) dans `tools/` | les 4 scripts au vert sur 0.10.2 | 0,5 h | `maquette/tests/` |
| 1 | Code mort et bugs triviaux | tableau 1.1 ; décider du solveur (4 ou 6) ; `Actor.dispose()` libère squelette et matériaux | flow3, smoke, métriques identiques, switch stable | 1 à 2 h | `etape1-code-mort.diff` (−166 l.) |
| 2 | Directeur de script | `director.js` ; `LEVEL.script` remplace `encounters`, `gate` et `finaleWaves` ; `game.spawn()` ; `game.js` sans texte de jeu ; cales de compatibilité `encounters`, `gateT`, `gateOpen` pour flow3 | flow3 : mêmes compteurs d'ennemis aux 7 points de contrôle que 0.10.2 (19, 19, 18, 3, 9, 8, 0) | 2 à 3 h | `etape2-directeur.diff` |
| 3 | Chargeur générique et niveau en module | `navgrid.js` (`openTag`), `pickups.js`, `levelkit.js` (put, run, wreck, decor, empreintes, portes, nav en données), `levels/l1.js`, `levels/index.js`, `Game.start(def)`, `?level=n` | flow3 et métriques identiques (399 colliders, 2 983 cellules bloquées, 112 731 sommets, 92 draw calls) | 3 à 4 h | `etape3-chargeur-niveaux.diff` |
| 4 | Ressources partagées et cycle de vie | `Shared` (textures en cache, un seul `decorMaterial`), `LevelScope.own()` à la place des heuristiques de `cleanup`, `game.after()` à la place des `setTimeout`, menu chargé une seule fois | switch : textures et géométries stables sur 6 chargements ; flow3 ; mort puis relance immédiate sans écran de fin parasite | 3 à 4 h | correctif squelette seulement |
| 5 | Factorisation rendu et bruit | R1 à R7, R9, R19 : `util/noise.js`, `render/canvas.js`, `render/materials.js` ; trottoirs sur `decorMaterial` ; textures du sol à graine | flow3, captures avant/après aux 4 points de flow3 (écart visuel limité aux trottoirs) | 2 à 3 h | — |
| 6 | Niveau 1 déclaratif | épaves, clôtures et mobilier en données ; empreintes à la place de `FURNITURE` et des ombres en dur (R10, R11) ; `paint.js` (grime, contact) ; structures du kit (mur, quai, escalier, entrepôt, conteneur, portail) | flow3, métriques (colliders et cellules ±0), revue visuelle sur S23 | 3 à 4 h | ombres automatiques et `wreck()` déjà dans `levelkit.js` |
| 7 | Direction et ambiance paramétrables | `camera.forward`, orientation des pillards (vers le héros au réveil, ou `yaw` en donnée), rayons de réveil dans `config.js`, palette du terrain, `ambiance.lights`, titre de fin par niveau | flow3, flow-l2, fps sur S23 de nuit | 2 à 3 h | — |
| 8 | Campagne | écran de fin « Niveau suivant », `localStorage` de progression, choix de niveau au menu ; flow4 piloté par l'API du directeur (`fire('E2.wave2')`, `doors.get('gate')`), puis retrait des cales flow3 | flow4 l1 puis l2 enchaînés sans recharger la page | 2 à 3 h | `?level=` et registre déjà en place |
| 9 | Registre des couverts (facultatif) | `kits/covers.js` : `addCover` délègue au registre, ce qui ouvre la voie aux brutes et à de nouveaux couverts | smoke destruction | 2 h | — |

Total : environ 20 à 28 h, dont 6 à 9 h déjà dégrossies par la maquette (étapes 1 à 3). L'ordre est le bon : les étapes 1 à 3 cassent le couplage sans rien changer à l'écran (parité mesurée), l'étape 4 rend les chargements répétables, et les étapes 5 à 7 sont le confort qui fait qu'un niveau 3 ne coûte que des données.

Vigilance pendant la migration :

- `flow3.py` lit des champs internes : `__apo.encounters[0]`, `encounters[1].wave2Done`, `gateT`, `gateOpen`, `terrain.heightAt`, `hero.body`, `dest.barrels`. La maquette les garde par des cales (`game.js` maquette, bloc « compat tests »). Ne les retirer qu'à l'étape 8, une fois flow4 en place.
- Ordre de construction : avec les ombres automatiques, le terrain (canevas) doit être peint après le placement du décor. C'est possible parce que les hauteurs sont calculées dans le constructeur de `Terrain` et pas dans `build()`. La maquette le fait déjà.
- `main.js` maquette expose `window.__L2` pour `switch.py` : c'est une cale de test, à remplacer par l'API de campagne à l'étape 8.

---

## Annexe : contenu de `/home/claude/work/archi/`

| Chemin | Contenu |
|---|---|
| `rapport-architecture.md` | ce rapport |
| `apo-copy/` | maquette jouable (étape 3) : `index.html`, `game.js` rebuild, `src/` ; `?level=2` pour le niveau 2 |
| `maquette/src-etape1`, `src-etape2`, `src-etape3` | instantanés des sources après chaque étape |
| `maquette/etape1-code-mort.diff`, `etape2-directeur.diff`, `etape3-chargeur-niveaux.diff`, `total-depuis-0.10.2.diff` | diffs reportables dans `/home/claude/apo/src` |
| `maquette/tests/` | `flow4.py`, `flow-l2.py`, `smoke-destruction.py`, `switch.py`, `leak2.py`, `measure.py`, `probe.py`, `build-copy.mjs` |
| `shots/` | captures de flow3 et du niveau 2 |

Résultats des tests sur la maquette (étape 3) :

- flow3 et flow4 au vert sur le niveau 1 ; compteurs d'ennemis identiques à 0.10.2 à chaque point de contrôle.
- Métriques de scène du niveau 1 identiques à l'original.
- smoke-destruction sans erreur.
- flow-l2 jusqu'à la victoire.
- switch : 43 à 45 textures stables, contre +16 par chargement sur 0.10.2.

Sources : maquette 3 670 lignes, dont 82 pour le niveau 2. Moteur et niveau 1 : 3 588 lignes contre 3 597 à l'origine, avec en plus le directeur, le chargeur, `navgrid.js` et `pickups.js`.
