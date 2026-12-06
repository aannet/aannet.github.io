# Offroad Adventures — feuille de route

Cible : un off-road sim mobile façon MudRunner / SnowRunner / RoadCraft, jouable en sessions de 5 à 15 min sur Samsung S23, dans une page web sans build.
Dernière mise à jour : 6 déc. 2026 · version en ligne : 0.12.2 (M5, pluie et rosée) · prochaine : réglage M5 sur le S23, puis v1.0 · v1.0 après les tests de M4 · https://aannet.github.io/app/offroad-aventures/

## Décisions prises

| Sujet | Décision | Confiance |
|---|---|---|
| Caméra | Caméra 3D perspective derrière le véhicule, orbite au doigt. **Bouton de bascule** vers la vue isométrique actuelle (vue maquette). | 75 % |
| Commandes | Volant au pouce gauche, pédale analogique gaz/frein au pouce droit, boutons D / R / L (gamme courte) et blocage. Le joystick absolu reste disponible en mode balade. | 80 % |
| Profondeur de simulation | Arcade-sim : vitesse de roue simulée, patinage, enfoncement, 2 gammes, blocages en boutons. Pas d'embrayage manuel ni de modèle de pneu complet. Vitesse plafonnée vers 40 km/h. | 80 % |
| Code | Modules ES sans build, three 0.160 par importmap, physique et terrain indépendants du rendu, tests de scénario sous Node. | 85 % |
| Version | Semver visible sur l'écran d'accueil et en jeu (`js/version.js`). | — |

## Fait

**M0 · socle technique — v0.4.0 à 0.4.2**
- 16 modules ES, physique et génération testables sous Node (`npm test`, 7 scénarios verts sur 7 graines).
- Defender fusionné : ~120 maillages → 7. Scène complète : 19 appels de rendu, 183 k triangles.
- Compteur de perf (bouton jauge), résolution dynamique ×1,25 à ×2.
- Mesure S23 (5 déc.) : **60 fps, 16,7 ms par image, physique 0,23 ms**, en dézoom max. 60 fps est le plafond de l'écran : il reste de la marge.
- Reste à vérifier : tenue de la résolution à ×2 après 10 min (chauffe). Non bloquant.

**M1a · commandes et caméra — v0.5.0** (en test)
- Caméra 3D derrière le véhicule (orbite au doigt, retour automatique, brouillard et ciel), bouton ISO / 3D pour la vue maquette.
- Volant pouce gauche, pédale analogique pouce droit (frein puis marche arrière à l'arrêt), bouton D / R, frein moteur.
- Mode balade (joystick absolu) via le bouton volant ; vue et commandes mémorisées.
- 10 scénarios physiques verts sur 7 îles, dont 3 pour la commande pilote.

**M1a · v0.5.1** : vue 3D large ajoutée (PRÈS / LOIN / ISO). Validé.

**M1b · la boue — v0.6.2** (validé le 5 déc., 2 réglages sur 3)
- Zone de boue déformable près du gué (grille 25 cm, ~900 m²), ornières sur la piste, placée sur toutes les îles (repli le long de la rivière). v0.6.1 : relief visuel (mottes, flaques, micro-relief).
- Roues à vitesse simulée, courbe d'adhérence par sol, patinage qui creuse, résistance qui croît avec l'enfoncement.
- Gamme courte L, blocage des différentiels (différentiels ouverts à glissement limité sinon), vitesse plafonnée à 40 km/h.
- Mottes de boue, caisse qui se salit (l'eau lave), son au régime réel, conseil à l'écran quand on s'enterre.
- Ponts : refus des sorties qui donnent sur un mur.
- v0.6.2, retour « trop facile » : la gamme haute ne passe plus (le moteur s'écroule à bas régime dans la boue), le patinage violent creuse au carré, le fond d'ornière est plus gras, l'écart adhérence/glisse est plus marqué. Mesure sur 10 îles, départ sur la sortie la plus molle, 30 s : gamme haute 0 à 1 île sur 10 ; gamme courte + blocage à 40-50 % de pédale 9 à 10 sur 10 ; gamme courte à fond 1 sur 10 ; enterré puis dosé en L + blocage 9 sur 10. Le blocage élargit la fenêtre de gaz (L à 50 % : 5/10 sans, 10/10 avec).
- Tests : 14 scénarios, 15 îles entièrement vertes.

**M2 · treuil et récupération — v0.7.0** (livré)
- Treuil avant de 30 m (bouton crochet, touche T) : visée avec repères sur les 8 ancrages les mieux placés, choix au doigt ou par flèches, la caméra recule et cadre le 4x4 et l'ancrage, aperçu du câble.
- Câble raide tendu, mou sinon (flèche dessinée), couleur qui vire à l'orange avec l'effort ; enroulage 0,7 m/s qui ralentit sous la charge (calage à 38 kN), reprise rapide du mou, arrêt automatique près de l'ancrage ; dérouler, décrocher. Son du moteur de treuil.
- Ancrage derrière le 4x4 : traction par le point arrière (câble renvoyé), il faut reculer.
- Ancrages : pins, chênes, palmiers, rochers, et une couronne de souches autour de la boue (aléatoire séparé) ; chaque point de boue a un ancrage à moins de 24 m sur les 15 îles testées.
- Conseil gradué quand on accélère sans avancer : gamme courte + blocage, puis treuil (avec l'ancrage et sa distance), puis point sûr (bouton redresser).
- Tests : 16 scénarios, 15 îles vertes. Nouveau : câble mou = 0 N, tendu il rapproche ; 6 pièges au hasard par île (enterré 5 s à plein gaz, cap au hasard) → sortie au treuil sans reset, 90 sur 90.

**M2b · franchissements et HUD — v0.8.0** (livré)
- HUD allégé : menu ☰ (nouvelle île, commandes, son, performances, version) ; en haut à droite seulement la vue et « redresser » ; une ligne compacte vitesse · rapport · sol ; inclinomètres qui n'apparaissent qu'au-delà de 12° (orange au-delà de 22-25°).
- Ravin sec (aléatoire séparé) : 3,6 m de profondeur, parois d'un seul pas de grille, 48 m de long, creusé dans le sens de la pente ; deux planches de 56 cm à l'écartement des roues, abords plats et dégagés, quatre souches pour le treuil. 14 îles sur 15 en ont un (pas de site valable sur 55555).
- Physique associée : le tablier et les planches ne portent que ce qui arrive par-dessus (plus de saut quand une roue passe dessous), points de contact sous le plancher, la caisse accroche le bois (on reste perché), plus de traction sur les parois trop raides.
- Pont suspendu à la place du pont en bois : tablier de 3,5 m en chaîne de nœuds (flèche + roulis), pylônes, câbles porteurs, suspentes et haubans ; 30-41 cm de flèche sous le 4x4 selon la travée, 3-4° de roulis quand on roule décentré de 55 cm, calme en quelques secondes.
- Tests : 19 scénarios, 15 îles vertes. Nouveaux : planches bien alignées → traversée ; décalé de 55 cm → chute ou 4x4 perché ; pont suspendu → flèche, roulis, retour au calme.

**M3 · un contrat jouable — v0.9.0** (en test, session 1/2)
- Contrat « ravitailler le camp » : charger au dépôt (près du départ, s'arrêter 2,5 s dans le cercle orange), livrer au camp sur l'autre rive (cercle vert), deux fois. Écran de fin : temps, distance, carburant, jerricans ; rejouer ou nouvelle île.
- Cargaison de 650 kg sur la galerie (caisses visibles) : masse et inertie en plus, poids appliqué en hauteur ; le 4x4 accélère moins, s'enfonce et roule plus.
- Choix de route : pont suspendu limité à 2,6 t (panneaux aux entrées) ; chargé (2,85 t) il craque puis cède passé un quart de la travée. À vide il tient. Restent le gué (1 m d'eau maximum, snorkel) et sa boue, ou les planches du ravin.
- Échecs : cargaison noyée, cargaison renversée (4x4 couché plus de 1,5 s), panne sèche. À vide, une noyade renvoie au point sûr comme avant.
- Carburant : réservoir de 40 L, consommation selon régime, pédale et charge (≈ 1,7 L/min tranquille chargé, 7 L/min en patinant) ; 3 jerricans de 15 L répartis (gué, mi-chemin, côté camp).
- Carte plein écran (bouton carte, touche M, jeu en pause) : relief et zones de boue, brouillard levé à 36 m autour du 4x4, points de vue (cairns sur les sommets) qui dévoilent 150 m, repères dépôt, camp, jerricans vus, pont avec sa limite, gué, planches.
- HUD : objectif en haut (nom, distance, flèche relative à la caméra, étape), jauge de carburant, masse quand on est chargé.
- Boue : 3 zones (abords du gué + 2 fonds de vallée placés par règles) sur 14 îles sur 15, ancrages à moins de 24 m partout.
- Tests : 24 scénarios, 15 îles vertes. Nouveaux : pas de raccourci vers le camp, placement du contrat (camp sur l'autre rive), boucle charger/livrer ×2, pont chargé qui cède / à vide qui tient, rapports de consommation.
- v0.9.1, retour de test (« par la plage ça reste simple », 75 % de carburant restant) : une arête rocheuse prolonge le massif de la source jusqu'à la côte opposée ; la rivière est profonde dès sa source (1,2 m) et son chenal se creuse jusque dans les lagunes et l'estuaire. Le camp est choisi par un calcul d'accessibilité (cases de 1,6 m, pente < 0,5, eau < 0,95 m) : sans gué, pont ni planches, il est inaccessible sur les 15 îles testées (route praticable 150-410 m). Réservoir 28 L, jerricans de 12 L. Tentes et caisses posées sur le sol.
- Reste pour la session 2 : mesurer la durée réelle d'une partie (cible 8-12 min) et régler réservoir, cargaison et distances d'après ton test.

**M3b · terrain et vie — v0.10.0** (en test, ajouté à la demande, avant M4)
- Champ de rochers (aléatoire séparé) posé en travers de la route du camp sur 9 îles sur 15 : 72 blocs de 30 à 65 cm sur 24 × 15 m, grille fine de 25 cm qui porte les roues et sert au rendu, une ligne sinueuse où les blocs sont plafonnés à 18 cm. Couloir d'accès dégagé.
- Cargaison qui s'abîme : les chocs violents (butées, retombées) au-delà de 7 km/h retirent des points ; à 0 % le contrat échoue. État affiché dans le HUD et au bilan. Au pas en gamme courte, elle tient.
- Corniche (14 îles sur 15) : chemin de 50 à 85 m taillé à flanc de colline jusqu'à un cairn (point de vue), chaussée de 3,8 m penchée de 7° vers le vide, paroi côté amont, à-pic côté aval, grille fine de 25 cm. Tracée en pointillés sur la carte.
- Herbe au vent : jusqu'à 2 400 touffes dans une fenêtre de 40 m autour du 4x4, ondulent, se couchent sous la voiture, s'estompent au bord ; densité automatique (moitié si l'image dépasse 21 ms pendant 3 s), réglage « Herbe » dans le menu.
- Arbres et palmiers qui se balancent (calcul dans le shader, coût quasi nul) ; palmiers refaits (tronc courbe annelé, 9 palmes en 3 segments, noix de coco).
- Camp vivant : feu et fumée, drapeaux qui flottent (dépôt et camp), campeur qui fait signe quand on approche.
- Son d'ambiance : vent selon l'altitude, ressac près de la mer, trilles d'oiseaux selon les arbres autour.
- Correctifs : la génération ne dépend plus de l'île précédente (planches, départ), boue de vallée tenue loin du gué.
- Tests : 26 scénarios, 15 îles vertes. Nouveaux : rochers (gamme courte sur la ligne passe, gamme haute à fond casse ou bute), corniche (dévers, tient à l'arrêt, tombe si décalé de 3 m).

## Vitesse de développement recalée

M0 était estimé à 2 jours-homme. Il a pris environ **1 h de session** (code, tests, vérification, publication), plus un aller-retour de test sur le téléphone.

Le code n'est donc plus le goulot d'étranglement. Ce qui limite maintenant :
1. **Les boucles de test sur le téléphone.** Le ressenti (boue, dosage, caméra) ne se valide qu'en main. Compter 2 à 4 allers-retours par jalon qui touche aux sensations.
2. **Le réglage fin.** Les jalons de pur code (M0, M2) passent en une session ; ceux de ressenti (M1b) demandent plusieurs sessions même si le code est rapide.
3. **Ce que l'environnement de test ne voit pas** : ni la 3D réelle du viewer d'artifact, ni le téléphone. Les tests Node couvrent la physique, pas le rendu.

Unité retenue : **la session** (1 à 2 h de travail avec l'IA + un test sur S23 entre deux).

| Jalon | Estimation initiale | Estimation recalée | Confiance |
|---|---|---|---|
| M0 socle | 2 j-h | **fait, ~1 h** | — |
| M1a commandes + caméra | (inclus dans M1 : 8-10 j-h) | 1 session + 1-2 tests | 75 % |
| M1b boue + modèle de roue | (inclus dans M1) | 2-3 sessions + 3-4 tests (1re faite) | 60 % |
| M2 treuil + récupération | 3-4 j-h | 1 session + 1 test | 80 % |
| M3 un contrat jouable | 5-7 j-h | 2 sessions + 2 tests | 70 % |
| M4 méta (argent, upgrades, île du jour) | 5-7 j-h | 2 sessions + tests à plusieurs | 60 % |
| **Total M1-M4** | 23-30 j-h | **8-9 sessions**, soit 2 à 4 semaines au rythme soirées / week-ends | 65 % |

Le risque principal n'est pas le volume mais **M1b** : rendre la boue amusante (ni collante, ni glissante) est un travail de réglage dont la durée ne se compresse pas avec l'IA.

## Jalons

### M1a · commandes et caméra — v0.5.0
Objectif joueur : « je dose mon accélération et je vois enfin le relief ».
- Caméra 3D perspective derrière le véhicule (FOV ~40°), glisser pour orbiter, retour automatique derrière le 4x4, pincer pour zoomer.
- **Bouton de bascule de vue** : caméra 3D ↔ vue isométrique actuelle.
- Commandes : volant (glissière) pouce gauche, pédale analogique pouce droit (haut = gaz, bas = frein puis marche arrière), boutons D / R.
- Mode balade : le joystick absolu actuel, sélectionnable.
- Fini quand : on traverse le gué et le pont aux nouvelles commandes sans frustration ; les deux vues marchent ; 60 fps conservés.

### M1b · la boue — v0.6.0
Objectif joueur : « je me suis planté parce que j'ai trop accéléré, je m'en suis sorti en dosant ».
- Une zone de boue fixe en fond de vallée près du gué (~60 × 60 m), couche séparée par blocs de 16 m (64 × 64 texels de 25 cm).
- Roue : vitesse de rotation simulée, taux de glissement, courbe d'adhérence par sol, enfoncement qui croît avec le patinage, résistance au roulement qui croît avec la profondeur.
- Transmission : moteur à courbe de couple, gamme courte (L), blocage central puis blocage des ponts. Vitesse plafonnée vers 40 km/h.
- Ornières persistantes (texture mise à jour par rectangles), caisse qui se salit, son indexé sur le vrai régime.
- Tests ajoutés : « plein gaz en gamme haute → creuse, n'avance plus qu'au pas », « gamme courte + blocage à 45 % → 15 m en moins de 40 s », « gamme haute à mi-pédale reste en rade quand la gamme courte passe », « enterré puis sorti en L + blocage ».
- Fini quand : la tension patiner/doser se ressent sans explication ; la gamme courte sert vraiment ; plus de 55 fps dans la boue.
- Réglage du ressenti limité à 3 sessions.

### M2 · treuil et récupération — v0.7.0
- Treuil sur arbres, rochers et poteaux (ancrages déjà connus), visée tactile, câble dessiné, contrainte de corde molle.
- Détection « bloqué » avec suggestion d'action ; « recover » au dernier point sûr.
- Fini quand : on sort de n'importe quel piège de la zone M1b sans reset.

### M3 · un contrat jouable — v0.9.0
- Cargaison (masse sur la galerie), carburant lié au régime et à la charge, jerricans.
- Seuil de noyade lié au snorkel, limite de charge du pont.
- 3-4 zones de boue placées par règles (fonds de vallée, abords du gué) ; carte avec brouillard et points de vue.
- Fini quand : une session de 8-12 min avec un début, un choix de route, un échec possible et une fin.

### Revue et correctifs — v0.10.1 (6 déc.)
Issue de trois revues indépendantes (bugs, perf, architecture) sur la v0.10.0.

Bugs
- [x] Contrat impossible sur ~6 % des îles : camp et dépôt de repli jamais vérifiés (graines 18980, 40532, 66125, 71572). Repli = meilleure case accessible et plate ; dépôt validé depuis le départ.
- [x] « Redresser » sur les planches envoie au fond du ravin (hauteur prise entre les planches) ; point sûr enregistré sur planches et tablier (boucle noyade si le pont cède).
- [x] Écran de fin différé jamais annulé : s'affiche sur la partie suivante.
- [x] Cache de shader partagé : vent identique pour pins/chênes/palmiers, roues jamais entièrement sales.
- [x] Bruit du moteur après panne sèche ou fin de contrat.
- [x] Fuites GPU à chaque nouvelle île (texture du panneau, géométries du campeur, matériaux).
- [x] Herbe : `inverse()` absent en WebGL1, matrice singulière pour les touffes masquées.
- [x] Son qui reste coupé au retour d'arrière-plan (iOS).
- [x] Touches clavier collées après perte de focus.
- [x] Conseil « Coincé » : le bouton redresser doit bien ramener au point sûr.

Perf sans risque visuel
- [x] Particules mortes encore dessinées (poussière, traces, décalques d'eau).
- [x] Plafond à 60 images/s (S23 en 120 Hz : tout est calculé deux fois, chauffe).
- [x] Herbe : mise à jour par bandes au lieu de tout recalculer tous les 2,5 m.
- [x] Génération : corniche, rochers, mer, allocations, BFS en double (mesuré 159 → 135 ms, îles identiques).
- [x] Préchargement des modules (`modulepreload`).
- [x] Pont et HUD : ne mettre à jour que ce qui change.

Architecture
- [x] Test d'empreinte de la génération (15 graines) : protège les liens `#ile-N` et toute réorganisation.
- [x] Code mort et imports inutilisés, archive v0.4 retirée du site.

Reporté (mesure A/B sur le S23 d'abord) : flou derrière les panneaux, ombres douces, shader de la boue, découpe de la caméra. Reporté à M4 : fiche véhicule lue en direct (les 5 améliorations), état de partie séparé du monde généré (sauvegarde), découpage de `main.js` et de `terrain.js`.

### Prairies hautes — v0.10.2 (6 déc.)
- [x] Herbe refaite en brins calculés par la carte graphique : le processeur ne tient qu'une carte du sol de 51 m qui suit le 4x4. Brins fins jusqu'à 11 m, un triangle jusqu'à 23 m.
- [x] 4 à 7 prairies hautes par île (brins de 0,75 à 1,2 m, 40/m² de près), dont deux sur le chemin dépôt → camp. Sol plus sombre dessous.
- [x] Vent en rafales qui traversent la prairie ; le 4x4 écarte l'herbe ; les roues la couchent, elle se relève en ~20 s.
- [x] Pierres moussues (30 à 42 cm) et souches coupées cachées, ~1 pour 90 m² : à 25 km/h une pierre coûte 3 à 15 % de cargaison, une souche jusqu'à 35 % ; au pas, rien. Conseil au premier passage, « Herbe haute » au HUD.
- [x] Tests : rocher et souche cachés (à fond / au pas), placement des bosses ; empreinte réenregistrée (couleurs du sol et prairies, relief inchangé).
- [x] v0.10.3 : deux fois plus de prairies hautes, ~10 par île (7 à 13), 18 % de l'herbe en moyenne, jusqu'à trois sur le chemin du contrat.

### M4 · méta — v0.11.0 (6 déc., en test)
- [x] Crédits par contrat (= score) : livraisons payées selon l'état de la cargaison (600 cr chacune), carburant restant (20 cr/L), temps sous 15 min (0,5 cr/s). Échec : livraisons faites payées à moitié.
- [x] Garage, 5 améliorations lues en direct par la physique (fiche véhicule `VEH`) : pneus boue (900), galerie 28 → 40 L (700), suspension renforcée, chocs ×0,5 (1 200), treuil 45 m et +60 % (1 000), moteur préparé +20 % de couple (1 500). Jerricans, plaques et pneus élargis visibles sur le 4x4.
- [x] Sauvegarde locale (crédits, améliorations, record par île), séparée du monde généré ; île du jour à graine datée ; record affiché en fin de contrat.
- [x] Tests : effet de chaque amélioration, gains, record, achat refusé sans crédits, île du jour stable.
- Écarts au plan : le snorkel est remplacé par le moteur préparé (rivière à 1,45 m presque partout, gué emporté par le courant : un snorkel n'y changeait rien ; il faudrait un passage profond, essai non concluant). « Blocages » existait déjà au volant. Le découpage de `main.js` et `terrain.js` est reporté.
- [ ] Fini quand : l'envie de relancer une session existe chez au moins 3 testeurs sur 5.

### M5 · ambiances — v0.12 (en cours)
Objectif : chaque contrat se joue à un moment de la journée reconnaissable au premier coup d'œil ; la pluie change la conduite et paie mieux ; 60 images/s sur le S23 ; îles inchangées (liens `#ile-N`).
- Moments fixes par contrat (pas de cycle continu) : aube, midi (actuel), golden hour, pluie.
- Choix : « Hasard » par défaut (tiré de la graine de l'île et du numéro de contrat, même météo pour tous sur l'île du jour), ou moment choisi par le joueur. Prime : pluie ×1,3 ; hasard +10 %.
- Aube : soleil bas à l'est, ciel rose-orangé, brume sur l'eau. Rosée : herbe −10 % d'adhérence en début de contrat, qui sèche en ~5 min.
- Golden hour : soleil rasant à l'ouest, lumière orange, ombres longues, grillons. Pas d'effet de conduite.
- Pluie : ciel gris, ombres douces, brouillard proche, gouttes, sol assombri, flaques, ronds sur l'eau, son. Adhérence −20 % herbe, −25 % roche et corniche, −10 % sable ; boue 30 % plus molle. Niveau de la rivière inchangé (contrats toujours faisables).
- Architecture : fiche `MOOD` (comme `VEH`) lue par le rendu et la physique ; `world/weather.js` (préréglages, testables sous Node), `render/sky.js` (ciel, pluie, sol mouillé). Pluie en un appel de rendu, pas d'ombre en plus, densité réduite automatiquement comme l'herbe.

Étapes
- [x] v0.12.0 · lumières : aube, midi, golden hour (soleil, dôme de ciel avec halo, brouillard, mer, rivière, oiseaux à l'aube, grillons le soir) ; choix « Hasard » ou moment choisi (écran des consignes et menu, mémorisé) ; moment affiché à l'objectif et en fin de contrat.
- [x] v0.12.1 · pluie visible : gouttes (un appel de rendu, densité réglée avec l'herbe), sol et herbe assombris, flaques sur le plat, ronds sur la mer et la rivière, gerbes d'eau au lieu de poussière, son de pluie, ciel gris et brouillard proche.
- [x] v0.12.2 · pluie et rosée jouables : adhérence par surface, boue un peu plus molle, rosée qui sèche en 5 min, primes pluie ×1,3 et hasard ×1,1 ; changer de moment en cours de contrat ne vaut que pour le suivant. Tests : freinage sur herbe +20 à 45 % sous la pluie, 15 m de boue en gamme courte toujours franchis (7 à 60 % plus lent), rosée, primes ; empreinte des îles identique.
- [ ] Réglage sur le S23 : fps, lisibilité, dosage.

**v1.0** = M4 validé (M5 peut arriver avant ou après, selon les retours des testeurs).

## À ne pas faire

Multijoueur, flotte de véhicules avant M4, embrayage manuel, modèle de pneu complet, dégâts par pièce, simulation GPU de la boue, mottes de boue physiques, cycle jour/nuit continu, nuit, neige ou orage, île plus grande, classement en ligne, retouches de l'eau et des goélands (déjà au niveau), déformation du maillage global du terrain.

## Risques

| Risque | Effet | Parade |
|---|---|---|
| Instabilité numérique roue/enfoncement à 240 Hz | Véhicule qui vibre ou s'envole | Intégration semi-implicite, limiteur anti-dépassement, tests de scénario |
| Réglage de la boue interminable | M1b qui dérive | 3 sessions maximum, puis on fige |
| Caméra 3D masquée par le relief | Perte de lisibilité | Coupe en transparence existante, recul et hauteur adaptatifs, bascule iso |
| Chauffe du téléphone en session longue | Baisse de fps | Résolution dynamique déjà en place, budget 120 appels de rendu |
| Commandes tactiles peu précises | Dosage impossible | Pédale analogique avec zone morte, retour visuel du % de gaz |
