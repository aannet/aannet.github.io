# CLAUDE.md — APO

Shooter zombie à couverture, 3e personne, jouable sur téléphone dans une page web (Three.js + Rapier). Auteur et testeur : Alec, sur Samsung S23. Publié sur aannet.github.io/app/apo/.

## À lire en reprise, dans cet ordre

1. `JOURNAL.md` : état et cap, décisions (registre D-xx), no-go, dette, questions ouvertes. **Le point d'entrée produit et projet.**
2. `README.md` : fonctionnement actuel, architecture par domaine, format d'un niveau, tests de non-régression.
3. `ROADMAP.md` : jalons, fait et à faire.
4. `BRIEF.md` : intention d'origine (certaines décisions l'ont depuis remplacé, voir le registre du journal).
5. `docs/` : revues (level design v0.5.1, bugs, architecture, optimisations v0.10.2), analyse de référence du gameplay (`analyse-gameplay-dl-dr-sod.md` : Dying Light, Dead Rising, State of Decay, lots 1 à 6), cahier des charges du lot 2 (`lot2-tout-est-une-arme.md`, livré), idée de mécanique du bruit (`mecanique-bruit.md`, proposée), système de tir du joueur décrit pour un LLM (`systeme-tir-joueur.md`), cahier des charges du son (`sound-design.md`), analyse de The Last of Us (`analyse-gameplay-tlou.md`, gardée pour l'ambiance et le lore).

## Règles de travail

- **Journal obligatoire** : à chaque version publiée ou décision (gameplay, DA, périmètre, priorité, no-go, dette acceptée), ajouter une entrée en tête des « Entrées » de `JOURNAL.md`, compléter le registre des décisions et mettre à jour « État et cap ». Une proposition non arbitrée y figure comme « Proposée ».
- **Version** : semver dans `src/config.js` (`VERSION`), reprise dans `README.md` et `ROADMAP.md`.
- **Niveaux** : un niveau est un fichier de données dans `src/levels/` ; le moteur ne connaît aucun niveau. Nouvelle structure : `src/structures.js` ; nouveau couvert : `src/covers.js`.
- **Performance** : 60 fps visés sur S23. Tout ajout de rendu est mesuré (draw calls, triangles) ; pas de passe plein écran sans mesure. Sur l'appareil, le banc de horde `?bench=1` donne les chiffres de référence (`&level=3` pour le niveau 3, mesuré dans la halle ; point de banc fixé par niveau dans `def.bench`, position réelle affichée sur chaque ligne).
- **Anti-cache** : `tools/build.mjs` réécrit `game.js?v=<VERSION>` dans index.html ; `library.js` est chargé avec le même suffixe.
- **Avant publication** : `tools/run-tests.sh` (build, serveur local sur 8765, batterie de `tools/tests/` : parity, flow4, flow-l2, flow-l3, stairs-l3, factions, dismember, campaign, smoke-destruction, switch, library, horde, melee, placement, specials, difficulty, hud, l3-fixes, weapons, perf-lod, sound). Un test nouveau va dans `tools/tests/` et dans la liste du script.
- **Assets** : Poly Haven via `tools/ph_prop.py` (allègement Blender en Python, `pip install bpy`) ; l'API Poly Haven n'est pas joignable, les métadonnées viennent de la page de l'asset.
- **Publication** : copie vers le dépôt `aannet.github.io` (`app/apo/`, dossier `sfx/` compris), commit avec les lignes d'attribution, push ; republier l'artefact claude.ai `86b6314d-ba9b-40d3-8e7c-740d31fc532a` (index.html + game.js, et les `sfx/*.mp3` quand ils changent).
- **Sons** : sources dans les packs fournis par Alec ; découpe et encodage par script Python + ffmpeg (MP3 mono 96 k, ambiances stéréo 112 k), fichiers dans `sfx/`, clés dans `SFX` (`src/audio.js`).
- **Essais rejetés** : retirés du code par revert et conservés sous un tag git (ex. `essai-da-crepuscule`), avec l'entrée correspondante dans le journal.

## Échanges avec Alec

Français, direct, sans tics d'écriture IA ; une probabilité de confiance avec chaque réponse ; finir sur une question ou une action attendue.
