# APO — Journal produit et projet

Trace des actions, décisions et arbitrages du jeu, version par version. Il complète `ROADMAP.md` (ce qui est prévu et fait) et `README.md` (comment le jeu marche aujourd'hui) : ici on garde le pourquoi, les options écartées et les no-go.

Règle de tenue : une entrée par session de travail ou par version publiée, au-dessus des précédentes. Toute décision produit (gameplay, direction artistique, périmètre) ou projet (priorité, no-go, dette acceptée) entre aussi dans le registre des décisions.

---

## État et cap (mis à jour le 2026-12-12)

**Version en ligne** : 0.38.0, aannet.github.io/app/apo/ et artefact claude.ai `86b6314d-ba9b-40d3-8e7c-740d31fc532a`.

**Où en est le produit** :
- Campagne de trois niveaux jouables de bout en bout : « La côte Marceau », « Les Halles, de nuit », « La Traversée » (450 m). Progression sauvegardée.
- Trois difficultés, moyen par défaut. Pause.
- Armes : pistolet, fusil à canon scié, mêlée (crosse et quatre armes de fortune), six objets à lancer, pétards leurres.
- Ennemis : marcheurs, pillards (attaqués par les zombies, ils lâchent du butin), et les spéciaux Coureur, Hurleur, Blindé, Gonflé, Bondisseur, Colosse.
- La horde répond au bruit : une jauge appelle des Coureurs.
- Couverts destructibles, ragdolls, démembrement.
- Décor en assets photo CC0 et herbe repoussée.
- Bibliothèque des assets depuis l'accueil.

**Technique** :
- Un niveau est un fichier de données. Registres d'ennemis et de ramassables.
- Tests dans le dépôt : `tools/run-tests.sh`, 16 tests.
- Séparation des zombies en JS et réserve de personnages (v0.25.0).
- Dernier banc S23 (v0.27.1, niveau 1) : 59,9 fps à 60 zombies, 46,7 fps à 100. La logique est passée de 10,4 ms (v0.24.0) à 3,0 ms ; le rendu CPU (9,5 ms à 100 zombies, 815 k triangles) est maintenant le goulot.

**Cap** : un jeu de survie systémique (Dying Light, Dead Rising, State of Decay ; D-33). The Last of Us reste la référence pour l'ambiance et le lore. Prochaines étapes, dans l'ordre :
1. Son (D-52) : écoute du premier pack sur S23, regroupement des sons en un seul fichier quand tous seront là (licence), sons restants (tirs, explosions, spéciaux, musique) ; ensuite le son. Retours d'Alec sur S23 : ombres de la halle et Bondisseur, halle du niveau 3, Colosse en moyen, HUD v2 au pouce (double tap, place du panneau en portrait), banc niveau 3, lots 1 à 3, difficultés. Côté perf, prochain levier : LOD et proxy d'ombre (C2).
2. Arbitrage de la mécanique du bruit (D-38).
3. Présentation : refonte du HUD et du sound design (D-41).
4. Lots 4 à 6.

Détail par priorité : section « À faire » de `ROADMAP.md`.

**Questions ouvertes** :
- Mécanique du bruit (D-38) : go, et faut-il garder la jauge et l'appel de Coureurs du lot 1 à côté ?
- Arbitrages pris par défaut (D-37) à confirmer :
  - la hachette touche 2 ennemis au plus ;
  - les pillards ne sont pas sonnés par la mêlée ;
  - la bonbonne trop proche du héros a une mèche de 1,5 s.
- Nombre de zombies visé : plafond de design à fixer après le prochain banc et un test de morts en masse.
- Direction artistique : quelle cible après le no-go du crépuscule (D-21) ? Garder ou remplacer les assets PSX restants ?
- Assets : Poly Haven et ambientCG ne sont pas joignables depuis la session de travail. Alec fournit les packs ; il faudra aussi des sons CC0 pour la refonte du sound design.

**Dette et restes connus** :
- Revues v0.24.0 :
  - version simplifiée des zombies au loin et ombre allégée (C2) ;
  - herbe fusionnée par tranche (C4) ;
  - shader du terrain allégé (G6) ;
  - démembrement précalculé (G7) ;
  - allocations des particules (G10) ;
  - pool complet des acteurs ;
  - astuces visuelles à valider sur S23.
- Architecture :
  - numéros de matière en dur dans les niveaux ;
  - aides recopiées entre niveaux (D13) ;
  - nettoyage par conventions `userData` (R17) ;
  - la bibliothèque ne montre pas les modèles du lot 2 (armes de fortune, objets lancés, procéduraux).
- Bugs mineurs connus :
  - la bonbonne blesse encore un héros resté immobile dessus (mèche de 1,5 s) ;
  - 42 brins d'herbe dans des colliders au niveau 3.
- Revue level design (v0.5.1) : munitions moins abondantes, îlots plus profonds, camp des pillards sur le quai.
- Jamais fait sur l'appareil : stress test de 80 corps dynamiques, réglage fin de la caméra, équilibrage.

---

## Registre des décisions

| # | Date | Décision | Motif | Statut |
|---|---|---|---|---|
| D-01 | 2026-12-08 | Univers survival zombie, shooter 3e personne à couverture façon Gears of War, une page web jouable sur téléphone | Envie d'Alec ; continuité avec ses jeux web mobiles | Actée |
| D-02 | 2026-12-08 | Couvert pertinent grâce aux tireurs : pillards armés en plus des zombies de contact | Contre des zombies qui foncent, se cacher ne sert à rien | Actée |
| D-03 | 2026-12-08 | Three.js + Rapier, un seul `game.js` sans CDN, assets Quaternius CC0 | Page autonome, poids maîtrisé, moteur physique demandé | Actée |
| D-04 | 2026-12-08 | Publication sur GitHub Pages (aannet.github.io/app/apo), version semver visible | Test direct sur S23 | Actée |
| D-05 | 2026-12-09 | Horde doublée (v0.2.0) | Retour de test : pas assez de pression | Actée |
| D-06 | 2026-12-09 | La glissade devient une roulade libre, sans collage forcé au couvert (v0.2.1) | Le collage automatique gênait | Actée |
| D-07 | 2026-12-09 | Terrain en relief, trottoirs surélevés, pas d'effet tilt-shift ; inspirations Mini HumanitZ et ZERO ; une ambiance par niveau, en commençant par un jour gris (v0.3.0) | Décor trop plat | Actée |
| D-08 | 2026-12-09 | Le couvert devient « se pencher pour tirer » : accroupi et penché automatiques, plus de bouton Couvert (v0.3.1) | Bouton contextuel peu naturel au tactile | Actée, remplace la couverture du brief |
| D-09 | 2026-12-09 | Déplacement arme en joue, puis marche par défaut et sprint en bout de stick (v0.4.0 à v0.4.2) | Gameplay jugé lourd | Actée |
| D-10 | 2026-12-09 | Assets PSX pour voitures, murs et clôtures ; textures des voitures agrandies x4 (v0.5.0, v0.5.1) | Densité de décor à moindre coût | Actée, à revoir si la DA devient photo-réaliste |
| D-11 | 2026-12-09 | Revue level design par un sous-agent, corrections appliquées (v0.5.2) | Objets mal posés, réalisme insuffisant | Actée ; restes listés plus haut |
| D-12 | 2026-12-09 | Sang persistant et aléatoire, impacts qui restent sur le décor (v0.8.0, v0.8.1) | Manque d'effet « splash » | Actée |
| D-13 | 2026-12-09 | Voitures transformées en voxels pour les explosions : non ; voitures froissées à la place (v0.9.0, v0.9.1) | Coût et rendu des voxels sur mobile ; plus de voitures creuses | Voxels écartés |
| D-14 | 2026-12-09 | Fusil à canon scié avec salve physique, ragdoll articulé avec limites (v0.10.0, v0.10.1) | Sentir l'impact ; corps trop disloqués | Actée |
| D-15 | 2026-12-09 | Ragdoll pour toutes les morts, chaque mort différente (v0.10.2) | Demande d'Alec ; le brief limitait le ragdoll aux explosions | Actée, remplace le brief |
| D-16 | 2026-12-09 | Trois revues en sous-agents : bugs, architecture, optimisations | Préparer plusieurs niveaux sans tout réécrire | Actée |
| D-17 | 2026-12-10 | Corriger tous les bugs de la revue (v0.10.3), puis le lot 1 d'optimisations à rendu identique (v0.11.0) | Gains sûrs d'abord | Actée |
| D-18 | 2026-12-10 | Migration multi-niveaux : directeur de script, chargeur générique, niveaux en données, campagne ; niveau 2 de nuit (v0.12.0, v0.13.0) | Ajouter un niveau = un fichier | Actée, terminée |
| D-19 | 2026-12-10 | Cap produit : plus de zombies, level design et direction artistique plus réalistes | Demande d'Alec | Ouverte, à décliner |
| D-20 | 2026-12-10 | Viser un « réalisme stylisé » (proportions et lumière crédibles, détail simplifié) plutôt que le photo-réalisme | Coût GPU, assets PSX réutilisables, budget gardé pour la horde | Proposée, maquette demandée |
| D-52 | 2026-12-13 | Refonte du son : cahier des charges `docs/sound-design.md` ; échantillons fournis par Alec, moteur avec repli procédural ; premier pack « Horror SFX Free » (sélection d'Alec) intégré | Go d'Alec pour le son après l'arrêt de la perf (D-51) | Actée, en cours (v0.37.0) |
| D-51 | 2026-12-13 | Fin du chantier perf pour l'instant : on garde les acquis (budget d'ombres et résolution en foule, animation et squelettes au loin, pas lissé, préchauffe) ; banc de contrôle de la v0.36.1 non fait ; à-coups restants (~10-13 % à 100 zombies) acceptés | Décision d'Alec | Actée |
| D-50 | 2026-12-13 | Suite perf : A) résolution ×1,5 → ×1,2 en mode foule (même déclencheur que les ombres, bascule au plus toutes les 3 s) ; B) squelettes des ennemis lointains recalculés seulement quand leur animation l'est (30 / 15 Hz) | Bancs v0.35.1 à ×1,5 et ×1 : la part GPU des à-coups est confirmée, le CPU reste près du budget à 100 zombies ; go d'Alec | Actée, livrée (v0.36.0) |
| D-49 | 2026-12-13 | Travaux de perf d'après le banc de la halle : 1) budget d'ombres seulement en foule (plus de 16 ennemis à l'écran : ombres réelles pour les 10 plus proches, disque de contact pour les autres ; sinon ombres normales) ; 2) animation à mi-régime au-delà de 20 m ; 3) relevé des à-coups dans le banc, puis correction ; plus tard : modèle allégé, animation sur GPU | Banc v0.34.3 : 40 fps à 100 zombies ; Alec : garder un rendu de qualité quand il y a peu de zombies à l'écran, la simplification ne se remarque qu'en foule | Actée, livrée (v0.35.0) |
| D-48 | 2026-12-13 | Deux armes : fusil d'assaut (automatique) et lance-roquettes (munitions rares, réserve plafonnée à 4) ; filet de munitions sur les zombies abattus quand le stock est bas | Proposition d'Alec après un niveau 3 terminé à sec (0 munition, 120 zombies restants) | Actée, livrée (v0.33.0) |
| D-47 | 2026-12-13 | Ombre d'un toit peinte au sol (projetée selon le soleil) plutôt que portée par la carte d'ombre ; disque d'ombre de contact sous les personnages | Retour d'Alec : dans la halle, les ombres des personnages se confondaient avec celle du toit | Actée, livrée (v0.32.0) |
| D-46 | 2026-12-12 | Le moteur garantit des apparitions atteignables (déplacement hors obstacle) et ramène les derniers restants d'un objectif chiffré ; les vagues d'une phase « tenir » viennent en embuscade autour du héros, hors champ | Retours d'Alec sur le niveau 3 : zombie coincé dans un obstacle, halle déserte | Actée, livrée (v0.31.0) |
| D-44 | 2026-12-12 | Colosse : 850 PV, plus vif, et une charge (signal 0,9 s, 7 m/s, à terre au contact, esquivable à la roulade, sonné × 1,5 contre un mur) ; recharge réglée par difficulté | Retour d'Alec : « un peu trop simple en moyen » | Actée, livrée (v0.30.0) |
| D-45 | 2026-12-12 | Quand la suite attend qu'un groupe soit nettoyé, l'objectif le dit et compte les restants ; l'objectif reste affiché en entier | Retour d'Alec : rien n'indiquait au niveau 3 qu'il fallait tout tuer ; objectif réduit trop tôt | Actée, livrée (v0.30.0) |
| D-43 | 2026-12-12 | HUD v2 d'après les maquettes d'Alec (`docs/hud-v2.md`) : cartes santé et arme, objectif à boussole, panneau Tir / Jet / Frappe à icônes, roue de réglages (qualité, vibration, perfs masquées par défaut), aides qui s'effacent, jauge de bruit et Colosse conservés ; portrait gardé, panneau d'action replié contre le bord droit ; roulade au double tap avec bouton de secours | Refonte du HUD (D-41) ; go d'Alec sur les trois points | Actée, livrée (v0.29.0) |
| D-42 | 2026-12-12 | L'accueil ne construit plus de niveau : le niveau choisi n'est construit qu'au clic sur « Jouer » (message de chargement) ; retour au menu = jeu à l'arrêt | Retour d'Alec : l'accueil ramait et ne répondait plus à moitié pendant la construction du niveau en fond | Actée, livrée (v0.28.0) |
| D-41 | 2026-12-12 | Ajouter au plan une refonte du HUD et une refonte du sound design (sons échantillonnés à la place du procédural, ambiances, spatialisation, mixage) | Demande d'Alec | Actée, à planifier (ROADMAP, priorité 3) |
| D-40 | 2026-12-12 | Bouton pause ; trois difficultés (facile, moyen = réglages actuels, difficile) qui jouent sur les Coureurs et sur d'autres paramètres : seuil et grâce de la horde, pétards au départ, dégâts reçus, PV des ennemis, munitions, précision des pillards, fréquence des bonds | Demande d'Alec | Actée, livrée (v0.27.0) |
| D-39 | 2026-12-12 | Lot 3 « Les spéciaux » lancé par Alec : Gonflé (nuage toxique à la mort), Bondisseur (bond télégraphié, renverse, esquive à la roulade), Colosse (résistances, coup qui renverse, barre de vie) | Demande d'Alec, lot 3 de D-33 | Actée, livrée (v0.26.0) |
| D-38 | 2026-12-12 | Idée d'Alec : au départ les zombies ne bougent pas, le bruit les attire. Sources : le héros et les autres humains ; course (au lieu de la marche), coup de feu, explosion ; chacune avec son diamètre d'écoute. Règles proposées et écarts avec le lot 1 dans `docs/mecanique-bruit.md` | Alec | Proposée |
| D-37 | 2026-12-11 | Arbitrages par défaut, faute de réponse : `MELEE.max` et `cut` branchés (la hachette touche 2 ennemis au plus, arrache plus souvent) ; pillards non étourdissables par la mêlée (inchangé) ; bonbonne trop proche du héros : mèche de 1,5 s au lieu d'une explosion immédiate | Revues v0.24.0 (M5, 6.2, B03) | Actée, réversible sur avis d'Alec |
| D-36 | 2026-12-11 | Plan issu des trois revues v0.24.0. T1 (sûr, S) : tests versionnés dans le dépôt, code mort, bugs majeurs B01-B04 (frappes et lancers à travers les murs, bonbonne sur le héros, bouton Glisser qui disparaît), ramassables hors de portée, panoramique audio, patchs Rapier. T2 (M) : registres ENEMIES et PICKUPS lus par le jeu et la bibliothèque, séparation zombie-zombie en JS, ombres et LOD des personnages, pool et lissage des pics. Feintes à valider sur S23 (herbe allégée, animation et ombres réduites au loin) | Revues architecture, bugs, optimisations | Actée par Alec (T1 puis T2) ; T1 livré en v0.24.1, T2 en v0.25.0 |
| D-35 | 2026-12-11 | Réglage du lot 1 après essai : Hurleur 1,35 fois plus grand ; appels de 2-3 Coureurs (2-4 pour le Hurleur) au lieu de 3-5 (4-6), grâce 35 s. Lot 2 lancé. Après le lot 2, trois revues techniques en sous-agents | Retour d'Alec sur S23 | Actée |
| D-34 | 2026-12-10 | Bibliothèque des textures et modèles accessible depuis l'accueil, marqueur « utilisé » calculé depuis les données des niveaux, chargée à la demande | Demande d'Alec | Actée, livrée (v0.22.0) |
| D-33 | 2026-12-10 | Référence mécanique : Dying Light, Dead Rising, State of Decay ; TLOU gardé pour l'ambiance et le lore. Six lots : 1 la horde répond (tir qui appelle, leurres, Coureur, Hurleur), 2 tout est une arme, 3 les spéciaux, 4 abris et fenêtres, 5 le camp, 6 la nuit tombe ; le lot E de D-30 reste | Avis d'Alec, analyse `docs/analyse-gameplay-dl-dr-sod.md` | Actée : lot 1 livré (v0.23.0), lot 2 (v0.24.0), lot 3 (v0.26.0) ; lots 4 à 6 proposés |
| D-32 | 2026-12-10 | Herbe repoussée par touffes sur les trois niveaux : brins 3D légers sans ombre + tache d'herbe peinte au sol ; budget plafonné à environ +100 k triangles au niveau 3 | Demande d'Alec, pack `grass_medium_02` fourni | Actée, livrée (v0.21.0) |
| D-31 | 2026-12-10 | Démembrement aux articulations avant le lot « bruit » ; pas de zombie rampant (aucune animation de reptation disponible) | Demande d'Alec (go) | Actée, livrée (v0.20.0) |
| D-30 | 2026-12-10 | Importer des composantes de gameplay de The Last of Us, par lots : A le bruit (réveil à l'ouïe, objets lançables, mode écoute, alarmes), B les types d'infectés, C la rareté (fouille, fabrication, établi), D la mêlée, E des humains coordonnés | Analyse `docs/analyse-gameplay-tlou.md` demandée par Alec | Remplacée par D-33 (lots A, B, C, D repris ou redistribués ; E gardé) |
| D-29 | 2026-12-10 | Niveau 3 moins plat et moins rectangulaire : plateau de la halle et escalier monumental, avenue en pente, façades en retrait | Retour d'Alec : level design « simple, rectangulaire et plat », demande d'une zone sur escalier | Actée, livrée (v0.19.0) |
| D-28 | 2026-12-10 | Les zombies attaquent aussi les humains (pillards) ; les humains tués lâchent arme et munitions | Demande d'Alec | Actée, livrée (v0.19.0) |
| D-27 | 2026-12-10 | Niveau 3 : 12 à 15 min sur 450 m, cinq zones (rue envahie, barrage, halle, rue de la gare, parvis), jour gris, poids 20 à 40 Mo accepté ; assets Poly Haven téléchargés et allégés par Claude | Choix d'Alec sur la proposition D-26 ; domaines autorisés | Actée, première passe livrée |
| D-26 | 2026-12-10 | Niveau plus long, densité de détail inspirée de The Last of Us (nature qui reprend la ville, narration par le décor) | Demande d'Alec | Cadrée par D-27 |
| D-25 | 2026-12-10 | Reporter VAT et zombies sans contrôleur physique ; priorité aux apparitions étalées et aux mesures de morts en masse et d'endurance | 100 zombies à 60 fps mesurés sur S23 | Proposée |
| D-24 | 2026-12-10 | Retour au cap horde : mesurer avant d'optimiser, avec un banc sur l'appareil | Ne pas deviner où ça casse sur S23 | Actée ; mesures faites |
| D-23 | 2026-12-10 | Assets photo CC0 par défaut (v0.14.0) ; buissons en cartes de rameaux du sapin ; extension au béton, aux façades, à la tôle et aux toits | Go d'Alec sur l'essai D-22 | Actée ; extension en attente des packs |
| D-22 | 2026-12-10 | Test d'assets photo CC0 Poly Haven fournis par Alec : asphalte, herbe, sapin (v0.13.4, `?tex=photo&tree=fir`) | Autre levier de réalisme que l'heure du jour | Go (voir D-23) |
| D-21 | 2026-12-10 | Maquette « crépuscule après la pluie » (v0.13.1, v0.13.2) : no-go, code retiré (v0.13.3) | Trop sombre en vue de jeu, même après renforcement du contraste | No-go ; essai conservé sous le tag git `essai-da-crepuscule` |

---

## Entrées

### 2026-12-13 — v0.38.0 : accueil en onglets, crédits

- **Décisions d'Alec** : regroupement des sons en un seul fichier repoussé (tous les sons ne sont pas encore là) ; crédit de l'auteur du pack : oui ; un menu Crédits / Niveaux / Options.
- **Livré** : accueil en trois onglets. Niveaux : choix et une ligne de description par niveau ; le bouton Jouer reste visible sous les trois onglets. Options : difficulté, qualité, vibration, volumes effets et ambiance (nouveaux), perfs, plein écran, Bibliothèque, commandes. Crédits : Alec, code, Quaternius, GGBotNet, valsekamerplant, Poly Haven, yourpalrob (sons), Three.js, Rapier, esbuild, polices.
- **Tests** : `difficulty` et `library` ouvrent l'onglet Options avant de cliquer.

### 2026-12-13 — v0.37.0 : moteur son et premier pack

- **Pack d'Alec** : « Horror SFX Free » (150 sons, 300 Mo en WAV, aucun fichier de licence dans le zip), avec sa sélection : grognements (Monster growl 1 et 5, Robotic groan 3, Monster roar 4, Zombie, Zombie 6 et 8), pas en marche et en course, Injured pour un coup de mêlée qui touche, Metal twang pour les impacts sur métal et voitures, Stinger pour un nouvel objectif, Mechanical moan pour la grille qui s'ouvre, Metal random tapping (deux premiers clics) pour le rechargement, Suburban neighborhood pour l'ambiance.
- **Affectation** : Zombie, Zombie 6 et 8 → grognements de proximité (variantes) ; Monster growl 1 → attaque d'un zombie ; Monster growl 5 → signal du Bondisseur ; Monster roar 4 → rugissement du Colosse avant la charge ; Robotic groan 3 → appel de la horde (Coureurs) ; pas découpés en 4 + 4 variantes ; ambiance : 90 s calmes (à partir de 1 min 5 s) des 13 min de l'enregistrement, bouclées sans couture.
- **Moteur** : voir README (son). 21 fichiers MP3, 1,6 Mo, dont 1,26 Mo d'ambiance. Les sons sans fichier gardent leur version procédurale (tirs, explosions, Hurleur, etc.).
- **Tests** : nouveau `sound.py` (21 échantillons chargés, ambiance lancée, 6 voix au plus, pas en marchant, signal d'objectif, repli pour une clé absente).
- **Licence** (confirmée le 2026-12-13, source donnée par Alec : yourpalrob.itch.io/must-have-horror-sound-effects) : usage autorisé dans tout projet, commercial compris, sans crédit obligatoire ; revente et redistribution des sons comme fichiers isolés interdites, même modifiés. Point d'attention : les 21 MP3 de `sfx/` sont des fichiers isolés dans un dépôt GitHub public. Proposition en attente d'Alec : les regrouper en un seul fichier chargé par le jeu, et créditer l'auteur (apprécié, non obligatoire).

### 2026-12-13 — Cahier des charges du son

- **Go d'Alec** pour le chantier son.
- **Livré** : `docs/sound-design.md` (D-52, proposée). Il contient les principes (lisible avant réaliste, signature par spécial, variantes, mixage, repli procédural), le moteur à écrire, la liste des sons à fournir (armes, impacts, mêlée, zombies et spéciaux, humains, interface, ambiances, musique), les sources possibles et les étapes.
- **En attente d'Alec** : validation de la liste, packs de sons.

### 2026-12-13 — Arrêt du chantier perf

- **Décision d'Alec** (D-51) : on arrête le travail sur les perfs ici. Dernier état mesuré (v0.36.0, mesure biaisée par la bascule lente) : 57 fps et ~13 % de frames lentes à 100 zombies dans la halle, 58-60 fps à 30 et 60. Le banc et son relevé des à-coups restent disponibles.
- **Suite** : le son, prévu après la perf (D-41) ; la mécanique du bruit reste pour plus tard.

### 2026-12-13 — Banc v0.36.0, v0.36.1

- **Banc d'Alec** (S23, v0.36.0, niveau 3, 891×411, z 270, ×1,2 en fin de passe) : N=30 58,4 fps, p95 20,8 ms, 6,2 % > 20 ms, rendu CPU 8,6 ms, 6 ombres ; N=60 59,6 fps, 8,4 %, 9,2 ms, 13 ombres ; N=100 57,0 fps, p95 24,8 ms, 12,7 %, logique 3,6 ms, rendu CPU 11,3 ms, 667 k tri, 20 ombres. À-coups à 100 : CPU 20,4 contre 14,1 ms, rendu +3,4.
- **Lecture** : 20 ombres en moyenne à 100 zombies au lieu de 10 au plus : la bascule en foule demandait 3 s dans les deux sens, et chaque passe repart d'une partie neuve, donc ~3 s au calme sur 8 s de mesure (ombres pour tous, ×1,5). Mesure biaisée, gains de D-50 non lisibles.
- **v0.36.1** : entrée en foule après 0,6 s, retour au calme après 3 s au moins. Vérifié en local : 100 zombies dans la halle, 10 ombres dès la première seconde.

### 2026-12-13 — v0.36.0 : résolution en foule, squelettes au loin

- **Go d'Alec** sur D-50.
- **Livré** : résolution plafonnée à ×1,2 en mode foule (retour au réglage Qualité au calme, bascule au plus toutes les 3 s, résolution pleine à chaque nouvelle partie) ; squelettes des ennemis lointains gardés tels quels les frames où leur animation saute (ni recalcul ni envoi au GPU).
- **Tests** : nouveau `perf-lod` (24 zombies dans le champ : mode foule, 10 ombres réelles, résolution 1,2 ; zombie à 35 m : squelette tenu une frame sur deux ; foule abattue : retour au calme, résolution 1,5).
- **À mesurer** : banc de la halle (`?bench=1&level=3&z=270`, « Auto ») ; attendu à 100 zombies : moins de 10 % de frames lentes, rendu CPU en baisse de 1,5 à 3 ms.

### 2026-12-13 — Bancs v0.35.1 : résolution ×1,5 contre ×1

- **Banc d'Alec**, niveau 3, z 270 (S23) :

  | N | rendu | fps | p95 | > 20 ms | logique | rendu CPU | tri | ombres | à-coups : CPU lent / normal, en hausse |
  |---|---|---|---|---|---|---|---|---|---|
  | 30 | ×1,5 | 59,8 | 20,1 ms | 5,2 % | 1,7 ms | 7,3 ms | 438 k | 6 | 15,4 / 8,6 ; rendu +3,8, ennemis +1,3 |
  | 60 | ×1,5 | 55,6 | 28,2 ms | 14,8 % | 3,7 ms | 10,1 ms | 553 k | 9 | 22,8 / 12,1 ; rendu +7,2, ennemis +2,0 |
  | 100 | ×1,5 | 57,9 | 23,9 ms | 14,9 % | 2,8 ms | 11,2 ms | 575 k | 10 | 19,8 / 12,9 ; rendu +6,1 |
  | 30 | ×1 | 58,1 | 20,6 ms | 7,5 % | 2,4 ms | 8,3 ms | 474 k | 8 | 19,4 / 10,0 ; physique +4,9, rendu +2,2 |
  | 60 | ×1 | 59,7 | 20,3 ms | 5,6 % | 2,7 ms | 9,3 ms | 569 k | 10 | 16,2 / 11,7 ; rendu +1,9 |
  | 100 | ×1 | 59,8 | 21,8 ms | 10,0 % | 3,0 ms | 9,9 ms | 601 k | 11 | 16,4 / 12,4 ; rendu +2,7 |

  (×1,5 mesuré en 806×269, ×1 en 891×411 : tailles d'écran différentes.)
- **Lecture** : le budget d'ombres tient (10-11 ombres réelles à 100). Le double pas physique a disparu des frames lentes à 100 zombies. À ×1, les à-coups de rendu sont divisés par deux (+6,1 → +2,7 ms) et les frames lentes passent de 15 % à 10 % : une partie des à-coups vient de la carte graphique. Le reste vient du CPU : à 100 zombies, une frame normale coûte déjà 12,4 à 12,9 ms pour 16,7 ms de budget, dont ~10-11 ms de rendu, surtout le recalcul et l'envoi des squelettes.
- **Proposition** : D-50 (proposée), voir le registre.

### 2026-12-13 — Banc v0.35.0 dans la halle, v0.35.1

- **Banc d'Alec** (S23, v0.35.0, niveau 3, 891×411, z 270) :

  | N | fps | p95 | > 20 ms | logique | rendu CPU | draws | tri | ombres | à-coups : CPU lent / normal, en hausse |
  |---|---|---|---|---|---|---|---|---|---|
  | 30 | 59,3 | 19,9 ms | 4,6 % | 2,0 ms | 7,5 ms | 134 | 440 k | 6 | 19,0 / 9,1 ms ; rendu +4,5, ennemis +2,7, physique +1,5 |
  | 60 | 59,5 | 20,5 ms | 6,3 % | 2,6 ms | 9,4 ms | 154 | 566 k | 8 | 15,9 / 11,7 ms ; rendu +2,8 |
  | 100 | 56,2 | 25,8 ms | 17,6 % | 3,3 ms | 11,5 ms | 163 | 606 k | 19 | 21,4 / 13,5 ms ; rendu +4,7, ennemis +1,3, physique +1,1 |

- **Gain à 100 zombies** (contre v0.34.3) : 40,0 → 56,2 fps ; p95 62,1 → 25,8 ms ; frames lentes 45 % → 18 % ; logique 6,2 → 3,3 ms ; rendu CPU 15,9 → 11,5 ms ; 889 → 606 k triangles ; 206 → 163 draws.
- **À-coups** : dans les frames lentes, le CPU du jeu double. Deux causes : un pas d'ennemis et de physique en plus (la gigue du vsync faisait alterner 0 et 2 pas physiques) et un rendu plus long de 3 à 5 ms. Ce rendu plus long peut venir du pilote qui attend la carte graphique (résolution ×1,5 en qualité haute).
- **v0.35.1** : une frame à ±2 ms de 1/60 s compte pour un pas exact (plus d'alternance 0/2) ; le budget d'ombres compte les ennemis avec la même marge que les ombres portées (19 ombres en moyenne à 100 zombies : le mode foule ne s'enclenchait pas toujours) ; banc avec `&pr=1` pour mesurer à résolution ×1 et isoler la charge GPU.

### 2026-12-13 — v0.35.0 : budget d'ombres, animation au loin, relevé des à-coups

- **Arbitrage d'Alec** sur D-49 : 1 oui, mais seulement en foule ; avec peu de zombies à l'écran, ombres normales (rendu de qualité pour l'œil ; en foule, la simplification ne se remarque pas). 2 et 3 oui.
- **Livré** : budget d'ombres avec hystérésis (foule au-delà de 16 ennemis à l'écran, calme sous 12 ; 10 ombres réelles en foule, recalcul toutes les 0,3 s) ; animation à 30 Hz au-delà de 20 m et 15 Hz au-delà de 32 m dans le champ ; relevé des à-coups par poste dans le banc.
- **À mesurer** : banc de la halle (`?bench=1&level=3&z=270`, « Auto ») ; attendu à 100 zombies : 4 à 6 ms de moins par frame. La ligne « à-coups » désignera le poste à corriger.

### 2026-12-13 — Premier banc fiable dans la halle

- **Banc d'Alec** (S23, v0.34.3, niveau 3, 806×269, z 270, préchauffe 3,9 s) :

  | N | fps | p95 | > 20 ms | logique | rendu CPU | phys | draws | tri | pic |
  |---|---|---|---|---|---|---|---|---|---|
  | 30 | 59,4 | 20,5 ms | 6,1 % | 1,7 ms | 7,8 ms | 0,3 ms | 139 | 453 k | 32 ms |
  | 60 | 59,9 | 20,9 ms | 7,1 % | 2,8 ms | 9,6 ms | 0,6 ms | 177 | 719 k | 59 ms |
  | 100 | 40,0 | 62,1 ms | 45,3 % | 6,2 ms | 15,9 ms | 1,1 ms | 206 | 889 k | 107 ms |

- **Lecture** : à 100 zombies le CPU dépasse le budget (6,2 + 15,9 + 1,1 ≈ 23 ms pour 16,7). Le rendu coûte ~0,12 ms par zombie de plus, surtout en animation des squelettes et en double passe (couleur + ombre) ; ~6 k triangles par zombie et par frame, passe d'ombre comprise. La logique double entre 60 et 100. À 30 et 60, le CPU tient (10 à 13 ms) mais 6 à 7 % des frames dépassent 20 ms : des à-coups périodiques sans lien avec la foule. Plus de pic d'apparition (32 à 107 ms) : la préchauffe fait son travail.
- **Proposition** (D-49, proposée) : voir le registre ; gain attendu de 1 et 2 : 4 à 6 ms par frame à 100 zombies, soit de quoi revenir vers 55-60 fps.

### 2026-12-13 — v0.34.3 : le banc mesurait en partie l'ancien niveau

- **Banc d'Alec** (S23, v0.34.2, niveau 3, 806×269, z 270, préchauffe 3,6 s, 54 textures, 8 shaders) : N=30 58,2 fps, p95 20,2 ms, 5,1 % > 20 ms, rendu CPU 8,0 ms, 144 draws, 504 k tri, pic 35 ms ; N=60 et N=100 : pics de 3,6 à 4 s, sans shader compilé. Alec voit des « repositionnements en début de niveau réguliers ».
- **Cause** : depuis la v0.28.0 (D-42), le lancement d'un niveau est asynchrone (deux frames, puis préchauffe). Le banc attendait l'état « play », qui était encore celui de la passe précédente : il plaçait le héros et les zombies dans l'ancien niveau, puis la reconstruction les effaçait en pleine mesure. Le héros revenait au départ, et le « pic d'apparition » de ~4 s des passes 2 et 3 était la reconstruction du niveau. Les passes 1 (lancées depuis l'accueil) étaient justes.
- **Correction** : compteur `game.starts` incrémenté à chaque lancement ; chaque passe attend une nouvelle partie ; garde-fou si le niveau est relancé pendant la mesure. Vérifié en local sur deux passes enchaînées (héros à z 232, une seule reconstruction par passe).
- **Mesures valides à ce jour, niveau 3 dans la halle** : v0.34.1, N=30, z 232 : 59,8 fps, p95 20,7 ms, 9 % > 20 ms, rendu CPU 7,5 ms, 400 k tri, pic 3,97 s ; v0.34.2, N=30, z 270 : 58,2 fps, p95 20,2 ms, 5,1 % > 20 ms, rendu CPU 8,0 ms, 504 k tri, pic 35 ms. Le pic de première apparition passe de ~4 s à 35 ms avec la préchauffe des ombres des zombies (v0.34.2) : hypothèse confirmée.

### 2026-12-13 — v0.34.2 : banc diagnostique

- **Banc d'Alec** (S23, v0.34.1, niveau 3, 411×694, position x 0 z 232 confirmée) : 59,8 / 59,9 / 59,1 fps ; p95 20,7 / 19,4 / 21,6 ms ; 9 / 4,2 / 10,1 % de frames au-delà de 20 ms ; logique 2,2 à 2,8 ms ; rendu CPU 7,5 à 10 ms ; 143 à 148 draws ; ~400 k triangles ; pic d'apparition 3,5 à 4,2 s. Alec dit ne pas être dans la halle, alors que le héros est à z 232, sous le toit (vérifié en local par capture). À clarifier avec lui.
- **Pic de ~4 s** : la préchauffe n'a pas suffi. Hypothèse : le programme d'ombre des maillages animés n'est compilé qu'au premier zombie proche (compileAsync ne compile que la couleur, les ombres ne portent que près du champ). La préchauffe pose désormais deux zombies de la réserve devant le héros, visibles et portant ombre, pour un rendu complet.
- **Diagnostic ajouté au banc** : nombre de shaders compilés pendant la fenêtre du pic (« shaders +n ») ; en-tête relu après chaque passe (durée de préchauffe, textures, shaders) ; point au choix `&x=…&z=…`.

### 2026-12-13 — v0.34.1 : anti-cache, banc vérifiable

- **Retour d'Alec** : le banc du niveau 3 ne se fait toujours pas dans la halle.
- **Vérifications** : la v0.34.0 est bien en ligne (le fichier du niveau servi par Pages contient le point z 232) ; en local, le banc place le héros à z 232. Cause la plus probable : le téléphone exécutait encore l'ancien game.js, mis en cache (Pages sert ses fichiers avec ~10 min de cache, sans suffixe de version).
- **Correction** : `tools/build.mjs` réécrit `game.js?v=<VERSION>` dans index.html, `library.js` est chargé avec le même suffixe ; le banc affiche « Banc v<version> : x … z … » à l'écran au moment de placer le héros.

### 2026-12-13 — v0.34.0 : banc réparé, préchauffe GPU

- **Banc d'Alec** (S23, v0.33.0, niveau 3, 806×269) : 59,7 / 59,9 / 59,8 fps à 30 / 60 / 100 ; p95 20,1 à 20,7 ms ; 5,6 à 7,7 % de frames au-delà de 20 ms ; logique 2,7 à 3,4 ms ; rendu CPU 8,2 à 10,5 ms ; 146 à 155 draw calls ; 419 à 499 k triangles. Pic d'apparition de 4,8 à 5,2 s à chaque passe. Alec note que la mesure a eu lieu au début du niveau, pas dans la halle.
- **Cause** : le banc plaçait le corps physique du héros sans sa position logique ; le pas suivant le ramenait au départ. Tous les bancs, niveau 1 compris, mesuraient le début du niveau. Corrigé ; la position réelle est imprimée sur chaque ligne ; point du niveau 3 déplacé dans la halle (0, 232).
- **Pic de 5 s** : il suit chaque reconstruction du niveau (le banc reconstruit à chaque passe). C'est le premier rendu : envoi des textures au GPU et compilation des shaders. Le joueur le subit aussi au lancement du niveau. Correction : `Game.prewarm`, sous l'écran de chargement (« préparation de l'affichage »), avant de rendre la main ; même chose au redémarrage. Durée affichée dans l'en-tête du banc.
- **Lecture des chiffres** (début du niveau 3) : fps plafonné par l'écran, mais p95 au-dessus de 20 ms et ~6-8 % de frames lentes : des à-coups réguliers. Le rendu CPU monte avec la foule (8,2 → 10,5 ms). Décision d'Alec : arbitrer les travaux de perf sur le banc de la halle ; son après la perf ; mécanique du bruit plus tard.

### 2026-12-13 — Équilibrage du niveau 3 validé

- **Retour d'Alec** (S23, v0.33.0, moyen) : niveau 3 fini en 16 min, avec encore des munitions. Équilibrage jugé OK. D-48 confirmé, aucun réglage de plus.

### 2026-12-13 — v0.33.0 : fusil d'assaut, lance-roquettes, munitions du niveau 3

- **Retour d'Alec** : niveau 3 mal équilibré, à 0 munition avec 120 zombies restants ; il propose un fusil d'assaut et un lance-roquettes à munitions très limitées.
- **Bilan chiffré avant correction** (moyen) : environ 270 ennemis au niveau 3 (210 placés, 54 en embuscade, plus les appels de la horde), soit ~19 000 PV, Colosse compris. Munitions disponibles : ~190 balles de pistolet (6 700 dégâts) et ~40 salves de canon scié (5 600 au mieux). Il manquait environ 40 % de dégâts, avant même les tirs ratés.
- **Livré** (D-48) :
  - fusil d'assaut et lance-roquettes, voir README et `docs/systeme-tir-joueur.md` (section 7 bis) ;
  - niveau 3 : fusil avant le barrage (z 66), lance-roquettes à l'entrée de la halle (z 204, 1 + 1 roquette), 2 roquettes plus loin (avenue, parvis), 9 chargeurs de fusil, 2 boîtes de balles de plus ;
  - pillards : chargeur de fusil dans le butin si le héros a le fusil ;
  - filet de munitions : un zombie abattu lâche parfois des munitions, plus souvent quand le stock est bas.
- **Budget après correction** : ~360 balles de fusil (9 400), ~210 de pistolet (7 300), ~40 salves (5 600), 4 roquettes (un groupe chacune), plus le filet (16 objets pour 60 zombies abattus à sec, au test). Environ 22 000 à 24 000 dégâts pour ~19 000 PV.
- **HUD** : cartes d'arme deux par ligne (la 3e et la 4e passent dessous), munitions totales en coin, carte grisée à sec ; balles du fusil en petit dans la carte arme.
- **Tests** : nouveau `weapons.py` (rafale de fusil, dispersion qui s'ouvre puis se referme, roquette sur un groupe de 4, héros hors du souffle indemne, cycle Tab, cartes, filet de munitions).

### 2026-12-13 — v0.32.0 : décor de l'escalier, Bondisseur, ombres de la halle

- **Retours d'Alec** : il reste du décor qui flotte très haut au-dessus du grand escalier, « comme au niveau de la halle » ; le Bondisseur saute trop loin trop vite ; dans la halle, les ombres des personnages se confondent avec l'ombre du toit.
- **Décor flottant** : la v0.31.0 avait corrigé un écart de 0,4 m, pas la vraie cause. Un balayage des boîtes englobantes de tout ce qui est rendu au-dessus de l'escalier a trouvé un arbuste de la terrasse et une herbe de la halle affichés 2 à 4 m au-dessus des marches : leur point de pose était sur la terrasse ou la halle, mais le maillage de ces variantes Poly Haven était décalé de son nœud (jusqu'à 2 m, porté à 4-8 m par l'échelle). Correction dans le chargeur de props (recentrage de chaque variante), valable pour tous les niveaux. Plus rien au-dessus des marches, hors les sacs de sable empilés d'un couvert.
- **Tests** : `l3-fixes` vérifie aussi qu'aucune plante n'est rendue au-dessus des marches (boîtes englobantes en espace monde) ; `common.boot` accepte une taille d'écran (`vp`).
- **Bondisseur** : bond de 6,5 m au plus (9 avant) ; durée selon la longueur (0,8 s pour 6 m, contre 0,55 s pour 9 m : ~7,5 m/s au lieu de 16) ; signal 0,95 s (0,75) ; il vise où était le héros, sans anticiper son déplacement ; recharge 6 s (5), marche 1,8 (2).
- **Ombres de la halle** (D-47) : le toit de la halle passait par la carte d'ombre ; sous lui, l'ombre d'un personnage tombait dans une zone déjà à l'ombre, même gris. L'ombre du toit est désormais peinte au sol, projetée selon la direction du soleil (même dessin, trous de lumière compris), à 50 % : la halle reste à l'ombre et les ombres portées des personnages s'y lisent. Le passage d'ombre perd ces 26 plaques (166 → 145 draw calls au même endroit). Ajout d'un disque d'ombre de contact sous chaque personnage vivant près du champ (un draw call).

### 2026-12-12 — v0.31.0 : niveau 3, apparitions, halle, escalier

- **Retours d'Alec** : un zombie apparaît dans un obstacle au début du niveau 3 et oblige à tout repasser en sens inverse ; la halle, très dégagée, est déserte ; du décor flotte depuis longtemps au-dessus du grand escalier.
- **Apparitions** (D-46) : le test de placement des apparitions existait mais ne tournait plus (un `return` laissé avant). Réactivé, il trouvait 21 points sur 241 dans un obstacle au niveau 3, dont 3 inatteignables : la 2e vague du barrage dans la voiture bâchée de la rue (-4, 72), c'est celui d'Alec ; un dormant de l'avenue dans une voiture (-4, 352) ; 4 marcheurs dans les murs de terrasse de l'escalier ; 2 dans une voiture du parvis. Correction moteur plutôt que donnée : `Game.freeSpot`, appliqué à toute apparition et au butin. Plus aucun point en défaut sur les trois niveaux.
- **Retardataires** : avec un objectif chiffré, les 3 derniers restants trop loin ou sans chemin sont replacés près du héros, hors champ, au bout de 3 s.
- **Halle** : 15 dormants entre les étals dès le départ (dont un hurleur et un blindé), réveillés à l'approche ou quand la grille se bloque. Les vagues de l'attente (8, 19 et 30 s, nouvelle 3e vague) arrivent en embuscade à 12-24 m de chemin du héros, hors champ, au lieu de points fixes au pied de l'escalier ou sur les côtés.
- **Escalier** : le décor était posé sur le relief, dont le bruit varie en travers ; les marches, elles, sont plates (construites à x = 0). Écart jusqu'à ~0,4 m, et le terrain perçait sur les côtés. Le relief ne varie plus en travers sur l'emprise de l'escalier, avec un raccord de 2,5 m en bas et en haut. Rien ne dépasse plus le dessus des marches.
- **Tests** : `placement` contrôle les apparitions (point final après `freeSpot`) ; nouveau `l3-fixes` (escalier plat, dormants de la halle, embuscade hors champ et atteignable, rappel d'un restant laissé à 190 m).

### 2026-12-12 — v0.30.0 : objectifs chiffrés, plein écran, Colosse

- **Retours d'Alec** : le plein écran perdu (après un passage en portrait) ne revenait plus ; au niveau 3, rien ne disait qu'il fallait tuer tous les zombies pour débloquer la suite ; Colosse trop simple en moyen ; objectifs à afficher en entier par défaut.
- **Plein écran** : « Reprendre » le redemande (geste utilisateur) ; bouton « Plein écran » dans les réglages (roue crantée).
- **Objectifs** (D-45) : action `objective` + `track` dans le directeur, `{n}` = restants du groupe. Textes : quai du niveau 1 (« le portail s'ouvrira ensuite »), barrage des niveaux 2 et 3 (au 3 : « la grille de la halle ne s'ouvrira qu'après »), parvis du niveau 3 (« l'évacuation attend que la place soit nette »). L'objectif n'est plus réduit au bout de 6 s : affiché en entier, réduit seulement à l'appui ; en portrait, plus de limite à deux lignes. Barre du Colosse déplacée (bas de l'écran en paysage, sous la carte arme en portrait) pour ne plus chevaucher un objectif long.
- **Colosse** (D-44) : 650 → 850 PV, vitesse 0,8 → 1, attaque 2,4 → 2 s. Nouvelle charge, voir README. Le compteur de blocage mesure le déplacement réellement obtenu au pas précédent (le contrôleur applique le mouvement au pas physique suivant ; mesuré dans la même frame, il voyait un mur partout).
- **Tests** : `specials` vérifie la charge (héros immobile à terre) et le bonus « sonné » (24 → 18) ; `hud` vérifie l'objectif chiffré (2 puis 1), l'objectif non réduit après 6 s et le bouton plein écran.

### 2026-12-12 — v0.29.0 : HUD v2

- **Go d'Alec** sur les trois points ouverts : variante portrait avec le panneau d'action replié à droite, roulade au double tap avec garde-fous et bouton de secours, roue crantée (qualité, vibration, perfs).
- **Livré** (D-43) :
  - icônes SVG originales (`src/icons.js`, 25 symboles : 2 armes à feu, pétard, 6 objets à lancer, 5 armes de mêlée, interface) ;
  - colonne gauche : carte santé avec bouclier de couvert (remplace le badge « À couvert »), pastille des hostiles, carte arme avec icône et balles du chargeur, jauge de bruit ;
  - objectif à boussole, réduit en pastille après 6 s ; un compte à rebours ne le rouvre pas à chaque seconde ;
  - panneau d'action : cartes d'arme à sélection directe, Recharger permanent (grisé chargeur plein), roulade de secours, Jet (objet tenu sinon pétards, « Vide » grisé), Frappe (arme et durabilité, sinon crosse) ;
  - roue crantée : écran de pause titré « Réglages », avec qualité, vibration et perfs ; perfs masquées par défaut ;
  - repères des pouces (stick au repos, réticule) et aides aux 3 premiers lancements, effacées après 10 s.
- **Écarts assumés avec la maquette** : seuils « 25-45 % » remplacés par « pousse plus loin pour tirer » ; Recharger à 44 px de haut ; en portrait, panneau entre ~45 et 80 % de la hauteur (portée du pouce, champ avant dégagé) au lieu de 18-35 %.
- **Bug corrigé en passant** : l'accueil caché (opacité 0) gardait ses boutons actifs (`pointer-events:auto`). En jeu, un toucher dans leur zone tombait sur Difficulté, Qualité, Vibration ou Bibliothèque au lieu du stick. Les écrans cachés passent en `visibility:hidden`.
- **Tests** : nouveau `hud.py` (double tap, tap simple, reprise du stick, taps espacés, double tap + glisser, cartes d'arme, icônes Jet / Frappe, roue, perfs, aides). Les gestes utilisent une horloge d'événements simulée, car SwiftShader rend à ~10 fps.
- **Perf** : HUD 100 % DOM, aucun draw call ajouté, pas de `backdrop-filter` ; écritures filtrées comme avant.
- **Outillage** : `run-tests.sh` masquait les échecs (sortie coupée à deux lignes, code de sortie toujours nul). Il garde maintenant le journal complet de chaque test (`/tmp/apo-test-<test>.log`), signale un échec (code non nul, trace Python, erreur de page, verdict KO) et finit sur « tout est vert » ou la liste des échecs. Ce masquage cachait `switch`, cassé depuis la v0.28.0 (il supposait un niveau construit à l'accueil) ; corrigé.

### 2026-12-12 — Analyse de la maquette HUD v2

- **Reçu** : maquette de HUD d'Alec, en paysage (`docs/hud-v2-maquette.jpg`).
- **Analyse** : `docs/hud-v2.md`. Écart avec le HUD actuel, éléments absents de la maquette (jauge de bruit, Colosse), points de vigilance (doublon de l'arme active, place réelle sur S23, cibles tactiles, double tap, coût du flou), découpage en 8 étapes pour une v0.29.0.
- **En attente d'Alec** (D-43, proposée) : portrait ou paysage seul, roulade au double tap, contenu de la roue crantée.

### 2026-12-12 — v0.28.0 : accueil découplé, banc niveau 3, Colosse lisible

- **Retours d'Alec** : l'accueil construisait le niveau sélectionné en fond, ramait et devenait à moitié incliquable ; en paysage, les boutons de difficulté étaient hors écran ; il a vu la barre du Colosse sans voir le Colosse.
- **Accueil** (D-42) :
  - aucun niveau construit au démarrage ; choisir un niveau ne fait que le sélectionner ; « Jouer » affiche « Chargement… », laisse deux frames au navigateur puis construit le niveau ;
  - « Menu » depuis la pause met le jeu à l'arrêt (état `idle`), la boucle ne simule ni ne rend rien ;
  - la difficulté choisie s'applique au lancement suivant, sans reconstruire ;
  - paysage court (hauteur ≤ 500 px) : titre réduit, aides masquées, boutons compacts, défilement si besoin. Vérifié à 915×340 : tout tient.
- **Colosse** : il était bien là, mais hors champ derrière le héros (le cadrage portrait montre peu de terrain sous le personnage) et peu distinct vu du dessus. Ajouts :
  - carrure plus massive (échelle 1,9 × 1,6 × 1,9), peau rougie ;
  - anneau rouge au sol qui tourne ;
  - pas lourds : poussière, secousse à moins de 12 m, son sourd ;
  - flèche rouge au bord de l'écran qui pointe vers lui tant qu'il est hors champ et que sa barre est affichée.
- **Banc** : point de banc propre à chaque niveau (`def.bench`), niveau 3 sur le parvis ; l'en-tête indique le niveau. URL : `?bench=1&level=3`.
- **Lecture du banc niveau 1 v0.27.1** (S23) : 43,9 / 59,9 / 46,7 fps à 30 / 60 / 100. La mesure à 30 est faussée par l'échauffement (pic de spawn à 94 ms, compilation des shaders). La logique tombe à 3,0 ms à 100 zombies (10,4 en v0.24.0) ; le rendu CPU monte à 9,5 ms, 222 draw calls, 815 k triangles. Le goulot est le rendu : prochain levier, LOD et proxy d'ombre (C2).
- **Tests** : `boot()` et les tests de campagne attendent que le niveau soit lancé après « Jouer » ; `__apo` est exposé dès la construction du jeu.

### 2026-12-12 — Mise à jour des fichiers de suivi

- **Constat** (récap demandé par Alec) : « État et cap » était resté au 10 décembre (deux niveaux, actions déjà faites) et la feuille de route gardait une dizaine de cases non cochées déjà livrées. La règle de `CLAUDE.md` n'avait pas été tenue sur ce point.
- **Fait** :
  - « État et cap » réécrit ;
  - `ROADMAP.md` réordonné : historique des versions dans l'ordre, M3 cochée (3 niveaux, sauvegarde, Colosse), nouvelle section « À faire, par priorité » en cinq blocs (mesures, gameplay, présentation, niveaux et DA, technique).
- **Ajouté au plan** (D-41) : refonte du HUD et refonte du sound design.

### 2026-12-12 — v0.27.1 : version sur l'accueil ; système de tir décrit pour un LLM

- **Demandes d'Alec** : le semver doit apparaître dès l'écran d'accueil ; une explication du système de tir du joueur à donner à un LLM.
- **Accueil** : version en haut à droite, écrite au chargement de la page, avant les assets.
- **`docs/systeme-tir-joueur.md`** : entrées et seuils (visée à 25 %, tir à 45 % du stick), conditions de tir, couvert et position penchée, solution de tir et aide à la visée (cône de 11°, sans test de ligne de vue), pistolet, fusil (plombs cumulés, puissance), résolution des impacts, bruit, rechargement, carte du code et pièges. À tenir à jour quand le tir change.

### 2026-12-12 — v0.27.0 : pause et difficulté

- **Demande d'Alec** (D-40) : un bouton pause ; trois niveaux de difficulté, l'actuel étant le moyen, qui jouent surtout sur le nombre de Coureurs mais aussi sur d'autres paramètres.
- **Pause** : bouton en haut à droite, Échap ou P, Start ; pause automatique quand la page passe en arrière-plan (appel, changement d'appli). Écran Reprendre / Recommencer le niveau / Menu.
- **Difficulté** : table `DIFFICULTY` lue par la horde, le héros (dégâts reçus, réserve), les ramassables (munitions), `game.spawn` (PV des ennemis), les pillards (dispersion) et le Bondisseur (délai entre deux bonds). Bouton sur l'accueil, choix mémorisé.
- **Correctif au passage** : l'écran de fin, invisible mais toujours présent, interceptait les appuis de l'écran posé dessous (ses boutons gardaient `pointer-events`). Les écrans masqués sont maintenant en `visibility: hidden`.
- **Vérification** : test `difficulty.py` (pause qui fige le temps et reprend, retour au menu, difficulté changée depuis l'accueil, valeurs des trois niveaux) et la batterie complète.

### 2026-12-12 — v0.26.0 : lot 3 « Les spéciaux » ; idée de mécanique du bruit

- **Idée d'Alec notée** (D-38, proposée) : les zombies sont immobiles au départ et c'est le bruit qui les attire ; bruit du héros et des autres humains ; courir fait du bruit, marcher non ; coups de feu et explosions ; chaque source a son diamètre d'écoute. `docs/mecanique-bruit.md` décrit l'écart avec le lot 1 (aujourd'hui seuls les dormants du script dorment, la proximité les réveille, et un zombie réveillé poursuit le héros plutôt que la source) et propose des diamètres (course 10 m, pistolet 30 m, fusil 40 m, explosion 60 m).
- **Lot 3 livré** (D-39) : Gonflé, Bondisseur, Colosse ; nuages toxiques dans `src/hazards.js` ; `Hero.knockdown` ; barre de vie du Colosse ; capsule réglable par type (`r`, `hh`).
- **Correctif important de la v0.25.0** : un zombie mort en ragdoll gardait son squelette figé (`skeleton.update` neutralisé) et le transmettait au zombie qui reprenait le personnage dans la réserve, figé dans sa pose de cadavre. La réserve rend désormais le squelette à l'animation. Le test `specials.py` le vérifie.
- **Vérification** : `specials.py` (nuage qui ronge le héros et un marcheur, bond qui renverse, roulade qui esquive, dégâts du Colosse 12 / 31,2 / 14,4 / 60 pour 24 en balle, salve rapprochée, mêlée, explosion, mort sans ragdoll, zombie recyclé qui s'anime) et la batterie complète.
- **À régler sur S23** : fréquence des bonds, taille et durée du nuage, endurance du Colosse.

### 2026-12-11 — v0.25.0 : T2 des revues

- **Séparation des zombies hors de Rapier** (C1) : le contrôleur ne teste plus les zombies entre eux. Une grille de hachage en JS les écarte. Banc headless à 100 zombies, même machine, A/B : logique de 16,8 ms (v0.24.1) à 8,7 ms. C'était le poste qui doublait entre 60 et 100 zombies sur le S23.
- **Réserve de personnages** (C3, version allégée) : 16 zombies préparés au chargement, recyclés à leur disparition, gardés d'un niveau à l'autre. Apparition de 100 zombies au banc headless : 124 ms à 90 ms. Le pool complet d'acteurs (corps Rapier compris) n'est pas fait.
- **Draws** : yeux fondus dans le corps (G3, un draw de moins par personnage), décor PSX par tranches de 16 m cullées (G5), corps figés recullés (G4).
- **Architecture** : registres `ENEMY_TYPES` / `ENEMIES` et `PICKUPS` ; `game.spawn` et le ramassage du héros n'ont plus de chaîne de conditions ; la bibliothèque lit les types (elle compte désormais les Coureurs).
- **Non fait, reporté** : LOD zombie et proxy d'ombre (C2, outil de simplification à ajouter), herbe fusionnée par tranche (C4), shader du terrain (G6), démembrement précalculé (G7), allocations des particules (G10).
- **Vérification** : batterie complète, captures des yeux des zombies et du héros.

### 2026-12-11 — v0.24.1 : T1 des revues

- **Banc S23 v0.24.0** (Alec, portrait 411×694) : 30 zombies 59,9 fps, 60 zombies 59,4 fps, 100 zombies 47,8 fps (p95 39,6 ms, 27 % de frames au-delà de 20 ms). À 100, logique 10,4 ms, rendu CPU 8,7 ms, physique 0,9 ms, 378 draws, 1,3 M triangles. La logique double de 60 à 100 : le contrôleur Rapier entre zombies est le goulot, ce qui place la séparation en JS (C1) en tête de T2. Le plan n'a pas besoin d'autre ajustement.
- **Bugs corrigés** (revue `docs/revue-bugs-v0.24.0.md`) :
  - B01 et B02 : zombies et crosse ne frappent plus au travers d'un mur ou d'un étage (ligne de vue sur le décor fixe et moins de 1,2 m d'écart de hauteur ; résultat gardé 0,15 s).
  - B03 : aide au lancer avec ligne de vue, bonbonne visant à plus de 4 m, mèche de 1,5 s si elle tombe à moins de 3 m du héros, lancer depuis la position penchée.
  - B04 : « Glisser » et « Recharger » restent affichés, grisés pendant l'action.
  - B05 : quatre ramassables déplacés, plus un pétard du niveau 1 sur un couvert ; nouveau test `placement.py`.
  - B06, B07 et B08 à B17 : précision limitée aux armes à feu, second doigt qui reprend le stick, tout étourdissement coupe le cri du Hurleur, pétard qui s'éteint quand la horde est coupée, herbe hors des couverts, barils et portes, pas de pétard lancé face à un mur, arme de fortune encore bonne gardée, membre détaché avec son propre matériau, éliminations comptées pour le héros seul, Blindé percé seulement par une salve rapprochée, `def.horde` pris en compte partout, pas de lancer pendant la roulade.
  - B18 : « Frapper » remonté au-dessus de « Recharger » en portrait.
  - B19 : un zombie sans chemin vers le leurre n'est pas attiré.
  - B20 : `MELEE.max` et `cut` branchés (D-37).
- **Architecture** : tests versionnés dans `tools/tests/` avec `tools/run-tests.sh` ; build aux chemins relatifs ; code mort retiré (imports, champs, exports, ré-exports, `trunk_a` non chargé, calcul de sphère avalé par un commentaire) ; panoramique audio unique (`audio.panOf`), `groan` et `scream` remis du bon côté ; teinte des voitures en une seule formule.
- **Performances** : patchs d'allocation Rapier (G1 : `castClosure`, `mapNewSoftBodies`, cibles réutilisées) ; ombre des personnages seulement près du champ (G2) ; apparitions à 2 par frame (G8) ; pillard au poste sans appel au contrôleur (G14).
- **Vérification** : batterie complète au vert. Scripts de la revue des bugs rejoués : B01, B02, B04, B06, B08, B09, B11, B12, B13, B14, B15, B16 et B17 ne se reproduisent plus. B03 se reproduit encore quand le héros reste immobile sur la bonbonne : la mèche laisse 1,5 s pour s'éloigner. Herbe dans les colliders du niveau 3 : 42 brins sur 5 573, contre 115 avant.
- **À mesurer** : nouveau banc S23, pour chiffrer G1 et G2 avant T2.

### 2026-12-11 — Revues techniques v0.24.0

- **Demande d'Alec** : après le lot 2, les trois revues techniques en sous-agents, comme en v0.10.2.
- **Architecture** : environ 20 lignes de code mort et 21 exports inutiles (le nettoyage de la v0.10.2 a tenu), environ 260 lignes dupliquées. Points durs : les tests vivent hors du dépôt ; la bibliothèque recopie 12 règles du moteur, dont 3 déjà fausses (Coureurs absents, objets du lot 2 absents) ; ajouter un ennemi touche 4 à 6 fichiers ; panoramique audio de signe opposé entre `groan` et `scream`.
- **Bugs** : 20 bugs, 0 bloquant, 4 majeurs, 18 reproduits. Majeurs : zombies et crosse qui frappent à travers les murs et les étages, bonbonne qui explose sur le héros (aide au lancer sans ligne de vue), bouton « Glisser » qui disparaît pendant la roulade et fait tirer le second appui. Aucun niveau impossible à finir, aucune fuite à la relance.
- **Optimisations** : patchs Rapier (logique −20 %, allocations ÷3), séparation zombie-zombie en JS (contrôleur de 3,3 à 0,36 ms à 100 zombies), ombres et LOD des personnages (−80 à −100 draws estimés), herbe allégée (54 % des triangles de la passe principale au niveau 3), lissage des pics d'explosion (16 à 51 ms). Préalable : nouveau banc sur S23.
- **Proposition** : D-36, en deux temps (T1 sûr, T2 structurant), feintes à valider sur l'appareil.

### 2026-12-11 — v0.24.0 : lot 2 « Tout est une arme » ; réglage du lot 1

- **Retour d'Alec sur le lot 1** (D-35) : Hurleur trop petit, Coureurs trop nombreux. Hurleur passé à 1,35 fois la taille d'un marcheur ; appels réduits à 2 ou 3 Coureurs (2 à 4 pour un Hurleur), délai de grâce porté à 35 s.
- **Lot 2 livré** : bouton « Frapper » (crosse, 3 coups par marcheur), quatre armes de fortune qui cassent (barre, planche, batte, hachette), six objets à lancer (brique, parpaing, pot, bouteille qui fait leurre, bonbonne qui explose, extincteur qui aveugle), Blindé qui encaisse les balles de face. Placement en données dans les trois niveaux ; deux Blindés dans l'avenue du niveau 3 et quelques-uns sur le parvis.
- **Animations** : les clips de frappe et de lancer viennent des bibliothèques Quaternius déjà présentes (UAL1 : Sword_Attack, Punch_Cross ; UAL2 : Sword_Regular_A, OverhandThrow). Le pack passe de 2,6 à 2,76 Mo ; les maillages des personnages sont identiques.
- **Écarté pour l'instant** : l'adrénaline (option du lot 2), à cause du budget de 6 ragdolls.
- **Vérification** : test `melee.py` (crosse, durabilité et casse, quatre lancers, Blindé de face, de dos, en mêlée) et toute la batterie au vert.
- **À confirmer sur S23** : lisibilité de l'arme en main (elle n'apparaît que pendant le coup), place du bouton « Frapper » sous « Glisser », et le critère d'acceptation « finir le niveau 1 à la mêlée et aux objets », non joué.

### 2026-12-10 — v0.23.0 : lot 1 « La horde répond »

- **Décision** : Alec retient le lot 1 de D-33 et demande de consigner l'alternative. Le lot 2 « Tout est une arme » est décrit dans `docs/lot2-tout-est-une-arme.md` (contenu, dépendances, critères d'acceptation), prêt à reprendre.
- **Livré** : jauge de bruit (pistolet 1, fusil 1,8, explosion 3 ; vidange 0,9/s ; seuil 6) qui réveille les dormants et, pleine, appelle 3 à 5 Coureurs hors champ ; délai de grâce de 28 s ; pas d'appel au-delà de 35 ennemis éveillés. Coureur rapide et fragile qui recule après chaque attaque. Hurleur sans avant-bras qui hurle et appelle 4 à 6 Coureurs, interrompu si on le touche pendant le cri. Pétard leurre (un par niveau au départ, pétards à ramasser, 35 % des pillards en lâchent) : les zombies à 20 m le rejoignent pendant 5 s, ce qui permet de les jeter sur les pillards. Jauge « Bruit » sous les munitions, bouton « Pétard ».
- **Choix d'équilibre** : le seuil est généreux (six tirs rapprochés), pour qu'APO reste un shooter ; à régler sur S23. Les tirs des pillards réveillent les morts sans compter dans la jauge du héros.
- **Vérification** : test `horde.py` (appel et Coureurs qui approchent, leurre suivi par 6 marcheurs, cri du Hurleur suivi d'un appel, interruption), et toute la batterie : parité (un ennemi de plus au niveau 1, le Hurleur ; grille inchangée), trois parcours gagnés, escalier, factions, démembrement, campagne, destruction, changement de niveau, bibliothèque.
- **Limites** : pas de clip de cri, le Hurleur rejette la tête par les os ; pas de comportement de meute fin pour les Coureurs (charge, recul, retour) ; le Hurleur se distingue surtout par sa taille, ses bras et son cri, à confirmer en vue haute sur téléphone.

### 2026-12-10 — v0.22.0 : bibliothèque des assets ; analyse DL, DR, SoD

Deux traitements menés en parallèle par sous-agents, à la demande d'Alec.

- **Bibliothèque** (D-34) : bouton sur l'accueil, textures et modèles 3D, marqueur utilisé / non utilisé et niveaux concernés, aperçu en orbite. Second bundle chargé au clic, rien au démarrage. Inventaire : 23 textures (20 utilisées) et 97 modèles (76 utilisés). Non utilisés : `trunk_a` (variante a du sapin, jamais chargée), béton et brique procéduraux (remplacés par les photos) ; props `periwinkle_plant`, `shrub_04`, `street_lamp_01` ; 14 pièces du kit PSX et `car7` ; `tree`, `deadTree`, `bush` du kit procédural.
- **Analyse** (D-33) : Alec juge que TLOU n'est pas la bonne référence, sauf pour l'ambiance et le lore, et propose Dying Light, Dead Rising et State of Decay. Le document compare boucles, mécaniques, infectés, tension et critiques, puis transpose 30 idées à APO avec coût et risque perf, et propose six lots. Recommandation : lot 1 « La horde répond » (3 à 4 jours), commun aux trois références, il exploite la horde de 100 et ne coûte rien en rendu. Écartés : parkour vertical, grappin, véhicule conduit, horloge globale, coop, monde ouvert.
- **Point à vérifier** : aucune animation de frappe pour le héros dans `anims.glb` ; le lot 2 dépend des bibliothèques Quaternius.
- **Vérification** : test `library.py` en paysage et portrait (ouverture, filtres, aperçus, retour, réouverture, partie lancée, cas sans `.glb`), parité inchangée, trois parcours gagnés, destruction et changement de niveau au vert. Pas encore mesuré sur S23 (défilement tactile, pincement).

### 2026-12-10 — v0.21.1 : prairies dans les endroits dégagés

- **Demande d'Alec** : beaucoup plus d'herbe dans les endroits dégagés.
- **Réponse** : une seconde passe sème des prairies sur une grille de 3 m, là où rien n'est à moins de 2,2 m (colliders, bords des zones praticables) : parking du niveau 1, barrage, place et parvis du niveau 3. Les rues étroites et les pieds de murs gardent les touffes isolées de la v0.21.0.
- **Essai intermédiaire écarté** : couverture à 60 % avec des taches pleines, l'asphalte disparaissait sous un tapis uniforme couleur olive. Retenu : 50 %, taches plus étroites, teinte qui alterne vert frais et paille par grandes plages ; l'asphalte reste lisible entre les plaques d'herbe.
- **Coût** : niveau 3 à 615–624 k triangles au pire point de vue (452 k sans herbe, 549 k en v0.21.0), 4 à 10 draw calls de plus. C'est le poste à surveiller sur le S23 ; `?grass=0` pour comparer, `open` à baisser par niveau si besoin.
- **Vérification** : trois parcours gagnés, parité (colliders et grille inchangés), destruction, changement de niveau, démembrement, factions au vert.

### 2026-12-10 — v0.21.0 : herbe repoussée

- **Décision** : D-32. Alec valide le démembrement (« on garde, ça marche bien ») et demande de l'herbe qui a poussé ici et là ; il fournit le pack Poly Haven `grass_medium_02`.
- **Premier essai raté** : brins à la taille réelle, invisibles depuis la caméra haute ; agrandis, toujours à peine lisibles, et les mipmaps effaçaient les cartes alpha au-delà de quelques mètres.
- **Solution** : seuil alpha abaissé (0,22) avec alpha to coverage ; touffes plus denses ; surtout une tache d'herbe peinte au sol sous chaque touffe (nouveau canal B de la couche de reprise). Version sèche fabriquée à partir de la texture sèche du même pack.
- **Coût** : niveau 3 de 452 k à 549 k triangles au pire point de vue (+4 à +10 draw calls) après abandon de la variante la plus lourde ; densités 90, 60 et 190 touffes selon le niveau. `?grass=0` pour comparer sur le S23.
- **Correctif au passage** : `def.terrain` était modifié en place par `buildLevel` ; à chaque relance, les ombres de contact se peignaient une fois de plus. Le terrain reçoit maintenant une copie.
- **Vérification** : parcours des trois niveaux gagnés, parité, destruction, changement de niveau, démembrement, factions au vert.
- **Limites** : pas d'herbe sur les dalles des trottoirs (maillage à part, sans couche de reprise) en dehors des brins ; les brins ne plient pas au passage.

### 2026-12-10 — v0.20.0 : démembrement

- **Décision** : D-31. Alec veut le démembrement avant le lot « bruit ».
- **Vérification préalable** : les deux bibliothèques Quaternius (UAL 1 et 2) ne contiennent aucune animation de reptation. Une jambe ne part donc qu'à la mort, pas de zombie rampant.
- **Technique** : découpe aux articulations par os dominant, calculée une fois par géométrie ; os écrasé pour faire disparaître le membre ; double figé dans la pose, éjecté dans la physique ; moignon ; sang. Pas de découpe libre (trop coûteuse sur téléphone).
- **Règles** : le fusil arrache un avant-bras même sans tuer, la tête ou une jambe sur un coup qui tue ; le pistolet décapite sur un tir précis qui achève (35 %) ; une explosion arrache un à trois membres. Un zombie sans bras frappe moins fort.
- **Vérification** : membres détachés à la main sur des marcheurs figés (moignons visibles, membres qui volent), tir de fusil sur un avant-bras, explosion (10 membres sur 5 zombies) ; parcours des trois niveaux, parité, destruction, mémoire GPU au vert.
- **Limites** : moignons en boule sombre, sans tranche de chair détaillée ; un membre détaché garde la teinte du vêtement mais pas le clignotement d'impact.

### 2026-12-10 — Analyse des composantes de gameplay de The Last of Us

- **Demande d'Alec** : analyser le gameplay de The Last of Us pour en importer des idées.
- **Livrable** : `docs/analyse-gameplay-tlou.md`. On y trouve les sept piliers et quinze composantes, chacune avec l'état d'APO, sa transposition, l'effort et l'impact, ainsi que ce qui ne se transpose pas (caméra haute, contrôles tactiles, horde de cent), un ordre de chantier et les risques.
- **Proposition** : D-30. Commencer par le lot A, « le bruit » : c'est le système le moins cher qui change le plus de choses, et il conditionne le Claqueur du lot B.

### 2026-12-10 — v0.19.1 : ombres et plantes

- **Retour d'Alec** : l'escalier et les combats entre camps fonctionnent. Après plusieurs niveaux, les ombres semblent disparaître, surtout dans la halle ; certaines plantes ne tiennent pas au sol.
- **Causes** :
  - la qualité automatique coupait les ombres portées pour toute la session dès que le téléphone passait sous 42 fps 4 s de suite (la horde de la halle suffit) ;
  - dans la halle, le toit plein mettait tout le marché à l'ombre : plus aucune ombre de personnage lisible ;
  - plantes : certaines variantes Poly Haven sont une feuille isolée qui, agrandie, se lisait comme posée en l'air ; les plantes des trottoirs étaient posées 15 cm sous la bordure ; les petites touffes ne portaient pas d'ombre.
- **Action** :
  - palier « auto » qui baisse la résolution sans toucher aux ombres, retour en haute quand le téléphone respire (deux décrochages au plus) ; l'économie sans ombres reste un choix manuel ;
  - toit de la halle en plaques avec des manques : taches de soleil au sol, ombres des personnages à nouveau visibles ;
  - plantes posées sur la surface réelle (bordure de trottoir comprise), variantes « feuille isolée » écartées, fougères et herbes réduites, ombre portée pour les touffes de plus de 70 cm.
- **Mesure** : décor du niveau 3 entre 94 et 167 draw calls, 260 à 525 k triangles selon la zone (ombres des plantes comprises).

### 2026-12-10 — v0.19.0 : factions, butin, escalier

- **Retour d'Alec sur v0.18.0** : moins linéaire, mais level design encore simple, rectangulaire et plat ; demande une zone sur escalier, que les zombies attaquent aussi les humains, et de récupérer armes et munitions sur les humains tués.
- **Décisions** : D-28, D-29.
- **Action** :
  - IA : proie la plus proche pour les marcheurs (héros ou pillard atteignable), défense des pillards contre les morts-vivants, ligne de vue sur la grille pour éviter les marcheurs coincés contre un mur ;
  - butin : pistolet ou canon scié par pillard (un sur trois), lâché à la mort avec ses munitions, trousse une fois sur trois ;
  - niveau 3 : plateau de la halle à +4,8 m, escalier monumental en deux volées avec palier, murs de terrasse et garde-corps ; avenue en pente vers la gare en contrebas ; façades en retrait avec jardinets et murets en ruine.
- **Vérification** : parcours complet du niveau 3, montée de l'escalier au contrôleur, combat marcheurs contre pillards (dégâts dans les deux sens), butin lâché ; niveaux 1 et 2, parité, campagne et destruction au vert ; décor du niveau 3 entre 97 et 153 draw calls.
- **Limites** : le pillard au canon scié garde le modèle au pistolet ; pas de recul visuel du tir de pillard sur les zombies.

### 2026-12-10 — v0.18.0 : niveau 3 « La Traversée », première passe

- **Décision** : D-27 (durée, décor, poids validés par Alec ; domaines Poly Haven et ambientCG autorisés).
- **Accès** : `dl.polyhaven.org`, `polyhaven.com` et ambientCG répondent ; `api.polyhaven.com` reste bloqué. Contournement : liste des assets par le sitemap, métadonnées et liens par la page de chaque asset.
- **Pipeline** : `tools/ph_prop.py` allège 38 assets Poly Haven (végétation, épaves bâchées, blocs béton, caisses militaires, poubelles, mobilier abandonné, rideaux de fer…) à 200-3 000 triangles, textures 512 WebP : 3,1 Mo au total. Écartés : `tree_small_02` (4,6 M de triangles, irréductible proprement), `modular_chainlink_fence` (2,9 Mo).
- **Moteur** : props photo instanciés par tranches (`src/props.js`, `def.scenery`), couche de reprise par la nature dans le sol photo (litière de feuilles, boue à pousses), toit de halle qui porte ombre sans masquer la caméra, apparitions étalées à 4 par frame (fin de l'accroc mesuré au banc).
- **Niveau** : 450 m, cinq zones, cinq rencontres ; la halle se tient 40 s pendant l'ouverture de la grille (trois vagues, jusqu'à ~70 marcheurs) ; finale sur le parvis en trois vagues avant l'évacuation.
- **Mesures headless** : 96 à 138 draw calls et 213 à 378 k triangles pour le décor selon la zone, avant zombies. Parcours complet au vert, niveaux 1 et 2 inchangés (parité), campagne à trois niveaux au vert.
- **Limites connues** : façade de gare et halle encore sommaires ; plantes isolées qui se lisent parfois comme de grandes feuilles posées au sol ; pas encore de lierre sur les murs ni de décalques de coulures ; équilibrage des hordes non testé sur S23.
- **Artefact claude.ai** : il ne sert pas les fichiers `.glb` ; le niveau 3 s'y charge sans les props photo. La référence est GitHub Pages.

### 2026-12-10 — Mesures du banc de horde sur S23

- **Appareil** : Samsung S23, Adreno 740, 411×694 CSS px, dpr 2,63.

| N | Debout | fps | p95 | > 20 ms | Logique | Rendu CPU | Physique | Draws | Triangles | Apparition (pic suivant) |
|---|---|---|---|---|---|---|---|---|---|---|
| 30 | 30 | 59,9 | 20,4 ms | 6,2 % | 3,1 ms | 6,5 ms | 0,7 ms | 164 | 446 k | 54 ms (57 ms) |
| 60 | 57 | 59,9 | 20,3 ms | 6,0 % | 6,2 ms | 6,1 ms | 0,9 ms | 199 | 627 k | 78 ms (22 ms) |
| 100 | 86 | 59,7 | 20,0 ms | 4,4 % | 6,0 ms | 6,9 ms | 0,8 ms | 276 | 1 058 k | 119 ms (30 ms) |

- **Lecture** :
  - 100 marcheurs tiennent 60 fps. CPU ≈ 13 ms sur 16,7 ms : environ 3,5 ms de marge. Le GPU encaisse 1 M de triangles. Ma prévision (décrochage dès 60) était fausse : le S23 est bien plus capable que supposé.
  - La logique plafonne vers 6 ms entre 60 et 100 : les zombies hors champ sont déjà allégés (culling, animation à 8 Hz).
  - Les 4 à 6 % de frames au-delà de 20 ms ne dépendent pas de N : bruit de fond (ramasse-miettes ou rythme d'affichage), pas un effet de la foule.
  - L'apparition d'une vague bloque une frame de 54 à 119 ms : accroc visible.
  - Quelques zombies tombent sans être touchés (57/60, 86/100) : probablement des apparitions hors sol (quai, fosse). À vérifier.
- **Non mesuré** : morts en masse (ragdolls), tir continu (effets, sang), endurance de plusieurs minutes (chauffe et baisse de fréquence).
- **Proposition** : D-25.

### 2026-12-10 — v0.17.0 : banc de horde

- **Décision** : D-24, retour au cap horde, en commençant par mesurer.
- **Action** : `?bench=1` ajoute un panneau repliable (30, 60, 100, Auto, Copier). Chaque mesure relance le niveau 1, suspend le script, rend le héros invulnérable au carrefour et fait apparaître N marcheurs entre 12 et 26 m. 3 s de chauffe, 8 s de mesure : fps, p95, frames lentes, CPU logique et rendu, physique, draw calls, triangles, coût d'apparition et pic de frame.
- **Vérification** : test headless `tools/tests/bench.py` (fonctionnel ; chiffres SwiftShader sans valeur). Repère indicatif en headless pour N=30 : logique 6 ms, rendu CPU 8 ms, 172 draws, 453 k triangles, pic d'apparition 560 ms.
- **Suite** : Alec lance « Auto » sur S23 et colle le texte ; on choisit les optimisations de foule d'après les chiffres.

### 2026-12-10 — v0.16.0 : enduit, tôle, pierre

- **Packs fournis par Alec** (Poly Haven, CC0) : plastered_wall, rusty_metal_04, stone_tile_wall.
- **Action** :
  - enduit des façades : photo multipliée à moitié par l'enduit procédural, qui garde ses taches et ses fissures (l'enduit photo seul était trop propre pour une ville abandonnée) ;
  - tôle de l'entrepôt, des conteneurs et des rideaux de fer : rouille photo (chroma à 55 %) multipliée par les ondulations procédurales ;
  - pierre de taille : nouveau matériau `MAT.stone`, posé en rez-de-chaussée commerçant des immeubles enduits (bande de 2,8 m), à la française.
- **Mesures** : triangles et draw calls identiques à la v0.15.0 (+300 sommets pour les bandes de pierre) ; +0,4 Mo de téléchargement ; 3 textures de plus en mémoire, stables en alternant les niveaux ; parcours, destruction au vert.
- **Suite** : retour au cap horde (banc de mesure sur S23), toits seulement si le manque se voit.

### 2026-12-10 — v0.15.0 : trottoirs, béton et brique en photo

- **Packs fournis par Alec** (Poly Haven, CC0) : concrete_wall_005, large_square_pattern_01, concrete_pavement_03, red_brick.
- **Action** :
  - trottoirs : dalles de 60 cm (large_square_pattern_01) ;
  - béton du sol (quai, escalier, terre battue) et du décor (murs de soutènement, soubassements, quai, structures) : concrete_wall_005 ;
  - façades en brique : red_brick. Première version normalisée canal par canal : les joints viraient au bleu. Normalisation par la luminance moyenne à la place, chroma de la photo gardée à 60 %, la couleur de chaque façade reste la teinte ;
  - textures regroupées dans `src/photo.js`, échantillonnées seulement dans la branche du matériau qui les utilise.
- **Non utilisé** : concrete_pavement_03 (pavés bruns sombres, sans place évidente dans le niveau 1 ; candidat pour un sol de cour ou d'entrepôt).
- **Mesures** : triangles et draw calls identiques à la v0.14.0 ; +0,4 Mo de téléchargement ; mémoire GPU stable en alternant les niveaux ; parcours, campagne et destruction au vert.
- **Suite** : enduit, tôle et toits (packs à fournir), puis retour aux hordes.

### 2026-12-10 — v0.14.0 : go sur les assets photo CC0

- **Décision** : D-23, go d'Alec. Sol photo et sapins deviennent le rendu par défaut ; `?assets=proc` garde l'ancien rendu pour comparer.
- **Action** :
  - buissons : genévriers de 26 cartes taillées dans l'atlas de rameaux du sapin (52 triangles, instanciés), à la place des boules low-poly ;
  - correction : les UV du sapin étaient lus à l'envers (convention glTF, v depuis le haut). Les cartes échantillonnent maintenant les vrais rameaux : sapins nettement plus fournis, au même coût ;
  - chargement des textures et du sapin en parallèle, retour au procédural en cas d'échec.
- **Mesures** : identiques à l'essai (+80 à +100 k triangles par frame par rapport au procédural, buissons négligeables) ; parcours du niveau 1 au vert, métriques de parité inchangées.
- **Suite** : packs à fournir pour le béton, les façades, la tôle et les toits ; version simplifiée des sapins lointains si la marge manque pour les hordes.

### 2026-12-10 — v0.13.4 : essai d'assets photo CC0

- **Contexte** : les sites Poly Haven et ambientCG ne sont pas joignables depuis la session ; Alec a fourni trois packs Poly Haven (asphalt_02, sparse_grass, fir_tree_01).
- **Action** :
  - sol : asphalte et herbe photo en WebP 1K, anti-répétition par deux tirages tournés, herbe sèche désaturée vers le vert ;
  - arbres : sapin traité hors ligne avec Blender en Python (bpy installé dans la session). Le LOD2 Poly Haven fait 55 à 70 k triangles : 1 carte d'aiguilles sur 6 gardée et agrandie, tronc décimé, 1 branche sur 4, soit environ 5 k triangles. Instancié par tranches de 16 m, ombre portée par les aiguilles seules.
- **Mesures** (niveau 1, quatre points du parcours) : +80 à +100 k triangles, +13 à +16 draw calls ; téléchargement +0,8 Mo pour l'essai complet.
- **Constat** : l'asphalte gagne en matière (fissures, grain) ; les sapins sont nettement plus crédibles que les arbres low-poly, mais font ressortir les buissons et les façades restés en low-poly. L'herbe sèche donne un ton d'abandon.
- **Suite** : verdict d'Alec sur S23. En cas de go : décliner les textures au béton et aux façades, remplacer les buissons, LOD ou imposteur pour les sapins lointains.

### 2026-12-10 — v0.13.3 : no-go sur le crépuscule, journal

- **Action** : maquette crépuscule retirée (revert de v0.13.1 et v0.13.2). Le rendu revient à celui de la v0.13.0. Création de ce journal et du `CLAUDE.md` du projet.
- **Décision** : D-21, no-go. Alec juge l'ambiance trop sombre ; elle pourrait servir à certains niveaux, mais pas sous cette forme.
- **Ce qu'on en retient** :
  - En vue de jeu plongeante, une heure tardive fait perdre beaucoup de lisibilité : le sol occupe presque tout l'écran et passe dans l'ombre des façades.
  - Le gain de réalisme se voyait surtout en vue de rue (fenêtres éclairées, contre-jour, brume), donc pas dans la caméra de jeu.
  - Les briques techniques étaient bonnes et peu coûteuses : étalonnage dans les shaders (courbe de contraste à faire en espace perceptif, sinon tout s'assombrit), ciel en dégradé, chaussée mouillée avec flaques, fenêtres éclairées. On peut les récupérer depuis le tag `essai-da-crepuscule`.
- **Suite** : choisir un autre levier de réalisme (voir « État et cap »).

### 2026-12-10 — v0.13.1 et v0.13.2 : maquette de direction artistique

- **Action** : variante d'ambiance `?da=dusk` sur le niveau 1 : soleil rasant, ciel en dégradé, brume chaude, chaussée mouillée et flaques qui reflètent le ciel, lampadaires et un tiers des fenêtres allumés, étalonnage froid/chaud. Puis (v0.13.2) plus de contraste : soleil plus fort, ambiance plus basse, courbe de contraste corrigée.
- **Mesures** : contraste revenu au niveau du jour (écart-type de luminance 46 contre 39 au départ), luminosité moyenne plus basse (48 contre 75 sur la côte), parking en contrebas toujours sombre.
- **Décision** : aboutit au no-go D-21.

### 2026-12-10 — Cadrage horde et direction artistique

- **Demande** : plus de zombies, level design et direction artistique plus réalistes.
- **Proposition** (D-19, D-20) : banc de horde d'abord ; foule en deux niveaux (proches complets avec ragdoll, lointains instanciés avec animation précalculée) ; zombies sans contrôleur physique ; pool ; résolution dynamique ; ombres précalculées. Direction « réalisme stylisé » ; nouveau niveau 3 comme tranche verticale au lieu de retoucher le niveau 1.
- **Chiffres de départ** : horde de 54 personnages = 173 appels de dessin, 460 k triangles ; logique ~4 ms pour 30 marcheurs, dont 1,2 ms de contrôleur physique.
- **Inventaire des trois revues** : bugs 100 % traités ; architecture, restes mineurs ; optimisations, lot 1 fait, lots 2 et 3 à faire (détail dans « Dette et restes connus »).

### 2026-12-10 — v0.13.0 : fin de la migration d'architecture

- **Action** :
  - helpers communs (`noise.js`, `canvas.js`, `shader.js`) ;
  - décor du niveau 1 en données avec un registre de structures (`structures.js`) ;
  - empreintes au sol à la place de `FURNITURE` et des ombres de contact écrites à la main ;
  - registre des couverts (`covers.js`) ;
  - code de compatibilité des tests retiré, tests pilotés par le directeur ;
  - « Niveau suivant » déduit de la liste des niveaux.
- **Effet de bord** : les sacs de sable reçoivent enfin leur tuile de jute (bug de nom depuis la v0.11.0).
- **Vérification** : métriques de scène du niveau 1 identiques (399 colliders, 2 983 cellules bloquées), parcours des deux niveaux, campagne et mémoire GPU au vert.

### 2026-12-10 — v0.12.0 : multi-niveaux et campagne

- **Action** : directeur de script déclaratif, chargeur générique, niveaux en modules, minuteurs en temps de jeu, nuit par lumière peinte (coût fixe), campagne avec progression en localStorage. Niveau 2 « Les Halles, de nuit », en données seules.
- **Décision** : D-18.

### 2026-12-10 — v0.10.3 et v0.11.0 : corrections et optimisations

- **v0.10.3** : les 24 bugs de la revue corrigés (pillards, portail, ragdolls, entrées, armes, tôles, lampes, fuite GPU, solveur, robustesse).
- **v0.11.0** : terrain et décor en tranches cullées, terrain simplifié, culling et squelettes des personnages, Jouer sans reconstruire le niveau, HUD sans layout par frame. 252 k → 112 à 143 k triangles par frame.
- **Décision** : D-17.

### 2026-12-09 — v0.10.2 : revues en sous-agents

- **Action** : trois revues livrées dans `docs/` (bugs, architecture, optimisations), en plus de la revue level design de la v0.5.1.
- **Décision** : D-16.

### 2026-12-09 — v0.8.0 à v0.10.2 : impacts, destruction, armes, ragdolls

- **v0.8.0** et **v0.8.1** : décor texturé, gerbes de sang dans le sens du tir, sang et impacts persistants, sang plus petit, sang sur les morts par explosion.
- **v0.9.0** et **v0.9.1** : voitures froissées par les explosions, puis voitures de couvert d'un seul tenant (fin des coques creuses).
- **v0.10.0** et **v0.10.1** : fusil à canon scié, changement d'arme, ragdoll articulé.
- **v0.10.2** : ragdoll pour toutes les morts, chutes variées.
- **Décisions** : D-12 à D-15.

### 2026-12-09 — v0.5.0 à v0.7.0 : assets PSX, revue level design, fin de niveau

- **v0.5.0** et **v0.5.1** : voitures, murs et clôtures PSX ; level design de travers ; textures des voitures agrandies x4.
- **v0.5.2** : corrections de la revue level design.
- **v0.6.0** : couverts texturés, éclairage contrasté.
- **v0.7.0** : escalier de flanc du quai, fin de niveau (portail sous vague finale, rampe, extraction).
- **Décisions** : D-10, D-11.

### 2026-12-09 — v0.2.0 à v0.4.2 : sensations de jeu

- **v0.2.0** et **v0.2.1** : vibration, horde doublée, glissade devenue roulade libre.
- **v0.3.0** à **v0.3.2** : terrain en relief, niveau 1 redessiné, couvert « se pencher pour tirer », accroupi le long d'un couvert bas.
- **v0.4.0** à **v0.4.2** : déplacement arme en joue, marche, sprint en bout de stick, impacts renforcés.
- **Décisions** : D-05 à D-09.

### 2026-12-08 — v0.1.0 et v0.1.1 : proto mécanique

- **Action** : brief (`BRIEF.md`), socle Three.js + Rapier, twin-stick, héros animé, marcheurs et pillards, couverts destructibles, barils, ramassables, mort et relance ; puis tir sur les barils et depuis le couvert.
- **Décisions** : D-01 à D-04.
