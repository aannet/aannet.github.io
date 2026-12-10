# Lot 2 « Tout est une arme » : l'alternative au lot 1, gardée pour plus tard

Statut : livré en v0.24.0 (2026-12-11), sans l'adrénaline. Le 2026-12-10, Alec avait d'abord retenu le lot 1 « La horde répond » (D-33) ; ce document a servi de cahier des charges. Il vient de `docs/analyse-gameplay-dl-dr-sod.md`, idées 8, 9, 10 et 21.

## Pourquoi c'était l'alternative

C'est le lot qui se sent le plus vite en main : dès la première minute, on frappe, on ramasse un parpaing, on le lance. Dead Rising en tire tout son plaisir, Dying Light et State of Decay en font la base de leur combat. Il a été placé second pour deux raisons. Le héros n'a aucun clip de frappe dans `anims.glb`. Et sans le lot 1, frapper « sans bruit » n'apporte rien : c'est le bruit qui donne sa valeur à la mêlée.

## Contenu

| # | Élément | Règle proposée | Coût |
|---|---|---|---|
| 9 | Mêlée | Coup de crosse par défaut, sur un nouveau bouton « Frapper » (ou un appui court du pouce droit sans visée). Repousse, étourdit 0,6 s, tue un marcheur en trois coups. Armes de fortune (barre, batte, hachette) ramassées dans les niveaux, 4 à 8 coups avant de casser, plus de dégâts, démembrement à la hachette. Aucun bruit pour la horde (lot 1). | M |
| 10 | Objets du décor lançables | Huit archétypes, pas 250 : parpaing, brique, bouteille, bonbonne de gaz, extincteur, planche, pot de fleurs, panneau. On ramasse au contact, on lance dans l'axe de visée. Dégâts et renversement à l'impact ; la bonbonne explose sur un tir ; l'extincteur fait un nuage qui aveugle. Les corps Rapier existent déjà, plafond de 70 débris. | M |
| 8 | Blindé | Zombie casqué et gilet pare-balles. Les balles de pistolet ricochent de face, il faut le prendre de dos, au fusil à bout portant ou en mêlée. Teinte et accessoire, aucune géométrie lourde. | S |
| 21 | Adrénaline (option) | Jauge qui monte en frappant et en encaissant. Pleine, 6 s de coups qui projettent. À garder en option : les morts en rafale consomment le budget de 6 ragdolls. | M |

Dégradation et casse : une arme de fortune affiche sa durée de vie sur le bouton (pastilles), casse avec un son sec, et le héros revient à la crosse.

## Dépendances et points à lever avant de lancer

1. Animations de frappe. Chercher dans les bibliothèques Quaternius (UAL 1 et 2) des clips de coup à une main et à deux mains, puis les ajouter au pack. Repli : un geste procédural sur le buste (rotation du torse et de l'épaule sur 0,35 s, couche U), suffisant en caméra haute.
2. Détection du coup. Un balayage en arc (cône de 70°, 1,6 m) plutôt qu'un raycast, pour toucher deux ou trois zombies serrés.
3. Lot 1. Le bruit doit exister pour que la mêlée silencieuse ait un sens. Les objets lançables peuvent aussi servir de leurres.
4. Interface. Il manque une place pour un bouton de plus sur la droite. En portrait, la colonne Recharger / Arme / Glisser est déjà pleine : revoir la disposition (bouton contextuel qui remplace « Recharger » quand une arme de fortune est en main).

## Critères d'acceptation

- On peut finir le niveau 1 en n'utilisant que la mêlée et les objets, sans tirer, en mode normal.
- Un coup se lit en vue haute : élan, impact, recul de la cible, son.
- Aucune baisse sous 58 fps sur S23 avec 60 zombies et 10 objets lancés en même temps.
- Les armes de fortune et les objets sont placés en données dans les niveaux (`pickups`, `decor`), sans code par niveau.

## Estimation

3 à 4 jours. Risque principal : les animations (point 1). Risque perf faible.

## Ton

On garde les règles de Dead Rising, pas son humour : pas de costumes, pas d'armes absurdes. Les objets restent ceux d'une petite ville française à l'abandon.
