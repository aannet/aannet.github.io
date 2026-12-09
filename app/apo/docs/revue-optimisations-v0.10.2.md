# APO v0.10.2 : pistes d'optimisation de performance

Mesures du 9 décembre 2026 sur une copie de `/home/claude/apo` (aucun fichier source modifié). Chromium headless + SwiftShader, viewport 915×412. Les fps absolus ne veulent rien dire en rendu logiciel. Les chiffres retenus sont des grandeurs relatives : draw calls, triangles, uploads GPU par frame, temps JS par sous-système, allocations. Les temps JS sont pris sur un CPU desktop x86. Sur S23, compter 2 à 4 fois plus lent pour le JS.

Scripts de mesure rejouables : `/home/claude/work/perf/scripts/` (`passes*.py`, `prof.py`, `alloc*.py`, `horde_render.py`, `combined.py`, `hudlayout.py`, `loadgl.py`, `cpuprof.py`, `ccab.py`, `fingers.py`, `shot_*.py`). Les variantes sont appliquées par patch au runtime (`variants.js`), sans rebuild. Seule exception : `apo-dev/` contient un bundle non minifié utilisé pour attribuer les allocations.

## 1. État des lieux mesuré

| Grandeur | Valeur | Source |
|---|---|---|
| Draw calls par frame (moyenne sur 6 positions du niveau) | 96 (principale 53 + ombre 44) | `passes2.py` |
| Triangles par frame | 253 k (principale 164 k + ombre 89 k), quasi constant d'un bout à l'autre du niveau | `passes2.py` |
| Objets avec `frustumCulled = false` | 43, soit 71 k triangles dessinés en permanence, dans les deux passes | `census.py` |
| Terrain | un seul mesh de 67 200 triangles, toujours dessiné en entier | `census.py` |
| Murs et clôtures PSX | 21 InstancedMesh (7 400 tris au total), 42 draw calls à chaque frame (21 par passe) | `drawbreak.py` |
| Personnages | 2 SkinnedMesh par perso (corps + yeux), 2 `Skeleton` par perso, 5,7 k tris par perso | `horde_render.py` |
| Horde de 54 persos (30 marcheurs ajoutés au parking) | 247 draws, 832 k tris, 112 uploads de texture d'os par frame (700 Ko/frame), 952 appels `uniform*` | `horde_render.py` |
| Uploads de buffers par frame | ~100 Ko (instanceMatrix des couverts réécrite à chaque frame, buffers de particules envoyés en entier) | `uploads.py` |
| Logique JS par frame, 30 marcheurs en chasse + tir continu | 3,8 ms, dont character controller 1,2 ms, mixer 1,05 ms, physique 0,67 ms | `prof.py` |
| Allocations JS par frame | 150 Ko (idle) → 266 Ko (30 marcheurs) → 366 Ko (avec tir), soit 9 à 22 Mo/s de pression GC | `alloc.py` |
| HUD | 1 layout complet forcé par frame : 0,27 à 0,68 ms sur desktop | `hudlayout.py` |
| Programmes shader | 27 (dont 16 utilisés par la passe principale) | `progs.py` |
| VRAM textures (niveau 0, hors mips) | 26,5 Mo au menu ; 9,4 Mo de textures sont regénérés et ré-uploadés au clic sur Jouer | `loadgl.py` |
| Clic Jouer | `game.start()` reconstruit tout le niveau une deuxième fois : 285 ms sur desktop, ~1 s estimé sur S23 | `loadgl.py` |
| Téléchargement | `game.js` 5,1 Mo (1,86 Mo gzip), dont 4,1 Mo de wasm Rapier en base64 ; `apo-assets.json` 2,6 Mo (1,31 Mo gzip) | `assets-test/` |

Pas de problème mesuré sur ces points, inutile d'y toucher :
- Overdraw des particules : 830 particules après deux explosions et dix gerbes couvrent 0,17 écran. Décalques : 0,10 écran.
- NavGrid BFS : 0,026 ms par calcul, toutes les 0,3 s.
- `matrixAutoUpdate = false` sur le décor statique : 0,356 → 0,368 ms, aucun gain. Ce sont les 2 470 os qui coûtent dans `updateMatrixWorld`.
- Tone mapping ACES : dans le bruit de mesure.

## 2. Top 10 gain/effort

| # | Piste | Gain mesuré | Effort | Risque visuel | Priorité |
|---|---|---|---|---|---|
| 1 | HUD : n'écrire le DOM que si la valeur change | Layouts par frame : 1,00 → 0,07 (−0,27 à −0,68 ms desktop) | 30 min | nul | P1 |
| 2 | Culling des SkinnedMesh + yeux sur le squelette du corps + mixer réduit hors écran | Positions types : −27 % de tris. Horde : draws 247→162, uploads d'os 112→43 (700→272 Ko/frame), uniforms 952→478 | 2 h | nul (ragdoll à gérer) | P1 |
| 3 | Patchs Rapier (`castClosure`, `mapNewSoftBodies`, `translation(cible)`) | Allocations 409→205 Ko/frame ; `phys.step` 0,33→0,17 ms ; character controller −13 % | 1 h | nul | P1 |
| 4 | Jouer sans reconstruire le niveau + `decorMaterial` partagé + textures procédurales mémorisées | −285 ms desktop au tap (≈ −1 s S23) ; 5 textures 512² en moins | 1-2 h | nul | P1 |
| 5 | Tranches statiques de 16 m (terrain, décor fusionné, PSX) avec sphères englobantes correctes | Principale −28 % de tris, total −23 % ; PSNR 52-54 dB par rapport à la base | 3 h | nul | P1 |
| 6 | Terrain décimé par meshoptimizer (erreur 5 mm) | 67 200 → 19 098 tris (−48 k tris par frame dans la passe principale) | 1-2 h | quasi nul | P1 |
| 7 | Pistes des doigts retirées des clips zombies | Mixer −48 % (0,56 → 0,29 ms pour 40 zombies) | 30 min | très faible | P1 si hordes |
| 8 | Uploads partiels (couverts, particules, décalques) | ~100 Ko/frame → ~10 Ko attendus | 1 h | nul | P2 |
| 9 | LOD zombie (meshopt 0,35, 2 k tris) + proxy d'ombre basse définition | Plan serré de 8 persos : 338 k → 222 k tris (−34 %), PSNR 34 dB, différence invisible à ~80 px de haut | ½ j | très faible | P2 |
| 10 | Murs/clôtures PSX fusionnés en 2 meshes via `DataArrayTexture` | 42 draws/frame → ~4 | ½-1 j | nul | P2 |

Voir la section 4 pour le reste (nuit, ombres bakées, résolution dynamique, chargement).

## 3. Détail par domaine

### 3.1 Draw calls et triangles

**Culling inexistant sur le statique** (P1). `psxkit.js:67`, `destruction.js:25,28`, `decals.js:76` posent `frustumCulled = false`. Le décor fusionné (`level.js:371`) et le terrain (`terrain.js:81`) sont un mesh unique chacun, dont la sphère englobante couvre tout le niveau. Résultat : principale ≈ 164 k tris quelle que soit la position. Découpe en tranches de 16 m le long de Z (index propre à chaque tranche, attributs partagés, sphère calculée sur les sommets de la tranche) :

| Variante (cumulative, moyenne sur 6 positions) | Draws total | Tris total | Tris principale | Tris ombre |
|---|---|---|---|---|
| base | 96 | 252 984 | 163 679 | 89 305 |
| + terrain décimé 5 mm | 96 | 204 882 | 115 577 | 89 305 |
| + tranches statiques 16 m | 95 | 166 434 | 89 466 | 76 967 |
| + SkinnedMesh cullés | 77 | 97 992 | 49 460 | 48 532 |
| + décor statique sans castShadow (si baké) | 50 | 80 462 | 49 460 | 31 002 |
| + caméra d'ombre 22 m au lieu de 32 m | 48 | 76 314 | 49 460 | 26 854 |

Piège rencontré : `BufferGeometry.computeBoundingSphere()` parcourt tout l'attribut position, pas le sous-ensemble indexé. Une première version de la découpe donnait −4 % de tris au lieu de −28 %. La sphère doit être calculée sur les sommets de la tranche (extrait 4).

**Terrain** (P1). 0,5 m de résolution partout, y compris sur les grandes surfaces planes (chaussée, parking). Avec meshoptimizer `simplify` et `LockBorder` : 19 098 tris à 5 mm d'erreur max, 11 164 à 1 cm. Garder 5 mm : `heightAt()` reste à moins de 5 mm du maillage, et les décalques sont soulevés de 12 mm. Captures avant/après : PSNR 54,3 et 52,1 dB, 0,002 % de pixels qui diffèrent de plus de 24/255. Le module `meshopt_simplifier.js` pèse 20 Ko gzip. On peut aussi précalculer l'index hors ligne (19 098×3 en Uint16 = 115 Ko), le terrain étant déterministe.

**Murs et clôtures PSX** (P2). 21 InstancedMesh pour 7 400 tris : on paie le coût du draw call, pas celui des triangles. 8 textures entre 128² et 256×390, avec des UV qui sortent de [0,1] (répétition), donc un atlas classique casse le tiling. Solution : redimensionner les 8 textures en 256², les empiler dans une `DataArrayTexture`, pré-transformer les instances dans une géométrie statique avec un attribut `aLayer`, et échantillonner avec `texture(uArr, vec3(uv, aLayer))`. Prévoir deux meshes, opaque et alphaTest (palissades), pour ne pas imposer de `discard` à tout le reste. Gain : 42 draws → 2 par passe (4 à 6 avec les tranches).

**Voitures**. Une voiture = 1 mesh (1 matériau). 10 couverts + 10 épaves = 20 draws en principale, jusqu'à 20 en ombre. Les 10 textures font 512² avec des UV dans [0,1], donc atlasables. Un `BatchedMesh` avec atlas réduirait à 1 draw par passe, mais l'écrasement (`_crush`, `_dent`) modifie les sommets voiture par voiture : il faudrait sortir la voiture du batch au premier dégât. Gain ~35 draws pour ~1 jour de travail. P3.

**Yeux** (P1, voir 3.3). 1 draw par perso pour un `MeshBasicMaterial` de quelques triangles. On peut les fusionner dans le corps (attribut `aEye` lu par le shader de vêtements) : −1 draw et −1 squelette par perso.

### 3.2 Ombres

Shadow map 1024² sur 32 m suivant la caméra (`game.js:43-44`). Tout porte `castShadow` (`psxkit.js:67,111,120,133`, `level.js:326,372`, `assets.js:134`). La passe d'ombre pèse 44 draws et 89 k tris, soit 35 % des triangles de la frame.

- **Tranches + culling des persos** : la passe d'ombre passe à 38 draws / 48 k tris sans aucun changement visuel. Three cull les casters contre la caméra d'ombre dès que `frustumCulled = true`.
- **Ombres statiques bakées** (P3, P1 si nuit avec plusieurs ombres). Le décor statique (bâtiments, murs, clôtures, épaves) projette sur le sol une ombre fixe. Au chargement, rendre une fois une carte de profondeur du soleil sur tout le niveau avec les seuls casters statiques. Projeter ensuite un masque d'ombre vue de dessus à 8 px/m, comme `paintMarks`, et le multiplier dans le shader terrain (texture R8 de 480×1120). Ne garder ensuite `castShadow` que pour persos, couverts, accessoires et barils. Gain mesuré sur la passe d'ombre : 42 → 10 draws, 48 k → 31 k tris. Perte : un perso qui entre dans l'ombre d'un bâtiment ne s'assombrit plus. Correction : lire le masque baké sous ses pieds côté CPU et passer un uniform `uShade` au shader de vêtements (une sonde de lumière à 1 texel). Coût : 1 à 2 jours.
- **Caméra d'ombre resserrée** : 32 → 22 m retire encore 4 k tris. À 1024², le texel passe de 3,1 à 2,1 cm. Vérifier qu'aucune ombre ne se coupe en bord d'écran en mode portrait, où le champ visible est plus profond.
- **Proxy d'ombre des persos** : un SkinnedMesh LOD (2 k tris) qui partage le squelette, sur le layer 1. La caméra d'ombre active les layers 0 et 1, le corps garde `castShadow = false`. L'ombre d'un perso coûte alors 2 k tris au lieu de 5,7 k, sans différence visible à 3 cm/texel.

### 3.3 Skinning et animation

**Deux squelettes par personnage** (P1). GLTFLoader crée un `Skeleton` par SkinnedMesh. Le corps et les yeux ont donc chacun le leur, et chaque squelette est recalculé (65 matrices) puis uploadé comme texture flottante 20×20 à chaque frame. Avec 54 persos : 112 `texSubImage2D` par frame (700 Ko). Faire partager le squelette du corps aux yeux divise ce nombre par deux (mesuré : 112 → 56). Sur Android, chaque `texSubImage2D` a un coût fixe de driver : c'est un coût CPU caché côté processus GPU.

**Aucun culling des persos** (P1). `assets.js:133` pose `frustumCulled = false`, sans doute pour éviter qu'un ragdoll projeté loin de sa racine disparaisse. Utiliser une sphère fixe en repère local (rayon 1,3 m centré à 0,9 m), désactiver le culling le temps du ragdoll, puis le réactiver à la fin centré sur le bassin. En horde, combiné au partage de squelette : draws 247 → 162, uploads d'os 112 → 43, `uniform*` 952 → 478, 832 k → 530 k tris.

**Mixer** : 0,019 ms par acteur et par frame sur desktop. Trois leviers :
1. **Retirer les doigts des clips zombies** (P1 si hordes) : 30 pistes sur 53 concernent les doigts. Mixer mesuré : 0,563 → 0,292 ms pour 40 zombies + héros (−48 %). Les doigts restent en pose de liaison, invisibles à ~80 px de haut. Garder les clips complets pour le héros.
2. **Animation à cadence réduite hors écran** : mixer à 15 Hz (dt cumulé) et `char.root.matrixWorldAutoUpdate = false` pour un perso hors cadre et non ragdoll. Le mixer produit aussi ~90 Ko/frame d'allocations internes (`Interpolant.evaluate`, `AnimationAction._update`, attribution sur bundle non minifié) : moins d'updates, c'est aussi moins de GC.
3. **Squelettes figés** : après `Ragdolls.freeze()`, appeler `skeleton.update()` une dernière fois puis le neutraliser (`skeleton.update = () => {}`), et poser `root.matrixWorldAutoUpdate = false`. Un cadavre ne coûte plus rien jusqu'à sa disparition (13 s).

**LOD zombie** (P2). `gltf-transform simplify --ratio 0.35 --error 0.01` sur `male.glb`/`female.glb` : 5 654 → 1 978 tris pour le corps. Capture de 8 persos au parking : 338 602 → 222 172 tris dans la frame. Silhouettes identiques à l'œil ; les seules différences viennent des tenues tirées au sort (`lod_compare.png`). À la caméra du jeu, un perso mesure 70 à 100 px de haut pour 5,7 k tris, soit plus de triangles que de pixels couverts : des micro-triangles qui gaspillent le rasteriseur (quad overshading). Le shader de vêtements lit `vBind` (positions de liaison) : le simplificateur ne garde que des sommets existants, les régions de vêtements restent justes.

**Ragdoll.pose** (P3) : 0,3 ms pour 6 ragdolls sur desktop. `ragdoll.js:97` appelle `seg.bone.updateMatrixWorld(true)` sur 8 segments, ce qui recalcule 8 fois des sous-arbres de 65 os, et `ragdoll.js:89` remonte jusqu'à la racine à chaque segment. Il suffit de calculer les quaternions dans l'ordre parent → enfant à partir des quaternions monde déjà connus des corps, puis de faire une seule mise à jour de la racine.

### 3.4 Physique (Rapier 0.21)

**`castClosure` crée un rappel même sans filtre** (P1). Dans `rapier3d-compat` 0.21, `ColliderSet.castClosure(undefined)` renvoie quand même une closure. Le wasm rappelle donc le JS pour chaque collider candidat de chaque `computeColliderMovement`, avec boxing des arguments (`__wbg_call_*`). C'est la plus grosse source d'allocations du jeu : 214 Ko/frame sur 409 avec 30 marcheurs. Avec un `castClosure` qui renvoie `undefined` quand il n'y a pas de filtre : 409 → 205 Ko/frame. Test A/B alterné sur 6 cycles : character controller 1,71 → 1,48 ms en médiane.

**`World.step()` re-scanne tous les colliders** (P1). Après chaque step, `mapNewSoftBodies()` appelle `forEachColliderHandle` (un rappel JS par collider, 447 colliders) puis `unmapRemovedColliders` (tableau + `contains()` par collider). `createCollider` et `removeCollider` maintiennent déjà la table JS. En neutralisant ce scan, `phys.step` passe de 0,334 à 0,168 ms, dont 0,082 ms de scan pur. Vérifié : débris, ragdolls, explosions et recyclage à 10 s fonctionnent sans erreur.

**Allocations de vecteurs**. `body.translation()`, `rotation()` et `cc.computedMovement()` allouent un objet par appel. Les trois acceptent un objet cible en 0.21 (`physics.js:45,61`, `actors.js:43,47`, `destruction.js:228,242,263,273`).

**Itérations du solveur** (bug documentaire) : `physics.js:12` met 6, `physics.js:14` remet 4 juste après. Le README annonce 6 ; c'est 4 qui tourne. Pour la perf, 4 est le bon choix. Si les ragdolls manquent de tenue, utiliser `RigidBodyDesc.setAdditionalSolverIterations(2)` sur leurs 8 corps plutôt que 6 itérations globales.

**Character controller en horde**. ~0,025 à 0,03 ms par appel sur desktop. À 50 marcheurs : 0,8 à 1,5 ms. Leviers :
- `Raider.update` appelle `move(0, 0)` à chaque tick (`actors.js:466`) : un CC complet pour un déplacement nul. Ne pas l'appeler.
- Marcheurs à plus de ~18 m ou hors écran : CC un tick sur deux avec 2×dt (moitié des marcheurs par tick), ou déplacement direct par le champ de flux sans CC. La grille bloque déjà les murs ; seuls les couverts détruits et les autres zombies sont ignorés au loin.

### 3.5 JS : allocations, HUD

**HUD** (P1). `hud.js:28-30` réécrit `textContent` de 3 à 4 éléments à chaque frame. Même avec une valeur identique, le nœud texte est remplacé : 1 recalcul de style et 1 layout complet par frame (0,27 à 0,68 ms sur desktop). En cache : 0,07 layout par frame, 0,019 ms. La barre de vie anime `width` (`hud.js:26` + `transition:width` dans `index.html`), ce qui provoque un layout à chaque changement : passer à `transform: scaleX()`. `hud.js:40` alloue un tableau par frame avec `enemies.filter` : remplacer par une boucle.

**Particules** (P3). `fx.js:31` alloue deux tableaux par émission (`pos.set([...])`). `_swap` en alloue quatre par particule morte. `muzzle`, `explosion`, `carFire` et `flareSmoke` créent un `new THREE.Vector3` par particule ; le fumigène en émet 22/s en continu. Écrire directement dans les `Float32Array`. Le `discard` du fragment shader (`fx.js:20`) est redondant, `smoothstep(.25,.08,r)` vaut déjà 0 au-delà : le retirer ne coûte rien.

**Pic au spawn** (P2). 12 marcheurs instanciés d'un coup coûtent 8 à 14 ms sur desktop (`SkeletonUtils.clone`, matériau neuf, bones), soit 25 à 40 ms estimés sur S23 au moment où la bannière de vague apparaît. Un pool de 16 à 24 zombies pré-instanciés au chargement, recyclés après la disparition des corps (13 s), supprime le pic.

### 3.6 Uploads GPU par frame

- `destruction.js:397` marque `instanceMatrix.needsUpdate` à chaque frame pour les 900 blocs et 80 cylindres, soit 63 Ko réécrits même quand rien ne bouge. Ne le faire que si un débris ou un accessoire suivi a bougé (drapeau posé dans `apply`).
- Particules (`fx.js:51`) : les 3 attributs sont envoyés pour 500 et 700 éléments (38 Ko) quel que soit `n`. Utiliser `attr.clearUpdateRanges(); attr.addUpdateRange(0, n * itemSize)`.
- Décalques (`decals.js:92-94`) : chaque ajout renvoie les 1 400 matrices, couleurs et tuiles (112 Ko), soit presque chaque frame en combat. Utiliser `addUpdateRange(i * 16, 16)` sur l'instance modifiée.

Total mesuré : ~100 Ko/frame. Attendu après correction : ~10 Ko en jeu courant.

### 3.7 Shaders et lumières

- **3 PointLight FX permanentes** (`fx.js:77-79` : flash, boom, impact) à intensité 0 la plupart du temps. Le compte de lumières fait partie de la clé de programme : chaque fragment Lambert de la scène boucle donc sur 3 lumières ponctuelles en permanence. Les retirer et les remettre recompilerait tous les shaders, ce qui interdit de les basculer à la volée. Fusionner `flash` et `hit` en une seule lumière (jamais simultanées sur 50 ms) : 3 → 2. Mesure SwiftShader indicative : −6 à −10 % de temps de rendu sans les 3. Ajouter 8 PointLight coûte +20 à +35 %, mais la mesure est bruitée.
- **Terrain** : 6 lectures de texture par fragment (`terrain.js:110-113`) sur 60 à 70 % de l'écran. Les poids de matière sont cohérents par grandes zones (chaussée, parking) : `if (w.g > .01)` et `if (w.b > .01)` évitent 1 à 2 lectures sans branche divergente. Rendu strictement identique.
- **Précision** : `mediump` global est risqué. Les coordonnées monde (`vW`, jusqu'à 140 m) servent aux UV et aux ombres, et fp16 n'a que 6 cm de pas à 128 m. À ne tester sur l'appareil que pour les particules et les décalques.
- **27 programmes** : appeler `await renderer.compileAsync(scene, camera)` après le premier `game.start()`, pendant l'écran de chargement. Le premier rendu dure 1,18 s inclusif en SwiftShader, dont 253 ms de `onFirstUse` (vérification de link). `KHR_parallel_shader_compile` permet d'étaler ce coût.
- **Taille des particules** (bug) : `uScale = 300` fixe (`fx.js:17`) n'est pas multiplié par le pixel ratio. Quand la qualité auto passe de 1,5 à 1, les particules grossissent de 50 % à l'écran.

### 3.8 Résolution, MSAA

Pixel ratio 1,5 + MSAA. SwiftShader (indicatif) : 306 ms à PR 1,5, 236 ms à PR 1,0, 156 ms à PR 0,75. Sur Adreno 740 le MSAA 4× se résout dans la mémoire de tuile : le garder. Remplacer la bascule binaire actuelle (`main.js:24`, sous 42 fps pendant 4 s) par une **résolution dynamique** : PR entre 1,0 et 1,5 par pas de 0,125 selon le temps de frame lissé. Seuil haut à 15,5 ms pendant 1 s, seuil bas à 11 ms pendant 3 s, hystérésis. `setPixelRatio` réalloue les framebuffers : limiter à un changement par seconde. C'est le filet de sécurité pour la nuit et les hordes. P2.

### 3.9 Chargement et poids

- **Double construction du niveau** (P1). `main.js:51` construit une partie pour le décor du menu, puis `main.js:90` la reconstruit au clic. Mesuré : 285 ms sur desktop, 16 canvas redessinés, 27 textures (9,4 Mo) ré-uploadées. La partie de menu n'a jamais tické (`frame()` ne lance `tick()` qu'en `play`/`dead`) : elle est intacte, il suffit de passer `state` à `play`. Ne reconstruire qu'au bouton Recommencer.
- **`decorMaterial()` appelé deux fois** (`level.js:325` et `level.js:371`) : les 5 textures procédurales 512² sont dessinées et uploadées deux fois (~65 ms sur desktop dans le profil, 5 Mo de VRAM en plus). Un seul matériau pour le portail et le décor fusionné, et des textures mémorisées entre deux parties. Penser à les exclure du `dispose` de `cleanup()`.
- **Assets** : `apo-assets.json` 2,6 Mo, 1,31 Mo gzip (GitHub Pages compresse le JSON). Avec `gltf-transform meshopt` sur les persos et les anims (+ `resample` sur les anims), et le PSX inchangé car dominé par ses textures WebP : JSON 1,63 Mo brut, 0,885 Mo gzip, soit −32 % sur le réseau. Le décodeur meshopt pèse 7,7 Ko gzip. Décoder le base64 nativement par `await (await fetch('data:application/octet-stream;base64,' + s)).arrayBuffer()` au lieu de la boucle `charCodeAt` (`assets.js:19`). P2.
- **wasm Rapier** : 3,08 Mo, embarqué en base64 dans `game.js` (4,1 Mo de chaîne). En fichier `.wasm` séparé : 1,18 Mo gzip / 0,85 Mo brotli, contre 1,60 Mo gzip en base64 dans le JS. Compilation en streaming possible. `rapier3d-compat` 0.21 n'accepte pas de chemin dans `init()` : il faut passer au paquet non-compat avec un plugin wasm pour esbuild. Vérifier aussi que GitHub Pages compresse `application/wasm` (`curl -sI -H 'Accept-Encoding: gzip'`). P3.
- **KTX2** : VRAM de 26,5 Mo au niveau 0, ~35 Mo avec les mips, dont 10 textures de voiture 512². En ETC1S/UASTC, la VRAM est divisée par 4 à 6 et le cache texture en profite. Les textures procédurales devraient alors être bakées hors ligne. P3.

## 4. Ambiance nuit avec plusieurs lumières

C'est le poste qui fera tomber le S23 si on le traite avec de vraies lumières. Il faut des feintes.

1. **Jamais de PointLight ajoutée ou retirée en jeu** : changer leur nombre recompile tous les shaders, ce qui coûte des centaines de ms sur mobile. Fixer un nombre au chargement (1 à 2 au maximum, en pool, pour le flash et l'explosion).
2. **Texture de lumière 2D** (P1 pour la nuit). Les sources (lampadaires, feux, flashs, braseros) sont dessinées en sprites additifs (dégradé radial instancié) dans une render target de 256² en demi-flottant, vue de dessus, centrée sur la caméra (48 m de côté). Le terrain, le décor et les blocs y lisent une valeur à `vW.xz`, atténuée avec la hauteur, et l'ajoutent en `indirectDiffuse`. Le coût est constant quel que soit le nombre de lumières : une passe de N quads + 1 lecture de texture par fragment, sans recompilation. Les persos lisent la même texture en vertex shader (lecture de texture en vertex shader dispo en WebGL2), ou via un uniform calculé côté CPU à leur position.
3. **Lumière bakée du décor statique** : lampadaires fixes accumulés dans les couleurs de sommets du décor fusionné au build (le `Builder` a déjà la couleur par sommet), et halos peints dans une couche de lumière du sol.
4. **Halos et cônes** : sprite additif sur la tête de lampe, cône vertical en billboard semi-transparent, émissif sur l'ampoule. Le flag `lit` du `Builder` existe déjà.
5. **Ombres** : une seule lumière directionnelle (la lune) garde la shadow map, avec les ombres statiques bakées (3.2) pour qu'elle ne coûte que les persos. Pas d'ombres de PointLight : 6 passes de cube map par lumière.

Esquisse :
```js
// lumière 2D : RT vue de dessus, 1 sprite additif par source
const LM = new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType });
const lmCam = new THREE.OrthographicCamera(-24, 24, 24, -24, 0.1, 60); lmCam.up.set(0, 0, -1); lmCam.lookAt(0, -1, 0);
const lmScene = new THREE.Scene(); // InstancedMesh de quads, MeshBasicMaterial additif + dégradé radial, couleur d'instance = couleur × intensité
// chaque frame :
lmCam.position.set(camTarget.x, 40, camTarget.z + 6);
renderer.setRenderTarget(LM); renderer.render(lmScene, lmCam); renderer.setRenderTarget(null);
uLMRect.value.set(lmCam.position.x - 24, lmCam.position.z - 24, 1 / 48, 1 / 48);
// onBeforeCompile (terrain, decorMaterial, atlas des couverts), après #include <lights_fragment_end> :
//   vec2 lmUv = (vW.xz - uLMRect.xy) * uLMRect.zw;
//   vec3 Lm = texture2D(uLM, lmUv).rgb * clamp(1.0 - (vW.y - uGroundY) * 0.25, 0.0, 1.0);
//   reflectedLight.indirectDiffuse += Lm * diffuseColor.rgb;
```

## 5. Extraits de code pour les 5 meilleures pistes

### 5.1 HUD sans layout par frame (`hud.js`)
```js
const setText = (el, v) => { v = String(v); if (el._t !== v) { el._t = v; el.textContent = v; } };

update(g) {
  const h = g.hero, dt = 1 / Math.max(30, this.fps);
  const hp = Math.ceil(h.hp);
  if (hp !== this._hp) { this._hp = hp; this.hp.style.transform = `scaleX(${h.hp / HERO.hp})`; this.hp.classList.toggle('low', h.hp < 35); setText(this.hpTxt, hp); }
  setText(this.ammo, h.reloading > 0 ? '…' : h.ammo);
  setText(this.res, h.reserve);
  let alive = 0; for (const e of g.enemies) if (!e.dead && e.encounter?.started) alive++;
  setText(this.count, alive ? `${alive} hostile${alive > 1 ? 's' : ''}` : '');
  // ... reste inchangé (classList.toggle est déjà sans effet si l'état ne change pas)
}
```
```css
#hpfill{transform-origin:left center;transition:transform .15s}  /* remplace transition:width */
```

### 5.2 Persos : un squelette, culling, animation réduite hors écran (`assets.js`, `actors.js`, `game.js`, `ragdoll.js`)
```js
// assets.js — makeCharacter(), après le traverse
const skinned = []; root.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
const body = skinned.find((o) => !/Eye/i.test(o.name + o.material.name)) || skinned[0];
const sphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.3); // repère local, jamais recalculé
for (const o of skinned) {
  if (o !== body) o.bind(body.skeleton, o.bindMatrix); // yeux : même squelette → 1 calcul / 1 upload d'os
  o.frustumCulled = true; o.boundingSphere = sphere;
}

// game.js — frame(), avant les updateVisual
_pv.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse); _frustum.setFromProjectionMatrix(_pv);
for (const e of this.enemies) if (!e.gone) {
  _sph.center.set(e.pos.x, e.pos.y + 0.9, e.pos.z); _sph.radius = 1.4;
  e.onScreen = e.ragdoll || _frustum.intersectsSphere(_sph);
  e.updateVisual(dt);
}

// actors.js — Actor.updateVisual()
this.animAcc = (this.animAcc || 0) + dt;
if (!this.char.frozenRagdoll && !this.ragdoll && (this.onScreen !== false || ++this.animSkip % 4 === 0)) { this.anim.update(this.animAcc); this.animAcc = 0; }
this.char.root.matrixWorldAutoUpdate = this.onScreen !== false || !!this.ragdoll;

// ragdoll.js — spawn() : pas de culling pendant la chute ; freeze() : recentrer puis figer
char.root.traverse((o) => { if (o.isSkinnedMesh) o.frustumCulled = false; });
// freeze(rd)
const c = rd.char, pel = c.bones.pelvis.getWorldPosition(new THREE.Vector3());
c.root.traverse((o) => { if (!o.isSkinnedMesh) return;
  o.boundingSphere = new THREE.Sphere(o.worldToLocal(pel.clone()), 1.3); o.frustumCulled = true;
  if (!o.skeleton.frozen) { o.skeleton.update(); o.skeleton.frozen = true; o.skeleton.update = () => {}; } });
```

### 5.3 Rapier : moins de rappels, moins d'allocations (`physics.js`, `actors.js`)
```js
// physics.js — constructor(), juste après new RAPIER.World(...)
// rapier3d-compat 0.21.0 uniquement (internes) : figer la version dans package.json
const cs = this.world.colliders;
cs.castClosure = function (f) { return f ? (h) => f(this.get(h)) : undefined; }; // sans filtre : aucun rappel JS par collider candidat
this.world.mapNewSoftBodies = () => {}; // re-scan O(colliders) après chaque step, inutile : createCollider/removeCollider tiennent la table
this.world.numSolverIterations = 4;     // une seule affectation (les lignes 12-14 se contredisent)

// step() : objets cibles réutilisés
const T = { x: 0, y: 0, z: 0 }, Q = { x: 0, y: 0, z: 0, w: 1 };
for (const it of this.tracked) { const t = it.body.translation(T), r = it.body.rotation(Q); it.p1.set(t.x, t.y, t.z); it.q1.set(r.x, r.y, r.z, r.w); }

// actors.js — move() et syncPos()
const _mv = { x: 0, y: 0, z: 0 }, _bt = { x: 0, y: 0, z: 0 };
move(dx, dz) {
  if (!dx && !dz) return; // Raider.update appelait move(0, 0) à chaque tick
  const cc = this.game.cc;
  cc.computeColliderMovement(this.col, { x: dx, y: 0, z: dz }, RAPIER.QueryFilterFlags.EXCLUDE_SENSORS, this.moveGroups);
  const m = cc.computedMovement(_mv), t = this.body.translation(_bt);
  const nx = t.x + m.x, nz = t.z + m.z;
  this.body.setNextKinematicTranslation({ x: nx, y: this.ground(nx, nz) + this.y0, z: nz });
}
```
Test de non-régression : une explosion sur 6 zombies, puis vérifier que `ragdolls.count()` revient à 0 et `dest.debris.length` à 0 après 10 s, sans erreur console. Fait dans `rapier.py`.

### 5.4 Jouer sans reconstruire, textures procédurales une seule fois (`main.js`, `level.js`, `proctex.js`, `game.js`)
```js
// main.js
let menuPristine = false;
// boot() : game.start(); game.state = 'menu'; menuPristine = true;
const play = () => {
  document.activeElement?.blur?.(); audio.unlock();
  $('title').classList.add('hide'); hud.hideEnd(); document.body.classList.remove('menu');
  if (menuPristine && game.state === 'menu') { game.state = 'play'; menuPristine = false; } // la partie du menu n'a jamais tické
  else game.start();
  try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch { /* refusé */ }
};

// proctex.js — mémoriser les 5 textures du décor
let TEXS = null;
export function decorMaterial() {
  const T = TEXS ||= { tC: concreteTex(), tB: brickTex(), tP: plasterTex(), tM: metalTex(), tR: roofTex() };
  for (const t of Object.values(T)) t.userData.keep = true;
  // ... reste inchangé
}
// level.js : const decor = decorMaterial(); gateB.mesh(decor) ... b.mesh(decor)
// game.js cleanup() : ne pas disposer les textures marquées userData.keep (même principe pour TEX.* du terrain et coverAtlas())
```

### 5.5 Tranches statiques + terrain décimé (`terrain.js`, `level.js`, `psxkit.js`)
```js
// terrain.js — build(), après computeVertexNormals() : décimation à 5 mm (bordures verrouillées)
import { MeshoptSimplifier } from 'meshoptimizer/meshopt_simplifier.js';
// (attendre MeshoptSimplifier.ready dans initPhysics / loadAssets)
const p = geo.attributes.position.array, sc = MeshoptSimplifier.getScale(p, 3);
const [idx] = MeshoptSimplifier.simplify(new Uint32Array(geo.index.array), p, 3, 0, 0.005 / sc, ['LockBorder']);
geo.setIndex(new THREE.BufferAttribute(new Uint16Array(idx), 1)); geo.computeVertexNormals(); // 67 200 → 19 098 tris

// util partagé : tranches le long de Z, attributs partagés, sphère calculée sur la tranche
export function splitByZ(mesh, slab = 16) {
  const g = mesh.geometry, pos = g.attributes.position, idx = g.index?.array, nT = idx ? idx.length / 3 : pos.count / 3, buckets = new Map();
  for (let t = 0; t < nT; t++) {
    const v = (k) => (idx ? idx[t * 3 + k] : t * 3 + k);
    const z = (pos.getZ(v(0)) + pos.getZ(v(1)) + pos.getZ(v(2))) / 3; // géométrie déjà en coordonnées monde
    const b = Math.floor(z / slab); (buckets.get(b) || buckets.set(b, []).get(b)).push(v(0), v(1), v(2));
  }
  const out = [];
  for (const list of buckets.values()) {
    const ng = new THREE.BufferGeometry();
    for (const k in g.attributes) ng.setAttribute(k, g.attributes[k]);
    ng.setIndex(list);
    const bb = new THREE.Box3(), v3 = new THREE.Vector3();
    for (const i of list) bb.expandByPoint(v3.fromBufferAttribute(pos, i));
    ng.boundingBox = bb; ng.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); // computeBoundingSphere() lirait TOUT l'attribut
    const m = new THREE.Mesh(ng, mesh.material); m.castShadow = mesh.castShadow; m.receiveShadow = mesh.receiveShadow;
    out.push(m);
  }
  return out;
}
// level.js : for (const m of splitByZ(merged)) root.add(m);  (idem terrain et trottoirs)

// psxkit.js — build() : une InstancedMesh par (pièce, primitive, tranche), cullée
const bySlab = new Map(); for (const M of list) { const s = Math.floor(M.elements[14] / 16); (bySlab.get(s) || bySlab.set(s, []).get(s)).push(M); }
for (const ms of bySlab.values()) for (const part of this.lib[name].parts) {
  const im = new THREE.InstancedMesh(part.geo, part.mat, ms.length);
  ms.forEach((M, i) => im.setMatrixAt(i, _m.multiplyMatrices(M, part.local)));
  im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); root.add(im); // frustumCulled reste à true
}
```
Captures avant/après (terrain décimé + tranches + culling des persos) : PSNR 54,3 / 52,1 / 36,3 dB. La troisième différence vient d'une pose d'animation différente des pillards entre les deux sessions, pas du décor (`cmp_2_side.png`).

## 6. Plan proposé

1. **Lot 1, ½ jour, rendu identique** : 5.1, 5.2, 5.3, 5.4, doigts des zombies, uploads partiels. À vérifier sur S23 : fps, `phys ms` du HUD et temps de frame en horde (ajouter 30 marcheurs avec un bouton de debug).
2. **Lot 2, 1 jour** : 5.5, fusion PSX par texture array, LOD zombie + proxy d'ombre, pool de zombies, `compileAsync`, résolution dynamique.
3. **Lot 3, avant la nuit** : texture de lumière 2D, ombres statiques bakées + sonde pour les persos, assets meshopt.

Gain cumulé attendu sur les positions types après les lots 1 et 2 : ~250 k → ~80 k triangles et ~96 → ~45 draw calls par frame. En horde : uploads d'os ÷3, allocations JS ÷2, logique JS −30 à −40 %.

Prochaine action : lancer le lot 1 sur une branche et mesurer le S23 avec 50 zombies.
