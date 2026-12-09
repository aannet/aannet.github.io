# APO, niveau 1 « La côte Marceau » : revue level design

Build revu : `game.js` 0.5.1 servi en local, 53 captures (jeu, aérien, plongée, rasant) + sondage programmatique de la scène (bas de boîte englobante de chaque instance PSX et de chaque couvert comparé à `terrain.heightAt()`). Captures faites en SwiftShader : la qualité auto coupe les ombres à 10 fps, je les ai réactivées à la main pour être au plus près du rendu S23.

## 1. Verdict

1. Le squelette est bon : un couloir lisible (côte, carrefour, rampe, fosse, quai), deux rencontres qui ont chacune une idée (horde qui descend, pince pillards devant / renforts derrière).
2. Ce qui fait « pas réaliste » tient surtout à trois choses : des objets mal posés en plein champ de la caméra (épaves de la côte, bennes, arbres, clôtures), deux langages visuels qui se battent (aplats Lambert contre PSX texturé), un sol et un éclairage sans contact ni salissure.
3. Les voitures ne manquent pas de texels : le « pixelisé » vient de liserés en escalier déjà présents dans les textures sources. Les murs et clôtures PSX, eux, sont réellement filtrés en NEAREST.
4. E2 se joue en partie hors écran : les pillards tirent à 17 m, la caméra montre environ 12,6 m devant le héros. Le quai est inaccessible, donc aucun flanc possible.
5. La fin de niveau est une tranchée de béton plantée dans une pelouse vide : pas de destination, pas de dernier temps fort.

## 2. Objets mal positionnés (triés par gravité)

Gravité 1 = visible en jeu et casse la crédibilité. Gravité 3 = visible seulement hors caméra de jeu ou de biais.

| G | Où (x, z) | Quoi (code) | Problème | Correction |
|---|---|---|---|---|
| 1 | (−3.8, 19), (3.9, 23.6), (−3.5, 31.2), (3.7, 37.2) | 4 épaves de la côte, `psx.carStatic()` appelé depuis `level.js` (boucle « épaves garées le long de la côte ») | Bug de convention dans `psxkit.js` `carStatic()` : `grp.rotation.set(roll, rotY + π/2, pitch, 'YXZ')`. Le modèle a sa longueur sur Z, donc la rotation Z (passée comme `pitch`) fait **rouler** la voiture autour de sa longueur, et la rotation X (passée comme `roll`) la fait tanguer. Résultat : voitures horizontales et penchées de côté sur une pente de ~17°, extrémité aval en l'air (0,3 à 0,5 m), extrémité amont enfoncée dans l'asphalte. Mesure : épave (3.9, 23.6), bas à 0,94 m pour un sol qui descend à 0,56 m sous la carrosserie. Captures f03, f04, f10, f11, r02. | `grp.rotation.set(pitch, rotY + Math.PI / 2, roll, 'YXZ')` (avec `pitch = -slope`, le bout +Z monte : c'est le bon signe pour des voitures nez vers +Z). Vérifier ensuite les épaves du cul-de-sac et de la transversale, dont le `roll` deviendra un tangage (valeurs petites, sans risque). Option : poser `y` sur la moyenne du sol aux deux essieux plutôt qu'au centre. |
| 1 | (9.4, 33) | `dumpster(b, 9.4, gAt(9.4,33), 33, π/2, 0x5a4636)` | La benne flotte au-dessus de l'herbe (sol en pente + bruit `vnoise` de la bande enherbée, posée sur la hauteur du centre seulement) et un tronc d'arbre la traverse. Capture g02. | Poser sur le **minimum** du sol aux 4 coins moins 5 cm. Exclure les arbres à moins de 1,5 m des bennes, bancs et sacs (liste d'occupation dans la boucle « mobilier, végétation »), ou déplacer la benne à z = 35. |
| 1 | (−9.2, 5) | `dumpster(-9.2, …, 5)` + arbre de la boucle `tree()` + `wood_broken` en (−8.6, 4.5) | Un tronc traverse le couvercle de la benne. La planche cassée `wood_broken` (rotY 0.6) part de (−8.6, 4.5) vers (−10.3, 5.6) : elle traverse la benne, la palissade picket (x −9.8) et entre de 0,3 m dans la façade (x −10). Capture g01. | Même filtre d'occupation pour les arbres. `wood_broken` à (−7.6, 3.2), rotY −0.3, à plat le long du trottoir. |
| 1 | façades côte, x = ±10, z −16 → 42 | `building()` appelé sans `shop` (défaut `true`), `y0 = min(sol) − 0.4` | Bâtiments de 7 à 13 m de large posés à plat sur une pente qui monte jusqu'à 4 m sur leur longueur : vitrines (y0 + 1,25) et enseignes (y0 + 2,75) enterrées côté amont, une enseigne affleure au pied du muret (g02). | Découper la côte en bâtiments de 4 à 6 m, chacun avec son `y0` pris au centre de la façade, et `shop: false` quand la pente sur la largeur dépasse 0,8 m. Le soubassement aveugle cache le reste. |
| 2 | x = ±9.8 (z −9 → 15.5) et x = ±9.9 (z 16.5 → 41.5) | `run(['picket'])`, `run(['brick_wall','brick_overhang'])` | Palissades de jardin et murets à 5–10 cm des façades (x0 = ±10, épaisseur 0,3 m pour la brique : interpénétration de 5 cm). Clôture de jardin sans jardin, posée devant des vitrines de magasin. Captures r11, f09, r03, g01. | Reculer les façades à x = ±12 (jardinets de 2 m réels, bandes enherbées entre trottoir et clôture) ou supprimer les clôtures devant les immeubles à commerce. |
| 2 | x = ±14.35, z 59.5 → 118 | `run(['plk_closed','plk_full','plk_patched'], …, y: TOP)` | Palissade de 2,5 m collée aux immeubles du parking (façade x = ±14.5, vitrines à ±14.36) : elle recouvre les rez-de-chaussée commerçants, les enseignes (sommet palissade 7,5, enseigne 7,45) et z-fight avec les vitrines. Captures f01, f06, r04, r08. | Supprimer ce `run` ou reculer les immeubles (`x0: 16`) pour laisser un trottoir de 1,5 m devant la palissade. |
| 2 | x = ±13.7, z 61 → 115 | `tree(b, s*13.7, TOP, …, 0.85)` | Trottoir de 2 m entre palissade et parapet : les couronnes (rayon jusqu'à ~1,4 m) entrent dans la palissade et la façade. Capture f06. | x = ±13.2 et échelle 0.7, ou remplacer par des fosses d'arbre en pied de façade un arbre sur deux. |
| 2 | x = ±8.6 à 9.4 (côte) | arbres + `bush(xx + s*0.6)` + auvents de `building()` | Buissons jusqu'à x = ±10 (dans muret et façade), auvents (débord 0,7 + demi-largeur 0,6) qui traversent les couronnes. Captures r11, r03. | Arbres à x = ±8.3 max, buissons à `xx - s*0.3`, auvents seulement si aucun arbre à moins de 2 m. |
| 2 | (±14.6, 48.4) | `psx.carStatic(root, 'car4' / 'car7', s*14.6, …, rotY: s*0.75)` | Boîte englobante jusqu'à |x| = 17,2 : le van et la berline traversent la clôture grillagée posée à |x| ≈ 16.4. Captures f05, r07. | x = ±13.6 ou rotY ±0.45. |
| 2 | (−10.8, 95.6) → (−12.6, 93.3) | `put('plk_slab', -10.8, 95.6, {rotY: -0.9})` | La dalle debout de 0,8 m traverse la position du pillard (−10, 95.2) et finit dans le mur de soutènement. Capture g03. | La coucher contre le mur ouest : (−11.6, 97.5), rotY π/2. |
| 2 | façades côte (vue de jeu) | `building()` + `paint()` | Ce n'est pas un placement, mais c'est la même famille de défaut : `paint()` module la teinte par `(y monde % 3) * 0.05`, donc des bandes arbitraires et aucun assombrissement en pied de mur. | Voir action 6. |
| 3 | x = ±12.95, y = 5.95 (z 67 → 100) et x = ±5.95 (z 58 → 67) | `run(['metal_fence'], s*12.95, …, {y: TOP + 0.95})`, idem `metal_fence_1` | Grillages décalés de 0,35 m du parapet (parapet x ±12.0 → ±12.6 et ±5.0 → ±5.6) : ils flottent 0,68 m au-dessus du trottoir (5,15) et 0,82 m au-dessus de l'herbe (5,0). De face on croit qu'ils sont sur le parapet, de biais le vide se voit. Captures f01, f02, f08. | x = ±12.3 et ±5.3, y = TOP + 1.03 (dessus du chaperon du parapet). |
| 3 | (−11.3, 98.5) | `dumpster(b, -11.3, dTop, 98.5, 0)` | Benne de 1,9 m de long : x de −12.25 à −10.35, soit 0,25 m dans le mur (face intérieure à −12.0). | x = −10.9. |
| 3 | x = ±12.0, z 69.4 → 91 | butées de parking `b.box(s*12.0, …, 0.2, …)` | Moitié des butées dans le mur. | x = ±11.7. |
| 3 | (6.6, 61) → (5.07, 62.3) | `put('dry_wall', 6.6, 61, {rotY: 0.7})` | L'extrémité finit sur le parapet de la rampe, sous le grillage. | (8.2, 61.5). |
| 3 | murets de la côte | `run(... tiltZ: slope)` | Les segments de brique sont **inclinés** avec la pente (arêtes verticales penchées jusqu'à ~17°). Un muret réel suit la pente par redans horizontaux. Captures f03, f09. | `tiltZ: 0`, `y = min(ya, yb) - 0.1` par segment, segments de 2 m (`brick_wall_small`) pour garder des redans courts. |
| 3 | cul-de-sac z −7 → −10 | 2 épaves, palissade, collider | Jamais à l'écran en jeu : la caméra voit de z_héros − 2,5 à z_héros + 12,6 (mesuré par projection), le départ est en z = 2. | Voir section 4 (départ). |

Vérifié et correct : couverts destructibles (bas à ±3 cm du sol), ramassables, lampadaires et feux (sur trottoir), palissades du cul-de-sac et pickets (écart < 0,1 m), voitures garées du parking (aucune dans un mur).

## 3. Réalisme visuel

### Ce que la caméra montre vraiment
Avec l'offset (0, 8.6, −7) et un fov de 46°, le cadre paysage couvre environ 35 m de large en haut et 15 m de profondeur. **Le sol occupe environ 70 % de l'image**, les façades n'apparaissent qu'en bandes sur les bords, surtout les toits. Le budget de réalisme doit aller dans cet ordre : sol et pieds de mur, couverts et voitures, petit mobilier, puis seulement façades.

### Diagnostic
- **Deux langages visuels.** Pièces PSX texturées (voitures 512², murs et clôtures 128 à 256 px) à côté de primitives en aplat de couleur : immeubles, murs de soutènement, quai, portail, arbres en icosaèdres, cônes qui sont des cylindres orange, barils rouges unis, et surtout les **couverts** (sacs de sable, caisses, béton) qui sont des boîtes unies. Les sacs se lisent comme des briques jaunes (p11, r09), les caisses comme des cartons, le béton comme des cubes empilés. Ce sont les objets les plus regardés du jeu (on vit derrière) et les moins crédibles.
- **Voitures « pixelisées ».** Densité mesurée sur les UV : 69 à 89 px/m sur les faces vues d'en haut, 98 à 141 px/m sur les flancs, pour environ 50 px/m à l'écran au S23 (pixel ratio 1,5). La texture n'est donc pas sous-échantillonnée. Les liserés de vitres et de toit sont des traits de 1 à 2 px en escalier déjà présents dans l'atlas source (pixel art agrandi, voir `crop_cars_p06.png`). Le maillage très bas poly durcit la silhouette.
- **Murs et clôtures PSX filtrés en NEAREST.** Le sampler 0 de `psx.glb` impose `magFilter NEAREST`, `minFilter NEAREST_MIPMAP_NEAREST` (les voitures utilisent le sampler par défaut, linéaire). Ce sont les gros pixels visibles sur les palissades et le béton (f01, f06, r08).
- **Sol.** L'asphalte (canvas 256 px, tuile de 4,5 m) est correct mais uniforme. La carte de marquages est à 8 px/m (12,5 cm par texel, agrandie ~6 fois à l'écran) : les « papiers » sont des carrés flous qui se lisent comme des confettis (p03). Il manque tout ce qui ancre les objets : ombre de contact sous les voitures et les couverts (absente dès que la qualité auto coupe les ombres), crasse en pied de bordure et de mur, taches d'huile sous les voitures garées, débris de verre autour de l'accident, feuilles accumulées contre les murs, rustines et nids-de-poule.
- **Éclairage.** Hémisphère à 1,75 contre soleil à 1,6 avec ombre à 0,55 : l'éclairage d'ambiance domine, les volumes s'aplatissent (béton gris sur gris, p14, a09). Aucune occlusion en pied de mur, et `paint()` ajoute des bandes de teinte selon la hauteur monde modulo 3 m au lieu d'un dégradé vers le bas. Le brouillard (28 → 72 m) ne sert à rien en jeu : le point de sol le plus lointain du cadre est à ~23 m de la caméra.
- **Échelle.** Voitures à 0,75 : 4,6 à 5,5 m de long, 1,8 à 2,1 m de large, cohérent avec le héros. Étages de 3 m, fenêtres de 1,15 × 1,55 m : cohérent. Murs de soutènement de 6 m sans aucun détail : ce sont les plus grandes surfaces de l'écran en E2 et elles sont vides.
- **Densité et répartition.** Sur un cadre de jeu de la côte (p04) : 2 voitures, 1 banc, 1 poubelle, 1 carton, 0 détail au sol hors taches. Les trottoirs sont propres, les bandes enherbées vides. La densité est ponctuelle (un objet par-ci par-là) au lieu d'être accumulée contre les bordures, les murs et les angles, là où une ville abandonnée concentre ses déchets.
- **Cohérence du monde.** Vue d'en haut, le niveau est un ruban (a01 à a08) : une rangée d'immeubles de 7 m de profondeur de chaque côté, puis une colline d'herbe. La rue transversale débouche sur une prairie derrière un grillage (f05, r07). Le parking est une fosse bordée de murs de 6 m avec une pelouse au fond, la sortie une tranchée dans cette pelouse (a08). Le quai de chargement est adossé à un mur aveugle, sans entrepôt ni porte (a09, r09).
- **Storytelling.** Ce qui marche : l'accident au carrefour (voiture de police contre berline), les barricades de la transversale, les flèches au sol du parking. Ce qui manque : le camp des pillards (bâche, palettes, butin, feu, véhicule reculé au quai), des traces de fuite (valises, portières ouvertes, caddies), un barrage de police ou militaire qui raconte pourquoi la rue est bloquée.
- **Palette.** Les objets les plus saturés sont les voitures (rouge, bleu, jaune taxi) et les barils rouges ; le reste est gris-brun. Une voiture d'époque années 1930 (`car7`) côtoie des berlines des années 80-90 (f04, p11) : à retirer du pool si l'époque doit être unique.

### Priorités réalisme (dans le budget S23 : 125 draw calls, 430 k triangles mesurés, marge à 60 fps)
1. Corriger les placements de la section 2 : gain le plus grand pour le moins d'effort.
2. Couverts texturés : un atlas 512² (sacs, bois, béton) et des formes moins cubiques (sacs bombés, profil de glissière en béton extrudé), toujours en `InstancedMesh` : +1 matériau, 0 draw call en plus par instance.
3. Passe « sol » dans `paintMarks` : décals d'ombre de contact sous chaque voiture, couvert et benne (ellipse sombre à 40 % : marche même sans ombres temps réel), bandes de crasse le long des bordures et des murs, verre et traces de pneus au carrefour, taches d'huile sous les places occupées. Coût GPU nul (même texture). Passer la carte de marquages à 16 px/m sur la chaussée seulement si la mémoire le permet (960 × 2240 px ≈ 8,6 Mo).
4. Filtrage : forcer `LinearFilter` / `LinearMipmapLinearFilter` dans `PSXKit._mat()` pour les murs et clôtures. Pour les voitures, flou d'un pixel sur la texture au chargement (canvas, `ctx.filter = 'blur(1px)'`) pour casser l'escalier, plus un voile de poussière en espace monde sur les faces horizontales via `onBeforeCompile` (même technique que le terrain). À moyen terme : un pack de voitures low poly propre.
5. Éclairage : hémisphère 1,75 → 1,1 et soleil 1,6 → 2,3, ombre 0,55 → 0,75, ciel de l'hémisphère légèrement froid et soleil légèrement chaud pour séparer les plans. Dégradé d'occlusion en pied de mur dans `paint()` (sommets bas assombris de 35 %). Brouillard 18 → 40 m pour fondre le haut de l'écran au lieu de l'horizon qu'on ne voit pas.
6. Textures sur les aplats les plus visibles : murs de soutènement, quai, parapets en triplanar avec la texture béton du terrain + coulures verticales ; façades avec un soubassement sombre et une variation de teinte par étage.
7. Densité : 3 à 4 fois plus de petit mobilier, groupé (sacs poubelle + cartons + caddie en pied de façade, débris de verre autour des voitures), en `InstancedMesh` comme les accessoires actuels. Les accessoires dynamiques restent rares (ils coûtent en physique) : le décor ajouté est statique.

## 4. Level design gameplay

### Chemin critique et lisibilité
Le couloir est clair : la chaussée, les passages piétons, les chevrons de la rampe et les flèches du parking font le guidage au sol, ce qui est le bon outil avec une caméra plongeante. La transversale est une petite déviation récompensée (munitions en (−11.5, 56.5)), c'est bien. Deux faiblesses :
- **Le départ ne cadre rien.** En z = 2, le bas d'écran est à z ≈ −0,5 : le cul-de-sac, ses épaves et sa palissade (z −7 à −10) ne sont jamais vus sans reculer. Démarrer en z = −6 face à la côte montre le cul-de-sac au premier plan et allonge l'intro de 4 s.
- **La sortie est invisible jusqu'au dernier moment.** Le portail (z 102) n'entre dans le cadre qu'à partir de z ≈ 89. Rien ne l'annonce plus tôt (fumée, lumière, couleur).

### Rythme
Départ → E1 en 12 m (déclencheur z = 14, marcheurs dormants visibles dès z ≈ 10) → montée sous la horde → carrefour calme (2 munitions) → E2 au milieu de la rampe → quai → portail → tranchée → fin. Environ 4 minutes. Le seul vrai temps calme est le carrefour. Pas de montée en tension dans la tranchée finale : on marche 6 m dans un couloir vide et l'écran de fin tombe.

### E1, « Ils descendent la côte »
- Bon principe : horde qui descend une pente, 4 dormants qui télégraphient, 12 qui arrivent hors champ depuis le carrefour (z 47–60).
- Espace : chaussée de 10 m, épaves statiques en quinconce qui cassent le flux du champ de flux, bandes enherbées praticables jusqu'à x = ±9,5. Les épaves sont des obstacles hauts (penché), les seuls couverts bas sont la voiture (−3.2, 9) et les caisses (3.2, 13), en bas de la côte. Contre des marcheurs c'est voulu.
- Distance d'engagement : un marcheur entre dans le cadre à ~12,6 m, il met ~11 s à arriver (1,15 m/s). Confortable.
- Barils : un seul sur la côte (5.6, 16), au point de déclenchement. Les deux du carrefour (0.8, 53.4) et (−5.8, 46.2) sont sur la zone d'apparition, à 30 m du joueur quand la horde arrive : hors écran, donc hors jeu. Un baril vers (−1.5, 30), à côté d'une épave, servirait au moment où la horde est regroupée dans le cadre.

### E2, « Pillards sur le quai »
- **Tir hors champ.** Les pillards tirent à moins de 17 m (`actors.js`, `dist < 17`), la caméra montre ~12,6 m devant (+2,2 m d'avance en visée). Entre z ≈ 78 et 80 le joueur prend des balles d'ennemis qu'il ne voit pas (p12 : aucun pillard à l'écran à z = 80, à 16,6 m du pillard (−6, 95.4)).
- **Pas de flanc.** D'après le code, la face avant du quai (collider haut de 1,6 m pour un sol de fosse à 0,5) et sa face est (x = −3.8, z 92.8 → 100.2) ferment le quai. Le héros ne peut pas y monter, les marcheurs non plus (bloqué dans la `NavGrid`). C'est un stand de tir statique : l'unique décision est « quel couvert », jamais « par où ».
- Couverts d'approche : sacs (2.4, 73.4), béton (−2.8, 78.8), caisses (4, 82.6), van `car4` (−1.2, 85.8), béton (−5.4, 90.2), voitures garées sur les côtés. Bonne progression en quinconce, orientations obliques qui offrent des faces vers le quai.
- Baril (−7.6, 92.2) devant le quai : à 3,6 et 4,2 m des deux pillards du quai, il leur inflige 88 et 76 dégâts sur 90 PV. C'est une solution de design intéressante, à télégraphier (baril seul, bien éclairé) ou à décaler pour qu'il tue franchement.
- Pince : les 6 renforts (vague 2, après 15 s) apparaissent en haut de la rampe (z 54–57.5) dans le dos du joueur. Bonne idée, mais le message dit « par la ruelle » alors qu'ils descendent la rampe, et rien à l'écran ne les annonce. Le baril (−2, 70) en bas de rampe est la réponse naturelle : il faut que le joueur l'ait vu en descendant.
- Déclencheur à z = 63 : bannière alors que les pillards sont à 32 m, hors portée et hors champ. Le joueur marche 15 m avant le premier tir.

### Ressources
Munitions : 48 au départ + 8 caisses × 12 = 144 balles. Minimum théorique pour tout tuer : 28 marcheurs × 2 balles + 3 pillards × 3 balles = 65. Ratio 2,2 avec une aide à la visée de 11° : ce n'est pas « rare » au sens du brief. Les caisses sont presque toutes au bord du chemin (x ±6, trottoirs) : on les ramasse sans décision. 2 kits de soin (+45) : correct pour 4 minutes.

### Repères
Bons : le carrefour (accident, feux, passages piétons), la rampe en tranchée, le quai à bande jaune et noire. Manquants : un signal de sortie lisible de loin dans le cadre plongeant (colonne de fumée rouge, lumière clignotante), un repère vertical par séquence (château d'eau déjà sur les toits, mais hors cadre).

### Fin de niveau
La sortie actuelle est une tranchée de 6 × 14 m entre deux murs de 6 m, qui finit sur un mur avec un bâton rouge (p15, p16, r12). Le portail s'ouvre dès que le dernier ennemi d'E2 meurt : pas de dernier effort. Un final classique du genre tiendrait en peu de code : l'ouverture du portail prend 30 s (manivelle, compte à rebours) pendant qu'une troisième vague arrive par la rampe, puis la sortie monte vers la rue (rampe z 100 → 114) où attend un véhicule d'extraction avec fumigène.

## 5. Top 10 des actions (impact / effort)

| # | Action | Où | Impact | Effort |
|---|---|---|---|---|
| 1 | Corriger l'inversion tangage/roulis des épaves : `grp.rotation.set(pitch, rotY + Math.PI/2, roll, 'YXZ')`. Revoir ensuite les 4 épaves de la côte (−3.8,19), (3.9,23.6), (−3.5,31.2), (3.7,37.2) en capture rasante. | `src/psxkit.js` `carStatic()` | Fort (en plein écran pendant E1) | XS |
| 2 | Pose sur le sol des objets du kit : hauteur = minimum du sol aux coins − 0,05 pour `dumpster`, `bench`, `trashBags`, `barricade` ; registre d'occupation qui empêche un arbre ou un buisson à moins de 1,5 m d'un mobilier. Corrige les bennes (−9.2, 5) et (9.4, 33). Déplacer `wood_broken` (−8.6, 4.5) → (−7.6, 3.2). | `src/level.js` bloc « mobilier, végétation », `src/kit.js` | Fort | S |
| 3 | Recaler les clôtures et pièces décalées : grillages x ±12.95 → ±12.3 et ±5.95 → ±5.3 (y = TOP + 1.03) ; épaves transversale x ±14.6 → ±13.6 ; `plk_slab` quai → (−11.6, 97.5, rotY π/2) ; benne quai x −11.3 → −10.9 ; butées x ±12.0 → ±11.7 ; `dry_wall` → (8.2, 61.5). | `src/level.js` | Moyen | XS |
| 4 | Rendre les rives cohérentes : supprimer la palissade `plk_*` à x ±14.35 (ou immeubles à `x0: 16`), arbres du trottoir parking à x ±13.2 / échelle 0.7 ; côte : façades à x ±12 pour créer de vrais jardinets derrière pickets et murets, ou retirer ces clôtures devant les commerces ; murets en redans (`tiltZ: 0`). | `src/level.js` boucles « bâtiments » et `run()` | Fort (bords d'écran sur tout le niveau) | S |
| 5 | Bâtiments de la côte en modules de 4 à 6 m avec `y0` par module et `shop: false` si la pente dépasse 0,8 m sur la largeur. | `src/level.js` boucle « le long de la côte », `src/kit.js` `building()` | Moyen | S |
| 6 | Ancrage visuel : décals d'ombre de contact sous chaque couvert, voiture, benne et épave dans `paintMarks` (positions lues dans `LEVEL.covers` et la liste des épaves) ; bandes de crasse sur 30 cm le long des bordures et murs ; `paint()` : remplacer `(y % 3)` par un dégradé d'occlusion en bas d'objet. | `src/level.js` `paintMarks`, `src/kit.js` `paint()` | Fort (marche aussi en qualité économie) | S |
| 7 | Lisibilité d'E2 : portée de tir des pillards 17 → 13 m (`actors.js`, lignes `dist > 17` et `dist < 17`) ou avance caméra en visée 2,2 → 4 m (`game.js` `_camera`, `lead`) ; déclencheur E2 z 63 → 72 avec une rafale scriptée sur le van `car4` pour révéler le quai ; message vague 2 « Ils descendent la rampe ». | `src/actors.js`, `src/game.js`, `src/level.js` `encounters` | Fort (on cesse d'être touché par l'invisible) | XS |
| 8 | Flanc sur le quai : escalier de 3 marches côté est (x −4.4 → −3.8, z 97 → 99.4) : découper le collider de la face est, faire monter `pitHeight()` en rampe sur ce rectangle et ouvrir la `NavGrid`. Les pillards deviennent débusquables, les marcheurs peuvent monter. | `src/level.js` `pitHeight()`, colliders du quai, `NavGrid` | Fort (crée une deuxième décision tactique) | M |
| 9 | Couverts crédibles : atlas 512² sacs / bois / béton, sacs bombés (box biseautée + bruit d'échelle), glissière béton extrudée, caisses en planches ; chunks et colliders inchangés. Filtrage linéaire forcé pour les murs et clôtures PSX ; flou d'un pixel + voile de poussière sur les textures de voitures. | `src/destruction.js` `addCover()` / `_boxInstance`, `src/psxkit.js` `_mat()` | Fort (« manque de réalisme », « voitures pixelisées ») | M |
| 10 | Fin et contexte : entrepôt à portes roulantes à la place du mur aveugle derrière le quai (z 99.5 → 100.1) et sur la pelouse z 100 → 124 ; sortie en rampe vers la rue avec véhicule d'extraction et fumée rouge visible dès z ≈ 85 ; ouverture du portail en 30 s sous une vague finale par la rampe. | `src/level.js` (`pitHeight`, murs, `gate`), `src/game.js` `openGate()` / `_encounters()` | Fort (dernier souvenir du niveau) | M-L |

Ordre conseillé : 1, 3, 7 (une demi-journée, gros gain), puis 2, 4, 6, puis 9, 8, 5, 10.

## Captures

Toutes dans `/home/claude/work/ld/shots/` (sauf mention). Préfixes : `p` = caméra de jeu, `a` = aérien / plongée, `r` et `f` = rasant, `g` = gros plans.

**Les plus parlantes :**
- `f03_epave_pente_23.png` : épave de la côte horizontale sur une pente de ~17°, arrière en l'air, avant dans l'asphalte (bug tangage/roulis).
- `g02_benne_cote_33.png` : benne qui flotte, tronc qui la traverse, enseigne enterrée au pied du muret.
- `g01_benne_depart_planches.png` : tronc dans la benne, planche cassée qui la traverse, palissade de jardin devant une vitrine.
- `p12_parking_milieu.png` : à z = 80 le héros est à portée de tir des pillards, aucun n'est à l'écran ; couverts en boîtes unies.
- `a08_top_sortie.png` : la sortie est une tranchée plantée dans une pelouse vide ; immeubles en simple rangée.
- `/home/claude/work/ld/crop_cars_p06.png` : liserés en escalier baked dans la texture des voitures (origine du « pixelisé »).

**Liste complète :**
- `p01_depart.png` : départ z = 2, rien derrière le héros n'est cadré.
- `p02_e1_trigger.png` : approche du déclencheur E1, caisses et cônes cylindriques.
- `p03_cote_bas.png` : bas de côte, « papiers » en confettis flous.
- `p04_cote_mi.png` : mi-côte, densité de décor faible, voiture des années 30.
- `p05_crete.png` : arrivée au plateau.
- `p06_carrefour.png` : accident au carrefour, voitures saturées.
- `p07_transversale_g.png` / `p08_transversale_d.png` : bouts de rue transversale, grillage et prairie.
- `p09_haut_rampe.png` / `p10_rampe_e2.png` : rampe en tranchée, déclencheur E2.
- `p11_parking_entree.png` / `p12_parking_milieu.png` : progression dans la fosse.
- `p13_devant_quai.png` : premiers pillards visibles à z = 90.
- `p14_sur_quai.png` : quai (téléporté), murs de 6 m sans détail.
- `p15_sortie.png` / `p16_fond_sortie.png` : tranchée de sortie.
- `a01`–`a03` : aériens côte, carrefour, parking (niveau en ruban).
- `a04`–`a08` : plongées verticales par tronçon.
- `a09_orbit_quai_ouest.png` : arène E2, quai adossé à un mur aveugle.
- `a10_orbit_parking_depuis_sud.png` : fosse vue depuis la rampe.
- `r01_epaves_cote_profil_gauche.png` : vue rasante masquée par une poubelle (peu utile).
- `r02_epaves_cote_profil_droite.png` : épave rouillée qui ne suit pas la pente.
- `r03_murets_brique_droite.png` : muret collé aux vitrines, auvent dans un arbre.
- `r04_cloture_parking_ouest.png` : palissade plk devant les commerces.
- `r05_cloture_rampe.png` : rampe, parapet.
- `r06_mur_parking_depuis_fosse.png` : mur de soutènement de 6 m vu du sol.
- `r07_bout_transversale_g.png` : van contre le grillage, prairie derrière.
- `r08_trottoir_parking_est.png` : palissade NEAREST, trottoir coincé.
- `r09_quai_face.png` : quai vu du parking, sacs en « briques ».
- `r10_cul_de_sac.png` : cul-de-sac (jamais vu en jeu).
- `r11_facade_jardins_gauche.png` : pickets devant vitrines, auvent dans un arbre.
- `r12_sortie_portail.png` : portail plat, tranchée.
- `f01_cloture_parking_flottante.png` / `f02_cloture_rampe_flottante.png` / `f08_dry_wall_rampe.png` : grillages décalés du parapet.
- `f03`, `f04`, `f10`, `f11` : les 4 épaves de la côte mal inclinées.
- `f05_epave_transversale_cloture.png` : van qui touche le grillage.
- `f06_trottoir_parking_arbres.png` : couronnes dans la palissade.
- `f07_quai_planche.png` : sacs de sable du quai.
- `f09_cote_gauche_haies_facades.png` : murets inclinés, collés aux façades.
- `f12_cul_de_sac_epaves.png` : épaves du cul-de-sac.
- `g03_benne_quai_mur.png` : benne du quai et `plk_slab` sur le pillard.
- `/home/claude/work/ld/crop_cars_p12.png` : zoom voitures du parking.
- `/home/claude/work/ld/tex_car.png`, `tex_car6.png` : atlas voiture extraits de `psx.glb`.

Scripts : `/home/claude/work/ld/common.py`, `probe.py` (sondage des hauteurs, résultat dans `probe.json`), `shots.py`, `shots2.py`, `shots3.py`.
