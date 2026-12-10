# Analyse : Dying Light, Dead Rising, State of Decay, et ce qu'APO peut en prendre

2026-12-10, v0.21.1. Retour d'Alec sur l'analyse précédente : The Last of Us reste la référence pour l'ambiance et le lore, pas pour le gameplay. Ce document décrit les mécaniques de Dying Light, Dead Rising et State of Decay, les croise, juge ce qui passe dans APO (téléphone, deux pouces, caméra haute, page web, horde de 100, dev solo assisté par IA) et propose des lots qui reprennent ou remplacent ceux de D-30.

Sources : Wikipédia pour les faits de base (dates, ventes, réception), wikis de fans pour les règles fines (chiffres signalés comme tels), tests de presse (GameSpot, PCWorld, Game Informer, GamesRadar, TechRaptor), Xbox Wire et Gematsu pour State of Decay 3, GDC Vault et Game Developer pour Dead Rising. Pas de postmortem public trouvé sur l'IA de foule de ces trois séries ; la conférence GDC 2014 de Capcom Vancouver sur les hordes de Dead Rising 3 est réservée aux membres, seul son résumé est lisible.

## 1. Trois façons de traiter la horde

| Série | Idée centrale | Rôle de la horde | Moteur de la tension |
|---|---|---|---|
| Dying Light | Le jour on se prépare, la nuit on fuit | Un terrain à traverser (par les toits) | L'heure : la nuit change les règles |
| Dead Rising | Une foule lente, et tout ce qui traîne est une arme | Un terrain de jeu, presque un décor | L'horloge : missions à fenêtre, échéances |
| State of Decay | Une communauté à faire durer | Une usure qui revient sans cesse | La perte : ressources qui baissent, morts définitives |

Les trois sont des bacs à sable systémiques : des règles stables produisent des situations que personne n'a écrites. TLOU fait l'inverse : peu d'ennemis, des rencontres écrites une par une, un récit linéaire. APO est entre les deux : niveaux linéaires écrits en données, mais une horde de 100 et une physique qui produisent déjà de l'imprévu (zombies contre pillards, couverts qui tombent, chaînes de barils).

## 2. Dying Light (Techland)

### Repères

- **Dying Light** (janvier 2015, PC, PS4, Xbox One) : ville de Harran, Kyle Crane. 20 millions d'unités vendues en avril 2022.
- **Dying Light 2 Stay Human** (février 2022, après plusieurs reports depuis 2020) : ville de Villedor, Aiden Caldwell, factions. 5 millions d'unités le premier mois.
- **Dying Light: The Beast** (septembre 2025) : prévu comme second DLC de DL2, devenu jeu autonome après la fuite de son script en 2023. Plus court, plus linéaire, plus axé survie, selon Techland. Retour de Crane, vallée alpine de Castor Woods.

### Boucles

| Échelle | Dying Light | Dying Light 2 | The Beast |
|---|---|---|---|
| Minute | Courir sur les toits, frapper au corps-à-corps sous endurance, éviter la rue | Pareil, plus grappin et parapente | Pareil, plus armes à feu, jauge de rage, 4x4 |
| Session | Le jour : missions, largages, abris à sécuriser. La montre prévient du crépuscule : finir la mission ou rentrer. La nuit : sortir pour le bonus d'expérience, ou dormir à l'abri | La nuit vide les intérieurs (butin accessible) et remplit les rues ; minuteur d'immunité dans le noir | Nuits plus dures, chasse aux Chimères |
| Campagne | Trois arbres nourris par l'usage : points de force par le combat, d'agilité par le parkour, de survie par les missions. Plans d'armes. | Choix de factions qui ouvrent ou ferment des zones ; moulins à activer qui attirent survivants et marchands | Huit Chimères dont le sang débloque des capacités |

### Mécaniques clés

- **Parkour.** Le cœur du premier jeu : le système de mouvement naturel a remplacé l'escalade par prises, au prix d'une refonte des animations, de l'IA et du HUD (David Belle a conseillé l'équipe). DL2 annonce plus de 3 000 animations de parkour, un grappin et un parapente.
- **Jour et nuit.** Le jour, les infectés sont lents et faciles à éviter. La nuit, ils deviennent rapides, perçoivent mieux, grimpent et sautent. La lumière UV les ralentit. Explorer de nuit rapporte plus d'expérience ; mourir de jour coûte des points de survie, mourir de nuit non. Dormir dans un abri pour sauter la nuit fait perdre le bonus. La nuit dure quelques minutes.
- **Volatiles et poursuites.** Ils n'apparaissent que la nuit. Une poursuite démarre quand l'un d'eux vous a regardé assez longtemps ; d'après le wiki communautaire, elle a quatre paliers affichés à côté de la mini-carte, chacun ajoutant des poursuivants. Leurs cônes de vision sont visibles sur la carte. Pour s'en sortir : rejoindre un abri (ils ne franchissent pas les lampes UV du périmètre), casser la ligne de vue par des virages serrés et des changements de hauteur, attendre l'aube, braquer la lampe UV, lancer une fusée ou un pétard (ils suivent le bruit).
- **Mêlée et armes fabriquées.** Plus de cent armes, surtout de mêlée. Elles s'usent, se réparent un nombre limité de fois, se démontent. Fabriquer demande un plan et des ingrédients. Les armes à feu arrivent en seconde moitié, ne s'usent pas, sont rares et bruyantes.
- **Le bruit appelle les Virals.** D'après le wiki : trois à quatre tirs de pistolet ou de fusil d'affilée (deux à trois au fusil à pompe), l'explosion d'une bonbonne ou d'un baril, un toit fragile qui s'effondre suffisent à faire venir des Virals.
- **Immunité (DL2).** Dans le noir, un compte à rebours s'affiche ; à zéro, Aiden se transforme et la partie est perdue. Soleil et UV le remettent à zéro, les inhibiteurs allongent le maximum, des consommables le prolongent.
- **Rage (The Beast).** Une jauge se remplit quand Crane donne et prend des coups ; pleine, elle libère des attaques surpuissantes à mains nues et des lancers d'objets. Armes et véhicules s'usent.

### Infectés et IA

| Type | Rôle | Réponse attendue |
|---|---|---|
| Biter | Masse lente | Contourner, frapper |
| Viral | Rapide (à peu près la vitesse du joueur), appelé par le bruit | Ne pas tirer en rafale ; le tuer vite |
| Bomber | Explose au contact | À distance |
| Goon | Tank à arme lourde | Esquiver, frapper entre ses coups |
| Volatile | Chasseur de nuit | Fuir, UV, abri |
| Screamer (DL2) | Désoriente et alerte les autres | Le faire taire en premier |
| Volatile Tyrant (DL2) | Résiste aux UV, survit au soleil | Éviter |
| Ruche (DL2) | Cocons qui appellent des Virals, gardés par des Volatiles | Assaut préparé |
| Alpha Volatile (The Beast, difficulté Cauchemar) | Ignore la lampe UV, suit l'odeur, le bruit et la lampe ; revient après la poursuite avec ses blessures | Le tuer une fois pour la nuit |

Le détail le plus utile pour APO est le comportement de groupe des Virals, décrit par le wiki : seuls, ils attaquent sans retenue ; mêlés aux Biters, ils restent derrière, chargent, reculent ; à plusieurs, ils attaquent un par un depuis des directions différentes. Une règle simple qui donne l'impression d'une meute.

### Ce qui crée la tension

La nuit est facultative (une ou deux missions principales l'imposent) mais payée : le joueur choisit son risque. La montre qui sonne au crépuscule force un arbitrage. Le contraste compte : puissant le jour, proie la nuit. DL2 a dilué cette peur. Rock Paper Shotgun a trouvé la nuit routinière ; GamesRadar décrit un minuteur d'immunité qui déplace l'inquiétude des monstres vers les stocks, et rapporte que Techland a reconnu que DL2 avait perdu son horreur. The Beast répond en récompensant le risque : la rage.

### Critiques

- DL1 : histoire et personnages clichés, quêtes de livraison, fabrication et usure vues comme du remplissage, soucis techniques.
- DL2 : histoire, doublage, dialogues d'exposition ; nuit routinière ; immunité jugée comme une corvée sans tension (TechRaptor, qui propose qu'elle pèse sur la discrétion ou l'endurance). Le parkour, lui, a été salué.
- The Beast : grappin difficile à manier, missions en allers-retours, carte moins faite pour le parkour, histoire correcte sans plus. Combat jugé le meilleur de la série.

## 3. Dead Rising (Capcom)

### Repères

- **Dead Rising** (2006, Xbox 360, Keiji Inafune producteur) : Frank West, photojournaliste, enfermé dans le centre commercial de Willamette. 72 heures de jeu, environ 6 heures réelles. Jusqu'à 800 zombies à l'écran.
- **Dead Rising Deluxe Remaster** (septembre 2024, RE Engine, coproduit avec NeoBards).
- **Dead Rising 2** (2010, Blue Castle Games) : Chuck Greene à Fortune City. L'équipe visait plus de 6 000 zombies à l'écran (GDC 2009). 3,2 millions d'exemplaires vendus.
- **Dead Rising 3** (2013, Capcom Vancouver, lancement de la Xbox One) : ville ouverte de Los Perdidos, environ trois fois plus de zombies que le précédent, aucun chargement.

### Boucles

| Échelle | Ce qu'on fait |
|---|---|
| Minute | Traverser une foule lente avec ce qui traîne : ramasser, frapper, lancer, changer d'objet quand il casse |
| Session | L'horloge tourne. Otis appelle à la radio pour des missions facultatives (« scoops ») qui ont une heure de début et de fin ; on choisit entre l'enquête principale, un sauvetage, un psychopathe. On ramène les survivants à l'abri. On sauvegarde aux toilettes. |
| Campagne | Niveaux et compétences gardés quand on recommence. Une première partie complète est presque impossible : on échoue, on relance plus fort. Modes Overtime puis Infinity (survie sans horloge où il faut manger). |

### Mécaniques clés

- **Tout est une arme.** Plus de 250 objets, des meubles au matériel de sport. Les armes de mêlée cassent, les armes à feu sont jetées vides, les gros objets tombent quand on change de main.
- **Horloge et fenêtres.** Chaque mission facultative a sa fenêtre (10, 13 puis 14 scoops sur les trois jours). Manquée, elle est perdue avec son gain. Les affaires principales ratées mènent à d'autres fins.
- **Prestige (PP) et niveaux.** Tuer, photographier et sauver rapportent des PP ; chaque niveau augmente l'attaque, la vitesse, la portée de lancer, la santé ou l'inventaire.
- **Photo.** Les clichés sont notés par genre (horreur, gag, drame, brutalité…) et convertis en PP.
- **Psychopathes.** Boss humains rendus fous par l'épidémie ou qui en profitent, chacun avec son lieu et sa mise en scène.
- **Survivants.** À trouver, puis à escorter jusqu'à l'abri.
- **Armes combinées (DR2).** Dans les salles de maintenance, on assemble deux objets suivant des recettes (cartes combo). Utiliser une arme dont on a la carte double les PP gagnés : le jeu paie l'expérimentation.
- **Zombrex (DR2).** Une dose à donner chaque jour à la fille de Chuck entre 7 h et 8 h, sous peine de mauvaise fin. Au prêteur sur gages, chaque dose coûte 25 000 $ de plus que la précédente.
- **DR3.** Fabrication n'importe où, véhicules combinés, sauvegarde libre, pas de limite de temps par défaut (le mode Cauchemar la rétablit).
- **Deluxe Remaster.** Sauvegarde automatique à l'entrée de chaque zone, avance rapide du temps aux points de sauvegarde, survivants plus compétents (plus forts avec leur objet préféré), barre d'usure des armes, tir en marchant, pièces d'appareil photo à trouver.

### Infectés et IA de foule

Les zombies de Dead Rising sont presque tous identiques : la menace vient de la densité. Will Ooi, dans sa rétrospective pour Game Developer, résume : les zombies sont surtout des cibles pour les armes improvisées, la vraie menace vient des humains (psychopathes). Le jeu de foule vise la quantité et la variété perçue ; la conférence GDC 2014 de Capcom Vancouver portait sur ce sujet (variété des modèles, quelques zombies « vedettes », découpe des corps) sans augmenter la mémoire ni baisser la cadence.

### Ce qui crée la tension

L'horloge. Les zombies ralentissent, l'horloge non. Chaque détour pour un objet, un survivant ou une photo coûte des minutes qu'on ne récupère pas. L'échec fait partie de la boucle : on garde son niveau et on recommence mieux informé.

### Critiques

- DR1 : sauvegarde à emplacement unique (la fonctionnalité la plus redoutée selon Ooi), IA des survivants, appels radio qui interrompent l'action, texte illisible sur les téléviseurs SD, impossible de bouger en visant. Le Remaster corrige la sauvegarde, l'IA des survivants et le tir en marchant.
- DR2 : bugs, présentation inégale, multijoueur jugé cassé par certains tests.
- DR3 : histoire, direction artistique, remplissage, soucis techniques (version PC bloquée à 30 fps). GameSpot l'a trouvé plus accueillant que ses prédécesseurs.

## 4. State of Decay (Undead Labs)

### Repères

- **State of Decay** (juin 2013, Xbox Live Arcade puis PC, CryEngine 3, projet mené par Jeff Strain) : un million d'exemplaires en quatre mois. DLC Breakdown (paliers de difficulté croissants : trouver un camping-car pour passer au suivant avec six personnages au plus) et Lifeline (sièges de la base à intervalles).
- **State of Decay 2** (mai 2018, Unreal Engine 4) : Metacritic 66 à 69, mais plus de 10 millions de joueurs en 2021 (jeu disponible dans le Game Pass dès sa sortie). **Juggernaut Edition** (2020, gratuite pour les possesseurs) : nouvelle carte Providence Ridge, armes de mêlée lourdes, meilleure prise en main, refonte graphique.
- **State of Decay 3** : annoncé en 2020, premier gameplay montré en juin 2026, accès anticipé sur PC le 2 mars 2027, sortie complète en 2027 (Xbox, PC, PS5).

### Boucles

| Échelle | Ce qu'on fait |
|---|---|
| Minute | Fouiller un bâtiment sans bruit, surveiller l'endurance, tuer le Screamer avant qu'il ameute, fuir en voiture |
| Session | Une sortie : choisir un survivant (fatigue, blessures), une cible (la ressource qui manque, un sac de ressources à ramener), rentrer avant la nuit. La base consomme chaque jour. |
| Campagne | Agrandir la base (installations), poser des avant-postes, recruter, détruire les cœurs de peste (SoD2), promouvoir un chef qui débloque des quêtes et des améliorations |

### Mécaniques clés

- **Survivants à traits et mort définitive.** Environ 150 personnages dans le premier jeu, chacun avec des traits fixes (avantages ou défauts : se fatigue vite, apprend vite). On en contrôle un à la fois ; s'il meurt, on continue avec un autre. Dans SoD2, un défaut peut devenir un bonus quand le personnage gagne en statut.
- **Ressources et base.** Nourriture, médicaments, munitions, matériaux, carburant. Installations à places limitées : tour de guet, potager, cuisine, atelier, infirmerie, générateur. Plus de monde, plus de bouches à nourrir.
- **Bruit.** Les zombies suivent le bruit et sprintent presque aussi vite que le joueur. Fouiller un conteneur prend 10 à 15 s ; la fouille rapide divise ce temps par deux mais fait du bruit. Le générateur de la base attire aussi des attaques.
- **Réapparition.** Les zombies reviennent sans fin dans une zone tant qu'on n'y a pas posé d'avant-poste.
- **Maladie du sang (SoD2).** Les coups des zombies de peste remplissent une jauge ; pleine, un compte à rebours démarre jusqu'à la transformation. L'infirmerie le suspend (2 médicaments par jour) ; le remède demande 2 médicaments et 5 échantillons. Sinon : exil, ou euthanasie qui fait chuter le moral.
- **Cœurs de peste (SoD2).** Ils contaminent les bâtiments autour ; les détruire tue les zombies de peste proches mais peut faire venir des monstres plus forts.
- **Véhicules.** Chacun a sa conduite et sa vitesse, s'abîme sur les zombies et les obstacles, se répare à la base.
- **Simulation hors ligne (SoD1).** Le jeu simule la communauté en votre absence : une base saine rapporte, une base fragile se dégrade. L'effet s'atténue après 24 h.

### Infectés

| Type | Rôle | Réponse attendue |
|---|---|---|
| Zombie ordinaire | Masse, sprint court | Mêlée, discrétion |
| Screamer | Sans mains, n'attaque pas, ameute la zone | Le tuer en premier, à distance, dehors |
| Bloater | Libère un nuage toxique à la mort ou s'il éclate près de vous | Tirer de loin ; ne pas l'écraser en voiture (le gaz entre) |
| Feral | Rapide, renverse le personnage, prévient par un grognement puis un halètement | Esquiver le bond au bon moment, contre-attaquer |
| Juggernaut | Énorme, peu sensible aux voitures | L'éviter ; sinon explosifs, gros calibre, à plusieurs |
| Blindé (SWAT, militaire) | Armure qui absorbe les balles | Mêlée (silencieuse et économe) |
| Zombie de peste (SoD2) | Infecte | Échantillons, infirmerie |

State of Decay 3 annonce des zombies différenciés par leur état (très décomposés et lents, frais, blindés) et des monstres qui, selon les développeurs, changent la carte dès qu'ils entrent en jeu.

### Ce qui crée la tension

Perdre un personnage qu'on a fait progresser. Voir les stocks baisser. Payer le bruit qu'on fait. Quand ces trois pressions fonctionnent, chaque sortie compte. Quand elles se relâchent, le jeu devient une routine : c'est le reproche principal fait à SoD2.

### Critiques

- SoD2 (GameSpot, 5/10) : les jours passent trop lentement pour que l'entretien de la base pèse ; une communauté de six se défend seule ; beaucoup de systèmes peu exploités ; fouille et nettoyage répétitifs ; bugs (ennemis qui tombent du ciel, voitures projetées par la physique, compagnons qui disparaissent).
- SoD2 (PCWorld) : addictif malgré tout ; la fouille rapide qui fait apparaître des zombies dans une zone déjà nettoyée paraît injuste ; coopération où seul l'hôte gère la base.

### Ce qu'on sait de State of Decay 3

Monde ouvert avec cycle jour-nuit et météo ; jusqu'à trois colonies ; enclaves de survivants à recruter ; mêlée refaite avec coup rapide, coup puissant et esquive ; armes bricolées (machette dentelée, lame renforcée de fer à béton) ; presse à munitions et atelier d'explosifs ; coopération à quatre dans un monde partagé. Les « nids de peste » sont des zones de rencontre façon donjon, avec des « personas » qui changent d'une partie à l'autre et le meilleur butin du jeu.

## 5. Synthèse croisée

| Dimension | Dying Light | Dead Rising | State of Decay | The Last of Us | APO aujourd'hui |
|---|---|---|---|---|---|
| Ennemis à l'écran | Dizaines | Centaines | Dizaines | Moins de dix | Jusqu'à 100 |
| Structure | Monde ouvert, missions | Lieu clos ou ville, horloge | Monde ouvert, base | Linéaire écrit | Linéaire, en données |
| Arme normale | Mêlée | Objet ramassé | Mêlée | Arme à feu rare | Arme à feu |
| Coût du tir | Bruit (Virals) | Munitions | Bruit, munitions | Bruit, rareté | Aucun |
| Spéciaux | Rapide, kamikaze, tank, chasseur de nuit, hurleur | Presque aucun (boss humains) | Hurleur, gonflé, rapide, tank, blindé | Rapide, aveugle, tank | Aucun |
| Pression du temps | La nuit | L'horloge | La consommation quotidienne | Aucune | Portes à tenir |
| Mort | Perte de points | Relance avec son niveau | Le personnage est perdu, la communauté continue | Point de contrôle | Relance du niveau |
| Progression | Arbres par l'usage | Niveaux qui survivent à l'échec | Communauté, base | Établi | Déblocage des niveaux |

### Ce que les trois ont en commun

1. La horde est un milieu : elle est partout, revient, se traverse, se détourne.
2. Le tir coûte : bruit ou rareté. La mêlée est le régime normal.
3. Le temps pousse : la nuit, l'horloge ou les stocks.
4. Quatre ou cinq spéciaux suffisent, et on retrouve les mêmes emplois d'un jeu à l'autre : un qui ameute, un qui explose ou empoisonne, un rapide qui renverse, un tank.
5. Les objets s'usent et se fabriquent.
6. Un abri structure les sorties : maison sûre, salle de sécurité, base.
7. La progression survit à l'échec (Dead Rising) ou à la mort (State of Decay).

### Ce qui les sépare de TLOU

TLOU écrit chaque rencontre et mise sur la discrétion au cas par cas, avec peu d'ennemis et beaucoup d'animations. Les trois autres posent des règles et laissent la horde produire les situations ; ils se rejouent. Pour APO, la seconde approche convient mieux : la caméra haute affaiblit la discrétion (le joueur voit plus loin que ses ennemis), et la horde de 100 est l'atout propre du jeu.

### Ce que TLOU garde

L'ambiance et le lore, comme le dit Alec : ville reprise par la nature (déjà engagée avec D-26, D-27 et l'herbe de D-32), lumière grise, récit par le décor (notes, scènes figées), ton sérieux. Les systèmes de Dead Rising se prennent sans son humour : pas de déguisements ni de combinaisons absurdes. Pour des pillards qui se coordonnent (lot E de D-30), les conférences GDC de Naughty Dog restent la meilleure documentation disponible.

## 6. Transposition à APO

Contraintes : deux pouces (stick gauche, stick droit qui vise et tire, deux ou trois boutons), caméra haute qui voit à 12 ou 13 m devant, page web sur S23 (100 marcheurs à 60 fps, environ 3,5 ms de marge CPU, 6 ragdolls actifs, 70 débris), chaque niveau est un fichier de données lu par un directeur déclaratif, 17 clips d'animation (aucun coup de mêlée pour le héros), dev solo assisté par IA.

Effort : S, une demi-journée ; M, un à deux jours ; L, trois jours et plus (même échelle que l'analyse TLOU).

| # | Idée | Origine | Intérêt de jeu | Coût | Risque perf | Dépendances | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Le tir appelle la horde : au-delà de 3 ou 4 tirs rapprochés, ou sur une explosion, réveil dans un rayon et appel de 3 à 6 Coureurs depuis les bords de la zone | DL (Virals), SoD | Chaque rafale devient une décision ; la horde devient une conséquence | M | Faible : un champ de flux par source de bruit (BFS sur la grille 1 m, moins d'une milliseconde), 2 sources actives au plus | `wake()` existant, directeur | Importer |
| 2 | Leurres : pétard, bouteille, alarme de voiture, fusée | DL, SoD, TLOU | Détourner la horde, la jeter sur le camp des pillards (les zombies les attaquent déjà, D-28) | S | Faible | 1 | Importer |
| 3 | Coureur : infecté frais, animé avec les clips humains `jog` et `sprint` | DL (Viral), SoD3 (frais) | Casse la lenteur de la horde, oblige à se retourner ; comportement de meute des Virals (charge, recule, un par un) | S | Faible | 1 | Importer |
| 4 | Hurleur : zombie sans avant-bras qui ameute | SoD, DL2 | Cible prioritaire lisible en vue haute (silhouette sans bras) | S | Nul : bras retirés à l'apparition par le code de démembrement (D-31) | 1 | Importer |
| 5 | Gonflé : nuage toxique à la mort | SoD (Bloater), DL (Bomber) | Interdit de le tuer au contact ; crée une zone à éviter | S à M | Moyen : particules ; nuage peint au sol plus quelques particules | — | Adapter |
| 6 | Bondisseur : bond télégraphié (grognement), renverse le héros | SoD (Feral) | Donne un usage précis à la roulade : esquiver le bond | M | Faible : clip `knockback` existant | — | Adapter |
| 7 | Colosse : grand, lent, très résistant | SoD (Juggernaut), DL (Goon) | Donne une cible aux barils et au fusil à bout portant | M | Moyen : ragdoll plus lourd, un seul à la fois | Barils existants | Adapter |
| 8 | Blindé : casque et gilet, les balles de pistolet ricochent de face | SoD (SWAT, militaires) | Pousse vers la mêlée ou le fusil | S | Nul : teinte et accessoire | 9 | Importer |
| 9 | Mêlée : coup de crosse par défaut, armes de fortune qui s'usent (4 à 8 coups) | DL, DR, SoD | Économiser les balles, frapper sans bruit | M | Faible | Clips de frappe à extraire des bibliothèques Quaternius (à vérifier), sinon geste procédural sur le buste | Adapter : trois coups, pas d'arbre d'animations |
| 10 | Objets du décor ramassables et lançables (parpaing, bonbonne, extincteur, planche) | DR | « Tout est une arme » à l'échelle d'un téléphone | M | Faible : corps Rapier déjà en place, plafond de 70 débris | 9 | Adapter : 8 archétypes, pas 250 |
| 11 | Armes combinées à l'établi (batte à clous, Molotov, bombe à clous, lance artisanale) | DR2, DL, SoD3 | Plaisir d'expérimenter ; recettes trouvées dans les niveaux | M | Nul | 9, 10, 12 | Adapter : 4 à 6 recettes plausibles |
| 12 | Abri à sécuriser par zone : nettoyer, baisser un rideau de fer sous pression ; devient point de reprise, établi, stock | DL (maisons sûres), DR, SoD | Sessions courtes sur téléphone ; mini-objectif tendu | M | Nul | Portes du directeur, reprise du directeur à un événement | Importer |
| 13 | Objectifs facultatifs à fenêtre : un survivant appelle (90 s), une caisse larguée (le bruit de l'atterrissage attire la horde) | DR (scoops), DL (largages) | Arbitrage temps contre risque ; rejouabilité | S à M | Nul | Directeur (conditions `after`, `zone`), 1 | Importer |
| 14 | Fouille lente ou rapide et bruyante : maintenir pour fouiller en silence, relâcher tôt fait du bruit | SoD | Arbitrage simple au pouce | S | Nul | 1, conteneurs du décor | Importer |
| 15 | Pression de fond : réapparitions tant qu'une zone n'est pas tenue, plafonnées | SoD, DR | Ne pas camper, avancer | M | Faible si le plafond de 100 est respecté | 1, 12 | Adapter |
| 16 | Nid à détruire qui alimente les réapparitions d'une zone | SoD2 (cœurs), SoD3 (nids) | Objectif d'arène actif plutôt que « tenir 40 s » | M | Faible | 15 | Adapter |
| 17 | Survivants sauvés qui partent seuls vers l'évacuation après 30 s tenues | DR | Sauvetage sans escorte | M | Faible : champ de flux vers la sortie | 13 | Adapter (l'escorte longue est écartée) |
| 18 | Camp entre les niveaux : survivants sauvés avec un ou deux traits, trois ressources (munitions, soins, matériaux), on choisit qui part ; s'il meurt, il est perdu | SoD | Enjeu de la mort, attachement, rejouabilité de la campagne | L | Nul : écran HTML | 12, 13, 17 | Adapter |
| 19 | Progression par l'usage : points de tir, de mêlée, de survie, gardés après un échec | DL, DR | Récompense le style de jeu, adoucit l'échec | M | Nul | Campagne (localStorage) | Adapter |
| 20 | Nuit qui tombe pendant le niveau : Chasseurs, poursuite à paliers, cônes de vision peints au sol, fusée comme refuge | DL | Pic de tension, risque choisi si la nuit est payée (butin, points) | L | Moyen : ambiance qui glisse sans lumière ajoutée, méthode du niveau 2 | 1, 3 ; lisibilité (no-go D-21) | Adapter, plus tard |
| 21 | Jauge d'adrénaline : se remplit en frappant et en encaissant, 6 s de puissance | The Beast | Soupape face à 100 zombies | M | Moyen : morts en rafale, budget de 6 ragdolls | 9 | Adapter, optionnel |
| 22 | Morsure à jauge et compte à rebours | SoD2, DL2 | Un coup reçu a des suites | M | Nul | 18 | Reporter : l'immunité de DL2 a été jugée comme une corvée ; n'a de sens qu'avec le camp |
| 23 | Chef de bande : boss humain par niveau, avec son lieu | DR (psychopathes) | Pic de mise en scène | M à L | Faible | Lot E de D-30 | Adapter, après les humains coordonnés |
| 24 | Véhicule conduit | SoD, DR3, The Beast | Faucher la horde | L | Élevé : vitesse contre décor en tranches, collisions avec 100 corps, budget de ragdolls | — | Écarter pour l'instant ; une poussée scriptée (benne, fourgon à pousser) reste possible |
| 25 | Parkour vertical libre, grappin, parapente | DL | — | L | — | — | Écarter |
| 26 | Photo à points | DR | — | S | — | — | Écarter |
| 27 | Horloge globale de campagne, sauvegarde unique | DR | — | — | — | — | Écarter |
| 28 | Coopération, mode « Be the Zombie » | DL, DR, SoD | — | L | — | Réseau | Écarter |
| 29 | Simulation de la base hors ligne | SoD1 | — | M | — | 18 | Écarter |
| 30 | Monde ouvert | Les trois | — | — | — | — | Écarter ; arènes à embranchements dans les niveaux linéaires |

### Ce qui est écarté, et pourquoi

- **Parkour vertical, grappin, parapente.** En caméra haute, la hauteur se lit mal et le pouce gauche ne peut pas gérer saut, prise et direction. La grille de navigation est en 2D et les personnages ne touchent pas le terrain physique. La hauteur reste un lieu qu'on atteint par des marches (quai, plateau de la halle).
- **Véhicule conduit.** Le fun est réel, mais le coût touche tout : contrôle, collisions avec la horde, morts en série qui dépassent le budget de ragdolls, niveaux de 450 m traversés en quelques secondes. À revoir si un niveau large est un jour prévu.
- **Photo à points.** Gadget qui casse l'action au pouce et tire le ton vers la comédie.
- **Horloge globale et sauvegarde unique.** Le Remaster de 2024 a ajouté sauvegarde automatique et avance rapide : Capcom lui-même a reculé. Sur téléphone, les sessions sont courtes. On garde des fenêtres locales (idée 13).
- **Coopération, mode asymétrique.** Hors de portée d'une page web en dev solo.
- **Simulation hors ligne.** Punit l'absence, peu lisible, sans intérêt sans base riche.
- **Escorte longue.** C'est le point le plus critiqué de Dead Rising. Un survivant qui part seul après un temps tenu garde l'enjeu sans l'IA d'escorte.
- **Monde ouvert.** Les niveaux en données et le directeur sont un acquis (D-18). On importe les systèmes, pas la carte.

## 7. Lots proposés

| Lot | Contenu (idées du tableau) | Durée | Recoupe D-30 |
|---|---|---|---|
| 1. La horde répond | Le tir appelle (1), leurres (2), Coureur (3), Hurleur (4) ; un leurre peut jeter la horde sur les pillards | 3 à 4 j | Reprend A (bruit, objets lançables, alarmes). Le mode écoute et les pauses de poursuite deviennent facultatifs : la discrétion n'est plus le but |
| 2. Tout est une arme | Mêlée et armes de fortune (9), objets du décor (10), Blindé (8) ; adrénaline (21) en option | 3 à 4 j | Remplace D, élargi aux objets du décor |
| 3. Les spéciaux | Gonflé (5), Bondisseur (6), Colosse (7) | 3 j | Remplace B : Coureur passé au lot 1, Boursouflé devenu Gonflé ; Claqueur et Rôdeur reportés (ils servent la discrétion) |
| 4. Abris et fenêtres | Abri à sécuriser (12), objectifs à fenêtre (13), fouille (14), établi et recettes (11), pression de fond et nid (15, 16) | 4 à 5 j | Reprend la partie « dans le niveau » de C (fouille, fabrication, établi) |
| 5. Le camp | Survivants sauvés (17), camp entre les niveaux (18), progression par l'usage (19) ; morsure (22) en option | 4 à 5 j | Reprend la partie « entre les niveaux » de C (rareté, amélioration) |
| 6. La nuit tombe | Nuit en cours de niveau, Chasseurs, poursuite à paliers, cônes au sol, fusée (20) | 4 j et plus | Nouveau |

Le lot E de D-30 (pillards coordonnés : rôles, contournement, partage de position) reste valable tel quel, avec TLOU comme référence. Il se place après le lot 4, et le chef de bande (23) s'y ajoute. Le lot 1 lui donne déjà une nouvelle vie : des pillards qui se battent contre une horde qu'on leur a envoyée.

### Lot recommandé en premier : 1, « La horde répond »

- **Il est commun aux trois références.** Virals appelés par les tirs dans Dying Light, bruit qui attire et Screamer dans State of Decay. Le bruit survit au changement de référence ; il change de rôle : il sert à gérer la horde, plus à se cacher.
- **Il exploite l'atout propre d'APO.** 100 zombies à 60 fps et des zombies qui attaquent les pillards : le leurre transforme ces deux acquis en tactique.
- **Il coûte peu en rendu.** Aucun maillage lourd, aucune lumière : des événements, un champ de flux par source, deux types d'infectés qui réutilisent l'existant (clips humains pour le Coureur, démembrement pour le Hurleur).
- **Il conditionne la suite.** Le Hurleur et le Coureur n'existent que par le bruit ; les fenêtres du lot 4 (caisse larguée, survivant qui crie) et la nuit du lot 6 s'appuient dessus.
- **Il se teste sur le niveau 3 tel qu'il est,** sans nouveau niveau.

Alternative si Alec veut d'abord une sensation nouvelle en main : le lot 2, plus visible dès la première minute, mais plus risqué (animations de frappe à trouver).

## 8. Risques

- **Lisibilité en vue haute.** Sur 411 px de large, un spécial doit se reconnaître à sa silhouette (taille, bras absents, ventre, posture) ; la couleur seule ne suffit pas. Un signal sonore distinct par type (grognement du Bondisseur, cri du Hurleur) aide autant que l'image.
- **Équilibre du bruit.** APO reste un shooter : si trois tirs déclenchent une vague, le joueur arrête de tirer et le jeu perd sa nature. Seuil généreux, appels plafonnés (3 à 6 Coureurs), délai de grâce entre deux appels, tout réglé sur S23.
- **Performance.** Champs de flux multiples à plafonner ; nuage du Gonflé à garder sous le budget de particules ; Colosse et adrénaline qui consomment le budget de ragdolls (repli sur l'animation de mort déjà prévu). Mesurer au banc `?bench=1` après chaque lot.
- **Animations.** `anims.glb` n'a aucun clip de frappe pour le héros ; le lot 2 dépend d'un extrait des bibliothèques Quaternius ou d'un geste procédural.
- **Portée en dev solo.** Pour les lots 5 et 6, le risque est surtout dans la conception et l'équilibrage. SoD2 montre le piège : des systèmes de gestion trop lâches deviennent une routine. Le camp doit rester petit (trois ressources, six traits) et peser sur chaque niveau.
- **Ton.** Les systèmes de Dead Rising viennent avec un humour qui jure avec l'ambiance TLOU. On en garde les règles ; le ton reste celui de TLOU.

## Sources

- Dying Light, Wikipédia : https://en.wikipedia.org/wiki/Dying_Light
- Dying Light 2 Stay Human, Wikipédia : https://en.wikipedia.org/wiki/Dying_Light_2_Stay_Human
- Dying Light: The Beast, Wikipédia : https://en.wikipedia.org/wiki/Dying_Light:_The_Beast
- Volatile, Dying Light Wiki (Fandom) : https://dyinglight.fandom.com/wiki/Volatile
- Viral, Dying Light Wiki (wiki.gg) : https://dyinglight.wiki.gg/wiki/Viral
- « Dying Light Volatiles: What Hunts You After Dark and How to Escape », SegmentNext : https://segmentnext.com/dying-light/volatiles
- « Dying Light – Survive the Night, Get More XP », Prima Games : https://primagames.com/games/dying-light/tips/dying-light-survive-night-get-more-xp
- « Ten years later, Dying Light's night-time psychological warfare… », GamesRadar : https://gamesradar.com/games/horror/ten-years-later-dying-lights-night-time-psychological-warfare-is-still-one-of-the-strongest-hooks-in-horror-gaming-history
- « I'm replaying Dying Light 2 to prepare for The Beast… », GamesRadar : https://www.gamesradar.com/games/survival-horror/im-replaying-dying-light-2-to-prepare-for-the-beast-and-i-finally-get-why-it-isnt-scary-it-tried-to-fix-something-that-wasnt-broken
- « How Dying Light 2's day/night system completely transforms the city », PC Gamer : https://www.pcgamer.com/how-dying-light-2s-daynight-system-completely-transforms-the-city/
- « Bad Timing: Dying Light 2 Immunity Is Pointless », TechRaptor : https://techraptor.net/gaming/features/bad-timing-dying-light-2-immunity-is-pointless
- « Dying Light: The Beast review », GamesRadar : https://www.gamesradar.com/games/survival-horror/dying-light-the-beast-review
- « Dying Light: The Beast review: a deadly return to form », Game Informer : https://www.gameinformer.com/review/dying-light-the-beast/a-deadly-return-to-form
- Dead Rising, Wikipédia : https://en.wikipedia.org/wiki/Dead_Rising_(video_game)
- Dead Rising Deluxe Remaster, Wikipédia : https://en.wikipedia.org/wiki/Dead_Rising_Deluxe_Remaster
- « Dead Rising Deluxe Remaster: Improvements to Zombie Paradise », Xbox Wire : https://news.xbox.com/en-us/2024/09/19/dead-rising-deluxe-remaster-changes-improvements/
- « Dead Rising Remaster fixes all the worst parts of the original », PCGamesN : https://www.pcgamesn.com/dead-rising/remaster-improvements
- Scoop, Dead Rising Wiki (Fandom) : https://deadrising.fandom.com/wiki/Scoop
- « In Memoriam: A Dead Rising Retrospective, part 1 », Will Ooi, Game Developer : https://gamedeveloper.com/game-platforms/in-memoriam-a-dead-rising-retrospective-part-1
- Dead Rising 2, Wikipédia : https://en.wikipedia.org/wiki/Dead_Rising_2
- « Dead Rising 2 Combo Card Weapon Guide », GamesRadar : https://gamesradar.com/dead-rising-2-combo-card-weapon-guide
- « Zombrex », guide Dead Rising 2, Prima Games : https://primagames.com/eguides/dead-rising-2-eguide/gameplay/brain-food/zombrex
- « GDC09: Dead Rising 2 will have most rendered characters ever », Engadget : https://www.engadget.com/2009/03/28/gdc09-dead-rising-2-will-have-most-rendered-characters-ever/
- Dead Rising 3, Wikipédia : https://en.wikipedia.org/wiki/Dead_Rising_3
- « Immense Zombie Horde Variety and Slicing », Burke Revet et Jon Riva, GDC 2014 : https://gdcvault.com/play/1020414/Immense-Zombie-Horde-Variety-and
- State of Decay, Wikipédia : https://en.wikipedia.org/wiki/State_of_Decay_(video_game)
- State of Decay 2, Wikipédia : https://en.wikipedia.org/wiki/State_of_Decay_2
- « State of Decay real-time simulation », SuperCheats : https://www.supercheats.com/state-of-decay/walkthrough/real-time-simulation
- « State of Decay: Year-One Survival Edition Zombie Guide », Prima Games : https://primagames.com/games/state-decay/tips/state-decay-year-one-survival-edition-zombie-guide
- « State of Decay 2: Zombie types and best ways of fighting them », Gamepressure : https://www.gamepressure.com/state-of-decay-2/zombie-types-and-ways-of-fight/zbae4a
- Blood Plague, State of Decay Wiki (Fandom) : https://stateofdecay.fandom.com/wiki/Blood_Plague
- « State of Decay 2 review: The Limping Dead », GameSpot : https://www.gamespot.com/reviews/state-of-decay-2-review-the-limping-dead/1900-6416913/
- « State of Decay 2 review », PCWorld : https://www.pcworld.com/article/3273605/state-of-decay-2-review.html
- « State of Decay 2 is receiving a big overhaul in time for its Steam release », PC Gamer : https://pcgamer.com/state-of-decay-2-is-receiving-a-big-overhaul-in-time-for-its-steam-release
- « State of Decay 3: Answering the Biggest Questions After the First Gameplay Reveal », Xbox Wire : https://news.xbox.com/en-us/2026/06/07/state-of-decay-3-first-gameplay-reveal-xbox-games-showcase-2026/
- « State of Decay 3 launches in Early Access for PC on March 2, 2027 », Gematsu : https://gematsu.com/2026/12/state-of-decay-3-launches-in-early-access-for-pc-on-march-2-2027
- « 6 years on, Xbox's open world survival game State of Decay 3 is set for release in 2027 », GamesRadar : https://www.gamesradar.com/games/survival/6-years-on-xboxs-open-world-survival-game-state-of-decay-3-is-set-for-release-in-2027/
