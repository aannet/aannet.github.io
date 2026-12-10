# APO — README de reprise

Shooter à la 3e personne, survival zombie à couverture façon Gears of War, jouable sur téléphone dans une page web. Version **0.17.0** (banc de horde sur l'appareil `?bench=1`, assets photo CC0 Poly Haven par défaut : sol, trottoirs en dalles, façades en brique, en enduit et rez-de-chaussée en pierre, béton, tôle rouillée, sapins, buissons ; `?assets=proc` pour l'ancien rendu, M0 + M1, glissade, terrain en relief, niveau 1 redessiné, architecture multi-niveaux achevée (décor en données, registres de structures et de couverts), niveau 2 de nuit, campagne, textures voitures HD, corrections de la revue level design `docs/revue-level-design-v0.5.1.md`, couverts texturés, éclairage contrasté, escalier de flanc du quai, nouvelle fin de niveau, décor texturé, sang et impacts persistants, voitures froissées par les explosions, fusil à canon scié). Brief : `BRIEF.md`. Feuille de route : `ROADMAP.md`. Journal produit et projet (décisions, no-go, cap) : `JOURNAL.md`. Consignes de reprise : `CLAUDE.md`.

## Lancer

Servir le dossier en HTTP (les GLB sont chargés par `fetch`) :

```bash
python3 -m http.server 8765   # puis http://localhost:8765
```

Rebuild du bundle après une modification de `src/` :

```bash
cd tools && npm i three@0.187.0 @dimforge/rapier3d-compat@0.21.0 esbuild
node build.mjs            # écrit ../game.js (three + rapier inclus, wasm embarqué)
```

Les chemins absolus de `tools/*.mjs` pointent vers l'atelier d'origine : les adapter avant usage.

## Pile technique

| Brique | Choix | Pourquoi |
|---|---|---|
| Rendu | Three.js 0.187, `MeshLambertMaterial` partout | Coût fragment minimal sur mobile |
| Physique | Rapier 3D compat 0.21 (wasm embarqué en base64) | Pas de fichier .wasm à servir |
| Personnages | Quaternius Universal Base Characters (CC0), simplifiés à ~5,7 k triangles, textures 512 px WebP | Poids total des assets < 1 Mo |
| Animations | Quaternius UAL1 (version UE, convertie depuis FBX) + UAL2 (zombies), squelette UE commun 65 os | Un seul `anims.glb` de 420 Ko, 17 clips |
| Bundle | esbuild, IIFE minifié, un seul `game.js` | Page autonome, pas de CDN au runtime |
| Son | WebAudio procédural | Aucun fichier audio |

## Architecture (par domaine)

Depuis la v0.12.0, le moteur ne connaît plus aucun niveau : un niveau est un module de données (`src/levels/*.js`) lu par un chargeur générique, et son déroulé est un script déclaratif joué par un directeur. Ajouter un niveau = écrire un fichier dans `levels/` et l'ajouter à `levels/index.js`.

```
src/
  levels/
    index.js      ordre de la campagne (LEVELS)
    l1.js         « La côte Marceau » : données (structures, épaves, clôtures, mobilier, couverts, script) + build(ctx) réduit aux façades qui suivent la pente
    l2.js         « Les Halles, de nuit » : données seules (aucune fonction de construction)
  director.js     script de niveau : événements { id, when, do } ; conditions start | zone | after (+delay) | cleared | doorOpen | doorElapsed | all ;
                  actions objective | banner | toast | sfx | spawn (+group, dormant) | engage | openDoor (time, countdown) | win | call ;
                  encounter({ id, triggerZ, label, idle, raiders, spawn, wave2 }) génère les événements d'une rencontre type
  levelkit.js     chargeur générique buildLevel(def, ctx) : build() du niveau, structures, decor (KIT ou pièce PSX, empreinte foot, then), wrecks, runs PSX, streetRows, terrain peint
                  (+ ombres de contact automatiques depuis les empreintes), couverts, barils, accessoires, fusion du décor en tranches,
                  portes (maillage + collider qui coulissent), ramassables, NavGrid ; nuit : lampadaires allumés et flaques de lumière
  navgrid.js      grille 1 m + champ de flux BFS, cellules étiquetées (openTag à l'ouverture d'une porte)
  pickups.js      ramassables (maillages, anneaux)
  kit.js          Builder (fusion, aMat, colliders, meshes() en tranches) + kit procédural (arbres, mobilier, façades…) + registre KIT
  structures.js   registre STRUCT des structures paramétrées : box, collider, retainingWall, stairs, hazardStripe, bumpers, wheelStops,
                  rollerDoor, warehouse, container, flare
  covers.js       registre COVERS des couverts destructibles : build en blocs, PV, tuile d'atlas, empreinte au sol (coverFoot)
  noise.js        hash2, hash3, vnoise, smooth, rng (LCG) ; canvas.js : canvas, canvasTexture, grain, blotches, cellNoise, vignette, atlasCanvas
  shader.js       patchShader(mat, key, { uniforms, vertex, fragment }) et tileUv(cols, rows) : tous les shaders patchés passent par là
  psxkit.js       pièces PSX, voitures de couvert d'un seul tenant, épaves
  terrain.js      heightfield Rapier + sol peint (matières 2 px/m, marquages 8 px/m, lumière peinte 2 px/m la nuit), tranches simplifiées
  destruction.js  couverts (délégués au registre COVERS), débris, accessoires, barils, voitures froissées
  actors.js       Hero, Walker, Raider ; ragdoll.js ragdoll articulé
  game.js         monde courant : start(def), boucle à pas fixe, caméra, combat (resolveHit, hitEnemy, explode), minuteurs after(s, fn),
                  ambiance (dont heroLight, toujours présente et éteinte le jour : le nombre de lumières ne change jamais)
  config.js / physics.js / assets.js / fx.js / decals.js / proctex.js / coverTex.js / hud.js / input.js / audio.js / haptics.js / main.js
```

### Écrire un niveau

Format (voir `levels/l2.js`, 90 lignes) : `id, name, endText, start {x, z, yaw}, ambiance {bg, fog, hemi, sun, exposure, night?}`, `terrain {x0, x1, z0, z1, res, curb, ground(x, z), sidewalk, sidewalks, paintMaterials, paintMarks, autoContact}`, `nav {bounds, walkable, blocked}`, `structures, streetRows, runs, wrecks, decor, covers, barrels, props, pickups, fires, doors, emitters, script`, et `build(ctx)` facultatif. Une entrée de `decor` est `{ k: 'lamp', x, z, ... }` (registre KIT) ou `{ psx: 'wood_pile', x, z, yaw }` (pièce PSX) ; `clear: r` la saute si une empreinte est à moins de r + 1 m, `foot: { hl, hw, a }` déclare une empreinte (a = 0 : dégagement sans ombre), `then` pose un second objet seulement si le premier l'est. Nouvelle structure : une entrée dans `structures.js` ; nouveau couvert : une entrée dans `covers.js`. `ambiance.night` : `{ lamp: [r, g, b], poolRadius, poolStrength, halo, heroLight: { intensity, distance, color } }` allume les lampadaires du `decor`, peint leurs flaques de lumière dans le sol (coût fixe) et allume la lumière qui suit le héros.

### Assets photo CC0 (D-22, par défaut depuis la v0.14.0 ; `?assets=proc` revient au procédural)

Le sol remplace l'asphalte et l'herbe procéduraux par des textures Poly Haven (`asphalt_02`, `sparse_grass`, CC0) en WebP 1K (`assets/tex/`), tuilées tous les 2,2 et 2,5 m, deux tirages tournés mêlés par un bruit large contre la répétition. Les trottoirs prennent des dalles de 60 cm (`large_square_pattern_01`), le béton du sol et du décor `concrete_wall_005`, les façades en brique `red_brick` (normalisées par leur luminance moyenne, chroma gardée à 60 % : la couleur de sommet de chaque façade reste la teinte). Enduit `plastered_wall`, tôle `rusty_metal_04` et pierre `stone_tile_wall` (rez-de-chaussée commerçant des immeubles enduits, `MAT.stone`) sont multipliés à moitié par les textures procédurales d'origine, qui gardent taches, fissures, ondulations et coulures. Textures chargées par `src/photo.js`. Seuls les toits restent procéduraux. Les arbres `tree` du kit deviennent par le sapin Poly Haven `fir_tree_01` (CC0), variante b du LOD2 allégée hors ligne avec Blender (bpy) : 1 carte d'aiguilles sur 6 gardée et agrandie 2,6 fois, tronc décimé, 1 branche sur 4 ; environ 5 k triangles, instancié par tranches de 16 m, seules les aiguilles portent ombre (`assets/fir/`, `src/fir.js`). Les buissons `bush` deviennent des genévriers de 26 cartes taillées dans l'atlas de rameaux du sapin (52 triangles, instanciés). Coût mesuré : +80 à +100 k triangles et +13 à +16 draw calls par frame. Textures et sapin chargés en parallèle au démarrage ; en cas d'échec, retour au procédural.

### Banc de horde (`?bench=1`)

Panneau « Banc de horde » : boutons 30, 60, 100 et Auto (les trois à la suite). Chaque mesure relance le niveau 1, suspend son script, rend le héros invulnérable, le place au carrefour (0, 50) et fait apparaître N marcheurs sur une couronne de 12 à 26 m (cellules atteignables du champ de flux). Après 3 s de chauffe, 8 s de mesure : fps moyen, p95 du temps de frame, part des frames au-delà de 20 ms, CPU de la logique (`game.frame` : pas fixes, physique, visuels) et du rendu (`game.render`, soumission CPU), pas physique, draw calls, triangles, temps d'apparition et pic de frame qui suit. La qualité automatique est figée pendant la mesure. « Copier » met le texte dans le presse-papiers. Si le temps de frame dépasse nettement logique + rendu CPU, le GPU est le goulot. Test headless : `tools/tests/bench.py` (fonctionnel seulement, les chiffres SwiftShader ne valent rien).

### Campagne

`main.js` : boutons de niveaux sur l'écran titre (débloqués en gagnant, `localStorage['apo.progress']`), « Niveau suivant » sur l'écran de victoire, `?level=n` pour forcer un niveau (tests). Le niveau du menu sert de décor et « Jouer » le lance sans le reconstruire.

### Tests de non-régression (`/home/claude/tools/tests/`, serveur `tools/srv.sh` sur 8765)

`flow4.py` parcours complet du niveau 1 (compteurs d'ennemis 19, 17, 3, 9, 8, 0, pilote le directeur : `director.byId`, `group('E1')`, `doors.get('gate')`), `flow-l2.py` niveau 2 jusqu'à la victoire, `campaign.py` enchaînement l1 → l2 et progression, `smoke-destruction.py`, `switch.py 8765` (mémoire GPU stable en alternant les niveaux), `parity.py` (colliders 399, cellules bloquées 2 983 pour l1), `measure.py 8765`, `objdump.py` (inventaire de scène à comparer entre deux builds).

## Fonctionnel

- **Contrôles** : twin-stick tactile flottant (gauche = déplacement, droit = visée, tir au-delà de 45 % de débattement). Boutons « Glisser » (roulade) et « Recharger ». Clavier/souris (Espace ou E = roulade, R = recharge) et manette Bluetooth (A ou B = roulade, X = recharge, RT/RB = tir).
- **Couvert = se pencher pour tirer** (v0.3.1, plus de bouton ni d'accroche) : sans viser, à moins de 0,95 m d'un couvert bas (< 1,35 m), le héros s'accroupit à l'arrêt et avance accroupi (2 m/s) quand il se déplace le long de la face (mouvement à moins de 53° de la face) ; il se relève s'il s'en éloigne ou dépasse le bout (badge « À couvert », point visé par les pillards à 0,85 m). En visée, il se relève et tire par-dessus. Si un obstacle haut (van, mur, angle de bâtiment, n'importe quel collider statique) bloque la ligne de tir à 1,38 m, `computeLean()` cherche par raycast le côté dégagé et le héros se penche de 0,6 m (décalage + inclinaison du buste, badge « Penché ») ; le tir part du point penché et n'est autorisé qu'une fois penché. Les pillards visent le point exposé (`targetPoint()`).
- **Locomotion arme en joue** (v0.4.1, sprint v0.4.2) : stick poussé à fond sans viser = sprint à 4,3 m/s (clip jog, bras libres, pillards 1,9 fois moins précis) ; clavier : marche par défaut, Ctrl ou C pour sprinter. Sinon le héros marche (2,1 m/s libre, 1,9 m/s en visée, 1,3 m/s accroupi), buste en pose de visée pendant tout déplacement, cadence des pas calée sur la vitesse réelle (`LOCO.walk` = 1,05 m/s mesurés sur la foulée du clip). Marche arrière en gardant la visée au-delà de 100°. La torsion bassin/buste de la v0.4.0 est retirée : les clips UAL1 n'ont pas de piste sur `spine_01`, l'offset s'accumulait et le buste tournait sur lui-même. Toute retouche d'os après le mixer doit être annulée avant la frame suivante (voir `_leanInv`).
- **Impacts et réactions** (renforcés en v0.4.2) : éclair d'impact et petite lumière ponctuelle, étincelles, poussière et éclats sur le décor ; gerbe, brume et flaque de sang sur la chair, secousse de caméra légère à chaque touche ; à chaque élimination, gerbe supplémentaire, grande flaque, secousse plus forte et arrêt sur image de 50 ms. Les zombies jouent `hit`, reculent d'une quarantaine de centimètres dans l'axe du tir et marquent un temps d'arrêt de 0,3 s ; les pillards jouent `hit` sur le buste ; le héros aussi quand il prend 8 points ou plus.
- **Glissade** : roulade libre de 4,2 m en 0,78 s, bouton « Glisser » toujours visible. Direction : stick gauche, sinon devant soi. Appui mémorisé 0,35 s pour enchaîner. Les pillards visent 2,4 fois moins bien un héros en roulade.
- **Vibration** : tir 12 ms, dégâts reçus 30 à 120 ms selon le coup, explosion proche en motif, arrivée en couvert, ramassage. Réglable sur l'écran titre (`haptics.js`, mémorisé en localStorage). Android uniquement.
- **Tir** : pistolet, chargeur 12, réserve 36, assistance de visée dans un cône de 11° sur les ennemis et les barils (la cible la plus alignée gagne, la ligne de visée passe à l'orange quand elle est verrouillée). Raycast réel : un couvert bloque les balles ennemies. Le héros tire par-dessus son propre couvert (ses blocs sont ignorés par ses balles).
- **Ennemis** : marcheur (horde, champ de flux BFS sur grille 1 m), pillard (cycle caché / tête sortie / rafale ; s'expose si son couvert tombe ou si le héros est à moins de 4,5 m). Les tirs des pillards passent par un raycast, la couverture du héros est donc réelle.
- **Destruction** : chaque couvert est fait de blocs (sacs, caisses 2×2×2, béton 4×2, voiture 4×2 + habitacle). Un bloc détruit devient un débris dynamique, ce qui reposait dessus tombe aussi. Barils : explosion de rayon 5,2 m, réaction en chaîne, impulsions sur tout ce qui est dynamique.
- **Ragdoll** : toutes les morts d'ennemis depuis la v0.10.2 (repli sur l'animation de mort si le budget est plein), 8 corps, 4 actifs maximum, figés ensuite.
- **Survie** : pas de régénération. Munitions et kits de soin à ramasser.
- **Relief** : sol en heightfield Rapier (résolution 0,5 m). Les personnages ne touchent pas le heightfield (groupe GROUND exclu de leur contrôleur) : leur hauteur vient de `terrain.heightAt(x, z)`, trottoirs compris (+15 cm). Débris, ragdolls, accessoires et balles collisionnent avec le sol.
- **Niveau 1 « La côte Marceau »** (jour gris) : rue qui monte de 5 m, carrefour sur le plateau avec passages piétons et feux, rampe en tranchée entre deux murs de soutènement, parking en contrebas avec places peintes, quai de chargement surélevé tenu par les pillards, passage de sortie fermé par un portail. E1 : 16 marcheurs qui descendent la côte (4 sur place, 12 depuis le plateau et la rue transversale). E2 : 3 pillards (2 sur le quai, 1 derrière un van) + 6 marcheurs au fond du parking + 6 qui descendent la rampe dans le dos du héros.
- **Voitures** (v0.5.0) : modèles PSX de GGBot (berlines, break, van, police, taxi), échelle 0,75, teinte assombrie. Textures d'origine 128 px agrandies en 512 px (v0.5.1) par Real-ESRGAN x4plus exécuté en numpy pur (`tools/esrgan.py`, pas de PyTorch dans l'environnement), puis grain et salissure légers (`tools/grain.py`) ; chaîne : `tools/cartex.mjs extract` → esrgan → grain → `cartex.mjs inject` (écrit `psx/glb_hd/`) → `tools/build-psx.mjs` → `tools/pack.mjs` (base64 dans `assets/apo-assets.json`). Les voitures de couvert sont découpées en 3 pièces par le centre des triangles le long de la longueur ; chaque pièce a son collider et devient un débris physique quand elle est détruite. Les épaves de décor (pente, cul-de-sac, rue transversale) sont statiques, de travers, enfoncées et inclinées.
- **Voitures de couvert d'un seul tenant** (v0.9.1) : `carPieces().whole()` donne la voiture entière (un seul groupe, `cover.car`), les 3 sections restent 3 colliders avec leurs PV (`ch.car`, `ch.sec` = bornes en X local). Une section détruite ne part plus en débris : `_crush()` l'écrase sur place (sommets abaissés avec un fondu de 0,3 m aux limites, poussés dans le sens du coup), son collider est abaissé (obstacle bas, plus un couvert), une tôle sombre est arrachée. La grille de navigation garde toute la voiture comme obstacle (`coverWorldRect`). Plus aucune coque creuse visible.
- **Intérieur des voitures** (v0.8.1) : les carrosseries PSX sont des coques ouvertes ; les pièces de couvert sont rendues en `DoubleSide` avec les faces arrière assombries (`gl_FrontFacing`), on ne voit plus à travers une voiture cassée.
- **Ragdoll articulé** (v0.10.1) : les 8 corps partagent le repère du personnage à sa mort (chaque capsule est tournée dans son corps), ce qui permet des charnières Rapier `revolute` autour de l'axe droit du personnage (−X local) dont l'angle zéro est la pose de départ : buste [−1, 0,35], hanches [−0,45, 1,5], genoux [−2,2, 0,08] (angle négatif = le pied part en arrière, vérifié dans Rapier). Épaules en rotule. Contacts désactivés entre corps articulés, une seule poussée pour tout le corps (fini l'écartèlement), 6 itérations de solveur. Pas d'arrêt sur image sur une salve de fusil : le corps part dans la même frame que le tir.
- **Optimisations v0.11.0** (revue `docs/revue-optimisations-v0.10.2.md`, rendu identique vérifié par captures) :
  - terrain en tranches de 16 m le long de Z, normales analytiques (pas de couture), simplifié par meshoptimizer à 5 mm d'erreur absolue avec bords verrouillés (`simplifyTerrain`, wasm prêt via `initTerrainSimplifier()` au démarrage) ;
  - décor fusionné en tranches de 16 m (`Builder.meshes()`), chacune cullée ;
  - personnages cullés (sphère englobante calculée à la création, ×1,7 ; culling coupé dès qu'un ragdoll démarre), animation à 8 Hz hors champ (`game.inView`, frustum de la frame précédente), yeux sur le squelette du corps, squelettes des corps figés plus mis à jour, pistes des doigts retirées des clips `z*` ;
  - bouton Jouer sans reconstruire le niveau (`beginFromMenu`), textures procédurales (décor, atlas des couverts, terrain) générées une fois par session et marquées `userData.shared` (non libérées au changement de partie) ;
  - HUD : écritures DOM seulement si la valeur change, barre de vie en `transform: scaleX`.
  - Mesures (headless) : 252 k → 112 à 143 k triangles par frame sur le parcours ; horde de 54 personnages 247 → 173 draws, 832 k → 460 k triangles, envois de textures d'os 112 → 42 par frame ; textures GPU au départ 43 → 28.
- **Corrections v0.10.3** (revue `docs/revue-bugs-v0.10.2.md`, chaque bug revérifié par son script dans `/home/claude/work/bugs/`) : pillards rapprochés de leurs sacs, n°3 au flanc du van, recul atténué et retour au poste (`Raider.home`), sortie de l'état exposé, pas de tir dans son propre couvert (décalage latéral puis repli) ; collider du portail qui coulisse avec le vantail ; un ragdoll n'est figé pour libérer sa place qu'une fois retombé (bassin à moins de 0,45 m du sol et immobile, ou 1,6 s) ; appuis faits sur un écran consommés (plus de roulade au départ), Tab / Espace / Entrée rendus aux menus, A de la manette lance la partie ; 1 = pistolet, 2 = fusil ; précision comptée par salve ; ramassage pendant la roulade (`_pickups`) ; assistance de visée limitée à la portée de l'arme ; pistolet réglé par `WEAPONS.pistol` ; tôles arrachées sombres (`instanceColor.needsUpdate`) et indices de blocs recyclés (`freeBox`) ; lampes et fumigène rendus (`b.lit`) ; retour de la couche haute en temps de jeu (`upperBackT`) au lieu de `setTimeout` ; feux à cadence par seconde avec réserve de particules pour les tirs ; impacts posés sur la carrosserie réelle (raycast three.js) et effacés quand la voiture est froissée ; plus de dérive du héros penché hors jeu ; fuite des textures d'os corrigée (`dispose()` libère squelettes, matériaux et mixer) ; 6 itérations de solveur effectives (la ligne qui remettait 4 est supprimée) ; entrées réinitialisées à la perte de focus, toucher perdu purgé, manette débranchée ; son repris au retour d'arrière-plan, perte du contexte WebGL gérée ; fin de partie gardée (`onHeroDead`/`win` seulement en jeu, minuteur annulé) ; `hitStop` et secousse remis à zéro ; taille des particules indexée sur le pixel ratio.
- **Morts au pistolet** (v0.10.2) : ragdoll aussi, sans projection. Poussée faible (0,15 à 0,9 m/s dans l'axe du tir, écart latéral, légère composante verticale) et une variante tirée au sort : genoux qui lâchent (`buckle`), pivot du buste (`spin`) ou bascule, avec un écart propre à chaque membre (`noise`). Budget porté à 6 ragdolls actifs, figés au bout de 4,5 s ou dès qu'ils dorment après 1,3 s.
- **Fusil à canon scié** (v0.10.0) : `WEAPONS` dans `config.js` (pistolet, canon scié). Inventaire `hero.inv` ; `hero.ammo` / `hero.reserve` sont des accesseurs sur l'arme en main, `hero.W` ses caractéristiques. Ramassé au départ (1.8, 5.5), cartouches par 4 (`shells`). Changement d'arme : bouton du HUD, Tab ou 1/2 au clavier, Y à la manette. Tenu à une main comme le pistolet (deux canons courts, modèle `shotgunParts` dans `assets.js`). Tir : 9 plombs en raycasts avec dispersion gaussienne (0,065), dégâts 15 par plomb, dégressifs de 6 à 18 m (30 % minimum). Les plombs qui touchent un même ennemi sont cumulés dans `game.hitEnemy()` : une seule gerbe renforcée, recul (`knock.v` jusqu'à 3,8 + 5 × puissance) et étourdissement proportionnels ; une salve d'au moins 4 plombs à moins de 8 m qui tue envoie l'ennemi en ragdoll projeté dans l'axe du tir (même plafond de 4 ragdolls que les explosions). Gros éclair, gerbe d'étincelles, fumée, son grave, secousse forte, recul du héros.
- `game.toast()` existait dans les appels des ramassables mais pas dans `Game` (ajouté en v0.10.0).
- **Voitures froissées par les explosions** (v0.9.0, alternative retenue aux voxels : style PSX conservé, coût quasi nul) : `Destruction.crumpleCars()` est appelé par `blast()` pour les pièces de couvert encore en place et pour les épaves de décor (`psx.wrecks`, vidée à chaque `buildLevel`). `_dent()` déplace les sommets du modèle (géométrie clonée à la première fois) en s'éloignant du souffle, plus fort sur les faces tournées vers lui, toit qui s'affaisse ; un hachage de la position garde les sommets confondus ensemble (pas de déchirure), normales recalculées. `_burn()` noircit la carrosserie (`userData.burn`, respecté par `damageChunk`). `_hop()` soulève la voiture (parabole de 0,55 s) et la laisse retomber de travers (visuel, le collider ne bouge pas). `_panel()` arrache 1 ou 2 tôles en débris physiques. `onBurn` → `game.burning` : feu de 6 à 12 s (`fx.carFire`).
- **Murs et clôtures** (v0.5.0) : pièces PSX de valsekamerplant posées par segments qui suivent la pente (`run()` dans `level.js`) avec trous, pièces cassées et petits écarts d'angle : palissades blanches au départ, murets de brique sur la côte, clôtures grillagées sur les murs du parking et en travers de la rue transversale, palissades en béton le long du plateau et du cul-de-sac. Un InstancedMesh par pièce et par matériau.
- **Corrections de placement** (v0.5.2, revue `docs/revue-level-design-v0.5.1.md`) : `carStatic()` accepte `ground(x, z)` et pose l'épave sur la moyenne du sol sous ses 4 roues, avec tangage et roulis calculés (ordre Euler YXZ : X = tangage, Z = roulis, le modèle étant le long de Z ; l'ancienne version les inversait). Mobilier posé sur le point bas du sol (`low()`), végétation tenue à distance du mobilier (`FURNITURE`, `clear()`). Façades de la côte reculées à `FACADE` = 11,5 et découpées en modules de 4 à 6,5 m (commerce seulement si la pente sur la largeur est < 0,8 m) : jardinets derrière palissades et murets. Murets de brique en redans horizontaux (`run(..., { step: true })`). Grillages posés sur le chaperon des parapets, palissade du parking supprimée, épaves de la transversale sorties du grillage. Textures PSX en filtrage linéaire (le pack impose NEAREST). Ombres de contact et crasse peintes dans la carte de marquages du sol (`paintMarks`) : visibles aussi sans ombres temps réel. Pillards : portée `RAIDER.range` = 13 m (la caméra montre ~12,6 m devant), déclencheur E2 à z 70.
- **Couverts texturés** (v0.6.0) : `src/coverTex.js` dessine au chargement un atlas 512² de 4 tuiles (sac de jute bombé, caisse en planches, bloc de béton, carton). Le bloc unique de l'InstancedMesh des couverts est une `RoundedBoxGeometry` chanfreinée (108 triangles) ; l'attribut d'instance `aTile` choisit la tuile, le shader recadre l'UV (`atlasMaterial`). La couleur d'instance reste la teinte et sert toujours à l'usure. Aucun draw call supplémentaire, les débris gardent leur tuile.
- **Éclairage** (v0.6.0) : hémisphère 0,85, soleil 2,8 plus bas (offset [-9, 16, -8]), ombre à pleine intensité : ombres plus longues et plus denses. Ombres de contact peintes plus sombres. Tests headless : `window.__apoNoAutoQ = true` (script d'init) empêche la qualité auto de couper les ombres en rendu logiciel.
- **Escalier de flanc du quai** (v0.7.0) : 3 marches côté est (`STAIRS` = x −4 → −2,2, z 97 → 99,4). `pitHeight()` y fait une rampe continue de PIT à PIT + 1,1 (les marches visuelles sont posées dessus), la face est du quai est coupée en deux colliders et le dessus du quai n'est plus bloqué dans la `NavGrid` : héros et marcheurs peuvent monter prendre les pillards de flanc.
- **Fin de niveau** (v0.7.0) : quand le quai est nettoyé (E2 + vague 2), le portail met `FINALE.gateTime` = 25 s à coulisser dans le mur (compte à rebours dans l'objectif) pendant deux vagues finales (`LEVEL.finaleWaves` : 8 marcheurs par la rampe, puis 6 par la rampe et le quai à 11 s ; groupe `game.finale`). La tranchée de sortie devient une rampe qui remonte de PIT à TOP (z 103 → 114) entre un entrepôt en tôle (portes roulantes sur le mur du quai) et des conteneurs, vers une rue où attendent un fourgon et une voiture de police ; un fumigène rouge (`fx.flareSmoke`, 22 particules/s) marque l'extraction. Victoire à z > 117 (`exitZ`). Départ déplacé en (0.8, −4.5) pour cadrer le cul-de-sac.
- **Décor texturé** (v0.8.0) : `src/proctex.js` dessine au chargement 5 textures raccordables 512² (béton banché, brique, enduit, tôle ondulée, gravier de toit). `Builder.push(..., { mat })` écrit un attribut de sommet `aMat` (`MAT` : 0 générique, 1 béton, 2 brique, 3 enduit, 4 tôle, 5 aucune, 6 toit) ; `decorMaterial()` projette la texture en coordonnées monde selon la normale (dessus / faces X / faces Z) et la multiplie par la couleur de sommet. Façades : brique ou enduit tiré au sort, soubassement sombre, toits en gravier ; murs du parking, quai, marches en béton ; entrepôt, conteneurs, portail, rideaux de magasin en tôle. Feuillages et vitrages sans texture.
- **Sang et impacts persistants** (v0.8.0) : `src/decals.js`, un InstancedMesh de 1 400 quads (tampon circulaire) sur un atlas de 8 tuiles (5 taches de sang, gerbe allongée, impact de balle, brûlure), orientés selon la normale (au sol : pente du terrain). Chaque tir sur un zombie lance `fx.splash()` dans le sens de la balle (gerbe de sortie, retour, brume, morceaux) et pose 3 à 6 taches au sol tirées au sort (forme, taille, allongement, teinte) ; un raycast de 2,4 m derrière la cible colle une éclaboussure sur le mur ou le couvert. Mort : gerbe plus forte et flaque. Tailles réduites en v0.8.1 (tache principale 0,22 à 0,48 m). Un zombie tué ou blessé par une explosion laisse aussi gerbe et flaque. Les balles laissent un impact sur le décor statique, le sol et les couverts ; les impacts et le sang d'un bloc de couvert sont effacés quand il part en débris (`chunk.holes`, poignée [index, génération]).
- **Level design non orthogonal** (v0.5.0) : tous les couverts prennent un `yaw` libre (calculs de couvert dans le repère local du couvert : `coverInfoFrom`, `coverWorldRect`), voitures garées de travers, accident en diagonale au carrefour, épaves et barricades en biais.
- **Ambiance par niveau** : `LEVEL.ambiance` (fond, brouillard, hémisphère, soleil, intensité d'ombre, exposition). Niveau 1 = jour gris.

## Contraintes non fonctionnelles

- Cible : Samsung S23, 60 fps visés, 30 fps plancher.
- Simulation à pas fixe 60 Hz, rendu interpolé (écrans 120 Hz).
- Budget physique : 70 débris max, débris recyclés après 7 s, 6 ragdolls max. Le HUD affiche fps, temps de step physique et nombre de corps.
- Qualité auto : si les fps restent sous 42 pendant 4 s, l'ombre portée est coupée et le pixel ratio passe à 1. Choix manuel sur l'écran titre (mémorisé en localStorage).
- Décor statique fusionné en 1 draw call (couleurs de sommets). Blocs et accessoires : 2 InstancedMesh. Pièces de voitures : 1 draw call chacune. Mesure headless au parking : 125 draw calls, 430 k triangles ombres comprises.

## Crédits

- Personnages et animations : Quaternius (CC0).
- Voitures : « PSX Style Cars » de GGBotNet (CC0).
- Murs et clôtures : « PSX style modular walls & fences » de valsekamerplant (CC0 selon la page du pack ; textures issues de textures.com d'après l'auteur).

## Points de vigilance

- Les noms d'os du squelette UE (`pelvis`, `spine_02`, `hand_r`…) sont utilisés en dur par `ragdoll.js` et le découpage haut/bas du corps (`assets.js`).
- Les translations des animations UAL1 sont multipliées par 100 à la conversion (FBX en centimètres).
- Les vêtements sont calculés dans le shader à partir de la pose de liaison (T-pose, Y-up). Changer de modèle de base implique de revoir les seuils.
- Couverts alignés sur les axes uniquement (`rot: 1` = tourné de 90°).
