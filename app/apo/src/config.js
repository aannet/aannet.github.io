// Tuning central. Les valeurs de gameplay vivent ici, pas dans le code.
export const VERSION = '0.36.1';

const PHYS_HZ = 60;
export const DT = 1 / PHYS_HZ;
export const MAX_SUBSTEPS = 4;

// Groupes de collision Rapier (16 bits appartenance | 16 bits filtre)
export const G = {
  STATIC: 1, COVER: 2, HERO: 4, ENEMY: 8, DEBRIS: 16, PROP: 32, RAGDOLL: 64, GROUND: 128,
  ZOMBIE: 256, RAIDER: 512, // sous-groupes d'ENEMY : les zombies ne se testent plus entre eux dans le contrôleur (séparation en JS, game._separate)
};
export const groups = (member, filter) => (member << 16) | filter;
export const ALL = 0xffff;

export const HERO = {
  hp: 100, speed: 2.1, sprintSpeed: 4.3, rollDist: 4.2, rollTime: 0.78, coverSpeed: 1.3, aimSpeed: 1.9, radius: 0.32, halfHeight: 0.55,
  mag: 12, reserve: 36, aimAssistDeg: 11, medHeal: 45,
};
// Armes du héros. Fusil à canon scié : 2 coups, salve de plombs (dispersion gaussienne), dégâts dégressifs au-delà de 6 m,
// une grosse salve tue en ragdoll projeté dans l'axe du tir.
export const WEAPONS = {
  pistol: { name: 'Pistolet', mag: 12, fireDelay: 0.2, damage: 35, reloadTime: 1.3, range: 40, pellets: 1, pickup: 12 },
  shotgun: { name: 'Canon scié', mag: 2, fireDelay: 0.42, damage: 15, reloadTime: 1.45, range: 18, pellets: 9, spread: 0.065, falloff: [6, 18], pickup: 4 },
  // v0.33.0 (proposition d'Alec) : fusil d'assaut automatique, dispersion qui s'ouvre en rafale ; lance-roquettes à munitions rares.
  rifle: { name: "Fusil d'assaut", mag: 30, fireDelay: 0.1, damage: 26, reloadTime: 1.9, range: 45, pellets: 1, spread: 0.008, bloom: 0.003, bloomMax: 0.03, pickup: 30, start: 30, noise: 1.4 },
  rpg: { name: 'Lance-roquettes', mag: 1, fireDelay: 0.9, reloadTime: 2.3, range: 60, speed: 30, radius: 5.8, damage: 280, heroDamage: 70, impulse: 12, pickup: 1, start: 1, maxReserve: 4, noise: 3.2 },
};
export const WEAPON_ORDER = ['pistol', 'shotgun', 'rifle', 'rpg'];
export const WALKER = { hp: 70, speed: 1.15, attackRange: 1.15, damage: 14, attackTime: 1.8, hitAt: 0.75 };
// Coureur : infecté frais, rapide (sous le sprint du héros), fragile ; après une attaque il recule un instant (fenêtre de tir)
export const RUNNER = { hp: 45, speed: 3.3, attackRange: 1.15, damage: 10, attackTime: 1.25, hitAt: 0.5, recoil: 0.7 };
// Hurleur : sans avant-bras ; voit le héros à 16 m, hurle 2,2 s et appelle la horde (tir pendant le cri : interrompu)
export const SCREAMER = { hp: 85, speed: 0.95, sight: 16, screamTime: 2.2, callAt: 0.9, cooldown: 16 };
// Bruit et appels (horde.js). loud : pistolet 1, fusil 1,8, explosion 3. Jauge pleine à threshold, vidée de decay par seconde.
export const HORDE = { threshold: 6, decay: 0.9, grace: 35, firstGrace: 12, runners: [2, 3], screamRunners: [2, 4], maxAlive: 95, busy: 35,
  wakeBase: 6, wakePer: 5, lureTime: 5, lureRadius: 20, lureThrow: 10, lureStart: 1 };
// Lot 2 « Tout est une arme » (Dead Rising, Dying Light). Mêlée silencieuse : aucun bruit pour la horde.
// dur : coups avant de casser (la crosse ne casse pas). power : recul, et démembrement possible au-delà de 0,35.
export const MELEE = {
  crosse: { name: 'Crosse', dmg: 24, range: 1.7, arc: 1.3, cd: 0.55, hitAt: 0.17, clip: 'bash', speed: 1.5, power: 0.25, stun: 0.6 },
  barre: { name: 'Barre', dmg: 36, range: 1.9, arc: 1.6, cd: 0.6, hitAt: 0.2, clip: 'swing', speed: 1.6, power: 0.3, stun: 0.7, dur: 10, max: 3 },
  planche: { name: 'Planche', dmg: 30, range: 2.0, arc: 1.8, cd: 0.55, hitAt: 0.2, clip: 'swing', speed: 1.7, power: 0.35, stun: 0.8, dur: 6, max: 3 },
  batte: { name: 'Batte', dmg: 46, range: 1.9, arc: 1.7, cd: 0.7, hitAt: 0.3, clip: 'swing2', speed: 1.4, power: 0.5, stun: 0.9, dur: 8, max: 3 },
  hache: { name: 'Hachette', dmg: 60, range: 1.7, arc: 1.3, cd: 0.62, hitAt: 0.2, clip: 'swing', speed: 1.6, power: 0.55, stun: 0.6, dur: 6, max: 2, cut: 0.5 },
};
// objets du décor à lancer (un seul en main) : v vitesse, dmg et power à l'impact, fx à l'arrivée
export const THROWN = {
  brique: { name: 'Brique', v: 15, vy: 3.2, dmg: 42, power: 0.4, stun: 0.9, color: 0x9a4a34, size: [0.22, 0.07, 0.11] },
  parpaing: { name: 'Parpaing', v: 12, vy: 3.4, dmg: 70, power: 0.65, stun: 1.2, color: 0x8c8a84, size: [0.4, 0.2, 0.2] },
  bouteille: { name: 'Bouteille', v: 16, vy: 3, dmg: 12, power: 0.1, stun: 0.3, color: 0x3d7a3a, cyl: [0.04, 0.3], lure: 3 },
  pot: { name: 'Pot de fleurs', v: 14, vy: 3.2, dmg: 32, power: 0.35, stun: 0.8, color: 0xb86a3e, cyl: [0.12, 0.2] },
  bonbonne: { name: 'Bonbonne', v: 12, vy: 3.6, dmg: 20, power: 0.3, stun: 0.5, color: 0x3060a8, cyl: [0.13, 0.42], boom: true },
  extincteur: { name: 'Extincteur', v: 12, vy: 3.4, dmg: 25, power: 0.35, stun: 0.6, color: 0xc0221a, cyl: [0.08, 0.5], cloud: 3.5 },
};
// Blindé : casque et gilet ; de face, une balle de pistolet ricoche (dégâts × 0,15). Dos, fusil à bout portant, mêlée, explosion.
export const ARMORED = { hp: 110, speed: 0.95, attackRange: 1.15, damage: 16, attackTime: 1.9, hitAt: 0.8, front: 0.15 };
// Lot 3 « Les spéciaux » (D-33 ; State of Decay : Bloater, Feral, Juggernaut ; Dying Light : Bomber, Goon)
// Gonflé : lent ; à sa mort, nuage toxique (rayon r, durée t) qui ronge héros (dps) et zombies (zdps). Ne pas le tuer au contact.
export const BLOATER = { hp: 70, speed: 0.75, attackRange: 1.1, damage: 10, attackTime: 2.0, hitAt: 0.8, cloud: { r: 3.2, t: 8, dps: 8, zdps: 6 } };
// Bondisseur : grogne et se ramasse (windup), bondit sur le héros (3,5 à 9 m) ; touché, le héros tombe (down s) ; la roulade esquive.
// v0.32.0 (retour d'Alec : « saute trop loin trop vite ») : bond de 6,5 m au plus (9 avant), plus lent (~0,8 s pour 6 m au lieu de 0,55 s pour 9),
// signal plus long, sans anticipation du déplacement du héros : un pas de côté pendant le vol suffit.
export const LEAPER = { hp: 55, speed: 1.8, attackRange: 1.1, damage: 12, attackTime: 1.3, hitAt: 0.5, leapMin: 3.5, leapMax: 6.5, windup: 0.95, leapTime: 0.45, leapPerM: 0.06, recover: 1.5, cd: 6, leapDmg: 16, down: 1.0 };
// Colosse : grand, lent, très résistant ; balles × 0,5, salve rapprochée × 1,3, explosion × 2,5, mêlée × 0,6 ; ni étourdi ni projeté ; son coup renverse.
// v0.30.0 : plus coriace et plus vif (retour d'Alec, « trop simple en moyen »), et une charge : il se ramasse (0,9 s), fonce en ligne droite
// à 7 m/s ; touché, le héros tombe ; la roulade passe ; contre un mur, il reste sonné 1,8 s (fenêtre de tir). Recharge × D.charge.
// v0.35.0 (D-49) : budget d'ombres. Peu de zombies à l'écran : ombres normales pour tous. Foule (plus de `crowd` à l'écran, retour
// sous `calm`) : ombres réelles pour les `keep` plus proches, disque de contact pour les autres. Animation : mi-régime au loin.
export const SHADOWS = { crowd: 16, calm: 12, keep: 10, every: 0.3, enter: 0.6, hold: 3, crowdPR: 1.2 }; // entrée en foule presque immédiate, retour au calme après 3 s au moins ; crowdPR : résolution en foule (D-50)
export const ANIM_LOD = [[20, 0.03], [32, 0.06]]; // [distance au héros, pas minimal entre deux mises à jour de l'animation]
export const BRUTE = { hp: 850, speed: 1.0, attackRange: 1.75, damage: 34, attackTime: 2.0, hitAt: 0.95,
  chargeMin: 4.5, chargeMax: 14, windup: 0.9, chargeSpeed: 7, chargeTime: 1.6, chargeDmg: 30, chargeDown: 1.1, chargeCd: 7, chargeRecover: 1.3, wallStun: 1.8, bullet: 0.5, close: 1.3, explosive: 2.5, melee: 0.6, noStun: true, noRagdoll: true, slamDown: 0.8 };
// Difficulté (D-40) : moyen = réglages d'origine. horde : surcharge de HORDE ; dmg : dégâts reçus par le héros ;
// hp : PV des ennemis ; ammo : réserve de départ et munitions ramassées ; aim : dispersion des tirs des pillards (plus haut = moins précis) ;
// leap : délai entre deux bonds du Bondisseur.
export const DIFFICULTY = {
  facile: { label: 'Facile', horde: { runners: [1, 2], screamRunners: [1, 2], grace: 50, firstGrace: 20, threshold: 8, lureStart: 2 }, dmg: 0.6, hp: 0.8, ammo: 1.5, aim: 1.4, leap: 1.5, charge: 1.6 },
  moyen: { label: 'Moyen', horde: {}, dmg: 1, hp: 1, ammo: 1, aim: 1, leap: 1, charge: 1 },
  difficile: { label: 'Difficile', horde: { runners: [3, 5], screamRunners: [3, 5], grace: 25, firstGrace: 8, threshold: 5, lureStart: 0 }, dmg: 1.35, hp: 1.25, ammo: 0.7, aim: 0.75, leap: 0.7, charge: 0.7 },
};
export const RAIDER = { range: 13, hp: 90, damage: 9, shotDelay: 0.38, burst: [2, 3], hide: [1.3, 2.4], peek: 1.1, spread: 0.06 };

export const PHYS_BUDGET = { maxDebris: 70, debrisLife: 7, maxRagdolls: 6 };

export const BARREL = { hp: 30, radius: 5.2, damage: 160, heroDamage: 55, impulse: 9 };
