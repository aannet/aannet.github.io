# APO — Feuille de route

## M0 — Socle ✅ (v0.1.0)

- [x] Three.js + Rapier, simulation à pas fixe 60 Hz, rendu interpolé
- [x] Caméra haute plongeante derrière le héros (paysage et portrait)
- [x] Twin-stick tactile, clavier/souris, manette
- [x] Héros animé (locomotion + visée superposées), character controller Rapier
- [x] HUD fps, temps physique, nombre de corps ; version semver visible
- [x] Qualité auto (ombres, pixel ratio)
- [ ] Stress test de 80 corps dynamiques mesuré sur le S23 (à faire sur l'appareil)

## M1 — Proto mécanique (v0.1.x)

- [x] v0.1.1 : tir sur les barils (assistance de visée basse), tir depuis le couvert (son propre couvert ne bloque plus), ligne de visée = trajectoire réelle

- [x] Couverture contextuelle, déplacement latéral, tête sortie pour tirer
- [x] Tir par raycast, assistance de visée, recharge
- [x] Marcheurs (champ de flux) et pillards armés (cycle caché / tir)
- [x] Couverts pré-fracturés qui éclatent en débris physiques
- [x] Barils explosifs, réaction en chaîne, ragdoll limité aux morts par explosion
- [x] Munitions et soins à ramasser, mort et relance, écran de fin
- [ ] Réglage fin de la caméra sur S23 (pitch, distance, avance en visée)
- [ ] Équilibrage : dégâts pillards, cadence, munitions disponibles
- [x] v0.2.0 : retour haptique (tir, dégâts, explosions, couvert)
- [x] v0.2.0 : horde doublée (E1 16 marcheurs, E2 12 marcheurs), 2 caisses de munitions en plus

## M2 — Vertical slice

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
- [ ] Optimisations suivantes : patchs d'allocation Rapier (figer la version), uploads partiels, LOD zombies, murs PSX en DataArrayTexture, ombres statiques bakées (prérequis nuit)
- [x] v0.12.0 : migration multi-niveaux (étapes 1 à 4, 7 et 8 de `docs/revue-architecture-v0.10.2.md`) : code mort retiré, directeur de script, chargeur générique, niveaux en modules, minuteurs en temps de jeu, nuit par lumière peinte, campagne avec progression ; niveau 2 « Les Halles, de nuit »
- [x] v0.13.0 : fin de la migration : étape 5 (noise.js, canvas.js, shader.js communs à coverTex, proctex, decals, terrain, psxkit, assets), étape 6 (décor du niveau 1 en données, registre de structures, empreintes à la place de FURNITURE, ombres de contact automatiques), étape 9 (registre des couverts, tuile jute des sacs de sable rétablie), cales de test retirées (tests pilotés par le directeur, `game.hasNext` déduit de `game.levels`)
- [x] v0.13.3 : maquette de direction artistique crépuscule (v0.13.1, v0.13.2) retirée après no-go, journal produit et projet (`JOURNAL.md`), `CLAUDE.md`
- [x] v0.13.4 : essai d'assets photo CC0 Poly Haven (`?tex=photo&tree=fir`) : asphalte et herbe photo, sapins allégés et instanciés
- [x] v0.14.0 : assets photo CC0 par défaut (go D-22), buissons en cartes de rameaux, UV du sapin corrigés
- [x] v0.15.0 : trottoirs en dalles photo, béton photo (sol et décor), façades en brique photo
- [x] v0.16.0 : enduit, tôle rouillée et rez-de-chaussée en pierre de taille en photo
- [ ] Toits en photo (gravier) si besoin ; version simplifiée des sapins lointains
- [x] v0.17.0 : banc de horde sur l'appareil (`?bench=1`)
- [ ] Optimisations de foule selon les mesures du banc : pool de zombies, zombies sans contrôleur physique, zombies lointains instanciés à animation précalculée (VAT), résolution dynamique
- [x] v0.18.0 : niveau 3 « La Traversée » (450 m, cinq zones, hordes), pipeline d'assets Poly Haven, props photo instanciés, couche de reprise par la nature, apparitions étalées
- [x] v0.19.0 : les zombies attaquent aussi les pillards, butin des humains tués, escalier monumental et plateau de la halle, façades en retrait
- [x] v0.19.1 : ombres gardées en qualité automatique (palier auto, hystérésis), halle au toit troué (taches de soleil), plantes posées sur la surface réelle, variantes « feuille isolée » écartées
- [x] v0.23.0 : lot 1 « La horde répond » (bruit et jauge, appel de Coureurs, pétards leurres, Hurleurs)
- [x] v0.24.0 : lot 2 « Tout est une arme » (mêlée, armes de fortune, objets à lancer, Blindé) ; Hurleur plus grand, moins de Coureurs
- [x] v0.24.1 : T1 des revues (bugs, tests dans le dépôt, code mort, patchs Rapier, ombres des personnages hors champ)
- [x] v0.25.0 : T2 (séparation des zombies en JS, réserve de personnages, yeux fondus, registres, décor PSX et cadavres cullés)
- [ ] Reste des revues : LOD zombie et proxy d'ombre (C2), herbe fusionnée par tranche (C4), shader du terrain (G6), démembrement précalculé (G7), feintes à valider sur S23
- [x] v0.27.1 : version affichée sur l'accueil, `docs/systeme-tir-joueur.md`
- [x] v0.27.0 : pause (bouton, Échap, Start, arrière-plan) et difficulté facile / moyen / difficile
- [x] v0.26.0 : lot 3 « Les spéciaux » (Gonflé, Bondisseur, Colosse)
- [ ] Mécanique du bruit d'Alec (`docs/mecanique-bruit.md`, D-38 proposée)
- [ ] Lots 4 à 6 de D-33
- [x] v0.22.0 : bibliothèque des textures et modèles depuis l'accueil (utilisés / non utilisés, aperçu 3D) ; analyse Dying Light, Dead Rising, State of Decay
- [x] v0.21.1 : prairies dans les endroits dégagés (parking, barrage, parvis), teinte vert frais ou paille par plages
- [x] v0.21.0 : herbe repoussée par touffes (brins Poly Haven verts et secs + tache d'herbe au sol), `?grass=0`
- [x] v0.20.0 : démembrement aux articulations (tête, avant-bras, jambes) selon l'arme et le point d'impact, membres physiques, moignons, sang
- [ ] Niveau 3, passe 2 : gare et halle plus détaillées, lierre sur les façades, décalques de coulures (ambientCG), équilibrage des hordes sur S23
- [ ] Suite de la revue (`docs/revue-level-design-v0.5.1.md`) : munitions moins abondantes, bâtiments plus profonds (îlots), camp des pillards sur le quai
- [ ] Barrières routières PSX (pack « PSX style barriers » du même auteur) si fourni
- [ ] Glissade au sol avec les clips Slide de UAL2 à la place de la roulade
- [ ] Autres ambiances : nuit éclairée (lampadaires, lampe torche), crépuscule

- [ ] Niveau linéaire complet de 5 à 10 min (le niveau 1 en fait environ 4)
- [ ] Coureur, brute (détruit les couverts), cracheur, zombie explosif
- [x] Passage d'un couvert à l'autre (glissade) — v0.2.0, devenue roulade libre en v0.2.1 (collage au couvert seulement si on finit contre lui)
- [ ] Masquage des objets entre caméra et héros
- [ ] Sons échantillonnés à la place du procédural

## M3 — Campagne courte

- [ ] 3 niveaux et un boss
- [ ] Sauvegarde de progression
