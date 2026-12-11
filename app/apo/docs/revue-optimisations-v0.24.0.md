# APO v0.24.0 : feintes et optimisations

Revue du 11 décembre 2026, faite sur `/home/claude/apo` sans toucher au code. Chromium headless + SwiftShader, viewport 915×412, pixel ratio 1. Les fps absolus ne valent rien en rendu logiciel. Les chiffres exploitables sont les draw calls, les triangles par catégorie, les allocations JS, les temps CPU relatifs (CPU x86 de l'atelier, partagé avec deux autres revues pendant les mesures, donc bruité : les A/B sont alternés dans la même page quand c'est possible) et des temps de rendu SwiftShader relatifs (part d'un poste dans le coût de rendu, à confirmer sur Adreno).

Repère de conversion pour le S23, tiré du banc v0.17 (N = 100) : 6,9 ms de rendu CPU pour 276 draw calls, soit **≈ 25 µs de CPU par draw call**. La logique mesurée ici en headless (≈ 5,5 ms à N = 100) est du même ordre que celle du S23 (6,0 ms) : ratio proche de 1 à 1,5.

Scripts rejouables dans `/home/claude/work/revues/perf/` :
- `census.js` + `census.py` : draw calls et triangles par catégorie, passe principale et passe d'ombre (hook de `renderBufferDirect`) ;
- `horde.py`, `prof.js` : CPU par sous-système sur la boucle réelle, 30 et 100 marcheurs au carrefour du niveau 1 (même mise en place que `?bench=1`) ;
- `alloc.py` : profil d'allocation échantillonné (CDP, objets collectés compris) et profil CPU ;
- `ab_rapier.py`, `sep.py`, `ab_cc.py`, `variants.py` : A/B au runtime (patchs Rapier, contrôleur sans collisions zombie-zombie) ;
- `gpu.py` : temps de rendu SwiftShader par variante (poste masqué) ;
- `grasslod.py`, `grasslod2.py` : herbe et végétation simplifiées au runtime, PSNR par rapport à la référence ;
- `shadowcull.py`, `boom.py`, `boom2.py`, `load.py`, `grassinfo.py`.

Les variantes sont appliquées par patch dans la page. Seule exception : `site/` sert sur le port 8766 un bundle non minifié (`build-dev.mjs`, même source) qui expose `PROPS`, `FIR` et `MeshoptSimplifier` pour classer les objets.

## 0. Ce qui a été fait depuis la v0.10.2

| Piste v0.10.2 | État en v0.24.0 | Où |
|---|---|---|
| HUD sans layout par frame | Fait (écritures en cache, barre en `scaleX`) | `hud.js:24-26` |
| Culling des personnages | Fait (sphère élargie ×1,7) | `assets.js:133,158` |
| Yeux sur le squelette du corps | Fait pour le squelette ; **les yeux restent un draw call par personnage** | `assets.js:159-166` |
| Animation à 8 Hz hors champ | Fait | `actors.js:54-56` |
| Squelettes figés après le ragdoll | Fait ; **le culling n'est pas rétabli** sur les cadavres | `actors.js:497-500`, `ragdoll.js:46` |
| Doigts retirés des clips zombies | Fait | `assets.js:42-44` |
| Jouer sans reconstruire, textures de décor mémorisées | Fait | `game.js:beginFromMenu`, `proctex.js:99` |
| Terrain en tranches simplifiées (meshopt 5 mm) | Fait | `terrain.js:80-94` |
| Décor fusionné, sapins, props en tranches de 16 m | Fait | `kit.js`, `fir.js:59-73`, `props.js:56` |
| Apparitions étalées | Fait (4 par frame) | `game.js:128` |
| Taille des particules × pixel ratio | Fait | `fx.js:157` |
| Patchs Rapier (`castClosure`, `mapNewSoftBodies`, objets cibles) | **Pas fait.** C'est toujours la première source d'allocations et de CPU en horde (section 1.3) | `physics.js`, `actors.js:40-48` |
| Murs PSX en tranches ou en texture array | **Pas fait** : `frustumCulled = false`, 22 + 24 draw calls au niveau 1 | `psxkit.js:64` |
| Uploads partiels (couverts, particules, décalques) | Pas fait | `destruction.js:365`, `fx.js:51`, `decals.js:84` |
| Allocations des particules | Pas fait (`set([…])`, `_swap`) | `fx.js:31,53-57` |
| LOD zombie et proxy d'ombre | Pas fait | — |
| Pool de zombies | Pas fait | — |
| `compileAsync`, résolution dynamique, KTX2, wasm séparé, assets meshopt | Pas fait | — |
| Lumières d'effet | Plus chargé qu'avant : 3 `PointLight` d'effet + `heroLight`, toutes permanentes | `fx.js:77-79`, `game.js:64` |
| Itérations du solveur | Passées à 6 pour les ragdolls (global) | `physics.js:13` |

Depuis, le rendu a beaucoup grossi : niveau 3, props Poly Haven, herbe et prairies, démembrement, Coureurs, objets lancés. **Les seuls chiffres S23 datent de la v0.17, avant l'herbe et le niveau 3.** Au niveau 1, la même horde de 100 passe de 276 draw calls et 1,06 M de triangles (S23, v0.17) à 375 draw calls et 1,31 M (headless, v0.24.0).

## 1. État des lieux mesuré

### 1.1 Draw calls et triangles par catégorie

Moyenne des points de `perf3.py` (niveau 3 : 6 points de z = 4 à 410 ; niveau 1 : 4 points ; niveau 2 : 3 points), ennemis du script figés à leur place.

| Niveau | Principale (draws / tris) | Ombre (draws / tris) | Pire point |
|---|---|---|---|
| 1 | 90 / 212 k | 60 / 125 k | (2, 50) : 186 draws, 490 k |
| 2 | 61 / 161 k | 33 / 87 k | (0, 30) : 110 draws, 318 k |
| 3 | 104 / 385 k | 54 / 145 k | (0, 330) : 193 draws, 646 k |
| 3, `?grass=0` | 84 / 220 k | 54 / 145 k | (0, 330) : 173 draws, 519 k |

Niveau 3, par catégorie (moyenne des 6 points, principale + ombre) :

| Catégorie | Draws principale | k tris principale | Draws ombre | k tris ombre |
|---|---|---|---|---|
| Herbe (touffes, prairies, brins posés dans `scenery`) | 31,3 | 209 | 0 | 0 |
| `weed_plant_02` | 9,8 | 41 | 0 | 0 |
| `shrub_03` | 6,7 | 19 | 10,3 | 29 |
| Personnages (corps) | 2,5 | 14 | 6,2 | 35 |
| Couverts et destruction | 2,0 | 24 | 2,3 | 24 |
| Sapins | 5,0 | 19 | 2,8 | 20 |
| `fern_02` | 8,5 | 15 | 1,8 | 5 |
| `nettle_plant` | 5,8 | 8 | 8,8 | 12 |
| Décor fusionné | 5,5 | 10 | 6,3 | 11 |
| Terrain | 6,2 | 9 | 0 | 0 |
| Trottoirs | 0,8 | 4 | 0 | 0 |

L'herbe pèse **54 % des triangles de la passe principale** au niveau 3, 43 % au niveau 1 et 62 % au niveau 2. Avec `weed`, `fern`, `nettle` et `shrub_03`, la végétation fait 70 % des triangles. Au niveau 3 on compte **6 067 brins d'herbe instanciés**, de 203 à 395 triangles chacun (1,55 M de triangles en mémoire), répartis en 12 séries (2 textures × 5 variantes, moins une) × 29 tranches, soit environ 340 `InstancedMesh` pour l'herbe seule. Vue de la caméra de jeu, un brin fait quelques pixels : c'est la tache peinte au sol (canal B) qui donne la lecture, comme le journal l'avait noté (`cmp_herbe_330.png`).

Niveau 1 : les murs et clôtures PSX font 22 draws en principale et 24 en ombre pour 8 k triangles, quelle que soit la position (`psxkit.js:64`, jamais cullés). Les ramassables (« autre Mesh ») coûtent 7 + 7 draws.

Horde au niveau 1 (marcheurs en chasse, héros invulnérable au carrefour) :

| N | Draws | Triangles | Corps (principale / ombre) | Yeux |
|---|---|---|---|---|
| 30 | 221 | 641 k | 20 draws 114 k / 31 draws 176 k | 18 draws |
| 100 | 375 | 1 310 k | 66 draws 376 k / 98 draws 558 k | 59 draws |

La passe d'ombre dessine plus de personnages que la passe principale : la caméra d'ombre (32 m de côté) voit des zombies hors champ.

### 1.2 CPU par sous-système (desktop, boucle réelle, rendu coupé)

| Poste (ms par frame) | N = 30 | N = 100 |
|---|---|---|
| Frame logique totale | 1,5 | 5,5 |
| Contrôleur de personnage (`move` des ennemis) | 0,41 (14 µs/appel) | **3,40** (34 µs/appel) |
| `phys.step` | 0,42 | 0,60 |
| Mixers ennemis (`updateVisual`) | 0,34 | 0,91 |
| `fx.update` | 0,03 | 0,04 |
| `prey()`, `grid.compute`, `hud.update`, `horde.update`, `thrown.update` | < 0,03 chacun | < 0,03 chacun |

Le contrôleur devient superlinéaire quand la horde se resserre : chaque capsule teste ses voisines. À 100, il fait 62 % de la logique.

Pas de problème mesuré, inutile d'y toucher : `prey()` (O(n²) mais toutes les 0,4 à 0,6 s, 0,005 ms), `zombieThreat`, `thrown.update` (O(n) par objet en vol, quelques objets), `_assist` et la mêlée (O(n) par appui), `horde.noise` (O(n) par tir), `grid.compute` (0,006 ms), le HUD.

### 1.3 Allocations

| Scénario | Ko alloués par frame | GC en 6 s |
|---|---|---|
| 30 marcheurs en chasse | 130 | 4 |
| 100 marcheurs en chasse | 414 à 464 (25 Mo/s à 60 fps) | 5-6 |
| 30 marcheurs + tir continu | 152 | — |

Attribution à N = 100 (`alloc.py`) :

| Source | Ko/frame | Part |
|---|---|---|
| Rapier : rappel JS de `castClosure` pour chaque collider candidat de `computeColliderMovement` | 268 | 58 % |
| Rapier : `mapNewSoftBodies` après chaque `step` (re-scan de tous les colliders et corps) | 65 | 14 % |
| Mixer (`Interpolant.evaluate`) | 34 | 7 % |
| `body.translation()` / `rotation()` dans `step` et `syncPos` | 23 | 5 % |
| Littéraux `{x, y, z}` de `move` | 15 | 3 % |

Profil CPU à N = 100 : `__wbg_call` (rappel wasm → JS) 17 à 23 % des échantillons, `wasm-to-js` 7 %, ramasse-miettes 9 %. En tir continu, `ParticlePool._swap` alloue 9,3 Ko/frame (tableaux littéraux dans la boucle, `fx.js:53-57`).

### 1.4 Coût de rendu relatif (SwiftShader, poste masqué)

| Variante | L3 (0, 330) | L3 (0, 222) | L1, horde de 100 |
|---|---|---|---|
| Base | 354 ms | 248 ms | 516 ms |
| Terrain masqué | −32 % | −60 % | −31 % |
| Personnages masqués | ≈ 0 | ≈ 0 | −36 % |
| Passe d'ombre gelée | −12 % | −4 % | −19 % |
| Herbe masquée | −12 % | −14 % | −11 % |
| Végétation props masquée | −9 % | −11 % | −6 % |
| Lumières d'effet retirées | non concluant (bruit) | | |

Le terrain est le poste fragment le plus lourd : jusqu'à 13 lectures de texture et 4 bruits de valeur (16 hachages en `sin`) par pixel au niveau 3 (`terrain.js:146-165`), sur 60 à 70 % de l'écran. SwiftShader exagère le coût ALU, mais l'ordre de grandeur tient.

### 1.5 Pics

| Événement | Desktop | S23 estimé |
|---|---|---|
| Explosion qui tue 5 à 7 zombies groupés | 16 à 51 ms, dont 9,5 à 27,5 ms de démembrement (9 à 16 membres) et 2,5 à 6,3 ms de ragdolls | 30 à 100 ms |
| Apparition d'un marcheur | 1,0 à 1,35 ms | 2 à 4 ms ; à 4 par frame, 8 à 16 ms de plus sur chaque frame d'une vague |
| Premier rendu du niveau 3 | 2,6 s, dont 62 % d'envoi de textures | visible à « Niveau suivant » |

### 1.6 Chargement et mémoire

| Élément | Brut | gzip |
|---|---|---|
| `game.js` (dont ≈ 4,1 Mo de wasm Rapier en base64) | 5,24 Mo | 1,91 Mo |
| `apo-assets.json` (persos, anims, PSX en base64) | 2,76 Mo | 1,36 Mo |
| `fir.json` (géométrie en base64 dans du JSON) | 1,02 Mo | 0,56 Mo |
| 39 props `.glb`, **tous chargés au démarrage, quel que soit le niveau** (`main.js:66`) | 3,27 Mo | 2,56 Mo |
| Textures photo WebP | 2,02 Mo | — |

VRAM des textures au niveau 3, estimée à partir des matériaux (RGBA8 + mips) : **≈ 153 Mo** pour 70 textures, dont 25 photos 1024² à 5,6 Mo chacune et la carte de marquages `uMarks` de 416 × 3 744 px (8,3 Mo). 29 à 32 programmes shader.

## 2. Gains rapides (rendu identique)

| # | Piste | Gain estimé | Mesure | Coût | Risque visuel | Fichier |
|---|---|---|---|---|---|---|
| G1 | Patchs Rapier : `castClosure` sans filtre → `undefined`, `mapNewSoftBodies` neutralisé, objets cibles pour `translation`, `rotation`, `computedMovement` | Logique −19 % à N = 30 (1,6 → 1,3 ms), −20 % à N = 100 (6,4 → 5,1 ms) ; allocations 426 → 142 Ko/frame ; GC 5 → 2 en 6 s. S23 : −1 à −1,3 ms à 100, moins de frames > 20 ms | `ab_rapier.py` (A/B alterné, médianes), `variants.py` | S (1 h) | nul | `physics.js:10-14,58-61`, `actors.js:40-48` |
| G2 | Ombre des personnages seulement s'ils sont dans le champ (sphère + 1,2 m de marge) | N = 60 : −26 draws, −148 k tris ; N = 100 : −39 draws, −223 k tris. S23 ≈ −1 ms de rendu CPU, passe d'ombre allégée | `shadowcull.py` | S | quasi nul (l'ombre tombe à ~0,3 × la hauteur vers +x, +z) | `actors.js:51-58`, `game.js:170` |
| G3 | Yeux fusionnés dans le maillage du corps (attribut `aEye` lu par le shader de vêtements) | −1 draw par personnage visible : −18 à −59 draws en horde, soit −0,5 à −1,5 ms de rendu CPU S23 | `horde.py` | S-M | nul | `assets.js:135-139`, `clothingMaterial` |
| G4 | Cadavres : rétablir le culling au gel du ragdoll (sphère recentrée sur le bassin) | −2 draws et −11 k tris par cadavre hors champ (13 s de vie). Non mesuré en masse | lecture de code | S | nul | `ragdoll.js:46,119-125` |
| G5 | Murs et clôtures PSX en tranches de 16 m, cullés (comme `firMeshes`) | Niveau 1 : 46 draws permanents → ~15 à 20 estimés, −0,7 ms de rendu CPU S23 | `census.py` (L1) | S | nul | `psxkit.js:58-69` |
| G6 | Terrain : branches sur les poids de matière (`uC` si `w.g > .01`, herbe si `w.b > .01`), second tirage tourné seulement quand `an` est entre 0,01 et 0,99, `uGlow` sous `#ifdef` nuit | −2 à −4 lectures de texture sur la plupart des pixels, soit −15 à −25 % du fragment terrain estimés. Le terrain pèse 31 à 60 % du rendu en SwiftShader | `gpu.py` (borne haute) | S | nul | `terrain.js:146-165` |
| G7 | Démembrement : sous-ensembles de triangles précalculés au chargement, écriture directe dans le `Float32Array`, membres d'une explosion étalés d'une frame chacun, programme « vêtements sans skinning » compilé au chargement | Pic d'explosion −50 à −70 % estimés (16-51 ms desktop aujourd'hui) | `boom.py`, `boom2.py` | S | nul (un membre décalé de 16 ms ne se voit pas) | `dismember.js:25-36,61,84` |
| G8 | Apparitions : 2 par frame au lieu de 4 en attendant le pool (C3) | Pic par frame de vague divisé par 2 (8-16 → 4-8 ms S23) | `boom.py` (8 apparitions : 8 à 10,8 ms) | S | nul (vague étalée sur 2× plus de frames, soit 0,2 s pour 24) | `game.js:128` |
| G9 | Uploads partiels : couverts seulement si un bloc a bougé, `addUpdateRange` sur particules et décalques | ~100 Ko/frame envoyés → ~10 Ko (mesure v0.10.2, code inchangé) | revue v0.10.2 | S | nul | `destruction.js:365`, `fx.js:51`, `decals.js:84` |
| G10 | Particules sans allocation : écrire dans les tableaux à la main, `_swap` sans tableaux littéraux, retirer le `discard` redondant | −11 Ko/frame en tir continu ; overdraw un peu moins cher | `alloc.py fire` | S | nul | `fx.js:20,31,53-57` |
| G11 | Props chargés par niveau (préchargement du suivant en tâche de fond) | −3,3 Mo et −39 requêtes au démarrage pour une session au niveau 1 ou 2 ; −1 à −3 s de démarrage en 4G estimés | `load.py` | S | nul | `main.js:66` |
| G12 | `renderer.compileAsync` + `initTexture` sur les textures du niveau pendant l'écran de chargement et avant « Niveau suivant » | Supprime l'accroc du premier rendu (2,6 s en SwiftShader, 62 % d'envois de textures au niveau 3) | `load.py` | S | nul | `game.js:start`, `main.js:boot` |
| G13 | Itérations : 4 globales + `setAdditionalSolverIterations(2)` sur les 8 corps de chaque ragdoll | `phys.step` −20 à −30 % estimés hors ragdolls (0,6 ms à N = 100 desktop) | non mesuré | S | faible : tenue des ragdolls à revoir | `physics.js:13`, `ragdoll.js:40-89` |
| G14 | `Raider.update` : pas de `move(0, 0)` au poste | −1 appel au contrôleur par pillard et par pas | lecture de code | S | nul | `actors.js:719` |

Extrait pour G1 et G2 :

```js
// physics.js — constructor(), juste après new RAPIER.World(...) ; figer rapier3d-compat à 0.21.0 (internes)
const cs = this.world.colliders;
cs.castClosure = function (f) { return f ? (h) => f(this.get(h)) : undefined; }; // sans filtre : plus de rappel JS par collider candidat
this.world.mapNewSoftBodies = () => {}; // createCollider / removeCollider tiennent déjà la table JS
// step() : objets cibles
const T = { x: 0, y: 0, z: 0 }, Q = { x: 0, y: 0, z: 0, w: 1 };
for (const it of this.tracked) { const t = it.body.translation(T), r = it.body.rotation(Q); it.p1.set(t.x, t.y, t.z); it.q1.set(r.x, r.y, r.z, r.w); }

// actors.js — Actor.updateVisual() : l'ombre suit la visibilité (marge pour l'ombre portée)
const vis = this.kind === 'hero' || this.ragdoll || this.game.inView(this.pos, 3);
if (vis !== this._shadow) { this._shadow = vis; this.char.body.castShadow = vis; } // body : SkinnedMesh vêtu, gardé par makeCharacter
```

Vérification faite au runtime pour G1 : explosion au milieu de 100 marcheurs après patch, 6 ragdolls, débris recyclés, aucune erreur console.

## 3. Chantiers

| # | Piste | Gain estimé | Mesure | Coût | Risque visuel | Fichier |
|---|---|---|---|---|---|---|
| C1 | Collisions zombie-zombie hors du contrôleur Rapier, remplacées par une séparation JS sur grille de hachage de 1 m | À N = 100, avec G1 : contrôleur 3,3 → 0,36 ms, séparation 0,06 ms, frame logique 4,85 → 2,2 ms (−55 %). Distance moyenne au plus proche voisin inchangée (0,78 → 0,76 m) | `sep.py` (2 sessions par variante) | M (1 j) | faible : un peu plus de chevauchement dans les goulots | `actors.js:40-48,451`, `game.js:200`, `config.js:10` |
| C2 | LOD zombie (meshopt 0,35 : 5,7 k → 2 k tris) au-delà de ~10 m, et proxy d'ombre 2 k tris partagé par tous | −34 % de triangles sur un plan serré (v0.10.2). À N = 100, après G2 : corps 250 k + 267 k → ~170 k + 95 k estimés | revue v0.10.2, `shadowcull.py` | M (½ j) | très faible à ~80 px de haut | `assets.js:116-170` |
| C3 | Pool de zombies pré-instanciés au chargement (24 à 40), recyclés après la disparition des corps | Plus aucun pic d'apparition (1,0 à 1,35 ms par marcheur desktop) | `boom.py` | M | nul | `game.js:127-134`, `actors.js:67-72` |
| C4 | Herbe fusionnée par tranche : géométrie statique par tranche, atlas frais/sec (attribut de tuile), toutes variantes ensemble | Herbe 31 → ~6 draws par vue au niveau 3, −0,6 ms de rendu CPU S23 | `census.py` | M | nul | `props.js:52-68`, `levelkit.js:29,51-52` |
| C5 | Texture « macro » du terrain à 2 px/m : les trois bruits basse fréquence (`p*.11`, `p*.045`, `p*.23`) précalculés dans un canvas | −3 bruits (12 hachages `sin`) par pixel, +1 lecture | `gpu.py` (borne) | M | très faible (bruit interpolé au lieu d'analytique, période 4 à 22 m) | `terrain.js:150-158` |
| C6 | Résolution dynamique : pixel ratio de 1,0 à 1,5 par pas de 0,125 selon le temps de frame lissé, à la place du palier binaire | Filet pour la nuit et les grosses hordes ; −30 % de pixels par pas de 0,25 | revue v0.10.2 | M | faible (net ou un peu flou) | `main.js:29-38,113-118` |
| C7 | Lumières : `flash` et `hit` fusionnées ; `heroLight` créée seulement pour les niveaux de nuit (recompilation au chargement, cachée par l'écran de niveau) | Boucle de lumières de chaque fragment Lambert : 4 → 2 le jour. Non concluant en SwiftShader : **à mesurer au banc sur S23** | `gpu.py` | S-M | nul | `fx.js:77-79`, `game.js:64` |
| C8 | KTX2 (ETC1S pour les photos, UASTC pour le sol) | VRAM ≈ 153 → ~40 Mo au niveau 3 ; meilleur cache texture | `load.py` | L | faible (artefacts de compression sur l'asphalte) | `photo.js`, `props.js:39-48`, `tools/ph_prop.py` |
| C9 | Poids : wasm Rapier en fichier séparé (streaming), `fir.json` en binaire, meshopt sur persos et anims | −0,5 à −1 Mo transférés, décodage base64 en moins | revue v0.10.2, `load.py` | M | nul | `tools/build.mjs`, `fir.js:8`, `assets.js:20` |
| C10 | Ombres statiques précalculées dans le sol + sonde pour les persos (prérequis du lot 6) | Passe d'ombre réduite aux persos, couverts, accessoires : −42 → −10 draws mesurés en v0.10.2 | revue v0.10.2 | L | faible (un perso dans l'ombre d'un mur doit lire la sonde) | `terrain.js`, `game.js:52-61` |
| C11 | Texture de lumière 2D pour la nuit (sprites additifs vue de dessus, coût fixe) | Lumières d'ambiance illimitées sans recompilation | revue v0.10.2, section 4 | L | à valider en maquette | `terrain.js`, `proctex.js`, `assets.js` |

Extrait pour C1 :

```js
// config.js : séparer les zombies des pillards dans les groupes (ENEMY reste pour les tirs)
export const G = { STATIC: 1, COVER: 2, HERO: 4, ENEMY: 8, DEBRIS: 16, PROP: 32, RAGDOLL: 64, GROUND: 128, ZOMBIE: 256 };
// actors.js : le marcheur ne collisionne plus avec les autres zombies dans le contrôleur
// filter : G.STATIC | G.COVER | G.HERO | G.PROP (+ pillards s'ils restent en ENEMY sans ZOMBIE)
// game.js tick() : avant la boucle des ennemis
_cells.clear();
for (const e of this.enemies) if (!e.dead) { const k = ((e.pos.x + 512) | 0) * 4096 + ((e.pos.z + 512) | 0); (_cells.get(k) || _cells.set(k, []).get(k)).push(e); }
for (const e of this.enemies) if (!e.dead) {
  let px = 0, pz = 0; const cx = (e.pos.x + 512) | 0, cz = (e.pos.z + 512) | 0;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const o of _cells.get((cx + a) * 4096 + cz + b) || []) {
    if (o === e) continue; const dx = e.pos.x - o.pos.x, dz = e.pos.z - o.pos.z, d2 = dx * dx + dz * dz;
    if (d2 < 0.3844 && d2 > 1e-6) { const d = Math.sqrt(d2), k = (0.62 - d) / d; px += dx * k; pz += dz * k; }
  }
  e.sepX = px * 0.5; e.sepZ = pz * 0.5; // ajouté au déplacement du pas dans Walker.update, avant move()
}
```

Points d'attention pour C1 : les pillards sont aussi `G.ENEMY`, il faut les garder dans le filtre du contrôleur ou les ajouter à la séparation ; le contact avec le héros reste dans le contrôleur ; les murs restent gérés par le contrôleur (la poussée de séparation passe par `move`).

## 4. Feintes qui changent le rendu (à valider par Alec sur S23)

| # | Feinte | Gain estimé | Mesure | Coût | Risque visuel | Fichier |
|---|---|---|---|---|---|---|
| F1 | Herbe allégée : brins décimés à 25 % hors ligne (`tools/ph_prop.py grass_medium_02` avec une cible basse, puis `grass_dry`), textures 1024 → 512 | −150 k (0, 60), −214 k (0, 222), −111 k (0, 330) triangles par frame ; −8,4 Mo de VRAM. PSNR 36 à 41 dB, 0,3 à 0,8 % de pixels qui changent de plus de 24/255 (en partie l'animation des zombies) | `grasslod2.py`, `cmp_herbe_330.png` | S | faible : cartes un peu plus anguleuses de près | `assets/props/grass_*.glb`, `props.js:44` |
| F1 bis | Variante plus forte : prairies à demi-densité, brins agrandis de 1,25 | −98 à −141 k triangles. PSNR 30 à 35 dB, prairies visiblement plus clairsemées | `grasslod2.py` | S | moyen | `levelkit.js:223` (`dens`) |
| F2 | Végétation props décimée à 35 % (`weed_plant_02` variantes 3-4 à 426-622 tris, `fern_02` à 784, `nettle_plant`, `shrub_03` à 820-1 144) | −95 k (0, 60), −73 k (0, 222), −122 k (0, 330) triangles par frame, ombre comprise pour `shrub_03` et `nettle`. PSNR 42 à 62 dB | `grasslod.py` | S | très faible | `assets/props/*.glb`, `tools/props_batch.sh` |
| F3 | Animation à cadence réduite pour les zombies dans le champ mais loin : 30 Hz au-delà de 12 m, 15 Hz au-delà de 20 m | Mixers −30 à −40 % estimés (0,9 ms à N = 100 desktop) et moins d'allocations du mixer (34 Ko/frame) | `horde.py` | S | faible : saccade possible à 15 Hz, à juger au doigt | `actors.js:51-58` |
| F4 | Cadavres sans ombre portée une fois figés (tache de contact en décalque à la place) | −1 draw et −5,7 k tris d'ombre par cadavre visible, jusqu'à 13 s de vie | lecture de code | S | faible : corps un peu moins posés | `actors.js:494-503`, `decals.js` |
| F5 | Ombre en tache (décalque) pour les zombies au-delà de 15 m, ombre réelle en deçà | Passe d'ombre des persos réduite aux plus proches ; à N = 100, −40 à −60 draws d'ombre estimés après G2 | `shadowcull.py` | S-M | faible : ombres floues au loin, peu lisible en vue haute | `actors.js:51-58` |
| F6 | Sapins : branches (`bark`, 1 400 tris sur 5 200) retirées au-delà de 12 m | −27 % des triangles d'un sapin lointain ; jusqu'à −20 k au niveau 3 | `grassinfo.py` (5 201 tris par sapin, 117 sapins) | S | très faible (cachées sous les aiguilles en vue haute) | `fir.js:20-32,59-73` |
| F7 | Nuit (lot 6) : brouillard serré (12-46 m comme au niveau 2), plan lointain ramené à `fog.far + 5`, vignettage en CSS (`#vignette`) plutôt qu'en passe plein écran | Moins de façades et de sapins lointains à dessiner ; vignette sans coût GPU | lecture de code | S | à valider avec la DA de nuit (no-go D-21) | `game.js:35-37`, `index.html` |

Écartées après mesure ou calcul :
- **Imposteurs et billboards pour les zombies lointains.** Le sol visible s'arrête vers 18 m en paysage et 25 m en portrait (caméra à 8,6 et 12,5 m de haut). Il y a peu de zombies « lointains » dans le champ ; le LOD (C2) et les ombres (G2, F5) rapportent plus pour bien moins de travail.
- **Foule instanciée à animation précalculée (VAT).** Toujours valable au-delà de 150 zombies, mais C1 + G1 + C2 donnent la marge pour les lots 3 à 6 sans réécrire les personnages ni le démembrement.
- **Brouillard de jour pour masquer.** Au niveau 3 (30-95 m) il ne masque rien du sol visible ; le resserrer ne retire presque aucun objet en vue plongeante.

## 5. Les 5 actions qui donnent le plus de marge pour les lots 3 à 6

Avant tout : **relancer `?bench=1` sur le S23**. Les chiffres datent de la v0.17, avant l'herbe, les props et le niveau 3. Ajouter au banc un point au niveau 3 (0, 330), le pire point de vue, pour savoir si le téléphone est aujourd'hui limité par le CPU ou par le GPU.

| # | Action | Gain | Coût | Ce que ça débloque |
|---|---|---|---|---|
| 1 | **Patchs Rapier** (G1) | Logique −20 %, allocations −67 %, GC ÷2,5 | S | Toute la suite : moins de frames > 20 ms, quel que soit le lot |
| 2 | **Séparation des zombies hors du contrôleur** (C1) | Contrôleur −90 % à N = 100, logique −55 % en plus de G1 | M | Lot 3 (Colosse, Bondisseur), lot 4 (vagues aux fenêtres), lot 6 (Chasseurs) : la horde peut dépasser 100 sans toucher au plafond CPU |
| 3 | **Personnages : ombre dans le champ, yeux fusionnés, LOD et proxy d'ombre** (G2, G3, C2) | À N = 100 : −80 à −100 draws et −300 à −500 k triangles ; −2 à −2,5 ms de rendu CPU S23 | S + S + M | Plus de types de zombies à l'écran (lot 3), ombres de nuit tenables (lot 6) |
| 4 | **Herbe et végétation allégées** (F1, F2, puis C4) | −200 à −330 k triangles par frame au niveau 3, −25 draws, −8,4 Mo de VRAM | S puis M | Budget GPU pour les spéciaux, l'abri et le camp sans renoncer à la nature qui reprend la ville |
| 5 | **Lissage des pics** : pool (C3), démembrement précalculé et étalé (G7), `compileAsync` et `initTexture` (G12) | Explosion de 16-51 ms desktop vers < 8 ms ; plus d'accroc d'apparition ni de premier rendu | M | Lot 3 (Gonflé : explosions en chaîne), lot 4 (vagues), lot 5 (passage camp → niveau) |

Juste derrière : le régime du shader de terrain (G6 puis C5), poste fragment le plus lourd et coût constant, à mesurer au banc sur S23 ; puis, avant le lot 6, les ombres statiques précalculées (C10) et la texture de lumière 2D (C11).

Gain cumulé attendu à N = 100 au niveau 1 après les actions 1 à 3 : logique ≈ 6 → 2,5 à 3 ms sur S23, draws 375 → ~260, triangles 1,31 M → ~0,85 M. Au niveau 3 sans horde, après l'action 4 : pire point 646 k → ~350 k triangles.

Confiance : 80 % sur le classement et les gains CPU (mesurés en A/B) ; 55 % sur les gains GPU convertis pour l'Adreno 740 (SwiftShader ne donne que des proportions).

Prochaine action proposée : Alec relance le banc sur S23 (niveaux 1 et 3, avec et sans `?grass=0`), puis on applique G1, G2, G3 et G14 en une version à rendu identique.
