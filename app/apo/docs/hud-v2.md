# HUD v2 — analyse de la maquette d'Alec (D-43, proposée)

**Livré en v0.29.0** (go d'Alec sur les trois points : portrait avec panneau replié à droite, double tap avec bouton de secours, roue qualité / vibration / perfs). Ce qui suit est l'analyse d'origine.

Maquette : `docs/hud-v2-maquette.jpg` (paysage 1024×473, posée sur une capture v0.26.0, niveau 3).

## Ce que la maquette apporte

| Zone | Maquette | Aujourd'hui | Travail |
|---|---|---|---|
| Haut gauche | Carte santé : cœur, « 90 HP », barre rouge, bouclier | Barre + chiffre | Nouvelle carte. Le bouclier sert d'indicateur de couvert (allumé à couvert, demi-allumé penché), il remplace le badge texte |
| Sous la santé | Pastille rouge « 18 HOSTILES » | Texte `#count` | Restyle |
| Carte arme | « 11 / 60 PISTOLET », silhouette, balles du chargeur, « ARME ACTIVE » | Chiffres + nom | Nouvelle carte, balles dessinées selon `W.mag` (12 pistolet, 2 canon scié) |
| Haut centre | Bandeau objectif avec boussole | Texte | Restyle ; passe en pastille compacte après 6 s, se rouvre quand l'objectif change |
| Haut droite | Version, fps, physique, corps + roue crantée + pause | Version et debug toujours visibles | La ligne de perfs passe derrière un réglage. La roue ouvre un panneau de réglages (qualité, vibration, perfs), jeu en pause |
| Droite | Arc « TIR » : cartes Pistolet / Canon scié, « RECHARGER » ; ronds « JET » (Pétard ×3) et « FRAPPE » (Hachette 6) | Boutons ronds texte | Panneau neuf. Les cartes arme sélectionnent directement (`input.switchTo` existe). JET montre l'objet tenu en priorité, sinon les pétards. FRAPPE montre l'arme de mêlée et sa durabilité, ou la crosse |
| Bas gauche | Stick avec flèches, « Pouce gauche : se déplacer », « DOUBLE-TAP : ROULADE » | Stick, aide texte, bouton Glisser | Stick restylé. Roulade au double tap : geste nouveau, à arbitrer |
| Bas droite | Réticule, « Zone de visée & tir », seuils 25-45 % | Aide texte | Réticule fixe de repère. Les aides disparaissent après quelques usages (mémorisé) |

Icônes à dessiner en SVG (silhouettes originales, une planche `<symbol>`) : pistolet, canon scié, pétard, 6 objets à lancer, 5 armes de mêlée, cœur, bouclier, biohazard, boussole, roue, recharge, balle, réticule. Soit environ 23 icônes.

## Ce que la maquette ne montre pas et qu'il faut placer

- **Jauge de bruit** : c'est la mécanique du lot 1, et la base de D-38. Proposition : fine barre sous la carte santé, qui ne s'affiche que quand elle monte.
- **Barre du Colosse et flèche hors champ** (v0.28.0) : en haut au centre, sous l'objectif.
- **Bouton Recharger contextuel** : la maquette l'affiche en permanence. On garde l'affichage permanent, grisé quand le chargeur est plein.
- **Toasts, bannières, marqueur d'impact, vignette de dégâts** : inchangés.
- **Portrait** : la maquette est en paysage. Les bancs d'Alec sont en portrait (411×694). Il faut une variante portrait ou un passage au paysage seul.

## Points de vigilance

- **Doublon** : l'arme active apparaît deux fois, en carte haut gauche et en carte sélectionnée à droite. Proposition : la carte de gauche garde munitions et balles ; à droite, les cartes servent à choisir.
- **Place réelle** : sur S23 en paysage avec la barre du navigateur, la zone utile fait environ 780×360 px, contre 1024×473 sur la maquette. Les colonnes gauche et droite mangent alors 55 % de la largeur. Il faut des tailles en `clamp()` et un mode compact sous 400 px de hauteur.
- **Cibles tactiles** : « RECHARGER » fait environ 22 px de haut à l'échelle réelle. Minimum : 44 px.
- **Stick de visée flottant** : il démarre n'importe où dans la moitié droite. Le panneau doit garder ses touches pour lui (déjà le cas pour les boutons actuels) et laisser libre le quart bas droit.
- **Double tap roulade** : au stick gauche, on relâche et on reprend souvent le pouce. Risque de roulades involontaires. Garde-fous possibles : second appui en moins de 220 ms, moins de 12 px de déplacement, roulade dans la direction du stick.
- **Perf** : pas de `backdrop-filter` (flou recalculé à chaque frame au-dessus du canvas WebGL). Fonds `rgba` unis, lueurs en `box-shadow` statiques, aucune animation de filtre. Les écritures DOM restent filtrées par `_txt` / `_cls` / `_sty`.
- **Tests** : garder les id `btnWeapon`, `btnLure`, `btnMelee`, `btnReload`, `btnSlide`, `btnPause` sur les nouveaux éléments pour limiter la reprise de `switch`, `melee`, `horde`, `difficulty`.

## Variante portrait (maquette `docs/hud-v2-maquette-portrait.jpg`, 576×1024)

Cohérente avec le paysage : mêmes composants, même ordre de lecture. Un seul DOM suffit, repositionné par media query. Les id restent les mêmes.

Un point bloquant, la place du panneau Tir / Jet / Frappe, posé entre 18 et 35 % de la hauteur :
- **Hors de portée du pouce** : en portrait on tient à deux pouces par le bas, la zone confortable du pouce droit va d'environ 55 à 95 % de la hauteur ;
- **Il masque l'avant** : la caméra portrait place le héros vers le milieu et montre le terrain devant lui, en haut ; c'est de là que viennent les ennemis.
- Le bas de l'écran (75-95 %) reste presque vide.

Proposition : panneau d'action replié en colonne contre le bord droit, entre 50 et 78 % de la hauteur (arc conservé, ordre de haut en bas : cartes d'arme, Recharger, Jet, Frappe), au-dessus du quart bas droit laissé au stick de visée. Objectif en bandeau pleine largeur sous la barre du haut, sur deux lignes au plus, puis réduit en pastille.

Autres points : à 411 px de large, la ligne du haut (santé, perfs, roue, pause) est pleine, d'où l'intérêt de masquer les perfs ; doublon de l'arme active comme en paysage ; jauge de bruit et barre du Colosse à placer sous la carte santé et sous l'objectif.

## Découpage proposé (v0.29.0)

1. Planche d'icônes SVG et structure du HUD (cartes gauche, objectif, panneau droit), id conservés.
2. Logique : balles du chargeur, JET dynamique, FRAPPE et durabilité, bouclier de couvert, sélection directe d'arme, recharge grisée.
3. Éléments absents de la maquette : bruit, Colosse.
4. Roue crantée et panneau de réglages ; perfs masquées par défaut.
5. Aides qui s'effacent après usage.
6. Variante portrait (si gardée) et mode compact.
7. Roulade au double tap (si go).
8. Tests mis à jour, captures 780×360 et 411×694, banc pour vérifier que le HUD ne coûte rien.
