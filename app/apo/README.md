# APO — README de reprise

Shooter à la 3e personne, survival zombie à couverture façon Gears of War, jouable sur téléphone dans une page web. Version **0.2.0** (M0 + M1, glissade de M2). Brief : `BRIEF.md`. Feuille de route : `ROADMAP.md`.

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

```
src/
  config.js       tuning gameplay, groupes de collision, budgets physiques
  physics.js      monde Rapier, registre collider → entité, interpolation rendu, raycast
  level.js        niveau 1 décrit en données (LEVEL), construction, NavGrid (champ de flux)
  destruction.js  couverts pré-fracturés en blocs, débris, accessoires, barils explosifs
  actors.js       Hero, Walker, Raider (character controller Rapier + animation 2 couches)
  ragdoll.js      ragdoll 8 corps, morts par explosion uniquement, plafonné à 4
  combat          → game.js : resolveHit(), explode()
  game.js         orchestration : boucle à pas fixe, rencontres, caméra, porte de sortie
  assets.js       chargement GLB, fabrique de personnages, vêtements par shader, Animator
  fx.js           particules (2 pools Points), traceurs, décalques sol, flashs
  haptics.js      vibration (navigator.vibrate), anti-bourdonnement
  hud.js / input.js / audio.js / main.js
```

## Fonctionnel

- **Contrôles** : twin-stick tactile flottant (gauche = déplacement, droit = visée, tir au-delà de 45 % de débattement). Bouton contextuel « Couvert / Sortir », bouton « Recharger ». Clavier/souris et manette Bluetooth (stick gauche, stick droit, RT/RB tir, A couvert, X recharge).
- **Couverture** : bouton visible à moins de 1,15 m d'un couvert d'au moins 0,7 m de haut. En couvert : accroupi, déplacement latéral le long de la face. Viser fait se lever, relâcher fait se recacher. Pousser franchement vers l'arrière fait sortir.
- **Glissade** : bouton « Glisser » (E au clavier, B à la manette) quand un autre couvert est visible entre 1,6 et 8 m dans la direction du stick gauche (ou devant soi, stick au repos), cône de 35°, chemin dégagé vérifié par raycast. Un anneau orange marque la cible. Course à 7,2 m/s puis entrée en couvert automatique. Les pillards visent 2,4 fois moins bien un héros qui glisse. « Couvert » lance aussi la glissade si aucun couvert n'est à portée immédiate.
- **Vibration** : tir 12 ms, dégâts reçus 30 à 120 ms selon le coup, explosion proche en motif, arrivée en couvert, ramassage. Réglable sur l'écran titre (`haptics.js`, mémorisé en localStorage). Android uniquement.
- **Tir** : pistolet, chargeur 12, réserve 36, assistance de visée dans un cône de 11° sur les ennemis et les barils (la cible la plus alignée gagne, la ligne de visée passe à l'orange quand elle est verrouillée). Raycast réel : un couvert bloque les balles ennemies. Le héros tire par-dessus son propre couvert (ses blocs sont ignorés par ses balles).
- **Ennemis** : marcheur (horde, champ de flux BFS sur grille 1 m), pillard (cycle caché / tête sortie / rafale ; s'expose si son couvert tombe ou si le héros est à moins de 4,5 m). Les tirs des pillards passent par un raycast, la couverture du héros est donc réelle.
- **Destruction** : chaque couvert est fait de blocs (sacs, caisses 2×2×2, béton 4×2, voiture 4×2 + habitacle). Un bloc détruit devient un débris dynamique, ce qui reposait dessus tombe aussi. Barils : explosion de rayon 5,2 m, réaction en chaîne, impulsions sur tout ce qui est dynamique.
- **Ragdoll** : uniquement pour les ennemis tués par une explosion, 8 corps, 4 actifs maximum, figés ensuite.
- **Survie** : pas de régénération. Munitions et kits de soin à ramasser.
- **Niveau 1 « Rue Marceau »** : couloir de 110 m, bus, conteneur et éboulis qui forcent le chemin. E1 : horde de 16 marcheurs (4 déjà sur place, 8 devant, 4 par la ruelle gauche). E2 : 3 pillards retranchés + 2 vagues de 6 marcheurs par la ruelle droite. 6 caisses de munitions, 2 kits de soin. La porte s'ouvre quand E2 est nettoyé, la sortie est au bout de la rue.

## Contraintes non fonctionnelles

- Cible : Samsung S23, 60 fps visés, 30 fps plancher.
- Simulation à pas fixe 60 Hz, rendu interpolé (écrans 120 Hz).
- Budget physique : 70 débris max, débris recyclés après 7 s, 4 ragdolls max. Le HUD affiche fps, temps de step physique et nombre de corps.
- Qualité auto : si les fps restent sous 42 pendant 4 s, l'ombre portée est coupée et le pixel ratio passe à 1. Choix manuel sur l'écran titre (mémorisé en localStorage).
- Décor statique fusionné en 2 draw calls. Tous les blocs et accessoires : 2 InstancedMesh. Personnages : 1 draw call chacun.

## Points de vigilance

- Les noms d'os du squelette UE (`pelvis`, `spine_02`, `hand_r`…) sont utilisés en dur par `ragdoll.js` et le découpage haut/bas du corps (`assets.js`).
- Les translations des animations UAL1 sont multipliées par 100 à la conversion (FBX en centimètres).
- Les vêtements sont calculés dans le shader à partir de la pose de liaison (T-pose, Y-up). Changer de modèle de base implique de revoir les seuils.
- Couverts alignés sur les axes uniquement (`rot: 1` = tourné de 90°).
