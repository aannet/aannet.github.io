# APO 0.10.2 : rapport de bugs

Périmètre : `src/*.js` et `index.html`, bundle `game.js` du 9/12 (non reconstruit, aucun fichier du projet modifié). Tests headless Playwright (SwiftShader, environ 10 fps, donc temps de jeu ralenti à environ 0,67x). Scripts dans `/home/claude/work/bugs/`.

Statuts :
- **Confirmé** : reproduit par un script ;
- **Confirmé (code)** : visible à la lecture sans ambiguïté, pas de script ;
- **Suspecté** : plausible, non reproduit.

## Ce qui tient

Aucun crash, aucune erreur console ni panic Rapier (« unreachable ») sur l'ensemble des scénarios :

- 6 parties d'affilée (mort puis rejouer, victoire puis rejouer, 3 morts de plus) ;
- tous les barils d'un coup ;
- toutes les sections de couvert détruites, avec un souffle sur chaque voiture ;
- 40 morts en 2 s, ragdolls projetés compris ;
- 3 000 décalques (tampon circulaire OK) ;
- redémarrage pendant une réaction en chaîne de barils (garde `dest.dead` OK) ;
- double clic sur « Recommencer » ;
- mort pendant une roulade et un rechargement ;
- changement d'arme pendant un rechargement.

Entre deux parties, ces compteurs reviennent à l'identique (`restart.py`) :

- corps et colliders Rapier : 38 / 399 ;
- registre `owner` : 167 ;
- objets de scène : 687 ;
- acteurs : 8 ;
- décalques : 0 ;
- instances de blocs : 108 ;
- `psx.wrecks` : 10 ;
- `burning`, `hops`, ragdolls : 0.

Les handles Rapier sont toujours désenregistrés (`untrack`) avant `removeBody`, et `Physics.step()` ne touche jamais un corps supprimé.

---

## 1. Crash / blocage

Aucun crash trouvé. Un seul blocage, il ne touche que le clavier et la manette (voir G9).

---

## 2. Bugs de gameplay visibles

### G1. Pillards : le n°2 n'a jamais de couvert, une balle sort les autres du leur, et « exposé » est définitif. **Confirmé**
- `level.js:187`, `actors.js:357`, `actors.js:460`, `actors.js:466`, `actors.js:472-473`
- **Symptôme** : le pillard en (−6, 95.4) passe en `exposed` dès que le héros est à moins de 13 m. Il est debout, tire en continu (`shotsLeft = 99`) et ne se recache jamais. Le pillard n°1 perd son couvert à la première balle de pistolet.
- **Repro** : `raiders.py`. Sortie relevée :
  - au départ, `cover: [true, false, true]` ;
  - distance au couvert du n°2 : 1,49 m, pour un seuil de 1,4 m ;
  - après une balle, le n°1 est repoussé de 0,32 m et sa distance passe de 1,40 à 1,72 m : il n'a plus de couvert.
- **Cause** :
  1. Placement : le n°2 est posé 1,49 m derrière la face des sacs, alors que `myCover()` cherche à 1,4 m.
  2. Le recul `knock` (3,8 m/s pendant 0,16 s) s'applique aussi aux pillards (`applyKnock` ligne 466), qui ne reviennent jamais à leur poste.
  3. `exposed` n'est jamais quitté : il n'existe aucune branche de retour vers `hide`.
- **Correctif** :
```js
// level.js:187 : rapprocher les pillards de leurs sacs
raiders: [['raider', -10, 95.0], ['raider', -6, 95.0], ['raider', 6.8, 95.7]],
// actors.js, Raider : poste d'origine + recul atténué + sortie de l'état exposé
constructor(...) { ...; this.home = { x, z }; }
damage(n, dir, ex, pw) { super.damage(n, dir, ex, pw); if (this.knock && !ex && pw < 0.7) this.knock.v *= 0.25; }
// dans update(), à la place de `if (!this.applyKnock(dt)) this.move(0, 0);`
if (!this.applyKnock(dt)) { const dx = this.home.x - this.pos.x, dz = this.home.z - this.pos.z, d = Math.hypot(dx, dz);
  this.move(d > 0.05 ? dx / d * Math.min(d, 1.2 * dt) : 0, d > 0.05 ? dz / d * Math.min(d, 1.2 * dt) : 0); }
// lignes 472-473
const exposed = !this.myCover() || dist < 4.5;
if (exposed && this.state !== 'exposed') { this.state = 'exposed'; this.shotsLeft = 99; }
else if (!exposed && this.state === 'exposed') { this.state = 'hide'; this.t = rnd(...RAIDER.hide); }
```

### G2. Le pillard n°3 tire dans sa propre camionnette. **Confirmé**
- `level.js:161` (couvert `car8`, sommet à 2,4 m), `level.js:187` (pillard en 6.8, 95.7), `actors.js:485-505` (`shoot()`)
- **Symptôme** : 100 % des tirs de ce pillard touchent le van derrière lequel il se cache (3 tirs sur 3, PV de la section 110 → 83). Il ne menace jamais le joueur et use son propre couvert.
- **Repro** : `raider3.py`.
- **Cause** : le tir part de `pos.y + 1.38`, sans décalage latéral ni test de ligne de vue. Le van est plus haut que l'origine du tir.
- **Correctif** : côté niveau, poster le pillard au bout du van (x ≈ 9.5) ou remplacer `car8` par une berline. Côté code, chercher un côté dégagé avant de tirer, comme `Hero.computeLean` :
```js
// Raider.shoot, avant le raycast
const flt = groups(0xffff, G.STATIC | G.COVER);
if (g.phys.raycast(origin, dir, 1.6, flt)) {
  const side = new THREE.Vector3(-f.z, 0, f.x);
  for (const s of [1, -1]) {
    const o2 = origin.clone().addScaledVector(side, 0.7 * s);
    if (!g.phys.raycast(origin, side.clone().multiplyScalar(s), 0.75, flt) && !g.phys.raycast(o2, dir, 1.6, flt)) { origin.copy(o2); break; }
  }
}
```

### G3. Portail : mur invisible pendant les 10 dernières secondes. **Confirmé**
- `game.js:198-209`, `game.js:212-215`
- **Symptôme** : le vantail coulisse dès le début du compte à rebours. À 17 s sur 25, il a glissé de 4,65 m et laisse visuellement un passage de plus de 3 m, mais le héros bute sur un obstacle invisible à z 101,4.
- **Repro** : `gate.py` (capture `gate.png`).
- **Cause** : seul le mesh bouge (`level.gate.position.x = -k * 6.2`). Le collider `gateCol` reste plein jusqu'à `openGate()`.
- **Correctif**, validé par `gate_fix.py` (le héros monte à z 107,7 alors que `gateT` vaut encore 7,5) :
```js
// game.js, dans le bloc if (this.gateT > 0), après la ligne 201
const gc = this.level.gateCol, t = gc.translation();
gc.setTranslationWrtParent({ x: LEVEL.gate[0] - k * 6.2, y: t.y, z: t.z });
```
  La victoire reste conditionnée à `gateOpen`. On peut la relâcher (`k > 0.6`) ou ne faire bouger le vantail que dans les dernières secondes (`k = smooth((el - 18) / 7)`).

### G4. Ragdolls figés en l'air quand le budget est plein. **Confirmé**
- `ragdoll.js:30`, `ragdoll.js:34`
- **Symptôme** : après 6 morts par explosion, une 7e mort survenue dès que le plus ancien ragdoll a 0,6 s fige ce dernier en plein vol. Son bassin reste à 0,89 m du sol, contre 0,19 à 0,50 m pour les autres. Le corps flotte environ 10 s, puis s'enfonce et disparaît.
- **Repro** : `ragbudget.py`.
- **Cause** : `canSpawn()` autorise l'éviction à partir de `age > 0.6` s, et `spawn()` gèle `list[0]` sans vérifier qu'il a touché le sol. Une projection d'explosion dure environ 0,8 à 1,2 s.
- **Correctif** : n'évincer qu'un ragdoll posé, sinon repli sur l'animation de mort.
```js
const landed = (rd) => { const v = rd.segs[0].body.linvel(); return rd.age > 1.3 || (rd.age > 0.6 && Math.abs(v.y) < 0.3 && Math.hypot(v.x, v.z) < 0.6); };
canSpawn() { return this.list.length < PHYS_BUDGET.maxRagdolls || this.list.some(landed); }
// dans spawn()
if (this.list.length >= PHYS_BUDGET.maxRagdolls) this.freeze(this.list.find(landed) || this.list[0]);
```

### G5. Un appui fait sur l'écran de fin déclenche une roulade au départ suivant. **Confirmé**
- `input.js:86-89`, `input.js:133`, `game.js:136`, `game.js:49`
- **Symptôme** : Espace (ou E, A/B à la manette) appuyé sur l'écran de victoire, puis « Recommencer » : le héros roule dès la première frame (`slide: true` à z −3,15). Même chose avec R ou Tab, et depuis l'écran titre (Espace sur « Jouer »).
- **Repro** : `gameplay.py`, étape 6.
- **Cause** : `consume()` n'est appelé que dans la boucle de pas physique, qui ne tourne pas dans les états `menu` et `won`.
- **Correctif** : `start() { ...; this.input.consume(); this.input.fireHeld = false; }`, et dans `frame()`, appeler `this.input.consume()` quand l'état n'est ni `play` ni `dead`.

### G6. Les touches 1 et 2 basculent au lieu de choisir l'arme. **Confirmé**
- `input.js:88`, `actors.js:111`
- **Symptôme** : 2, puis 2 encore, revient au pistolet ; 1 avec le pistolet en main prend le fusil. Le README annonce « 1/2 au clavier ».
- **Repro** : `gameplay.py`, étape 2 (sortie `Digit2→shotgun, Digit2→pistol, Digit1→shotgun, Digit1→pistol`).
- **Correctif** :
```js
// input.js
if (e.code === 'Digit1') { this.switchTap = true; this.switchTo = 'pistol'; }
else if (e.code === 'Digit2') { this.switchTap = true; this.switchTo = 'shotgun'; }
else if (e.code === 'Tab') { this.switchTap = true; this.switchTo = null; e.preventDefault(); }
consume() { ...; this.switchTo = null; }
// actors.js:111
if (input.switchTap) this.switchWeapon(input.switchTo || null);
```

### G7. Précision au-dessus de 100 % avec le fusil. **Confirmé**
- `actors.js:304`, `actors.js:322`, `hud.js:190`
- **Symptôme** : une salve qui touche 2 zombies donne 1 tir pour 2 touches, soit 200 % sur l'écran de fin.
- **Repro** : `gameplay.py`, étape 3.
- **Cause** : `hits++` est compté par ennemi touché, `shots++` par salve.
- **Correctif** : supprimer `this.hits++` dans la boucle de la ligne 322 et écrire `if (onEnemy.size) this.hits++;` après la boucle.

### G8. Une roulade ne ramasse rien. **Confirmé (code)**
- `actors.js:120-131` (`return` dans la branche roulade), `actors.js:177-186`
- **Symptôme** : rouler sur une caisse de munitions ou un kit de soin ne le ramasse pas (rayon 0,9 m, la roulade couvre 4,2 m). Il faut s'arrêter dessus.
- **Correctif** : extraire la boucle des ramassables dans `_pickups()` et l'appeler aussi juste avant le `return` de la roulade.

### G9. Impossible de lancer ou relancer une partie au clavier ou à la manette. **Confirmé (code)**
- `input.js:84`, `input.js:88`, `main.js:93-94`
- **Symptôme** : Tab est intercepté (`preventDefault`), donc on ne peut pas donner le focus à « Jouer » ni à « Recommencer ». Sur l'écran de fin, Espace et Entrée sont annulés sur les boutons. La manette n'a aucune action hors jeu.
- **Correctif** : ne pas intercepter Tab ni Espace/Entrée quand `#title` ou `#end` est affiché (tester `game.state !== 'play'`). Ajouter dans `poll()` : `if (b(0) && !this._a && this.onMenuConfirm) this.onMenuConfirm();`, branché sur `play()` quand un écran est visible.

### G10. L'assistance de visée du fusil vise à 40 m pour une portée de 18 m. **Confirmé (code), impact mineur**
- `actors.js:261` (`HERO.range`)
- **Symptôme** : la ligne passe à l'orange (cible verrouillée) sur un ennemi hors de portée des plombs. Il n'y a pas non plus de test de ligne de vue : un zombie derrière un mur, mieux aligné, l'emporte sur un zombie visible.
- **Correctif** : `const range = this.W.range;` dans `consider()`, avec en option un raycast `STATIC|COVER` vers le candidat retenu.

---

## 3. Bugs visuels

### V1. Les tôles arrachées sont blanches au lieu de sombres. **Confirmé**
- `destruction.js:36-42` (`_boxInstance`), `destruction.js:374`
- **Symptôme** : chaque panneau arraché par `_panel()` (explosion près d'une voiture, section écrasée) apparaît en carton blanc, jusqu'à ce qu'un bloc de couvert prenne une balle et force l'envoi des couleurs.
- **Repro** : `panelcolor.py` (`panel_avant.png` blanc, `panel_apres.png` sombre une fois `instanceColor.needsUpdate` forcé).
- **Cause** : `setColorAt` sans `instanceColor.needsUpdate`. Le tampon initial de three vaut 1 (blanc).
- **Correctif** : dans `_boxInstance`, ajouter `if (this.box.instanceColor) this.box.instanceColor.needsUpdate = true;`.

### V2. Le haut du fumigène et les lampes des portes de l'entrepôt ne sont jamais rendus. **Confirmé (code)**
- `kit.js:24` (`lit` va dans `this.lit`), `level.js:338`, `level.js:350`, `level.js:371`
- **Cause** : `Builder.mesh()` ne fusionne que `this.geos`. Aucun appel ne passe `b.lit`.
- **Correctif** : après la ligne 372 de `level.js`, ajouter :
```js
const lit = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), b.lit); if (lit) root.add(lit);
```

### V3. Pendant une roulade, le haut du corps reprend la pose de visée. **Confirmé**
- `actors.js:295`, `actors.js:329`, `actors.js:335`
- **Symptôme** : tirer puis rouler dans les 140 ms (220 ms au fusil, ou après un coup reçu) : la couche haute passe à `pistolIdle` ou `aim` pendant la roulade. Mesuré : `U = 'pistolIdle'` à mi-roulade. Le même minuteur relance aussi `aim` pendant un rechargement démarré dans la fenêtre : l'animation repart de zéro à la frame suivante.
- **Repro** : `gameplay.py`, étape 4.
- **Cause** : `setTimeout` en temps réel qui ne vérifie ni `slide`, ni `hidden`, ni un rechargement en cours (pour le coup reçu).
- **Correctif** : remplacer les trois `setTimeout` par un compteur en temps de jeu, ce qui respecte aussi l'arrêt sur image et la pause :
```js
// fire / fireShotgun / damage
this.upperBackT = 0.14; // 0.22 au fusil
// update(), avant la gestion de la roulade
if (this.upperBackT > 0 && (this.upperBackT -= dt) <= 0 && !this.slide && !this.hidden && this.reloading <= 0)
  this.anim.play('U', aiming ? 'aim' : 'pistolIdle', { fade: 0.12 });
```

### V4. À 120 Hz, les feux de voiture saturent les particules : éclairs de tir et explosions disparaissent. **Confirmé (synthétique)**
- `game.js:148-154`, `fx.js:143-150`
- **Symptôme** : l'émission se fait par frame et non par seconde. Sur 3 s à 120 Hz, le pool additif (500) est plein :
  - 4 voitures en feu : 473/500, 11 éclairs de tir sur 30 tronqués ;
  - 6 voitures en feu : 494/500, 25 éclairs sur 30 tronqués.

  À 60 Hz, le même cas reste à 243/500 sans perte. Une explosion de baril au milieu des feux perd la plupart de ses 64 particules additives.
- **Repro** : `particles.py`.
- **Correctif** : passer par un accumulateur, comme `flareSmoke` :
```js
b.acc = (b.acc || 0) + dt * 70 * k; while (b.acc >= 1) { b.acc--; this.fx.carFire(b.p, 1); }
// idem pour fireSmoke (≈ 30/s)
```

### V5. Les impacts de balle flottent devant les voitures, encore plus après un souffle. **Confirmé**
- `game.js:263`, `destruction.js:313-327` et `339-359` (`_dent`)
- **Symptôme** : les impacts sont posés sur la boîte du collider de section et non sur la carrosserie. Ils flottent déjà à 0,13 m de la tôle, puis à 0,39-0,61 m une fois la voiture froissée (`_dent` déplace les sommets, pas les décalques). Même chose sur les épaves de décor, dont les impacts ne sont pas suivis du tout.
- **Repro** : `holes.py` (écart mesuré par raycast three.js le long de la normale de chaque décalque).
- **Correctif** : dans `crumpleCars`, effacer les impacts des couverts touchés : `for (const ch of cover.chunks) if (ch.holes) { ch.holes.forEach((h) => this.decals?.hide(h)); ch.holes = null; }`. Pour l'écart initial, ne pas poser d'impact sur une voiture, ou le projeter sur le mesh avec `THREE.Raycaster` sur `cover.car`.

### V6. Le héros dérive après la victoire s'il était penché. **Confirmé (synthétique)**
- `actors.js:223-227`, `actors.js:242`
- **Symptôme** : dans l'état `won` (comme `menu`), `interpolate()` ne réécrit plus `char.root.position`, alors que `applyLean()` lui ajoute `lean * 0.22` à chaque frame. Mesuré : 1,98 m de dérive en 2 s. En jeu, cela n'arrive que si l'on franchit z 117 penché (visée bloquée par un obstacle haut). L'écran de fin laisse voir la scène.
- **Repro** : `gameplay.py`, étape 5.
- **Correctif** : rendre le décalage non cumulatif, comme `_leanInv` : mémoriser l'offset appliqué et le retirer en tête de `updateVisual()`. À défaut, `win() { this.hero.lean = this.hero.leanTarget = 0; ... }`.

---

## 4. Robustesse

### R1. Fuite de textures GPU : une `boneTexture` par SkinnedMesh, jamais libérée. **Confirmé**
- `actors.js:60` (`dispose()` retire seulement le modèle de la scène), `assets.js:139` (matériaux par acteur non libérés)
- **Symptôme** : `renderer.info.memory.textures` passe de 59 à 99, 144, puis 264 après 6 parties. Cela fait +2 textures par personnage (corps et yeux) et ne redescend jamais. Une partie complète crée environ 50 ennemis, donc environ 100 textures perdues par partie.
- **Repro** : `restart.py`, `bonetex.py`. Avec le correctif ci-dessous, le compte reste à 75 après un redémarrage.
- **Correctif** :
```js
dispose() {
  this.game.actorsRoot.remove(this.char.root);
  this.char.root.traverse((o) => { if (o.isSkinnedMesh) { o.skeleton.dispose(); o.material.dispose(); } });
  this.char.mixer.stopAllAction(); this.char.mixer.uncacheRoot(this.char.root);
}
```
  Attention : `updateDead()` appelle `dispose()` sur un ragdoll figé, ce qui est correct, et `cleanup()` le rappelle sur tous les acteurs. Mettre une garde `if (this.disposed) return; this.disposed = true;`.

### R2. Les 6 itérations du solveur annoncées pour les ragdolls sont écrasées par 4. **Confirmé**
- `physics.js:12-14`
- `numSolverIterations = 6` est immédiatement remplacé par `= 4` (valeur lue en jeu : 4). Les articulations sont donc plus molles que ce que décrit le README (v0.10.1).
- **Correctif** : supprimer la ligne 14, puis mesurer `stepMs` sur le S23.

### R3. `box.count` sans borne : les tôles ne recyclent jamais leur instance. **Confirmé (latent)**
- `destruction.js:36-42`, `destruction.js:369-377`
- Chaque `_panel()` consomme définitivement une instance sur 900. Le niveau 1 tout détruit atteint 161, donc pas de débordement aujourd'hui. Un test forcé à 928 pour une capacité de 900 ne produit aucune erreur sous SwiftShader (accès robuste), mais le résultat est indéfini sur GPU mobile et les écritures au-delà de 900 sont perdues.
- **Correctif** : réserve d'indices libres. `_killDebris` pousse `it.ch.idx` dans `this.freeBox` quand `it.ch` est une tôle, et `_boxInstance` fait `const i = this.freeBox.pop() ?? (this.box.count < 900 ? this.box.count++ : -1)`. Si `i < 0`, pas de tôle.

### R4. Le pistolet ignore `WEAPONS.pistol`. **Confirmé (code)**
- `actors.js:288-291` (`HERO.fireDelay`, `HERO.range`, `HERO.damage`), `actors.js:68` (`HERO.mag`)
- Régler `WEAPONS.pistol` n'a aucun effet. **Correctif** : utiliser `this.W.fireDelay`, `this.W.range` et `this.W.damage`.

### R5. Entrées qui restent bloquées. **Suspecté**
- `input.js:92`, `input.js:98`, `input.js:111-127`, `input.js:33-37`
- Quatre cas :
  - `blur` vide les touches mais pas `mouseDown` : alt-tab pendant un clic, et le héros tire en continu ;
  - manette débranchée en tenant RT ou le stick droit : `padFire` et `padAim` ne sont jamais remis à zéro ;
  - si un `touchend` ou `touchcancel` se perd (geste système), `this.sticks[side]` reste occupé et le stick de ce côté ne répond plus jusqu'au rechargement de la page ;
  - un second doigt du même côté est ignoré : il ne prend pas le relais quand le premier se lève.
- **Correctif** :
```js
const reset = () => { this.mouseDown = false; this.padFire = false; this.sticks = { L: null, R: null }; this.move.x = this.move.y = this.aim.x = this.aim.y = 0; };
addEventListener('blur', reset); document.addEventListener('visibilitychange', () => document.hidden && reset());
// début de start(e) : purger les ids absents de e.touches
for (const s of ['L', 'R']) if (this.sticks[s] && ![...e.touches].some((t) => t.identifier === this.sticks[s].id)) this.sticks[s] = null;
// poll() : si aucune manette trouvée, this.padFire = false; if (this.padAim) { this.aim.x = this.aim.y = 0; this.padAim = false; }
```

### R6. Audio et contexte WebGL au retour d'arrière-plan. **Suspecté**
- `main.js:111`, `audio.js:4`
- L'`AudioContext` n'est repris (`resume()`) qu'au clic sur Jouer ou Recommencer : après une interruption (appel, iOS), la partie en cours reste muette. Aucun gestionnaire `webglcontextlost` : une perte de contexte sur mobile laisse un écran noir.
- **Correctif** : dans `visibilitychange`, `if (!document.hidden) audio.ctx?.resume();`. Sur `renderer.domElement`, `addEventListener('webglcontextlost', (e) => { e.preventDefault(); hud.toast('Contexte graphique perdu'); })` avec rechargement à la restauration.

### R7. États de fin non gardés, minuteurs jamais annulés. **Confirmé (code), latent**
- `game.js:301-302`, `destruction.js:247`
- `onHeroDead()` ne vérifie pas l'état : une explosion différée (`setTimeout`) qui tue le héros après `win()` repasserait l'état à `dead` et afficherait « Tu es tombé » par-dessus la victoire. C'est impossible sur le niveau 1 (aucun baril près de la sortie), mais rien ne l'empêche ailleurs. Les chaînes de barils et le minuteur de l'écran de fin tournent en temps réel : ils ignorent l'arrêt sur image et le ralenti.
- **Correctif** : `onHeroDead() { if (this.state !== 'play') return; ... this.endTimer = setTimeout(...) }`, `win() { if (this.state !== 'play') return; ... }`, `clearTimeout(this.endTimer)` dans `start()`. À terme, les délais de baril en temps de jeu (file traitée dans `tick`).

### R8. Restes non réinitialisés entre deux parties. **Confirmé, sans effet visible notable**
- `game.js:49-85`
- `hitStop` (resté à −0,05), `fx.shake` et le `slowT` de la qualité auto (`main.js:60`) ne sont pas remis à zéro dans `start()`. **Correctif** : `this.hitStop = 0; this.fx.shake = 0;`.

---

## Scripts (`/home/claude/work/bugs/`)

| Script | Couvre |
|---|---|
| `restart.py` | 6 parties d'affilée, compteurs physiques, scène et GPU (R1, R2, R8) |
| `gameplay.py` | G1 (pillard repoussé), G5, G6, G7, V3, V6 |
| `raiders.py` | G1 |
| `raider3.py` | G2 |
| `gate.py`, `gate_fix.py` | G3, avec validation du correctif |
| `ragbudget.py` | G4 |
| `stress.py` | barils, couverts, 40 morts, 3 000 décalques, recherche de NaN |
| `states.py` | morts et changements d'arme en plein état transitoire, double clic, redémarrage en pleine chaîne |
| `panelcolor.py`, `overflow.py` | V1, R3 |
| `particles.py` | V4 |
| `holes.py` | V5 |
| `bonetex.py` | R1, avec validation du correctif |

Lancement : `cd /home/claude/work/bugs && python3 <script>.py`. Le serveur `srv.sh` doit tourner.
