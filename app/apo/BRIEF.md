# Brief Projet — APO, survival shooter zombie à couverture

## 1. Contexte & Problématique

Projet perso de jeu 3D mobile, dans la lignée des autres jeux web d'Alec (Derrière les lignes, Offroad Adventures, John Max). Une page web qui se lance depuis le navigateur du téléphone, sans installation.

Le concept : un shooter à la 3e personne de type survival zombie, avec le gunfight à couverture de Gears of War. Le héros progresse sur une map dessinée à la main, à chemin unique (couloir linéaire), dense en objets de décor et en obstacles.

Le point dur du design : contre des zombies qui foncent au contact, se cacher ne sert à rien. La couverture prend son sens grâce à deux sources de tir à distance :
- des pillards humains armés, qui se mettent eux aussi à couvert ;
- des zombies spéciaux à distance (cracheur) ou explosifs.

Les zombies de contact (marcheurs, coureurs, brutes) servent à déloger le joueur de son couvert. La tension vient de ce mélange : rester caché face aux tireurs, bouger face à la horde.

Partie prenante unique : Alec (auteur, testeur sur Samsung S23).

## 2. Objectifs & Critères de Succès

Objectif v1 : un proto mécanique qui prouve que la boucle couvert / tir / repositionnement est fun au tactile.

Critères de succès du proto :
- Une rencontre de 2 à 3 minutes jouable de bout en bout, sans bug bloquant.
- La mise à couvert est lisible et fiable : le bouton apparaît au bon moment, le héros se colle au bon côté, il sort la tête quand on vise et se recache au relâché.
- Le twin-stick tient en main : on peut se déplacer et viser en même temps sans erreur de saisie.
- Les couverts qui s'usent changent réellement les décisions du joueur (il doit changer de couvert).
- Performance : 60 fps visés sur Samsung S23, 30 fps plancher dans la scène la plus chargée.

Objectifs au-delà du proto : vertical slice d'un niveau complet, puis campagne courte.

## 3. Stack Technique & Contraintes

### Gameplay validé

- **Caméra** : perspective (pas orthographique), placée haute comme une vue isométrique mais avec un angle plus plongeant et décalée derrière le héros pour garder la lecture « 3e personne ». Réglages fins (pitch, distance, rotation fixe ou qui suit le héros) ajustés en session de dev, sur S23.
- **Contrôles** : twin-stick virtuel. Stick gauche pour le déplacement, stick droit pour la visée et le tir. Prévoir la manette Bluetooth en option (comme sur John Max).
- **Couverture** : bouton contextuel qui apparaît près d'un élément de couvert. En couvert, viser fait sortir la tête, relâcher fait se recacher. Transition d'un couvert à l'autre à prévoir en v2 (pas dans le proto).
- **Survie** : munitions rares et kits de soin à ramasser dans le décor, sans inventaire complexe.
- **Destruction** : les couverts (caisses, sacs de sable, voitures, murets) se dégradent en 2 ou 3 états visuels. À la rupture, ils éclatent en débris physiques (corps rigides) qui retombent et restent dans la scène quelques secondes. Les barils explosifs projettent les props et les débris autour d'eux.
- **Physique de gameplay** : props légers poussables (chaises, poubelles, cartons), objets renversés par les explosions et par la brute, impacts de balles qui font bouger les petits objets. Les débris peuvent former un couvert de fortune (bonus, pas un pilier du design).
- **Morts des ennemis** : chutes animées par défaut. Ragdoll uniquement pour les ennemis tués par une explosion (baril, zombie explosif), projetés par l'impulsion du souffle. Ragdoll simplifié (6 à 8 corps par personnage), plafonné à 4 ragdolls actifs ; au-delà, le plus ancien se fige en pose et sort de la simulation.

### Bestiaire cible

| Ennemi | Rôle | Dans le proto |
|---|---|---|
| Marcheur | Horde lente, pression continue | Oui |
| Pillard armé | Tireur à couvert, justifie la couverture | Oui |
| Coureur | Force à quitter le couvert | Non |
| Brute / tank | Encaisse, détruit les couverts | Non |
| Cracheur / explosif | Menace à distance ou de zone | Non |

### Technique (proposition, alignée sur les autres projets)

- Three.js, une page HTML autonome, pas de build lourd.
- Moteur physique : Rapier (build `@dimforge/rapier3d-compat`, WASM embarqué, chargeable depuis un CDN sans build). Simulation à pas fixe (60 Hz), rendu interpolé entre deux pas.
- Héros et ennemis : `KinematicCharacterController` de Rapier (pas de corps dynamiques pour les personnages), ce qui garde un contrôle précis au twin-stick et évite les personnages qui glissent ou se renversent.
- Tir : raycast Rapier (`castRayAndGetNormal`) contre les colliders, avec groupes de collision pour séparer décor, couverts, ennemis, débris et projectiles.
- Décor statique : colliders fixes simples (boîtes, capsules), jamais de trimesh sur le décor dense.
- Débris : pré-fracture des couverts à la modélisation (morceaux préparés à l'avance, pas de fracture en temps réel), pool de corps rigides, durée de vie courte, mise en sommeil rapide.
- IA ennemie : machine à états simple et déplacement sur navmesh précalculé sur le couloir ; les zombies évitent les débris via le character controller.
- Modèles et animations CC0 : packs Quaternius (déjà utilisés sur Derrière les lignes et John Max), complétés par des kits de décor modulaires CC0. ⚠️ À préciser : disponibilité d'animations zombies et de poses « à couvert » dans ces packs.
- Map construite à partir d'un kit modulaire et décrite en données (JSON ou tableau), pour itérer sur le level design sans toucher au code.
- Hébergement : GitHub Pages, aannet.github.io/app/apo/.

### Contraintes

- Budget physique sur S23 : 60 à 80 corps dynamiques actifs maximum en simultané, débris recyclés au-delà, temps de step Rapier sous 4 ms par frame. Le compteur de perf affiche le temps physique à part.
- Mobile d'abord : budget de draw calls serré, instancing pour le décor répété, ombres limitées (une seule lumière qui projette, ou ombres précalculées), textures compressées, pool d'objets pour les projectiles et les ennemis.
- Pas d'over-engineering ni de code slop. Les techniques de feinte sont acceptées si elles économisent du calcul.
- Le décor dense ne doit pas masquer le héros : prévoir la transparence ou le masquage des objets entre la caméra et le joueur.

## 4. Livrables & Jalons

Livrables :
- Le jeu, en une page web jouable sur mobile.
- Une feuille de route en Markdown, tenue à jour.
- Un README de reprise lisible par un LLM (pile technique, fonctionnel, contraintes non fonctionnelles).
- Un numéro de version semver visible sur l'écran d'accueil.

Jalons :

- **M0, socle** : scène Three.js + Rapier, pas fixe, caméra, twin-stick, héros animé avec character controller, compteur de fps et temps physique, stress test de 80 corps dynamiques sur S23.
- **M1, proto mécanique (v1)** : une arène sur le couloir, couverture contextuelle, tir par raycast, marcheurs + pillards armés, couverts qui s'usent puis éclatent en débris, un baril explosif qui projette les props et met en ragdoll les ennemis tués, munitions et soins à ramasser, mort et relance.
- **M2, vertical slice** : un niveau linéaire complet de 5 à 10 minutes, décor dense, les 5 types d'ennemis, passage d'un couvert à l'autre.
- **M3, campagne courte** : 3 niveaux et un boss.

⚠️ À préciser : échéance éventuelle.

---
*Brief généré le 8 décembre 2026 — v1.3 (nom APO, moteur physique Rapier, ragdoll limité aux morts par explosion)*
