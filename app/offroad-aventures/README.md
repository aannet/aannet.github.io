# Offroad Adventures

Jeu mobile de conduite tout-terrain : une île générée à chaque partie, un Land Rover Defender en vue isométrique.
En ligne : https://aannet.github.io/app/offroad-aventures/
Three.js 0.160 chargé par importmap depuis jsDelivr. Pas de build : GitHub Pages sert le dossier tel quel.

Version courante : voir `js/version.js` (semver, affichée sur l'écran d'accueil et dans le jeu).

## Lancer en local

Les modules ES ne se chargent pas en `file://`. Servir le dossier, par exemple :

```
npx serve .
```

## Tests de physique (sans navigateur)

```
npm install          # installe three 0.160.0 pour Node
npm test             # île 48213
node tests/physics.test.mjs 777   # autre graine
```

Scénarios : génération déterministe, repos, accélération, traversée du gué, traversée du pont, noyade au large, coût de la physique.
À lancer après chaque changement de physique : un scénario rouge signale une régression des sensations.

## Structure

```
index.html              écran d'accueil, HUD, importmap
js/version.js           numéro de version (semver)
js/util.js              maths, bruit, aléatoire déterministe          (pur)
js/world/terrain.js     génération de l'île, sol, eau, courant         (pur, testable)
js/vehicle/physics.js   corps rigide, suspensions, pneus, commande     (pur, testable)
js/vehicle/model.js     maillage fusionné du Defender (7 maillages)
js/render/ctx.js        moteur WebGL, caméra, lumière, coupe en transparence
js/render/geom.js       fusion de pièces, bruit GLSL
js/render/world-view.js terrain, mer, rivière, rivage, pont, décor
js/fx/particles.js      traces de pneus, particules
js/fx/water.js          ondes, sillage, écume autour du véhicule
js/fx/birds.js          goélands
js/fx/audio.js          son procédural
js/ui/input.js          joystick, gestes, clavier
js/ui/hud.js            HUD, messages, compteur de perf
js/main.js              boucle de jeu et assemblage
tests/physics.test.mjs  scénarios de physique
```

« Pur » : n'importe que les classes mathématiques de three, jamais le rendu ni le DOM.

## Performance

Le bouton jauge (ou le nom de l'île) affiche fps, temps d'image, temps de physique, appels de rendu, triangles et résolution.
La résolution s'adapte seule entre ×1,25 et ×2 selon la fluidité.
