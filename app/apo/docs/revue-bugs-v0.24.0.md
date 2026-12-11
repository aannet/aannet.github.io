# APO 0.24.0 : rapport de bugs

Périmètre : moteur (`src/*.js`, `index.html`) et les trois niveaux (`src/levels/l1.js`, `l2.js`, `l3.js`), bundle `game.js` de la v0.24.0. Accent sur le lot 1 (bruit, Coureurs, Hurleurs, leurres), le lot 2 (mêlée, armes de fortune, objets lancés, Blindé), le démembrement, les factions, l'herbe, les relances et le tactile. Aucun fichier du projet modifié. Tests headless Playwright (SwiftShader, temps de jeu environ 4 fois plus lent que le temps réel ; les scripts attendent sur `__apo.time`). Scripts dans `/home/claude/work/revues/bugs/`.

Statuts :
- **Confirmé** : reproduit par un script, chiffres relevés ci-dessous ;
- **Probable** : visible à la lecture, non reproduit, raisonnement donné.

Bilan : 0 bloquant, 4 majeurs, 16 mineurs. 18 confirmés, 2 probables.

## Ce qui tient

- **Relances et changements de niveau** (`restart.py`). Trois relances en pleine action (pétard et brique en vol, coup de crosse en attente, butin de pillard en attente, deux membres arrachés, trois Coureurs en file), puis l1 → l2 → l3 → l1 : compteurs identiques à la base (objets de scène 904, corps Rapier 39, colliders 400, acteurs 9, minuteurs 0, file 0, leurre, objets en vol et membres à 0). Géométries 63 → 66 puis stables (caches partagés créés au premier usage), textures stables. Huit minuteurs `game.after` en attente avant la relance, zéro après : aucun ne survit.
- **État du héros entre niveaux** : remis à zéro à chaque `start()` (un pétard, rien en main, pas de fusil, 100 PV). C'est cohérent avec les données : chaque niveau pose un canon scié près du départ.
- **Enveloppes empilées** : la copie de `def.terrain` (v0.21.0) tient. Aucune autre mutation d'une définition de niveau trouvée à la lecture (script, portes, émetteurs, scenery sont copiés).
- **Apparitions du script posées dans un collider** : `placement.py` en relève 28 (cellule bloquée, couvert ou collider), dont cinq du groupe `F` du niveau 3, exigé par `cleared: 'F'`. Sur les 11 cas testés en mouvement (dont les quatre du groupe `F` posés dans un collider ou une cellule bloquée), le contrôleur les expulse : tous bougent de 6 à 16 m vers le héros, 10 sur 11 sont dans la ligne de tir au moment de la mesure (`stuck.py`). Aucun niveau bloqué.
- **Butin des pillards** : 0 % d'objets hors de portée aux postes des 12 pillards des trois niveaux (`loot.py`, 400 tirages par pillard).
- **Coureurs appelés** : 1 à 11 % posés sur une cellule bloquée (gigue de ±0,6 m autour d'une cellule libre), 1 sur 540 dans un collider. Ils en sortent comme les autres.
- **Recul du Coureur dos au mur** : position finie, recul terminé, attaque reprise (`horde2.py`, étape 4).
- **Cri du Hurleur** : la rotation du cou ne s'accumule pas (−1,0 rad stable sur six mesures, `screamer.py`).
- **NaN** (`fuzz.py`) : 25 s de jeu, 40 ennemis des six types, tirs, salves, crosse et quatre armes de fortune, six objets lancés (bonbonnes comprises), pétards, roulades. Aucun NaN sur le héros, les ennemis, leurs modèles et les corps Rapier, aucune erreur console.
- **Directeur** : `cleared` attend `pending`, le groupe `horde` n'entre dans aucune condition, `engage` réveille aussi les membres encore en file. Lecture et relances sans écart.
- **Disposition des boutons** : aucun chevauchement ni bouton hors écran en 780×360, 891×411, 411×694 et 360×640 (`touch.py`).
- Tous les appels `audio.*` et `fx.*` du code existent.

## Suivi de la revue v0.10.2

Les 24 bugs ont été corrigés en v0.10.3 ; la lecture du code actuel le confirme, avec deux restes :

| Revue 0.10.2 | État en 0.24.0 |
|---|---|
| G1 à G9, V1 à V6, R1 à R4, R6 à R8 | Corrigés, toujours en place (poste des pillards, collider du portail, ragdoll posé avant gel, `consume()` hors jeu, touches 1 et 2, `instanceColor`, `b.lit`, `upperBackT`, accumulateurs de feux, impacts projetés, `dispose()`, 6 itérations, `freeBox`, `WEAPONS.pistol`, gardes d'état, `hitStop`) |
| G7 précision au-dessus de 100 % | **Régression** : corrigé pour le fusil, revenu par la mêlée et les lancers (B06) |
| G10 assistance de visée | Portée corrigée ; la ligne de vue proposée en option n'a pas été ajoutée. Le même défaut touche maintenant l'aide à la mêlée et au lancer (B02, B03) |
| R5 entrées bloquées | Trois cas sur quatre corrigés ; le second doigt du même côté ne prend toujours pas le relais (B07) |

## Tableau des bugs

| ID | Gravité | Statut | Fichier et ligne | Scénario de reproduction | Cause | Correctif proposé |
|---|---|---|---|---|---|---|
| B01 | Majeur | Confirmé | `actors.js:579`, `:559`, `:585` | Niveau 3, héros collé au mur de la grille (z 279), marcheur de l'autre côté : 42 PV perdus en 6 s. Héros au pied du mur de terrasse (z 179,25), marcheur sur la terrasse 4,82 m plus haut : 56 PV en 6 s (`walls.py`) | L'attaque ne teste que la distance au sol (1,15 m), ni mur ni hauteur ; sous 2,5 m le marcheur fonce en ligne droite et reste collé au mur au lieu de prendre l'escalier | Ligne de vue `STATIC` et écart de hauteur < 1,2 m pour passer en attaque, porter le coup et choisir la ligne droite (détail plus bas) |
| B02 | Majeur | Confirmé | `actors.js:115-123`, `:93-101` | Coup de crosse au travers du mur de la grille : 70 → 46 PV. Même chose depuis le pied de la terrasse sur un zombie 4,8 m plus haut (`walls.py`) | `_meleeHit` et `_assist` filtrent sur la distance et l'angle seulement | Même test que B01 dans `_meleeHit` et `_assist` |
| B03 | Majeur | Confirmé | `actors.js:143-147`, `thrown.js:57-58`, `:70` | Bonbonne lancée sur un marcheur à 2,2 m : le héros perd 36 PV. Niveau 3, un marcheur derrière le mur de la grille et un autre visible par la porte ouverte : l'aide vise le premier, la bonbonne éclate contre le mur à 0,5 m, 51 PV perdus (`lot2.py`, étapes 2 et 3) | L'aide au lancer prend l'ennemi le plus proche du cône, sans ligne de vue ; le vol part du centre du corps ; la bonbonne explose au premier contact, souffle de 5,2 m | Aide au lancer avec ligne de vue ; pour `boom`, cible au-delà de 4 m et mèche de 1,5 s si l'impact tombe à moins de 3 m du héros |
| B04 | Majeur | Confirmé | `hud.js:38`, `main.js:164`, `input.js:32-45` | Paysage 780×360 : appui sur « Glisser », puis second appui au même endroit pendant la roulade. Le bouton a disparu, le doigt crée le stick de visée ; un glissé de 30 px vise et tire 4 balles (`touch2.py`) | Le bouton est masqué pendant la roulade (`!h.slide`), l'appui tombe sur la couche des sticks. L'appui mémorisé de 0,35 s ne sert donc jamais au tactile | Garder « Glisser » affiché pendant la roulade (le README le dit « toujours visible »), grisé si besoin. Idem pour « Recharger » pendant la recharge |
| B05 | Mineur | Confirmé | `levels/l1.js:162`, `:164`, `levels/l2.js:65-66` | Le héros, poussé par le contrôleur depuis chaque cellule libre à moins de 4 m, ne descend jamais sous le rayon de ramassage (0,9 m) : niveau 1 pétard (−12 ; 66) 1,48 m, bonbonne (−7 ; 63) 2,34 m ; niveau 2 trousse (−10,5 ; 49) 1,19 m, planche (−4 ; 6) 0,94 m (`placement.py`, `pickups.py`) | Pétard et bonbonne hors des zones praticables (derrière les murs de la rampe) ; trousse et planche dans un collider de mobilier | Déplacer : (−8,5 ; 69,5), (−3 ; 62,5), (−9,5 ; 46), (−5,5 ; 5,5), cellules libres mesurées. Ajouter la vérification de `placement.py` à `parity.py` |
| B06 | Mineur | Confirmé | `actors.js:129`, `thrown.js:66`, `hud.js:67` | Trois coups de crosse sans tirer : « précision 0 % ». Un tir manqué en plus : « précision 300 % » (`lot2.py`, étape 1) | Mêlée et lancers comptent des touches sans compter de tirs | Retirer `this.hits++` et `g.hero.hits++` de la mêlée et des lancers (précision = armes à feu), ou compter `meleeHits` à part |
| B07 | Mineur | Confirmé | `input.js:35-37` | Un doigt vise à droite, un second se pose à droite, le premier se lève, le second glisse : visée nulle, aucun stick (`touch.py`, 780×360, 891×411, 360×640) | Un toucher refusé parce que le côté est pris n'est jamais repris | Garder les touchers refusés par côté (id, dernière position mise à jour dans `moveH`) et promouvoir le plus ancien dans `end()` |
| B08 | Mineur | Confirmé | `thrown.js:73`, `actors.js:549-553`, `:614` | Hurleur en plein cri, nuage d'extincteur : étourdi 2,9 s, puis le cri reprend et appelle 3 Coureurs (`horde2.py`, étape 1) | Le nuage pose `stun` sans passer par `onHurt` ; la branche d'étourdissement sort avant `special`, `screamT` reste armé | Interrompre le cri dans le nuage (`e.screamT = 0; e.screamCd = 4`) ou un `onStun()` appelé par tout étourdissement |
| B09 | Mineur | Confirmé | `horde.js:25-33`, `:37` | Horde coupée (`def.horde = false`, banc) : un pétard lancé reste actif 8 s plus tard (`t` figé à 5,55) et attire les zombies sans fin ; un Hurleur appelle quand même un groupe de Coureurs (`horde2.py`, étape 2) | `update()` sort avant le minuteur du leurre ; `call()` ne teste pas `on` | Minuteur du leurre avant le `return` ; `if (!this.on) return false;` en tête de `call()` |
| B10 | Mineur | Confirmé | `levelkit.js:29`, `:45`, `:56` | Brins d'herbe dans les couverts : niveau 1, 41 dans des voitures et 3 dans des caisses ; niveau 2, 16 et 1 dans un baril ; niveau 3, 22, plus 86 dans des props photo solides (`grass.py`) | `grassPatches()` ne voit que `b.colliders` : les couverts sont posés après, les colliders des props solides ajoutés après | Passer à `grassPatches` les empreintes des couverts (`coverFoot`), des barils, des portes et les colliders `solid` de `def.scenery`, calculés avant |
| B11 | Mineur | Confirmé | `actors.js:156` | Niveau 1, héros face au mur de la rampe à 0,6 m : le pétard tombe à 0,5 m de ses pieds et attire la horde sur lui (`horde2.py`, étape 3) | Si la première case est bloquée, le point de chute reste la position du héros | Refuser le lancer sous 2 m de portée (pétard gardé, toast « Pas de place ») |
| B12 | Mineur | Confirmé | `actors.js:280` | Hachette neuve en main (6 coups), passage sur une barre : la hachette disparaît (`lot2.py`, étape 4) | Le ramassage remplace l'arme de fortune sans condition | Ne pas ramasser une arme de fortune quand on en tient une, sauf si celle en main est à moins de 2 coups |
| B13 | Mineur | Confirmé | `dismember.js:92`, `:99` | Avant-bras arraché à un marcheur vivant, puis le marcheur est touché : le membre au sol clignote aussi (`uFlash` 0,63, même matériau, `lot2.py`, étape 5). Le README dit le contraire | Le membre réutilise `mesh.material` du personnage | Matériau propre au membre : clone qui reprend `onBeforeCompile` et `customProgramCacheKey`, avec un `uFlash` à 0 ; le libérer dans `_kill()` |
| B14 | Mineur | Confirmé | `game.js:298`, `actors.js:475` | Pillard tué par un zombie, sans le héros : `kills` passe de 0 à 1 (`misc.py`, étape 1). Même chose pour un zombie abattu par un pillard | `onEnemyKilled` compte toute mort | Marquer l'auteur du dernier coup (`actor._byHero` posé dans `hitEnemy` et `explode`) et ne compter que celles du héros |
| B15 | Mineur | Confirmé | `actors.js:421`, `:649-652` | Blindé de face, salve de 2 plombs à 15 m : 9 PV de dégâts au lieu de 1,3 (`misc.py`, étape 2) | Toute salve de 2 plombs reçoit `power = 0,45`, quelle que soit la distance, et `deflect` laisse passer à partir de 0,45. Le README parle de salve rapprochée | Passer la distance à `hitEnemy` (`close: acc.dist < 8`) et ne percer l'armure que de près |
| B16 | Mineur | Confirmé | `horde.js:12`, `actors.js:87`, `:156` | `def.horde = { firstGrace: 99 }` : délai initial à 12 s (`misc.py`, étape 3). `lureStart` et `lureThrow` surchargés sont ignorés de même | Ces trois valeurs sont lues dans `HORDE`, pas dans `horde.C` | `this.cd = this.C.firstGrace` après le calcul de `C` ; héros et pétard lisent `game.horde.C` (créer la horde avant le héros dans `start()`) |
| B17 | Mineur | Confirmé | `actors.js:195`, `:142-150` | Lancer pendant une roulade : jambes en `roll`, buste en `throw` (`misc.py`, étape 4) | `throwTap()` n'est pas gardé par `slide`, contrairement à `melee()` | `if (input.lureTap && !this.slide) this.throwTap();` ou appui mémorisé comme la roulade |
| B18 | Mineur | Confirmé | `index.html:78`, `:68` | Portrait 411×694 : un pouce posé au repos (85 % de la largeur, 80 % de la hauteur) tombe sur « Frapper » : coup de crosse, pas de visée (`touch.py`). Les boutons couvrent 25 à 28 % du quart inférieur droit en portrait, 6 à 8 % en paysage | « Frapper », toujours affiché, est placé dans la zone de repos du pouce droit | Remonter « Frapper » au-dessus de « Glisser » en portrait, ou réserver une zone de stick sans bouton |
| B19 | Mineur | Probable | `horde.js:72-76`, `actors.js:572` | Pétard ou bouteille près de la grille fermée du niveau 3 ou au pied de la terrasse : les zombies de l'autre côté du mur, à moins de 20 m à vol d'oiseau, devraient marcher dans le mur pendant 5 s | L'attraction se décide à la distance droite ; un zombie sans chemin vers le leurre (`lureD` = −1 autour de lui) retombe sur la ligne droite | Attirer seulement si `lureD[idx(e)]` est positif et inférieur à 25 cellules |
| B20 | Mineur | Probable | `config.js:37-41`, `game.js:230` | Aucun effet à observer : `MELEE.hache.cut` et `MELEE.*.max` ne sont lus nulle part, `actor._melee` est écrit et jamais lu | Reste du cahier des charges (démembrement propre à la hachette, plafond de pickups) non câblé | Câbler `cut` comme probabilité d'arrachage (bonus dans `Dismember.consider` pour la mêlée) ou retirer les trois champs |

## Détail des majeurs

### B01. Les zombies frappent au travers des murs et depuis une terrasse

`walls.py`, niveau 3 :
- mur de la grille (0,4 m d'épaisseur, 2,8 m de haut) : zombie arrêté à z 280,13, héros à z 279,0, distance au sol 1,13 m, état `attack`, 42 PV perdus en 6 s de jeu ;
- mur de terrasse de la halle : zombie à 4,82 m au-dessus du héros, distance au sol 1,15 m, 56 PV perdus en 6 s.

Sous 2,5 m (`actors.js:585`), le marcheur quitte le champ de flux et fonce droit sur le héros : il se colle au mur ou à la rambarde de la terrasse au lieu de prendre l'escalier, et frappe dès que la distance au sol passe sous 1,15 m. `prey()` a le même angle mort : `NavGrid.los` ignore la hauteur, un pillard sur le plateau attire en ligne droite les marcheurs restés en bas. Le relief du niveau 3 (v0.19.0) rend le cas courant pendant la défense de la halle.

```js
// Walker : atteignable = même étage et rien de statique entre les deux (les couverts bas restent franchissables)
reach(T) {
  if (Math.abs(T.pos.y - this.pos.y) > 1.2) return false;
  const o = { x: this.pos.x, y: this.pos.y + 1.2, z: this.pos.z }, dx = T.pos.x - o.x, dz = T.pos.z - o.z, d = Math.hypot(dx, dz) || 1;
  return !this.game.phys.raycast(o, { x: dx / d, y: 0, z: dz / d }, d, groups(0xffff, G.STATIC));
}
// update() : attaque, coup et ligne droite seulement si atteignable
if (dist < C.attackRange && this.reach(T)) { ... }
if (dist < C.attackRange + 0.45 && this.reach(T)) { ... }               // au moment du coup
if (!onHero || (dist < 2.5 && this.reach(T)) || !g.grid.dir(...)) ...
// prey() : ajouter Math.abs(r.pos.y - this.pos.y) < 1.2 au test du pillard
```

Coût : un raycast au plus par zombie collé à sa cible et par pas, à mesurer au banc avec 100 marcheurs.

### B02. Coup de crosse au travers d'un mur ou d'un étage

Même famille que B01, côté héros : 70 → 46 PV au travers du mur de la grille, puis sur un zombie 4,8 m plus haut. `_assist` tourne aussi le héros vers un ennemi derrière un mur. Correctif : dans la boucle de `_meleeHit` et dans `_assist`, `if (Math.abs(e.pos.y - this.pos.y) > 1.2 || g.phys.raycast(poitrine du héros, vers e, d, groups(0xffff, G.STATIC))) continue;`.

### B03. La bonbonne explose sur le héros

Deux scénarios :
- marcheur à 2,2 m dans le cône : l'aide le prend (le plus proche gagne), la bonbonne l'atteint au bout de 0,1 s et explose à moins de 2 m. Résultat : 36 PV perdus ;
- héros collé au mur de la grille, zombie juste derrière le mur, autre zombie visible par la porte ouverte. L'aide prend le zombie caché, la bonbonne part du centre du corps et touche le mur à 0,5 m. Résultat : 51 PV perdus. Le zombie caché meurt quand même, car `explode()` ne teste aucun mur.

Le même lancer depuis la position penchée, derrière un van ou un angle de mur, part dans l'obstacle.

```js
// Hero._assist(range, cosMax, minD = 0) : ligne de vue et distance minimale
if (d < minD || g.phys.raycast({ x: this.pos.x, y: this.pos.y + 1.4, z: this.pos.z }, { x: dx / d, y: 0, z: dz / d }, d, groups(0xffff, G.STATIC))) continue;
// throwHeld : la bonbonne cherche une cible à plus de 4 m
const t = this._assist(13, 0.9, THROWN[type].boom ? 4 : 0);
// lancer depuis le point penché (comme le tir) : origine décalée de right() * lean * 0.6
// thrown.js _end : mèche si l'impact est trop proche du héros
if (T.boom) { const h = g.hero; if (Math.hypot(p.x - h.pos.x, p.z - h.pos.z) < 3) { g.after(1.5, () => g.explode(p.clone())); /* objet posé, fumée */ return; } g.explode(p.clone()); return; }
```

### B04. « Glisser » disparaît sous le pouce pendant la roulade

`touch2.py`, 780×360 : roulade lancée par un appui sur le bouton, second appui au même endroit 0,25 s plus tard. Pendant la roulade, `btnSlide` est en `display:none`. Le second appui crée le stick droit (`sticks.R` actif, `rollBuf` à −0,78 : jamais rempli) ; un glissé de 30 px active la visée et le tir, 4 balles parties, du bruit pour la horde. L'enchaînement de roulades par appui mémorisé ne marche qu'au clavier et à la manette.

```js
// hud.js:38
this._cls(this.slideBtn, 'show', g.state === 'play' && !h.dead);
this._cls(this.slideBtn, 'busy', !!h.slide); // .btn.busy{opacity:.45}
// même logique pour btnReload : affiché tant qu'il y a une réserve, grisé pendant la recharge
```

## Scripts (`/home/claude/work/revues/bugs/`)

| Script | Couvre |
|---|---|
| `common2.py` | Démarrage sur `?level=n`, attente en temps de jeu (`gwait`), isolement de la scène (`ISOLATE`, `mk`) |
| `placement.py` | Ramassables, apparitions du script et butin dans un collider, hors grille ou inaccessibles, trois niveaux (B05, « ce qui tient ») |
| `pickups.py` | Accès réel aux ramassables signalés, au contrôleur de personnage (B05) |
| `stuck.py` | Apparitions posées dans un collider : déplacement et visibilité (« ce qui tient ») |
| `loot.py` | Butin des pillards hors de portée (« ce qui tient ») |
| `walls.py` | Attaque des zombies et coup de crosse au travers d'un mur et d'une terrasse (B01, B02) |
| `lot2.py` | Précision, bonbonne, aide au lancer derrière un mur, arme de fortune remplacée, membre qui clignote (B03, B06, B12, B13) |
| `horde2.py` | Hurleur sous extincteur, horde coupée, pétard face au mur, recul du Coureur, positions des Coureurs (B08, B09, B11) |
| `misc.py` | Éliminations comptées, Blindé à 15 m, `firstGrace`, lancer pendant la roulade (B14 à B17) |
| `grass.py` | Herbe dans les couverts, barils, portes et colliders statiques (B10) |
| `touch.py` | Second doigt, disposition des boutons en paysage et portrait (B07, B18) |
| `touch2.py` | Second appui pendant la roulade (B04) |
| `restart.py` | Relances et changements de niveau en pleine action (« ce qui tient ») |
| `fuzz.py` | Recherche de NaN en combat chargé (« ce qui tient ») |
| `screamer.py` | Échelle du Hurleur, rotation du cou pendant le cri (« ce qui tient ») |
| `bench_screamer.py` | Banc et Hurleur du carrefour (aucun appel observé : le Hurleur n'a pas la ligne de vue) |

Lancement : `bash /home/claude/tools/srv.sh`, puis `cd /home/claude/work/revues/bugs && python3 <script>.py`.
