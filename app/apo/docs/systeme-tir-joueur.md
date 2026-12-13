# Système de tir du joueur (APO v0.27.1) : description pour un LLM

Ce document décrit précisément comment le héros vise et tire dans APO. Il sert de contexte à un assistant IA qui doit raisonner sur le code ou le modifier. Les valeurs viennent de `src/config.js`, la logique de `src/actors.js` (classe `Hero`), `src/input.js` et `src/game.js`. En cas de doute, le code fait foi.

## 1. Contexte et conventions

- Jeu web mobile, Three.js + Rapier. Shooter à la 3e personne vu de haut : la caméra est derrière le héros et regarde vers +Z.
- Le sol est le plan XZ, Y est la hauteur. La droite de l'écran correspond à −X.
- Le tir est 100 % hitscan : chaque balle est un raycast Rapier instantané. Il n'y a aucun projectile ni temps de vol. Les objets lancés (lot 2) sont un autre système (`src/thrown.js`).
- Pas de multiplicateur par zone du corps : tête et torse font les mêmes dégâts. Le point touché sert seulement au démembrement (`game.dismember.consider`, d'après `actor._lastHit`).
- Le jeu tourne à pas fixe : `Hero.update(dt, input)` est appelé par `game.tick`.

## 2. Entrées : viser et tirer avec le même stick

Le stick droit vise et tire. Il n'y a pas de bouton de tir sur écran tactile.

| Entrée | Visée active (`input.aim.active`) | Tir maintenu (`input.fireHeld`) |
|---|---|---|
| Tactile, stick droit flottant | amplitude > 0,25 | amplitude > 0,45 |
| Manette | stick droit > 0,25 | gâchette RT ou RB |
| Souris | bouton enfoncé, ou Maj gauche | bouton enfoncé |

- Direction de visée `hero.aimDir` (vecteur unitaire horizontal) :
  - stick : `(-aim.x, 0, aim.y)`, mise à jour seulement au-delà de 0,2 d'amplitude (la dernière direction est gardée) ;
  - souris : projection du curseur sur un plan horizontal à hauteur de poitrine (`game.screenToGround`).
- Hors visée, `aimDir` suit la direction de déplacement : l'arme est toujours en joue. Le buste suit `aimDir`, les jambes suivent le déplacement. Au-delà de 100° d'écart, le héros marche à reculons en gardant sa visée.
- Viser ralentit à 1,9 m/s (marche 2,1, sprint 4,3) et interdit le sprint.

## 3. Conditions pour qu'un tir parte

À chaque pas, `fire()` est appelé si toutes ces conditions sont vraies :

1. visée active ;
2. `fireHeld` ;
3. `fireCd <= 0` (cadence de l'arme) ;
4. pas de rechargement en cours ;
5. munitions dans le chargeur ;
6. héros « penché » à sa position cible : `|lean − leanTarget| < 0,3`. Le tir attend d'être sorti du couvert.

Le tir est bloqué aussi pendant une roulade (`update` sort avant), quand le héros est à terre (`downT > 0`), mort, ou en pause. Chargeur vide et gâchette tenue : le rechargement démarre tout seul. Sans réserve, l'arme fait un clic à vide.

## 4. Couvert et position penchée (avant le tir)

Le couvert n'a ni bouton ni accroche. Il dépend de la géométrie.

- **Couvert bas** (sommet < 1,35 m) : à l'arrêt sans viser, le héros s'accroupit (`hidden`). En visant, il se relève et tire par-dessus. Ses propres blocs de couvert bas (sommet < 1,6 m) sont ignorés par ses balles (`shotFilter`), sinon il tirerait dans son muret.
- **Obstacle haut** devant (raycast de 1,3 m depuis la poitrine, à 1,38 m) : `computeLean()` cherche un côté libre.
  - Il faut 0,7 m de place latérale, et une ligne de tir dégagée sur 2,2 m depuis le point décalé.
  - Il essaie d'abord le dernier côté utilisé.
  - `leanTarget` vaut ±1, `lean` le rejoint en douceur (×12 par seconde).
  - Décalage visuel : racine déplacée de 0,22 × `lean`, buste incliné de 0,38 rad × `lean`.
- L'origine du tir se décale avec la position penchée : 0,6 × `lean` le long du vecteur droit `(-aimDir.z, 0, aimDir.x)`.

## 5. Solution de tir et aide à la visée (`aimSolution()`)

Elle est partagée par le tir et la ligne de visée affichée. Les deux sont donc toujours cohérents.

- **Origine** : `pos + aimDir × 0,4 + droite × 0,6 × lean`, hauteur `pos.y + 1,38`.
- **Aide à la visée** : cône de 11° autour de `aimDir` (`HERO.aimAssistDeg`).
  - Candidats : ennemis vivants et barils intacts, dans la portée de l'arme et à plus de 0,3 m.
  - Score = alignement (cosinus) − 0,002 × distance : l'alignement prime, la distance départage.
  - La cible gagnante donne la direction exacte, vers `pos.y + aimHeight()` de la cible.
  - `aimHeight` vaut 1,25 à 1,3 m, et 0,85 pour un pillard caché ou un zombie dormant.
  - L'aide ne teste pas la ligne de vue : elle peut viser un ennemi derrière un mur, la balle s'arrête alors dans le mur.
- **Sans cible** : direction horizontale, avec une légère pente qui suit le terrain 8 m devant, bornée à ±0,25.
- **Ligne de visée** (`main.js`) : elle est affichée en visée. Orange si une cible est assistée, rouge sinon. Un raycast de 16 m lui donne sa longueur.

## 6. Pistolet (`fire()`)

| Paramètre | Valeur |
|---|---|
| Chargeur | 12 |
| Réserve de départ | 36 × multiplicateur de difficulté (facile 1,5, moyen 1, difficile 0,7) |
| Cadence | 0,2 s entre deux tirs (5 tirs/s en tir maintenu) |
| Dégâts | 35 par balle (marcheur : 70 PV, donc 2 balles) |
| Portée | 40 m |
| Rechargement | 1,3 s |
| Dispersion | ±0,01 rad uniforme sur X et Z |
| Munitions ramassées | 12 × multiplicateur de difficulté |

Le raycast touche le décor fixe, les couverts, les ennemis, les accessoires, les débris et le sol, sauf les blocs de son propre couvert. Retour : traceur, flash de bouche, son, vibration de 12 ms, secousse de caméra 0,08, animation `shoot` sur le haut du corps. Bruit pour la horde : intensité 1 (section 9).

## 7. Fusil à canon scié (`fireShotgun()`)

| Paramètre | Valeur |
|---|---|
| Chargeur | 2 |
| Cadence | 0,42 s |
| Plombs | 9 raycasts par salve, dispersion gaussienne σ 0,065 en X et Z, σ 0,02 en Y |
| Dégâts | 15 par plomb, pleins jusqu'à 6 m, dégressifs jusqu'à 30 % à 18 m (portée maximale) |
| Rechargement | 1,45 s |

- Les plombs qui touchent un même ennemi sont cumulés en un seul coup : somme des dégâts, gerbe de sang plus large.
- Puissance de projection :
  - 4 plombs ou plus à moins de 8 m : `min(2, 0,8 + 0,14 × n)`, × 1,25 à moins de 4 m ;
  - 2 ou 3 plombs : 0,45 ;
  - sinon 0.

  Cette puissance pilote le recul de la cible, le ragdoll projeté et le démembrement (possible dès 0,35). Elle perce aussi l'armure du Blindé si le tir est rapproché.
- Décor et couverts reçoivent chaque plomb séparément : impacts, usure des couverts.
- Une salve qui touche compte une seule touche pour la précision.
- Recul du héros de 0,14 m, secousse 0,32, vibration de 48 ms. Bruit d'intensité 1,8.

## 7 bis. Fusil d'assaut et lance-roquettes (v0.33.0)

| | Fusil d'assaut (`rifle`) | Lance-roquettes (`rpg`) |
|---|---|---|
| Chargeur | 30 | 1 |
| Cadence | 0,1 s (automatique en tir maintenu) | 0,9 s |
| Dégâts | 26 par balle | explosion : 280 × (0,35 + 0,65 × proximité), rayon 5,8 m |
| Portée | 45 m | 60 m (roquette à 30 m/s) |
| Rechargement | 1,9 s | 2,3 s |
| Dispersion | 0,008, + 0,003 par coup jusqu'à 0,03, se referme hors rafale (`hero.bloom`) | aucune (direction d'`aimSolution`) |
| Bruit | 1,4 | 1,5 au départ, puis 3,2 à l'explosion |

- Le fusil passe par `fire()` (hitscan, comme le pistolet). Le lance-roquettes passe par `fireRocket()` : la roquette est un projectile de `src/rockets.js`, raycast à chaque pas sur la distance parcourue, explosion via `game.explode(point, WEAPONS.rpg)`. Le héros prend 70 × (1 − distance / rayon) s'il est dans le souffle.
- Réserve de roquettes plafonnée à 4 (`maxReserve`) : une roquette au sol n'est pas ramassable au-delà.
- Changement d'arme : Tab / Y = arme possédée suivante dans `WEAPON_ORDER` ; 1 à 4 au clavier ; une carte par arme possédée dans le HUD.

## 8. Résolution d'un impact (`game.resolveHit` puis `game.hitEnemy`)

- **Ennemi** : `hitEnemy(actor, point, normale, dir, dégâts, options)`.
  - Mémorise l'auteur du coup (`_byHero`), la nature (`_close`, `_hitMelee`) et le point d'impact.
  - Hook `deflect` : le Blindé vu de face reçoit 15 % des dégâts, avec impact métallique. Une salve rapprochée de puissance ≥ 0,45 passe.
  - Effets : giclée de sang, sang sur le mur derrière (raycast de 2,4 m + puissance), secousse, marqueur de touche (croix, rouge si mortel). Arrêt sur image de 0,05 s sur une élimination au pistolet.
  - Appelle `actor.damage(dégâts, dir, explosif=false, puissance)`.
  - Le Colosse applique ses propres multiplicateurs : balle × 0,5, salve rapprochée × 1,3, mêlée × 0,6, explosion × 2,5.
- **Bloc de couvert** : impact (bois, métal ou poussière), trou décalé, usure du bloc (`dest.damageChunk`), jusqu'à sa destruction.
- **Baril** : impulsion et dégâts. Un baril détruit explose (`game.explode`, rayon et dégâts de `BARREL`), ce qui en fait une cible prioritaire de l'aide à la visée.
- **Corps dynamique** (débris, accessoire) : impulsion proportionnelle à sa masse. Décor statique ou sol : impact et trou.

## 9. Bruit (lot 1 « La horde répond »)

Chaque tir appelle `game.horde.noise(x, z, intensité)` : pistolet 1, fusil 1,8, explosion 3.

- Les zombies dormants dans un rayon de 6 + 5 × intensité se réveillent : 11 m au pistolet, 15 m au fusil, 21 m pour une explosion.
- L'intensité s'ajoute à une jauge (seuil 6 en moyen, vidange 0,9/s). Jauge pleine et délai de grâce écoulé : des Coureurs arrivent hors champ.
- La mêlée est silencieuse.

Une refonte est proposée dans `docs/mecanique-bruit.md` (D-38) : diamètres d'écoute par source, zombies qui vont vers la source.

## 10. Rechargement et changement d'arme

- **Rechargement** :
  - bouton « Recharger », touche R, X à la manette, ou automatique chargeur vide ;
  - impossible si la réserve est vide ou le chargeur plein ;
  - le temps s'écoule, puis `min(chargeur − munitions, réserve)` passe de la réserve au chargeur ;
  - une roulade ne l'annule pas ; une frappe de mêlée, un changement d'arme ou une chute l'annulent.
- **Changement d'arme** :
  - Tab, Y, ou bouton d'arme, seulement si le fusil est possédé ;
  - le rechargement est annulé et le tir bloqué 0,3 s ;
  - chaque arme garde ses munitions (`hero.inv`).

## 11. Carte du code

| Rôle | Emplacement |
|---|---|
| Constantes des armes et du héros | `src/config.js` : `WEAPONS`, `HERO`, `DIFFICULTY` |
| Lecture des entrées | `src/input.js` : `poll()`, `aim`, `fireHeld` |
| Visée, couvert, condition de tir | `Hero.update` (`src/actors.js`) |
| Position penchée | `Hero.computeLean`, `applyLean`, `right` |
| Solution de tir et aide à la visée | `Hero.aimSolution` |
| Filtre « mon couvert » | `Hero.shotFilter` |
| Tir pistolet, salve de fusil | `Hero.fire`, `Hero.fireShotgun` |
| Rechargement, changement d'arme | `Hero.startReload`, `Hero.switchWeapon` |
| Impact, dégâts, effets | `game.resolveHit`, `game.hitEnemy` (`src/game.js`) |
| Ligne de visée | boucle de `src/main.js` |
| Bruit des tirs | `src/horde.js` : `noise` |

## 12. Pièges à connaître avant de modifier

- `aimSolution` est la seule source de vérité de la direction. Une modification du tir doit passer par elle, sinon la ligne de visée ment.
- Le filtre de couvert ne vaut que pour un couvert bas proche (`nearCover`, sommet < 1,6 m). On ne tire jamais à travers un van.
- La précision affichée en fin de niveau compte les touches des armes à feu seulement : une salve = une touche, la mêlée et les lancers ne comptent pas.
- Les dégâts reçus par le héros sont multipliés par la difficulté dans `Hero.damage`. Les dégâts infligés par le héros ne le sont pas : ce sont les PV des ennemis qui varient (× 0,8 / 1 / 1,25).
- Sur téléphone, viser revient à tirer au-delà de 45 % d'amplitude. Toute « visée sans tir » passe par la zone 25 à 45 %.
