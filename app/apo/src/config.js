// Tuning central. Les valeurs de gameplay vivent ici, pas dans le code.
export const VERSION = '0.10.1';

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
  mag: 12, reserve: 36, fireDelay: 0.2, damage: 35, reloadTime: 1.3,
  aimAssistDeg: 11, range: 40,
};
// Armes du héros. Fusil à canon scié : 2 coups, salve de plombs (dispersion gaussienne), dégâts dégressifs au-delà de 6 m,
// une grosse salve tue en ragdoll projeté dans l'axe du tir.
export const WEAPONS = {
  pistol: { name: 'Pistolet', mag: 12, fireDelay: 0.2, damage: 35, reloadTime: 1.3, range: 40, pellets: 1, pickup: 12 },
  shotgun: { name: 'Canon scié', mag: 2, fireDelay: 0.42, damage: 15, reloadTime: 1.45, range: 18, pellets: 9, spread: 0.065, falloff: [6, 18], pickup: 4 },
};
export const WALKER = { hp: 70, speed: 1.15, attackRange: 1.15, damage: 14, attackTime: 1.8, hitAt: 0.75 };
export const RAIDER = { range: 13, hp: 90, damage: 9, shotDelay: 0.38, burst: [2, 3], hide: [1.3, 2.4], peek: 1.1, spread: 0.06 };

export const COVER_HP = { sandbags: 70, crate: 40, concrete: 140, car: 110 };
export const PHYS_BUDGET = { maxDebris: 70, debrisLife: 7, maxRagdolls: 4 };

export const BARREL = { hp: 30, radius: 5.2, damage: 160, heroDamage: 55, impulse: 9 };
