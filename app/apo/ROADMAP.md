# APO — Feuille de route

## M0 — Socle ✅ (v0.1.0)

- [x] Three.js + Rapier, simulation à pas fixe 60 Hz, rendu interpolé
- [x] Caméra haute plongeante derrière le héros (paysage et portrait)
- [x] Twin-stick tactile, clavier/souris, manette
- [x] Héros animé (locomotion + visée superposées), character controller Rapier
- [x] HUD fps, temps physique, nombre de corps ; version semver visible
- [x] Qualité auto (ombres, pixel ratio)
- [ ] Stress test de 80 corps dynamiques mesuré sur le S23 (repris dans « À faire »)

## M1 — Proto mécanique (v0.1.x)

- [x] v0.1.1 : tir sur les barils (assistance de visée basse), tir depuis le couvert (son propre couvert ne bloque plus), ligne de visée = trajectoire réelle

- [x] Couverture contextuelle, déplacement latéral, tête sortie pour tirer
- [x] Tir par raycast, assistance de visée, recharge
- [x] Marcheurs (champ de flux) et pillards armés (cycle caché / tir)
- [x] Couverts pré-fracturés qui éclatent en débris physiques
- [x] Barils explosifs, réaction en chaîne, ragdoll limité aux morts par explosion
- [x] Munitions et soins à ramasser, mort et relance, écran de fin
- [ ] Réglage fin de la caméra et équilibrage sur S23 (repris dans « À faire »)
- [x] v0.2.0 : retour haptique (tir, dégâts, explosions, couvert)
- [x] v0.2.0 : horde doublée (E1 16 marcheurs, E2 12 marcheurs), 2 caisses de munitions en plus

## M2 — Vertical slice, puis production (v0.3 à v0.27)

- [x] Passage d'un couvert à l'autre (glissade) — v0.2.0, devenue roulade libre en v0.2.1 (collage au couvert seulement si on finit contre lui)
- [x] v0.3.0 : terrain en relief (heightfield), trottoirs surélevés, sol peint, kit de décor procédural, voitures modélisées destructibles par pièces, niveau 1 redessiné (côte, carrefour, parking en contrebas, quai), ambiance jour gris paramétrable par niveau
- [x] v0.3.1 : le couvert devient « se pencher pour tirer » (accroupi auto derrière un couvert bas, penché auto derrière un obstacle haut, plus de bouton Couvert)
- [x] v0.3.2 : déplacement accroupi le long d'un couvert bas
- [x] v0.4.0 : déplacement arme en joue, cadence des pas calée sur la vitesse, torsion bassin/buste pour les pas latéraux, héros plus rapide, pistolet correctement tenu
- [x] v0.4.1 : marche au lieu de courir, torsion du buste retirée (bug d'accumulation), effets d'impact renforcés, ennemis qui accusent le coup
- [x] v0.4.2 : sprint en bout de stick, impacts renforcés (lumière, gerbes, secousse, arrêt sur image aux kills)
- [x] v0.5.0 : voitures PSX destructibles par pièces, murs et clôtures PSX, couverts orientés librement, level design de travers
- [x] v0.5.1 : textures des voitures agrandies x4 (Real-ESRGAN)
- [x] v0.5.2 : corrections de la revue level design (épaves sur la pente, mobilier posé, façades et jardinets, clôtures, filtrage PSX, ombres de contact peintes, portée des pillards)
- [x] v0.6.0 : couverts texturés (atlas procédural sacs / caisses / béton / carton, blocs chanfreinés), éclairage contrasté (ombres plus denses et plus longues), voiture des années 30 retirée
- [x] v0.7.0 : escalier de flanc sur le quai, fin de niveau (portail en 25 s sous deux vagues, rampe vers la rue, entrepôt, conteneurs, fourgon et fumigène rouge), départ qui cadre le cul-de-sac
- [x] v0.8.0 : décor texturé (béton, brique, enduit, tôle, toits), gerbes de sang dans le sens du tir, sang et impacts de balles persistants
- [x] v0.8.1 : sang plus petit, sang sur les morts par explosion, intérieur sombre des voitures cassées
- [x] v0.9.0 : voitures froissées par les explosions (tôle enfoncée, carrosserie brûlée, voiture soulevée, tôles arrachées, incendie)
- [x] v0.9.1 : voitures de couvert d'un seul tenant, sections écrasées sur place au lieu de coques creuses qui s'envolent
- [x] v0.10.0 : fusil à canon scié (salve de plombs, recul, ragdoll projeté), changement d'arme, cartouches
- [x] v0.10.1 : ragdoll articulé (charnières limitées au buste, aux hanches et aux genoux), salve sans arrêt sur image
- [x] v0.10.2 : ragdoll pour toutes les morts, chute tirée au sort (genoux qui lâchent, pivot, bascule)
- [x] v0.10.3 : lot de corrections de la revue de bugs (pillards, portail, ragdolls, entrées, armes, tôles, lampes, fuite GPU, solveur, robustesse)
- [x] v0.11.0 : optimisations rapides (terrain en tranches simplifié, décor en tranches, culling et squelettes des personnages, Jouer instantané, HUD)
- [x] v0.12.0 : migration multi-niveaux (étapes 1 à 4, 7 et 8 de `docs/revue-architecture-v0.10.2.md`) : code mort retiré, directeur de script, chargeur générique, niveaux en modules, minuteurs en temps de jeu, nuit par lumière peinte, campagne avec progression ; niveau 2 « Les Halles, de nuit »
- [x] v0.13.0 : fin de la migration : étape 5 (noise.js, canvas.js, shader.js communs à coverTex, proctex, decals, terrain, psxkit, assets), étape 6 (décor du niveau 1 en données, registre de structures, empreintes à la place de FURNITURE, ombres de contact automatiques), étape 9 (registre des couverts, tuile jute des sacs de sable rétablie), cales de test retirées (tests pilotés par le directeur, `game.hasNext` déduit de `game.levels`)
- [x] v0.13.3 : maquette de direction artistique crépuscule (v0.13.1, v0.13.2) retirée après no-go, journal produit et projet (`JOURNAL.md`), `CLAUDE.md`
- [x] v0.13.4 : essai d'assets photo CC0 Poly Haven (`?tex=photo&tree=fir`) : asphalte et herbe photo, sapins allégés et instanciés
- [x] v0.14.0 : assets photo CC0 par défaut (go D-22), buissons en cartes de rameaux, UV du sapin corrigés
- [x] v0.15.0 : trottoirs en dalles photo, béton photo (sol et décor), façades en brique photo
- [x] v0.16.0 : enduit, tôle rouillée et rez-de-chaussée en pierre de taille en photo
- [x] v0.17.0 : banc de horde sur l'appareil (`?bench=1`)
- [x] v0.18.0 : niveau 3 « La Traversée » (450 m, cinq zones, hordes), pipeline d'assets Poly Haven, props photo instanciés, couche de reprise par la nature, apparitions étalées
- [x] v0.19.0 : les zombies attaquent aussi les pillards, butin des humains tués, escalier monumental et plateau de la halle, façades en retrait
- [x] v0.19.1 : ombres gardées en qualité automatique (palier auto, hystérésis), halle au toit troué (taches de soleil), plantes posées sur la surface réelle, variantes « feuille isolée » écartées
- [x] v0.20.0 : démembrement aux articulations (tête, avant-bras, jambes) selon l'arme et le point d'impact, membres physiques, moignons, sang
- [x] v0.21.0 : herbe repoussée par touffes (brins Poly Haven verts et secs + tache d'herbe au sol), `?grass=0`
- [x] v0.21.1 : prairies dans les endroits dégagés (parking, barrage, parvis), teinte vert frais ou paille par plages
- [x] v0.22.0 : bibliothèque des textures et modèles depuis l'accueil (utilisés / non utilisés, aperçu 3D) ; analyse Dying Light, Dead Rising, State of Decay
- [x] v0.23.0 : lot 1 « La horde répond » (bruit et jauge, appel de Coureurs, pétards leurres, Hurleurs)
- [x] v0.24.0 : lot 2 « Tout est une arme » (mêlée, armes de fortune, objets à lancer, Blindé) ; Hurleur plus grand, moins de Coureurs
- [x] v0.24.1 : T1 des revues (bugs, tests dans le dépôt, code mort, patchs Rapier, ombres des personnages hors champ)
- [x] v0.25.0 : T2 (séparation des zombies en JS, réserve de personnages, yeux fondus, registres, décor PSX et cadavres cullés)
- [x] v0.26.0 : lot 3 « Les spéciaux » (Gonflé, Bondisseur, Colosse)
- [x] v0.27.0 : pause (bouton, Échap, Start, arrière-plan) et difficulté facile / moyen / difficile
- [x] v0.27.1 : version affichée sur l'accueil, `docs/systeme-tir-joueur.md`
- [x] v0.38.0 : accueil en onglets Niveaux / Options / Crédits, volumes effets et ambiance, crédits complets
- [x] v0.37.0 : moteur son (échantillons, bus, voix limitées, repli procédural) et premier pack (sélection d'Alec dans « Horror SFX Free »)
- [x] v0.36.1 : mode foule, entrée rapide et sortie lente
- [x] v0.36.0 : résolution ×1,2 en foule, squelettes des ennemis lointains au rythme de leur animation (D-50)
- [x] v0.35.1 : pas physique lissé (frames à ±2 ms de 1/60 s), budget d'ombres compté avec la marge des ombres, banc `&pr=`
- [x] v0.35.0 : budget d'ombres en foule, animation à mi-régime au loin, relevé des à-coups dans le banc (D-49)
- [x] v0.34.3 : banc, chaque passe attend la nouvelle partie (`game.starts`)
- [x] v0.34.2 : banc avec point au choix (`&z=`) et compte des shaders compilés pendant le pic ; préchauffe des ombres des zombies
- [x] v0.34.1 : anti-cache de game.js et library.js, le banc affiche sa version et sa position à l'écran
- [x] v0.34.0 : banc réparé (héros vraiment placé), niveau 3 mesuré dans la halle, préchauffe GPU au chargement
- [x] v0.33.0 : fusil d'assaut, lance-roquettes, munitions du niveau 3 rééquilibrées, filet de munitions
- [x] v0.32.0 : plantes recentrées (décor flottant au-dessus de l'escalier), Bondisseur adouci, ombres lisibles sous la halle
- [x] v0.31.0 : niveau 3, apparitions sorties des obstacles, halle peuplée, embuscades, retardataires rappelés, escalier sans décor flottant
- [x] v0.30.0 : objectifs chiffrés « Restants : n », objectif affiché en entier, plein écran à la reprise, Colosse plus coriace avec charge
- [x] v0.29.0 : HUD v2 (maquettes d'Alec, paysage et portrait), roulade au double tap, roue de réglages, écrans cachés qui ne captent plus les touchers
- [x] v0.28.0 : accueil indépendant du chargement (niveau construit au clic sur Jouer), accueil en paysage, banc par niveau, Colosse lisible (anneau rouge, carrure, pas lourds) et flèche hors champ

## M3 — Campagne courte ✅

- [x] 3 niveaux : « La côte Marceau », « Les Halles, de nuit », « La Traversée » (v0.12.0, v0.18.0)
- [x] Sauvegarde de progression : niveaux débloqués en gagnant (v0.12.0)
- [x] Boss : le Colosse, avec sa barre de vie (v0.26.0) ; un vrai combat de boss scripté reste à faire

## À faire, par priorité (mis à jour le 2026-12-13 ; prochain chantier proposé : le son, bloc 3)

### 1. Mesurer et arbitrer (Alec, sur S23)
- [x] Banc niveau 1 sur la v0.27.1 : 59,9 fps à 60 zombies, 46,7 fps à 100 ; logique 3,0 ms (10,4 ms en v0.24.0), le rendu CPU (9,5 ms, 815 k triangles, 222 draw calls) est devenu le goulot
- [x] Banc niveau 3 sur la v0.33.0 : en réalité mesuré au début du niveau (bug du banc) : 59,8 fps à 100, p95 20,7 ms, rendu CPU 10,5 ms, mais pic de 5 s au premier rendu
- [x] Banc niveau 3 dans la halle (v0.34.3, z 270) : 59,4 / 59,9 / 40,0 fps à 30 / 60 / 100 ; CPU ~23 ms à 100 zombies
- [ ] Jouer les lots 1 à 3 et les trois difficultés : rythme des Coureurs, bonds, nuage, endurance du Colosse
- [ ] Arbitrer la mécanique du bruit (`docs/mecanique-bruit.md`, D-38 proposée)
- [ ] Stress test de 80 corps dynamiques, réglage fin de la caméra, équilibrage (dégâts, munitions)

### 1 bis. Performance — chantier arrêté le 2026-12-13 (D-51), restes ci-dessous en réserve
- [x] v0.35.0 : ombres réelles pour les 10 plus proches en foule seulement (plus de 16 à l'écran)
- [x] v0.35.0 : animation à mi-régime au-delà de 20 m
- [ ] Chasse aux à-coups : relevé en place dans le banc (v0.35.0), correction selon le poste trouvé
- [ ] Plus tard : modèle allégé pour les zombies lointains, voire animation sur GPU (C2 des revues)
- [ ] Coût de l'herbe dans le banc (`?grass=0` pour comparer)

### 2. Gameplay
- [ ] Mécanique du bruit si go : zombies immobiles au départ, diamètres d'écoute par source, course bruyante, zombies qui vont vers la source
- [ ] Lot 4 « Abris et fenêtres » (abris à sécuriser, objectifs facultatifs à fenêtre)
- [ ] Lot 5 « Le camp » (base entre les niveaux, survivants à traits, mort définitive)
- [ ] Lot 6 « La nuit tombe » (nuit plus dangereuse, rayons d'écoute élargis)
- [ ] Lot E de D-30 : pillards coordonnés
- [ ] Spéciaux restants : cracheur ; Colosse qui détruit les couverts
- [ ] Glissade au sol (clips Slide de UAL2) à la place de la roulade

### 3. Présentation (D-41)
- [x] Refonte du HUD, v0.29.0 (D-43). Reste à régler au ressenti sur S23 : lisibilité au pouce, hiérarchie des infos (santé, munitions, objectif, jauge de bruit, boutons contextuels), placement portrait et paysage, cohérence visuelle avec la direction artistique
- [ ] Refonte du sound design (cahier des charges `docs/sound-design.md`, D-52) : sons échantillonnés (CC0) à la place du procédural, ambiances par niveau, zombies et spéciaux reconnaissables à l'oreille, spatialisation, mixage (tirs, impacts, musique de tension)
- [ ] Masquage des objets entre la caméra et le héros

### 4. Niveaux et direction artistique
- [ ] Niveau 3, passe 2 : gare et halle plus détaillées, lierre, décalques de coulures, équilibrage des hordes
- [ ] Suite de la revue level design (`docs/revue-level-design-v0.5.1.md`) : munitions moins abondantes, îlots plus profonds, camp des pillards sur le quai
- [ ] Autres ambiances : nuit éclairée (lampadaires, lampe torche), crépuscule
- [ ] Niveau linéaire de 5 à 10 min
- [ ] Toits en photo (gravier) si besoin ; barrières routières PSX si le pack est fourni

### 5. Technique (reste des revues v0.24.0)
- [ ] LOD zombie et proxy d'ombre (C2), herbe fusionnée par tranche (C4), shader du terrain allégé (G6), démembrement précalculé (G7), allocations des particules (G10)
- [ ] Pool complet des acteurs (corps Rapier compris), envois partiels au GPU, murs PSX en texture array, ombres statiques précalculées (prérequis de la nuit)
- [ ] Feintes à valider sur S23 : herbe décimée, animation réduite et ombre en tache au loin, sapins simplifiés
