# Mécanique du bruit : idée d'Alec (2026-12-12)

Statut : idée notée, non arbitrée (D-38, proposée). Elle prolonge le lot 1 « La horde répond » (v0.23.0) et peut le remplacer en partie.

## L'idée, telle qu'Alec l'a formulée

- Au départ, les zombies ne bougent pas. C'est le bruit qui les attire.
- Le bruit vient du héros comme des autres humains (pillards, survivants).
- Sources de bruit : courir au lieu de marcher, un coup de feu, une explosion.
- Chaque source porte à une distance différente : chacune a son diamètre d'écoute.

## Ce qui existe déjà (v0.25.0)

| Élément | Comportement actuel | Écart avec l'idée |
|---|---|---|
| Zombies dormants | Seuls ceux des listes `idle` du script dorment. Les vagues (`spawn`) arrivent éveillées. | Tous immobiles au départ, vagues comprises (sauf appel de horde). |
| Réveil | Un dormant se réveille à 8 m du héros, ou quand un bruit tombe dans son rayon (6 + 5 × intensité) : pistolet 11 m, fusil 15 m, explosion 21 m. Les tirs de pillards réveillent aussi. | La proximité seule ne suffit plus : sans bruit, on peut passer à côté. |
| Après le réveil | Le zombie poursuit le héros par le champ de flux, quelle que soit la source. | Il va vers la source du bruit. Il ne poursuit le héros qu'en le voyant ou en l'entendant de près. |
| Course | Le sprint ne fait aucun bruit. | Courir fait du bruit, marcher non. |
| Jauge et appel de Coureurs | Bruit cumulé du héros, appel hors champ. | À garder ou non : l'idée rend l'appel moins nécessaire (le bruit attire déjà les dormants du niveau). |

## Proposition de règles (à valider)

Un bruit est un événement `{ x, z, rayon, source }`. Les zombies dormants ou errants dans le rayon se lèvent et marchent vers le point. Arrivés, ils restent quelques secondes, puis se rendorment ou errent. Un zombie qui voit le héros (ligne de vue, moins de 10 m) ou qui entend un nouveau bruit plus proche change de cible.

| Source | Diamètre d'écoute proposé | Fréquence |
|---|---|---|
| Héros qui marche | 0 (silence) | — |
| Héros qui court (sprint) | 10 m (rayon 5 m) | toutes les 0,5 s de course |
| Roulade | 8 m | à chaque roulade |
| Pillard qui court | 10 m | toutes les 0,5 s |
| Coup de pistolet (héros ou pillard) | 30 m | par tir |
| Coup de fusil | 40 m | par tir |
| Explosion (baril, bonbonne) | 60 m | une fois |
| Pétard | 40 m, attire 5 s | lancé |
| Bouteille brisée | 16 m, attire 3 s | à l'impact |
| Mêlée | 0 | — |

Un champ de flux par bruit coûte trop cher. Le zombie suit le champ de flux du héros quand la source est le héros. Sinon il suit le champ du dernier bruit fort du niveau (un seul champ partagé, recalculé par explosion ou pétard), ou une ligne droite s'il voit le point.

## Conséquences à mesurer

- Jeu plus lent et plus tactique : on choisit quand courir et quand tirer. Le pétard et la bouteille gagnent en intérêt.
- Les vagues scriptées doivent garder un déclencheur sonore (alarme, porte forcée, cri de Hurleur), sinon une rencontre peut ne jamais démarrer.
- Le niveau 3 ne doit pas rester vide : prévoir des zombies errants (lente dérive) en plus des dormants.
- Les pillards deviennent des générateurs de bruit, donc des appâts : synergie avec les factions (D-28).
- Perf : la recherche des zombies dans un rayon se fait par la grille de hachage de la séparation (C1), sans boucle sur tous les ennemis.

## Liens

- Lot 1 : `src/horde.js` (`noise`, `call`, leurres), `HORDE` dans `src/config.js`.
- Analyse de référence : `docs/analyse-gameplay-dl-dr-sod.md`, idées 1 et 2 (le tir appelle, leurres), proches de State of Decay (le bruit attire la horde).
- Lot 6 « La nuit tombe » : la nuit pourrait doubler les rayons d'écoute.
