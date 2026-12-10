# Analyse : composantes de gameplay de The Last of Us, à importer dans APO

2026-12-10, v0.19.1. Objectif : repérer ce qui fait le gameplay de The Last of Us (I et II), juger ce qui se transpose à APO (shooter à couverture, caméra haute, double stick virtuel, téléphone, 60 fps) et en tirer un ordre de chantier.

Sources principales : postmortem de l'IA (Game Developer, « Endure and survive: the AI of The Last of Us »), conférences GDC de Naughty Dog (IA des ennemis humains, 2014 ; IA de mêlée de Part II, 2021), article de Arnaldo Licea sur le centre commercial inondé de Part II, guides des infectés.

## 1. Les piliers, en une phrase chacun

1. **La rareté** : peu de munitions, chaque balle compte, et l'arbitrage « je fabrique une trousse ou un cocktail Molotov ? » se fait avec les mêmes composants.
2. **Le bruit** : les infectés entendent jusqu'à six fois mieux que les humains, et plus le joueur va vite, plus son rayon sonore grandit. Tirer, c'est appeler.
3. **La discrétion d'abord, le combat ensuite** : chaque rencontre peut être contournée, nettoyée en silence ou forcée. Le joueur choisit, et paie son choix.
4. **Des ennemis qui ont l'air vivants** : pas d'IA géniale, mais des comportements crédibles. Le principe de Naughty Dog : rendre les personnages « pas stupides avant de les rendre intelligents ».
5. **Des menaces lisibles et distinctes** : chaque type d'infecté impose une réponse différente (courir, se cacher, contourner, sortir l'explosif).
6. **Des arènes, pas des couloirs** : plusieurs routes, de la hauteur, des cachettes, des complications qui s'ajoutent (« when in doubt, break it down »).
7. **Le récit par le décor** : notes, scènes figées, pièces barricadées. On comprend ce qui s'est passé sans cinématique.

## 2. Les composantes, et ce qu'on peut en faire dans APO

| # | Composante TLOU | Ce que fait TLOU | Où en est APO | Transposition proposée | Effort | Impact |
|---|---|---|---|---|---|---|
| 1 | **Bruit** | Rayon sonore selon l'allure (marche, course, tir) ; bruits classés par gravité, occlusion par les murs ; les infectés suivent le bruit. | Zombies « endormis » réveillés à moins de 8 m, quel que soit le bruit. | Événements de bruit : tir (25 à 35 m), course (6 m), marche (3 m), explosion (45 m). Un zombie qui entend se lève et va vers la source, pas vers le joueur. Silencieux : tuer en douce, ne pas courir. | M | **Fort** |
| 2 | **Objets lançables** (briques, bouteilles) | Créent un bruit pour attirer ou détourner ; une brique au corps-à-corps assomme. | Rien. | Bouteilles et briques ramassées dans le décor ; lancer = glisser le stick de visée puis relâcher. Le bruit attire les zombies (et un pillard vient voir). | S | Fort |
| 3 | **Mode écoute** | En s'accroupissant, silhouettes des ennemis qui font du bruit, à travers les murs. | Rien ; la caméra haute aide déjà. | Bouton « Écouter » (ou accroupi immobile 1 s) : contours des ennemis proches qui bougent, à travers les façades, dans un rayon de 20 m. Peu coûteux (un matériau de contour sur les personnages). | S | Fort |
| 4 | **Types d'infectés** | Runner (rapide, en groupe) ; Stalker (se cache, embuscade, recule) ; Clicker (aveugle, ouïe seule, prise mortelle) ; Bloater (tank, lance des spores) ; Shambler (nuage acide, II). | Un seul marcheur (vitesse variable) et le pillard. | **Coureur** : marcheur rapide, sprint par à-coups. **Claqueur** : aveugle, se dirige au bruit, mortel au contact, se contourne en marchant. **Boursouflé** : lent, très résistant, lance une poche de spores (zone de dégâts) ; demande un explosif. **Rôdeur** : attend caché dans un renfoncement, frappe, recule. Modèles Quaternius réutilisés, teinte et silhouette (champignons) différenciées. | M à L | **Fort** |
| 5 | **Fouille et fabrication** | Tiroirs, placards ; composants (alcool, chiffon, lames, explosif, scotch) ; recettes à arbitrer (trousse contre Molotov, bombe à clous contre lame). | Ramassables posés, effet immédiat. | Caisses, boîtes à gants et sacs à fouiller (appui court, bruit léger) ; 4 composants ; 3 recettes : trousse, Molotov, bombe à clous (piège). Arbitrage trousse contre Molotov sur le même alcool. | M | Fort |
| 6 | **Établi et améliorations** | Améliorer chaque arme (chargeur, stabilité, cadence) avec des pièces ; compétences via des compléments. | Rien ; pas de progression entre niveaux. | Établi en fin de niveau : pièces ramassées pendant le niveau → 2 améliorations par arme. Progression gardée dans la campagne (localStorage). | M | Moyen |
| 7 | **Mêlée et armes de fortune** | Tuyau, batte, machette avec usure ; lame artisanale pour tuer en silence ou se libérer d'un Clicker ; esquive (II). | Roulade ; pas de mêlée. | Bouton « Frapper » : coup de crosse par défaut, arme de fortune ramassée (usure : 4 à 6 coups). Exécution silencieuse dans le dos d'un zombie endormi. | M | Fort |
| 8 | **IA humaine coordonnée** | Cônes de vision en trou de serrure (1 à 2 s pour être repéré), communication de la position aux voisins, rôles (flanqueur, approcheur, tireur), contournement sans croiser la ligne de tir, convergence vers la dernière position connue, recherche systématique. | Pillards immobiles à leur poste, qui se cachent et tirent ; ils se défendent contre les zombies (v0.19.0). | Trois rôles pour les pillards : tireur à couvert (actuel), **flanqueur** (contourne par une route qui ne croise pas ton axe), **chercheur** (va à ta dernière position connue). Partage de ta position entre pillards proches. Annonces au rechargement (« il recharge ! ») qui déclenchent une poussée. | L | Fort |
| 9 | **Vision et détection** | Repérage progressif (indicateur), ligne de vue, repérage plus rapide en combat. | Pillards réveillés à 15 m, sans ligne de vue. | Indicateur de repérage au-dessus des pillards (se remplit en 1 à 2 s) ; ligne de vue sur la grille (déjà là). Permet la discrétion contre les humains. | S à M | Moyen |
| 10 | **Cachettes** | Herbes hautes (II, allongé), sous les véhicules, coins sombres. | Couverts destructibles, accroupi. | Herbes hautes : on y est invisible accroupi hors du rayon de 2 m. Le niveau 3 en a déjà la matière (massifs). | S | Moyen |
| 11 | **Respirations dans la poursuite** | Les infectés en chasse s'arrêtent parfois pour fouiller du regard : le joueur souffle ; coups annoncés plus tôt (II) pour laisser réagir. | Poursuite continue ; coup de zombie déjà annoncé (0,75 s). | Pauses courtes et aléatoires des zombies éloignés en poursuite ; lisibilité des attaques (lueur, cri). | S | Moyen |
| 12 | **Arènes et complications** | Plusieurs routes, hauteur, une complication qui s'ajoute au milieu de la rencontre (renforts, chemin coupé, élément qui s'effondre). | Niveau 3 : places et escalier ; rencontres en vagues. | Chaque zone : au moins deux routes (une discrète par les jardins, une directe), une hauteur, une complication scénarisée par le directeur (passage qui s'effondre, véhicule qui brûle, alarme de voiture). | M par zone | Fort |
| 13 | **Alarmes et pièges sonores** | (Part II) bruits de l'environnement, alarmes ; pièges à fil pour les humains. | Rien. | Alarme de voiture déclenchée par un tir ou une explosion proche : attire la horde vers la voiture, utilisable comme diversion. | S | Moyen |
| 14 | **Récit par le décor** | Notes, artefacts, scènes figées, compagnon qui commente. | Décor d'abandon sans récit. | 3 à 5 notes par niveau (texte court, ramassable), une scène figée par zone (barricade, campement abandonné, voiture pleine de valises). Optionnel, donne une raison de fouiller. | S | Moyen |
| 15 | **Compagnon** | Ellie : reste proche, se cache, lance une brique au bon moment, donne des munitions ; invisible aux ennemis hors combat (triche assumée). | Rien. | Hors périmètre pour l'instant : coût élevé (IA, animations, équilibrage) pour un gain surtout narratif. | L | Moyen |

Effort : S, une demi-journée ; M, un à deux jours ; L, trois jours et plus. Impact : effet attendu sur la tension et la variété des rencontres.

## 3. Ce qui ne se transpose pas tel quel

- **La caméra** : TLOU est à l'épaule, APO en vue haute. Le joueur voit plus loin que ses ennemis, ce qui réduit la tension de la discrétion. Compensations : brouillard plus proche en discrétion, rayons sonores visibles, ennemis cachés tant qu'ils ne sont ni vus ni entendus (brouillard de guerre léger sur les zones derrière les façades).
- **Les contrôles** : pas de menu radial en plein combat sur téléphone. Fabrication par gros boutons contextuels, hors combat ou pendant les pauses ; deux armes de jet au plus en raccourci.
- **Les animations de mêlée** : la variété de TLOU repose sur des centaines d'animations. On vise trois coups et une exécution, avec du ragdoll pour le reste (déjà en place).
- **La horde** : TLOU met rarement plus de dix infectés à l'écran ; APO en tient cent. C'est notre écart propre. Le bruit et les types d'infectés doivent servir la horde (l'attirer, la détourner, la diviser), pas la remplacer.

## 4. Ordre de chantier proposé (80/20)

1. **Lot A, « le bruit »** (2 à 3 j) : événements de bruit et réveil par l'ouïe, objets lançables, mode écoute, alarmes de voiture, pauses de poursuite. C'est le système le moins cher qui change le plus de choses : il rend la discrétion possible, donne un usage tactique à la horde et prépare le Claqueur.
2. **Lot B, « les infectés »** (3 à 4 j) : Coureur, Claqueur, Boursouflé, puis Rôdeur. Chaque type s'appuie sur le lot A (le Claqueur n'existe que par le bruit).
3. **Lot C, « la rareté »** (2 à 3 j) : fouille, composants, trois recettes, établi de fin de niveau. Équilibrage des munitions à revoir en même temps (la revue level design le demandait déjà).
4. **Lot D, « la mêlée »** (2 j) : coup de crosse, armes de fortune avec usure, exécution silencieuse.
5. **Lot E, « des humains vivants »** (3 j et plus) : rôles, contournement, partage de position, indicateur de repérage, annonces au rechargement.

Les lots A et B se testent sur le niveau 3 tel qu'il est. Les complications d'arène et le récit par le décor viennent par niveau, au fil de l'eau.

## 5. Risques

- **Lisibilité sur petit écran** : rayons sonores, contours et indicateurs peuvent surcharger l'image. Règle : un seul indicateur à la fois par ennemi, et rien d'affiché hors discrétion.
- **Performance** : le contour des ennemis en mode écoute est un rendu de plus par personnage. À mesurer au banc avec 60 zombies.
- **Équilibre horde contre discrétion** : si un tir réveille tout le niveau, le joueur ne tirera plus. Les rayons et les seuils se règlent au banc et en jeu sur S23.
