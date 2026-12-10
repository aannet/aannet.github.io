// Tuning central. Les valeurs de gameplay vivent ici, pas dans le code.
export const VERSION = '0.23.0';

export const PHYS_HZ = 60;
export const DT = 1 / PHYS_HZ;
export const MAX_SUBSTEPS = 4;

// Groupes de collision Rapier (16 bits appartenance | 16 bits filtre)
export const G = {
  STATIC: 1, COVER: 2, HERO: 4, ENEMY: 8, DEBRIS: 16, PROP: 32, RAGDOLL: 64, GROUND: 128,
};
export const groups = (member, filter) => (member << 16) | filter;
export const ALL = 0xffff;

export const HERO = {
  hp: 100, speed: 2.1, sprintSpeed: 4.3, rollDist: 4.2, rollTime: 0.78, coverSpeed: 1.3, aimSpeed: 1.9, radius: 0.32, halfHeight: 0.55,
  mag: 12, reserve: 36, fireDelay: 0.2, damage: 35,
  aimAssistDeg: 11, range: 40,
};
// Armes du héros. Fusil à canon scié : 2 coups, salve de plombs (dispersion gaussienne), dégâts dégressifs au-delà de 6 m,
// une grosse salve tue en ragdoll projeté dans l'axe du tir.
export const WEAPONS = {
  pistol: { name: 'Pistolet', mag: 12, fireDelay: 0.2, damage: 35, reloadTime: 1.3, range: 40, pellets: 1, pickup: 12 },
  shotgun: { name: 'Canon scié', mag: 2, fireDelay: 0.42, damage: 15, reloadTime: 1.45, range: 18, pellets: 9, spread: 0.065, falloff: [6, 18], pickup: 4 },
};
export const WALKER = { hp: 70, speed: 1.15, attackRange: 1.15, damage: 14, attackTime: 1.8, hitAt: 0.75 };
// Coureur : infecté frais, rapide (sous le sprint du héros), fragile ; après une attaque il recule un instant (fenêtre de tir)
export const RUNNER = { hp: 45, speed: 3.3, attackRange: 1.15, damage: 10, attackTime: 1.25, hitAt: 0.5, recoil: 0.7 };
// Hurleur : sans avant-bras ; voit le héros à 16 m, hurle 2,2 s et appelle la horde (tir pendant le cri : interrompu)
export const SCREAMER = { hp: 85, speed: 0.95, sight: 16, screamTime: 2.2, callAt: 0.9, cooldown: 16 };
// Bruit et appels (horde.js). loud : pistolet 1, fusil 1,8, explosion 3. Jauge pleine à threshold, vidée de decay par seconde.
export const HORDE = { threshold: 6, decay: 0.9, grace: 28, firstGrace: 10, runners: [3, 5], screamRunners: [4, 6], maxAlive: 95, busy: 35,
  wakeBase: 6, wakePer: 5, lureTime: 5, lureRadius: 20, lureThrow: 10, lureStart: 1 };
export const RAIDER = { range: 13, hp: 90, damage: 9, shotDelay: 0.38, burst: [2, 3], hide: [1.3, 2.4], peek: 1.1, spread: 0.06 };

export const PHYS_BUDGET = { maxDebris: 70, debrisLife: 7, maxRagdolls: 6 };

export const BARREL = { hp: 30, radius: 5.2, damage: 160, heroDamage: 55, impulse: 9 };
