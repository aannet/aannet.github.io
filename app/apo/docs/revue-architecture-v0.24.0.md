# APO 0.24.0 : revue d'architecture

Périmètre : `src/` (36 fichiers, 5 826 lignes : moteur 4 645, niveaux 655, bibliothèque 526), `tools/inventory.mjs`, `tools/build.mjs`, les deux bundles. Version 0.24.0, commit `6204002`. Les références `fichier:ligne` renvoient à ce commit. Forme reprise de `revue-architecture-v0.10.2.md`.

Gravité : **bloquant** (empêche de refactoriser sans risque), **important** (coûte à chaque ajout ou diverge déjà), **mineur** (propreté). Coût : **S** moins d'une heure, **M** une à quatre heures, **L** plus.

## Verdict

- Le nettoyage de la v0.10.2 a tenu. Le code mort certain tient en une vingtaine de lignes, une vingtaine d'exports inutiles, 6 champs de configuration jamais lus et une texture de 41 Ko chargée pour rien. Moins de 0,5 % du code.
- Le code dupliqué réel fait environ 260 lignes (4,5 %). Quatre de ces duplications divergent déjà. Le panoramique audio a deux signes opposés selon le son. La teinte des voitures a deux formules. `MELEE.max` et `MELEE.hache.cut` sont ignorés. `def.horde` n'est surchargé qu'à moitié.
- Ajouter un type d'ennemi ou de ramassable touche 4 à 6 fichiers. Le dispatch se fait par chaînes de caractères (`game.spawn`, `Hero._pickups`, `buildPickups`, `library.js`). C'est le chantier à faire avant le lot 3 « les spéciaux ».
- La bibliothèque recopie à la main 12 règles du moteur. Trois sont déjà fausses : Hurleurs et Blindés comptés comme zombies, Coureurs absents, 114 colliders PSX ignorés au niveau 1. Son bundle est à 86 % un second Three.js.
- Moteur et niveaux : le moteur ne connaît plus aucun niveau par son nom. Il garde des hypothèses du niveau 1 (axe +Z, banc au carrefour, texte de fin). Les niveaux contiennent 38 % de code, dont des aides recopiées trois fois et des numéros de matière internes au moteur.
- Le filet de tests (`/home/claude/tools/tests/`, 20 scripts) n'est pas dans le dépôt. `CLAUDE.md` le place dans `tools/tests/`, qui n'existe pas. Tant que c'est le cas, aucune refactorisation n'est sûre.

Confiance : 90 % sur les constats mesurés (grep, scripts), 70 % sur les coûts.

---

## 0. Méthode et preuves

Scripts dans `/home/claude/work/revues/`. Rien n'a été modifié dans `/home/claude/apo` hors ce fichier.

| Script | Rôle | Sortie |
|---|---|---|
| `exports.mjs` | exports jamais importés, imports jamais utilisés, graphe des imports | `exports.txt` |
| `props.mjs` | propriétés écrites mais jamais relues (heuristique, vérifiée à la main, croisée avec les tests Python) | `props.txt` |
| `clones.mjs` | clones par fenêtres de jetons (35 jetons exacts ; 45 jetons à identifiants normalisés) | `clones-t1.txt`, `clones-t2.txt` |
| `trace-grass.mjs` | rejoue `placeDecor` + `grassPatches` comme la bibliothèque, puis avec des colliders PSX | console |
| `grass-covers.mjs` | brins d'herbe posés sous l'empreinte d'un couvert | console |
| `meta.mjs` | composition des deux bundles (métafichier esbuild) | console |
| `bundle.mjs` | empaquette un script d'analyse pour Node (résolution de `three`) | — |

Le détecteur de clones trouve 276 lignes en copie exacte. Les deux tiers sont des données de niveau (listes de couverts, de ramassables), ce qui est normal. Le chiffre de 260 lignes de duplication réelle vient du recensement à la main de la partie 3.

---

## 1. Suivi de la revue v0.10.2

| Recommandation | État | Preuve en 0.24.0 |
|---|---|---|
| 1.1 Code mort certain (166 l.) | Traité | `kit.js` sans `carModel`, `fence` ; `psxkit.js` sans `has`, `size` ; `physics.js` sans `overlapSphere` |
| 1.2 `Hero.cover`, `lastAlong`, `kills`, `hurtT` | Non traité | `actors.js:83-86`, voir M3 |
| 1.2 `spec.rot` | Non traité | `covers.js:56` le lit encore ; README:187 périmé |
| 1.2 / R16 pistolet en double | Partiel | le tir lit `this.W` ; `HERO.fireDelay`, `damage`, `range` restent, morts (`config.js:17-18`) |
| 1.2 Ambiance par défaut écrasée | Non traité | `game.js:34-35`, `game.js:55-57` |
| 1.2 Exports inutiles | Non traité, aggravé | 21 exports sans importateur (M6) |
| 1.3 Bugs (solveur, fuite d'os, `setTimeout`, textures, partage) | Traités | restent `destruction.js:218` (branche morte) et 4 `setTimeout` sonores dans `audio.js`, sans risque |
| 1.3.5 Commentaire « aucun Math.random » | Non traité | `noise.js:1` contredit par `terrain.js:27-45` |
| R1 `rng` | Traité | `noise.js:13` ; ré-export « compat » mort `proctex.js:4` |
| R2 `grain` | Partiel | `terrain.js:14-16` garde sa variante au `Math.random` |
| R3 `canvasTexture` | Partiel | 4 `CanvasTexture` à la main `terrain.js:105-121`, 1 dans `game.js:24` |
| R4, R5, R6 atlas, tuiles, `patchShader` | Traités | plus aucun `onBeforeCompile` hors `shader.js` |
| R7 trottoirs sur `decorMaterial` | Non traité | `terrain.js:176-212`, inscrit en dette |
| R8 cache de session | Traité | `SESSION`, `TERRAIN_TEX`, `ATLAS` |
| R9 `noise.js` | Traité | ré-export « compat » mort `terrain.js:9-10` |
| R10, R11 empreintes, données | Traités | `levelkit.js` `foot`, `contactList` |
| R12 `game.spawn` | Traité | mais dispatch en ternaires (D3) |
| R13 teinte des voitures | Non traité, divergent | `destruction.js:130` (gris) contre `:331` (chaud), voir D8 |
| R14 repère local d'un couvert | Non traité | 5 copies, voir D7 |
| R15 boîte tournée | Non traité | 3 copies de plus dans `levelkit.js`, voir D7 |
| R17 registre de propriété | Non traité, aggravé | 5 conventions au lieu de 4, voir D11 |
| R18 boîtes des voitures | Traité | `psxkit.js:81-90` |
| R19 numéros de matière | Partiel | `structures.js` et `library.js` passent par `MAT` ; `kit.js` (5) et niveaux (17) écrivent des nombres, voir S6 |
| §3.1 niveau 1 dans `game.js` | Traité pour les textes et l'import | restent axe +Z, pillard vers −Z, rayons de réveil, ramassables dans `Hero`, texte de fin par défaut (partie 4) |
| §4 `Shared` / `LevelScope` | Non traité | voir D11 |
| §4 arborescence `engine/`, `kits/` | Non traité | 36 fichiers à plat dans `src/` ; à faire seulement si un second jeu partage le moteur |

---

## 2. Code mort

| # | Fichier:ligne | Élément | Preuve | Gravité | Correction | Coût |
|---|---|---|---|---|---|---|
| M1 | `destruction.js:2`, `:3` | imports `RAPIER`, `groups` | jamais utilisés dans le fichier (`exports.txt`) | mineur | retirer | S |
| M2 | `destruction.js:218` | repli `setTimeout(go, …)` | `dest.after` est toujours posé (`game.js:84`) | mineur | `this.after(delay, go)` seul | S |
| M3 | `actors.js:83`, `:85`, `:86`, `:187`, `:435` | `Hero.cover`, `lastAlong`, `kills`, `hurtT` | écrits, jamais lus ; les éliminations sont dans `game.kills` | mineur | retirer | S |
| M4 | `config.js:17-18` | `HERO.fireDelay`, `damage`, `range` | aucun lecteur ; seuls `HERO.mag` et `HERO.reserve` servent (`actors.js:80`) | mineur | retirer, initialiser l'inventaire depuis `WEAPONS.pistol.mag` | S |
| M5 | `config.js:38-41` | `MELEE.*.max`, `MELEE.hache.cut` | aucun lecteur ; `_meleeHit` plafonne à 3 en dur (`actors.js:125`), le démembrement ne regarde que `power` | **important** | brancher (`hits.slice(0, M.max)`, `cut` dans `Dismember.consider`) ou retirer ; c'est un réglage ignoré, voir T2 | S |
| M6 | 21 exports | `kit.js:7,58-101,148` (13), `levelkit.js:155,172`, `terrain.js:27`, `physics.js:91`, `psxkit.js:7`, `dismember.js:8`, `proctex.js:94`, `config.js:4` | aucun importateur (`exports.txt`) ; seuls `KIT`, `Builder`, `building` sortent de `kit.js` | mineur | retirer le mot-clé `export` | S |
| M7 | `proctex.js:4`, `terrain.js:9-10` | ré-exports « compat » | aucun importateur ; `terrain.js` n'utilise pas `hash2`, `vnoise`, `smooth` | mineur | retirer | S |
| M8 | `game.js:230` | `actor._melee` | écrit, jamais lu ; `deflect` reçoit `melee` en argument | mineur | retirer | S |
| M9 | `hud.js:13`, `assets.js:174` | `HUD.banT`, `Animator.layered` | écrits, jamais lus | mineur | retirer | S |
| M10 | `levels/l3.js:8` | `ZONES` | une seule occurrence (la déclaration) | mineur | retirer, ou s'en servir pour les déclencheurs | S |
| M11 | `fir.js:12`, `:15` ; `assets/fir/trunk_a.webp` | texture du tronc de la variante a | la variante a est sautée (`fir.js:17`) ; 41 Ko téléchargés à chaque démarrage | mineur | ne plus charger `trunk_a` | S |
| M12 | `fir.js:70` | `im.computeBoundingSphere()` | avalé par le commentaire de fin de ligne ; Three le calcule à la demande, donc sans effet visible | mineur | remettre l'appel avant le commentaire | S |
| M13 | `psxkit.js:98` | `bb` renvoyé par `carPieces` | aucun appelant ne le lit (`covers.js:47` lit `pc.bb`) | mineur | ne pas le renvoyer | S |
| M14 | `game.js:34-35`, `:55-57` | fond, brouillard, couleurs et intensités des lumières | toujours écrasés par `applyAmbiance` avant le premier rendu | mineur | créer les objets sans valeurs de jeu | S, à tester |
| M15 | `actors.js:59`, `:461` | `this.game.dismember?.` | `Dismember` est toujours créé (`game.js:86`) | mineur | appel direct | S |
| M16 | `levels/l1.js:280` | `const LV = LEVEL1` | alias lu une fois (`l1.js:126`) | mineur | lire `LEVEL1` | S |
| M17 | `assets/male.glb`, `female.glb`, `anims.glb`, `psx.glb` | 2,0 Mo versionnés | intermédiaires de `tools/pack.mjs`, non chargés à l'exécution, non publiés | mineur | les garder hors du dossier servi (`build/`) ou documenter | S |

Total : environ 20 lignes, 21 exports, 6 champs de configuration, 41 Ko d'asset.

---

## 3. Code dupliqué et à factoriser

| # | Duplication | Où | Gravité | Correction | Coût |
|---|---|---|---|---|---|
| D1 | Parcours linéaire de `enemies` avec `Math.hypot` | 17 boucles : `actors.js:95,118,366,531,685` ; `horde.js:20,35,40,72` ; `thrown.js:48,73` ; `game.js:279` ; `hud.js:151`… | important | `game.enemiesNear(x, z, r, pred)` et `nearestInCone(origin, dir, range, cos)` ; prépare une grille spatiale (revue optimisations) | M |
| D2 | Dispatch des ramassables par préfixe (`m_`, `t_`, `lure`, `shotgun`…) | `actors.js:270-286` (effets), `pickups.js:27-35` (maillage, couleur d'anneau), `hud.js:149-150` (noms) | important | registre `PICKUPS[kind] = { mesh, ring, apply(hero), label }` ; un nouvel objet = une entrée | M |
| D3 | Dispatch des ennemis par chaîne | `game.js:131` (ternaires, repli silencieux sur `Walker`), `horde.js:54` (`'runner'`), `library.js:71`, `library.js:94` | important | registre `ENEMIES[kind] = { cls, look, sex, label }` lu par `spawn`, la bibliothèque et la validation de niveau (S7) | M |
| D4 | Tir du pillard : deux chemins | `actors.js:692-702` (`shootZombie`) et `:740-772` (`shoot`) : origine, traceur, son, bruit, animation recopiés | mineur | `_fireFx(origin, dir, end)` commun ; la cible devient un paramètre | S |
| D5 | Panoramique audio | `actors.js:546`, `:628` donnent `(pos.x − cible.x) / 10` ; `:699`, `:769` donnent l'opposé. Le panner est recopié 3 fois dans `audio.js:20-21,53,67-68` | **important** | `panOf(x)` unique dans `audio.js`. Caméra derrière en −Z : l'écran droit est −X, donc `enemyShot` a le bon signe, `groan` et `scream` sont inversés. À confirmer à l'oreille (T1) | S |
| D6 | Éjection d'un corps dynamique (impulsion et couple aléatoires) | `destruction.js:160-161`, `dismember.js:109-111` | mineur | `phys.kick(body, dir, power, spread)` | S |
| D7 | Rotation d'un repère local (R14, R15) | `destruction.js:55,94,104,111-112,259` ; `covers.js:62` ; `levelkit.js:76-79` (boîte tournée vers boîte englobante), `:189-192`, `:211-214` (point dans une boîte tournée) | important | `rotY.js` : `toWorld`, `toLocal`, `obbAabb`, `inObb`, `obbDist` | S |
| D8 | Teinte des voitures (R13) | `destruction.js:130` `setScalar(…)` (gris) ; `:331` `setRGB(1, 0.96, 0.92)` (chaud) : une voiture brûlée puis touchée perd sa teinte chaude | important | `_carTint(u)` unique | S, à tester |
| D9 | Instanciation par tranches de 16 m | `kit.js:40`, `props.js:56`, `fir.js:64`, `terrain.js:82` | mineur | `SLICE = 16` et `sliceKey(z)` partagés | S |
| D10 | Décodage base64 | `assets.js:20`, `fir.js:7` | mineur | un `b64()` dans `noise.js` ou `canvas.js` | S |
| D11 | Libération des ressources (R17) | `game.js:112-118` : 5 conventions (`userData.own`, `geometry.userData.shared`, `map.userData.psx`, `userData.u`, `userData.ownGeo`) ; 21 écritures de `userData.shared` dans 12 fichiers ; `library.js:160-166` et `:237` ont leur propre `disposeTree` et leur propre libération de personnage (`actors.js:67-72`) | important | registre `scope.own(obj)` au chargement, `scope.dispose()` ; ressources de session marquées par un seul helper `keep(obj)` | M |
| D12 | Petites aides | `rnd` ×3 (`actors.js:11`, `horde.js:8`, `fx.js:63`), vecteur haut ×3 (`horde.js:94`, `thrown.js:6`, `ragdoll.js:30`) + 6 en ligne | mineur | `util.js` : `rnd`, `gauss`, `lerpAngle`, `yawOf`, `UP` | S |
| D13 | Aides des niveaux recopiées | trottoirs et `onWalk` : `l1.js:48-56`, `l2.js:13-18`, `l3.js:28-34` ; `rect`, `line`, `blob` de peinture : `l1.js:70,84`, `l2.js:31,36`, `l3.js:148,162,174` ; façades de `l1.js:259-277` contre `streetRow` (`levelkit.js:155-163`) | important | `levelkit` exporte `sidewalks(rects)` et des opérations de peinture (`paint.rect/line/blob`) ; voir S4 | S |
| D14 | Textures de sol procédurales | `terrain.js:13-45` : propre `grain` au `Math.random`, propre `canvasTex` | mineur | `canvas.js` (`grain`, `rng` à graine) | S, à tester (rendu `?assets=proc`) |
| D15 | Identifiants d'herbe | `levelkit.js:201`, `:227` ; `main.js:66` ; `l3.js:39,55` | mineur | `GRASS = { fresh, dry }` exporté par `levelkit.js` et lu par `main.js` | S |
| D16 | Pétard : deux maillages, deux balistiques | maillages `pickups.js:14` et `horde.js:96-97` ; vol en arc `horde.js:61-85` contre balistique `thrown.js:35-60` ; `actors.js:154` recopie le getter `facing` (`:91`) | important | le pétard devient un type `THROWN.petard = { lure: 5, … }` lancé par `Thrown` ; `Horde` garde la logique du leurre seule | M, à tester |
| D17 | Démembrement : `strip` recopie `detach` | `dismember.js:125-126` contre `:103-104` | mineur | `_collapse(actor, limb)` | S |
| D18 | Variante d'un prop, d'un sapin, d'un buisson | `props.js:55` `(d.v ?? 0) % n` ; `fir.js:64` `t.v % n` ; recopiées dans `library.js:58,219,225` | mineur | `variantOf(v, n)` exporté par `props.js` et `fir.js` | S |
| D19 | Valeurs en dur au lieu de la configuration | `actors.js:282` `s.reserve += 4` (`WEAPONS.shotgun.pickup` vaut 4) ; `:283` `+45` santé | mineur | lire la configuration (`PICKUPS` de D2) | S |

Les tables recopiées par la bibliothèque (environ 30 lignes) sont traitées en partie 5.

---

## 4. Séparation moteur / niveaux

### 4.1 Le moteur connaît encore le niveau 1

| # | Fichier:ligne | Fuite | Gravité | Correction | Coût |
|---|---|---|---|---|---|
| S1 | `game.js:99-100`, `:139`, `:211` ; `director.js:75` (`triggerZ`) | progression supposée vers +Z : caméra derrière en −Z, avance de +0,6 en Z, déclencheur de rencontre en Z | mineur aujourd'hui (les trois niveaux montent en Z) ; bloquant le jour d'un niveau en X | `def.camera.forward` (yaw), offset tourné ; `encounter({ trigger: { zone } })` | M, à tester |
| S2 | `actors.js:661` | pillard tourné vers −Z à l'apparition | mineur | `yaw` en donnée de spawn, ou tourné vers le héros au réveil | S |
| S3 | `actors.js:547`, `:722` | rayons de réveil 8 m (marcheur) et 15 m (pillard) en dur | mineur | `WALKER.wake`, `RAIDER.wake` dans `config.js`, surchargés par spawn | S |
| S4 | `bench.js:6`, `main.js:80` | banc au carrefour du niveau 1 (`SPOT = { x: 0, z: 50 }`), relance de `LEVELS[0]` | mineur | `def.bench = { x, z }` ; le banc refuse un niveau qui n'en a pas | S |
| S5 | `hud.js:65` | texte de fin par défaut « Tu as quitté la rue » (niveau 1) | mineur | défaut neutre (« Sorti ») ; les trois niveaux ont `endText` | S |
| S6 | `levelkit.js:135-143` | noms du kit traités à part dans le chargeur : `tree` et `bush` remplacés par les sapins, `lamp` allumé la nuit | mineur | propriétés du registre : `KIT.tree.instanced = 'fir'`, `KIT.lamp.light = { dx, y }` | S |
| S7 | `levelkit.js:127`, `:168` ; `covers.js:39` | empreinte d'épave (2,9 × 1,35) recopiée de celle du couvert voiture ; empreinte de baril en dur | mineur | `CAR_FOOT` partagé ; empreinte du baril dans la table des accessoires de `destruction.js:180-186` | S |
| S8 | `levelkit.js:65`, `library.js:50` | porte par défaut `'slidingGate'` écrite deux fois | mineur | `DOOR_KIT` exporté, ou `kit` obligatoire | S |
| S9 | `actors.js:156`, `:621` | `HORDE.lureThrow` et `HORDE.screamRunners` lus en direct, pas via `game.horde.C` : `def.horde` ne les surcharge pas | important (piège pour le premier niveau qui surchargera la horde) | lire `game.horde.C` | S |
| S10 | `terrain.js:147-161` | trois canaux de matière figés (asphalte, béton, herbe) | mineur | palette en donnée (`terrain.palette`), à faire avec un niveau qui en a besoin | M |

### 4.2 Les niveaux contiennent du moteur

Mesure à la main : 250 lignes de code sur 650 (38 %). `l1.js` : 118 sur 281 (relief, peinture, `build`). `l2.js` : 23 sur 85. `l3.js` : environ 110 sur 284 (générateurs `edgeGrowth`, `cracks`, `thicket`, `junk`, peinture). L'en-tête de `l3.js:3` dit « uniquement des données ».

| # | Fichier:ligne | Fuite | Gravité | Correction | Coût |
|---|---|---|---|---|---|
| S11 | `l1.js:4`, `:259-277` | import de `building` depuis `kit.js` et boucle de façades : recopie de `streetRow` avec d'autres tirages | important | `streetRow` accepte `w`, `shopP`, `escapeP` et un `seed` initial ; `build()` disparaît, au prix d'un contrôle visuel si les tirages changent | S, à tester |
| S12 | `l1.js:202-204,216`, `l3.js:200-221` (17 entrées) ; `kit.js:112-149` | numéros internes `mat: 1`, `mat: 4`, `mat: 7` dans les données | important | `mat: 'concrete'` résolu par `STRUCT.box` via `MAT` ; `kit.js` passe à `MAT.*` | S |
| S13 | `l1.js:70-81`, `l2.js:31-33`, `l3.js:148-158` | le niveau peint les canaux R, G, B en sachant que R = asphalte, G = béton, B = herbe ; le canal B de la couche de reprise est aussi réservé par le moteur à l'herbe (`levelkit.js:37`) | important | opérations nommées : `paint.material('asphalt', rect)`, `paint.growth('leaves', blob)` ; le moteur garde la correspondance canal/matière | M |
| S14 | D13 | aides `rect`, `line`, `blob`, trottoirs recopiées dans les trois niveaux | important | voir D13 | S |
| S15 | `l3.js:41-75` | générateurs de végétation et de déchets propres au niveau 3, réutilisables | mineur | les déplacer dans un module `scatter.js` quand un niveau 4 en aura besoin | M |

Ce qui reste légitimement du code dans un niveau : le relief (`ground(x, z)`) et quelques expressions de placement (`flatMap`). Le reste peut devenir des données.

### 4.3 Contrat de niveau sans validation

Une faute de frappe dans `kind` donne un marcheur sans message (`game.js:131`). Un type de couvert inconnu donne un `console.warn` (`destruction.js:51`). Un `k` inconnu dans `decor` ou `structures` plante le chargement (`levelkit.js:91`, `:143`). Aucun schéma ne liste les champs lus : 21 champs `def.*` dans le moteur.

| # | Correction | Gravité | Coût |
|---|---|---|---|
| S16 | `validateLevel(def)` au chargement en local : clés connues, `kind` dans `ENEMIES`, `k` dans `KIT`/`STRUCT`, `type` dans `COVERS`, ramassables dans `PICKUPS` ; erreur lisible avec l'identifiant de l'entrée | important | S |

### 4.4 Ordre du chargeur

`grassPatches` est appelé avec les colliders du décor seulement (`levelkit.js:29`). Les couverts (`:45`), les braseros (`:50`) et les props solides (`:56`) arrivent après. Mesure (`grass-covers.mjs`) : 60 brins sous l'emprise d'un couvert au niveau 1, 21 au niveau 2, 34 au niveau 3. Ils apparaissent quand le couvert est détruit.

| # | Correction | Gravité | Coût |
|---|---|---|---|
| S17 | passer à `grassPatches` les colliders du décor, les empreintes des couverts (`coverFoot`), les barils et les props `solid` | mineur | S, à tester (l'herbe bouge, triangles et parité à remesurer) |

---

## 5. Bibliothèque des assets

### 5.1 Couplage au chargeur

`traceLevel` (`library.js:37-74`) rejoue `levelContext` + `placeDecor` avec des objets factices. L'interface entre les deux est implicite.

| # | Fichier:ligne | Constat | Gravité | Correction | Coût |
|---|---|---|---|---|---|
| B1 | `library.js:43` | remplace la méthode interne `Builder.push` | important | `Builder` accepte un `sink` (enregistreur) ; la bibliothèque passe un enregistreur, le jeu le constructeur | M |
| B2 | `library.js:44-47` | faux `PSXKit` : `place()` ne renvoie aucun collider, `carStatic()` une boîte fixe. Mesure (`trace-grass.mjs`) : au niveau 1, l'herbe de la bibliothèque voit 114 colliders au lieu de 228 et compte 1 054 brins au lieu de 1 021 (+3 %) ; niveau 2 : +5 % ; niveau 3 inchangé | important | sortir le calcul du collider de `PSXKit.place`/`carStatic` en fonction pure (boîte de la pièce) ; l'inventaire fournit les boîtes (`tools/inventory.mjs`) | M |
| B3 | `library.js:40` | recopie `Terrain.heightAt` sur la fonction analytique (le jeu interpole la grille) | mineur | `Terrain` sans `build()` est déjà léger : l'instancier | S |
| B4 | `library.js:50`, `:60-65` | recopie la boucle des portes et le contexte passé à `COVERS[t].build` (`destruction.js:56-66`) ; une nouvelle clé de contexte casse la bibliothèque sans erreur au build | important | exporter `coverBuildContext(spec, sink)` depuis `destruction.js` ; portes rejouées par `placeDecor` | S |
| B5 | `levelkit.js:100-152` | une structure qui appellerait `ctx.dest` ou `ctx.phys` planterait la bibliothèque (ils valent `undefined` dans le rejeu) | mineur | documenter les clés de `ctx` accessibles au rejeu, ou les fournir en factice | S |

### 5.2 Tables écrites à la main, qui vont diverger

| # | Fichier:ligne | Table | Recopie de | Déjà faux ? | Correction | Coût |
|---|---|---|---|---|---|---|
| B6 | `library.js:71`, `:94` | `CHAR_VARS`, correspondance `kind` → apparence | `game.spawn`, constructeurs `Runner`, `Screamer`, `Armored` (`actors.js:594,610,645`) | **oui** : 4 Hurleurs et 4 Blindés comptés comme zombies, Coureurs de la horde absents, apparences du lot 1 et 2 invisibles | registre `ENEMIES` (D3) avec `look` ; la bibliothèque l'itère | M |
| B7 | `library.js:77-84` | `PHOTO_USE` | branches de `decorMaterial` (`proctex.js:113-139`) et du shader du terrain | pas encore | chaque texture photo déclare son usage à côté de son chargement (`photo.js`) : `PHOTO_USE` vit là | S |
| B8 | `library.js:86-92` | `PROC` (textures procédurales, règles `() => false`) | `decorMaterial` | pas encore | idem B7, dans `proctex.js` | S |
| B9 | `library.js:93` | `TILE_NAMES` | `TILE` (`coverTex.js:8`) | non | `TILE = { sandbag: { i: 0, label } … }` | S |
| B10 | `library.js:95` | `isCar` (expression régulière) | modèles de voitures du pack PSX | non | liste `PSX_CARS` dans `psxkit.js` | S |
| B11 | `library.js:248`, `:265` | graines par entrée du kit, paramètres par défaut (`hx`, `hz`, `h` de `slidingGate`) | `KIT` | non | `KIT[k].seeds`, `KIT[k].preview` | S |
| B12 | `library.js:58,219,225` | règles de variante | `props.js:55`, `fir.js:64` | non | D18 | S |
| B13 | `library.js:67-68` | tuile neutre portée par les tôles arrachées | `destruction.js:337-346` | non | constante `PANEL_TILE` exportée | S |
| B14 | `tools/inventory.mjs:27`, `:34`, `:42-44` | motif `__n` des variantes, groupes du sapin, clés du pack | `props.js:16`, `fir.js:19`, `tools/pack.mjs:4`, `assets.js:21` | non | une liste `PACK_KEYS` partagée par `pack.mjs`, `inventory.mjs` et `assets.js` ; le motif `__n` dans un module commun | S |
| B15 | — | modèles procéduraux du lot 2 (armes de fortune, objets à lancer, pétard, ramassables, moignon, accessoires de `destruction.js:180-186`) | `thrown.js`, `pickups.js`, `dismember.js` | **oui** : absents de la bibliothèque, alors que l'en-tête dit « rien n'est listé en dur » | registre `PICKUPS` (D2) et table des accessoires itérés par la bibliothèque | M |

### 5.3 Bundle

Mesure (`meta.mjs`) : `library.js` fait 754 Ko, dont 652 Ko de Three.js (86 %). Le jeu en contient déjà 635 Ko. Le reste : 26 Ko pour `library.js`, 33 Ko de niveaux, 7 Ko d'inventaire.

Comme le bundle est séparé, ses modules ont leur propre état : `FIR`, `PROPS`, `ATLAS`, `SESSION`. À l'ouverture, la bibliothèque recharge le sapin et les props, retélécharge et redécode le pack de 2,7 Mo (`library.js:157-158`), alors que le jeu les tient en mémoire. `main.js:141-145` doit masquer `window.__THREE__` pour éviter l'avertissement « Multiple instances ».

| # | Correction | Gravité | Coût |
|---|---|---|---|
| B16 | `main.js` expose `window.APO_CORE = { THREE, assets, FIR, PROPS }` ; `tools/build.mjs` marque `three` comme externe pour la bibliothèque (plugin qui renvoie `window.APO_CORE.THREE`). Bundle ramené vers 100 Ko, état partagé, plus de rechargement | important | M |
| B17 | Variante plus simple : garder deux Three.js, mais passer `game.assets` à `APO_LIBRARY.open()` pour éviter de redécoder le pack | mineur | S |

---

## 6. Ajouts récents

### 6.1 `horde.js`

Bon découpage : bruit, appel, leurre. Surcharge par niveau via `this.C` (`horde.js:14`).

- Le leurre a son propre vol, son propre maillage et sa propre libération (`horde.js:61-91`), parallèles à `Thrown` (D16).
- `call()` choisit les cellules par tirage au hasard (`horde.js:45-51`, 500 essais) : correct, mais le même besoin existe dans `bench.js:62-65`. Une `grid.randomCell({ near, dmin, dmax, hidden })` servirait aux deux. Mineur, S.
- `horde.js:73` filtre `e.kind !== 'zombie'` : faction par chaîne (6.6).
- Les deux messages de `call()` sont choisis par la valeur de `why` (`horde.js:57`) : passer le texte en argument. Mineur, S.

### 6.2 `thrown.js`

Module court et lisible. Trois points.

- `e.stun !== undefined` sert de test « est un zombie » (`thrown.js:65`, `:73` ; `actors.js:128`). Le pillard n'a pas `stun`, donc ni la mêlée ni les objets ne l'étourdissent, et l'extincteur joue `zIdle` (`thrown.js:73`) en supposant un zombie. Correction : `e.addStun(t)` sur `Enemy`, chaque classe décide. Important, S.
- Le nuage d'extincteur écrit directement dans le pool `fx.norm.emit` (`thrown.js:72`) : ajouter `fx.cloud(p)` comme les autres effets. Mineur, S.
- Les matériaux de `thrownMesh` ne sont pas marqués partagés (`thrown.js:11`) alors que leurs géométries le sont. Un objet à lancer posé en ramassable est libéré au changement de niveau, puis le cache le resservira libéré. Three le renvoie au GPU, rien ne casse, mais c'est l'incohérence que D11 doit supprimer. Mineur, S.

### 6.3 `Runner`, `Screamer`, `Armored` (`actors.js:592-653`)

La spécialisation par crochets (`special`, `afterAttack`, `deflect`, `onHurt`) sur `Walker` tient bien. Constats :

- Les apparences sont écrites dans les constructeurs (`actors.js:594`, `:610`, `:645`) et la bibliothèque ne peut pas les lire (B6).
- `Walker` garde `WALKER.speed` et `WALKER.attackTime` comme références de clip (`actors.js:511`, `:514`, `:581`) : renommer en `CLIP.zWalk.speed` pour ne pas les confondre avec les réglages du type. Mineur, S.
- `Armored.deflect` est appelé par `game.hitEnemy` (`game.js:231`), qui lit `actor.C.front` : le coefficient vit dans la classe, la décision dans `Game`. Laisser `deflect` renvoyer le multiplicateur. Mineur, S.

### 6.4 `dismember.js`

Bien isolé, calcul des sous-ensembles mis en cache par géométrie.

- Couplage temporel : `game.hitEnemy` pose `actor._lastHit` et `_lastHitT` (`game.js:238`) pour que `Enemy.damage` les relise et les passe à `consider` (`actors.js:460-462`). La puissance passe aussi par `this.power` (`actors.js:457`), relue par `onHurt` (`:522`, `:666`). Correction : `damage(n, { dir, point, power, explosive, melee })`. Important, M, à tester (tests `dismember`, `factions`, `melee`).
- `Dismember` écrit des champs privés sur l'acteur (`cut`, `cutBones`, `_cutT`). Acceptable ; à documenter dans `Enemy`. Mineur.
- `strip` recopie le début de `detach` (D17).

### 6.5 `grassPatches` (`levelkit.js:185-232`)

- Renvoie un tableau de brins avec une propriété `patches` collée dessus (`:187`). Renvoyer `{ tufts, patches }`. Mineur, S.
- La peinture des taches au sol vit dans le chargeur (`levelkit.js:32-40`) : à déplacer dans `terrain.js` ou dans les opérations de peinture de S13. Mineur, S.
- Deux variantes du test « point dans une boîte tournée » (`:189-192`, `:211-214`) en plus de celle de la grille (D7).
- Ignore couverts, barils et props solides (S17).
- Variantes en dur `[3, 4, 0]` et `[4, 1, 3]` (`:206`, `:227`) et identifiants d'asset (D15) : une table `GRASS = { fresh: { id, light: [3, 4, 0] }, dry: … }`. Mineur, S.

### 6.6 Factions

Les factions reposent sur `kind` : `kind !== 'raider'` (`actors.js:532`), `kind === 'raider'` (`:686`), `kind !== 'zombie'` (`horde.js:73`), `kind === 'zombie'` (`game.js:298`). Le héros et les ennemis n'ont pas la même signature de dégâts : `Hero.damage(n, from)` contre `Enemy.damage(n, dir, explosive, power)`, d'où la branche de `actors.js:559` et les deux tirs du pillard (D4).

Correction : `faction` sur chaque classe (`'dead'`, `'human'`, `'hero'`), `hostile(a, b)` dans un module, signature de dégâts unique (6.4). Important, M, à tester. À faire avant le lot 5 « le camp » (humains alliés) et le lot E de D-30 (humains coordonnés).

---

## 7. Plan d'action

Ordre : d'abord ce qui protège (tests), puis ce qui ne change rien à l'écran, puis ce qui demande un essai.

### 7.1 Sûr : aucun changement de comportement

Contrôle : `parity.py` (399 colliders, 2 983 cellules au niveau 1), `flow4`, `flow-l2`, `flow-l3`, `switch`, `library`, `horde`, `melee` au vert, bundles reconstruits.

| Ordre | Action | Constats | Coût |
|---|---|---|---|
| 1 | **Versionner `tools/tests/` dans le dépôt** (copie de `/home/claude/tools/tests/`, port en argument), corriger le chemin dans `CLAUDE.md:19` et `README.md:122-124` | prérequis, **bloquant** | S |
| 2 | Retirer le code mort | M1-M4, M6-M10, M13, M15, M16 | S |
| 3 | `util.js` (`rnd`, `gauss`, `lerpAngle`, `yawOf`, `UP`), `b64` unique, `SLICE` | D9, D10, D12 | S |
| 4 | `rotY.js` : `toWorld`, `toLocal`, `obbAabb`, `inObb`, `obbDist` | D7 (R14, R15) | S |
| 5 | Lire `game.horde.C` dans `actors.js` (aucun niveau ne surcharge aujourd'hui) | S9 | S |
| 6 | `MAT` par nom : `kit.js` en `MAT.*`, `mat: 'concrete'` dans les niveaux | S12 (R19) | S |
| 7 | Aides de niveau dans `levelkit.js` : `sidewalks()`, `paint.rect/line/blob` ; les trois niveaux les importent (canevas identiques, vérifier par `objdump.py`) | D13, S14 | S |
| 8 | Registres `ENEMIES` et `PICKUPS` ; `game.spawn`, `Hero._pickups`, `buildPickups`, `hud.js` et la bibliothèque les lisent | D2, D3, D19, B6, B15 | M |
| 9 | `validateLevel(def)` en local (`?dev=1` ou tests) | S16 | S |
| 10 | Bibliothèque : tables rapatriées à côté de leur source (`photo.js`, `proctex.js`, `coverTex.js`, `psxkit.js`, `KIT`), contexte des couverts exporté, `PACK_KEYS` partagé | B4, B7-B14 | M |
| 11 | Petits défauts : `S5` (texte de fin neutre), `S7`, `S8`, `S2`/`S3` en données sans changer les valeurs, M11 (ne plus charger `trunk_a`), M12 | — | S |

### 7.2 À tester : comportement ou rendu peuvent changer

| Ordre | Action | Constats | Test | Coût |
|---|---|---|---|---|
| 12 | Panoramique audio unique | D5 | à l'oreille sur S23, casque : un zombie à droite de l'écran sonne à droite | S |
| 13 | `MELEE.max` et `cut` : décider avec Alec de les brancher (la hachette touche 2 ennemis au lieu de 3, démembre plus) ou de les retirer | M5 | `melee.py`, essai sur S23 | S |
| 14 | `addStun()` sur `Enemy` : les pillards deviennent étourdissables, ou pas, par choix explicite | 6.2 | `melee.py`, `factions.py` | S |
| 15 | Signature de dégâts unique et factions | 6.4, 6.6, D4 | `dismember.py`, `factions.py`, `melee.py`, `horde.py` | M |
| 16 | Registre de propriété `scope.own()` à la place des cinq conventions | D11 (R17), 6.2 | `switch.py` (textures et géométries stables sur 6 chargements), `library.py` | M |
| 17 | Pétard lancé par `Thrown` | D16 | `horde.py` (leurre suivi par 6 marcheurs) | M |
| 18 | Teinte des voitures unique | D8 | `smoke-destruction.py` + capture d'une voiture brûlée puis touchée | S |
| 19 | Herbe calculée après couverts, barils et props solides | S17 | `parity.py` (colliders inchangés), triangles au pire point de vue du niveau 3 | S |
| 20 | Collider PSX en fonction pure, partagé par le jeu et la bibliothèque | B2 | `library.py`, `parity.py` | M |
| 21 | Bibliothèque sans second Three.js | B16 | `library.py` en paysage et portrait, mémoire GPU avant et après | M |
| 22 | Façades du niveau 1 par `streetRow`, `build()` supprimé | S11 | captures de la côte avant et après | S |
| 23 | Peinture du terrain par matières nommées | S13 | `objdump.py`, captures des trois niveaux | M |
| 24 | Axe de progression paramétrable | S1 | les trois parcours ; seulement quand un niveau ne monte pas en Z | M |

Les actions 1 à 8 tiennent en une session (environ 6 h) et préparent le lot 3. Les actions 12 à 14 sont courtes mais demandent l'avis d'Alec.

---

## Annexe A : documentation périmée

| Fichier:ligne | Écrit | Réalité |
|---|---|---|
| `CLAUDE.md:19` | tests dans `tools/tests/` | `/home/claude/tools/tests/`, hors dépôt |
| `README.md:124` | liste de tests | manquent `flow-l3`, `stairs-l3`, `factions`, `dismember`, `library`, `horde`, `melee` |
| `levels/l3.js:3` | niveau 3 « uniquement des données » | environ 110 lignes de code |
| `README.md:141` | voitures de couvert en 3 pièces qui partent en débris | d'un seul tenant depuis la v0.9.1 |
| `README.md:157` | `run()` dans `level.js` | `levelkit.js`, `level.js` n'existe plus |
| `README.md:173` | la qualité auto coupe l'ombre | palier « auto » sans couper les ombres depuis la v0.19.1 |
| `README.md:174` | décor fusionné en 1 draw call | tranches de 16 m |
| `README.md:187` | couverts alignés sur les axes (`rot: 1`) | `yaw` libre depuis la v0.5.0 |
| `noise.js:1` | « aucun Math.random » | `terrain.js:27-45` en utilise |
| `JOURNAL.md:13` | deux niveaux, deux armes, marcheurs et pillards | trois niveaux, armes de fortune et objets, Coureurs, Hurleurs, Blindés |

## Annexe B : constats hors périmètre, à transmettre à la revue des bugs

- Précision au-delà de 100 % : la mêlée et les objets lancés incrémentent `hero.hits` (`actors.js:129`, `thrown.js:66`) sans `shots` ; affichage `hud.js:67`.
- `game.kills` compte aussi les zombies tués par les pillards (`game.js:298`, appelé pour toute mort).
- Panoramique inversé de `groan` et `scream` (D5).
