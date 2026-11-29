import * as THREE from 'three';
import { CFG } from './config.js';
import { sfx } from './audio.js';

// Coups calés sur les clips. Les temps sont en secondes DE CLIP (mesurés sur les animations) :
// active = hitbox active, cancel = enchaînement possible, end = sortie vers la garde.
// rec = clip de récupération joué ensuite (l'annulation reste ouverte pendant).
// speed accélère le clip : la préparation devient plus nerveuse sans retoucher l'animation.
export const FIST_COMBO = [
  { name: 'jab', clip: 'Punch_Jab', speed: 1.3, active: [0.16, 0.27], cancel: 0.27, end: 0.6, tip: 'fistL', r: 0.24, dmg: 8, heavy: false, lunge: 0.9 },
  { name: 'cross', clip: 'Punch_Cross', speed: 1.3, active: [0.22, 0.34], cancel: 0.36, end: 0.72, tip: 'fistR', r: 0.24, dmg: 10, heavy: false, lunge: 1.1 },
  { name: 'hook', clip: 'Melee_Hook', rec: 'Melee_Hook_Rec', speed: 1.0, active: [0.17, 0.3], cancel: 0.4, tip: 'fistR', r: 0.3, dmg: 24, heavy: true, lunge: 0 },
];
// Lanceur vertical. Pas d'uppercut dans les packs gratuits : le crochet, plus rapide, en tient lieu.
export const UPPERCUT = { name: 'upper', clip: 'Melee_Hook', rec: 'Melee_Hook_Rec', speed: 1.2, active: [0.15, 0.3], cancel: 0.4, tip: 'fistR', r: 0.32, dmg: 14, heavy: true, launcher: true, lunge: 0.3 };

// Coup de pied (clip généré, kick.js) : plus de portée que les poings, coup lourd qui repousse sans envoyer trop loin.
// Il casse l'armure du costaud et sert de finisseur après un jab ou un cross.
// Seul, il fait chanceler (et casse l'armure d'un ennemi qui prépare son coup) ; en finisseur après jab / cross, il renverse.
export const KICK = { name: 'kick', clip: 'Kick', speed: 1.0, active: [0.14, 0.28], cancel: 0.34, end: 0.48, tip: 'footR', r: 0.34, dmg: 13, heavy: false, kick: true, breakArmor: true, stagger: 2.5, lunge: 0.6 };
export const KICK_FIN = { ...KICK, name: 'kickFin', speed: 1.15, dmg: 15, heavy: true, breakArmor: false, wk: 0.75, lunge: 0.7 };

// Coup aérien : le cross part de sa préparation puis reste tendu (hold) et actif jusqu'à la réception.
export const AIR_STRIKE = { name: 'air', clip: 'Punch_Cross', from: 0.1, speed: 1.7, active: [0.18, 0.4], hold: 0.3, cancel: 9, tip: 'fistR', r: 0.36, dmg: 14, heavy: true, lunge: 0 };

// Charged Punch : le cross repart de sa frame de préparation (0,1 s), plus vite et avec une grosse fenêtre.
export const CHARGED = { name: 'charged', clip: 'Punch_Cross', from: 0.1, speed: 1.5, active: [0.2, 0.38], cancel: 0.62, end: 0.82, tip: 'fistR', r: 0.42, dmg: 20, heavy: true, charged: true, lunge: 2.4 };

// Smash : l'uppercut, réservé à la jauge pleine. Les effets de zone se déclenchent au début de la fenêtre active.
// L'onde part à smashAt (poing au contact), pas au début de la fenêtre : l'éclair tombe avec la frappe.
export const SMASH = { ...UPPERCUT, name: 'smash', smash: true, speed: 0.9, active: [0.25, 0.36], smashAt: 0.25 };

const _l = new THREE.Vector3();

// Résolution d'un coup du héros sur un ennemi debout.
export function resolveHit(game, A, enemy, point, k = 1) {
  const { juice, time, hero } = game;
  const dir = Math.sign(enemy.x - hero.x) || hero.facing;
  if (A.charged) return resolveCharged(game, enemy, point, dir, hero.chargeK * k);
  hero.gainSpecial(A.heavy ? CFG.specialHeavy : CFG.specialHit);
  // armure évaluée avant les dégâts : un boss qui encaisse sans broncher n'en prend qu'une part (sa fenêtre de punition compte)
  const armored = enemy.resists(A, A.heavy);
  const dmg = A.dmg * CFG.damageMult * (armored && enemy.T.boss ? CFG.bossArmorDmg : 1);
  enemy.hp -= dmg;
  award(game, dmg);
  const ko = enemy.hp <= 0;
  const heavy = A.heavy || ko;

  // ennemi en pleine attaque : un coup léger le blesse sans l'interrompre (il faut un coup lourd, une arme, une saisie)
  if (!ko && armored) {
    time.hitstop(heavy ? CFG.hitstopHeavy * 0.6 : CFG.hitstopLight * 0.6);
    juice.shake(heavy ? CFG.shakeHeavy * 0.5 : CFG.shakeLight * 0.5);
    juice.flash(enemy.rig);
    juice.sparks(point, dir, 6 * CFG.particles, 0, [1, 0.35, 0.24]);
    sfx.at(enemy.x); if (A.weapon) sfx[A.sfx](); else sfx.punch(heavy);
    game.ui.combo();
    if (ko) game.onKO(enemy);
    return;
  }

  // armes : hitstop (wh), secousse (ws), projection (wk) et son propres à chaque arme
  time.hitstop(A.weapon ? A.wh : heavy ? CFG.hitstopHeavy : CFG.hitstopLight);
  juice.shake((heavy ? CFG.shakeHeavy : CFG.shakeLight) * (A.ws || 1));
  if (heavy) juice.camPunch(CFG.camPunch * (A.weapon ? 1.4 : 1));
  juice.flash(enemy.rig);
  juice.hit(point, dir, A.weapon ? 2 : heavy ? 1 : 0, enemy.headPos(_l), A.weapon ? 'blade' : heavy ? 'heavy' : 'light');
  sfx.at(enemy.x); if (A.weapon) sfx[A.sfx](); else sfx.punch(heavy);
  game.ui.combo();

  // le costaud ne tombe pas sur un coup de pied (il chancelle) : crochet, charge, arme, projection ou smash
  const down = heavy && !(enemy.T.armor && A.kick && !ko);
  if (A.launcher) {
    enemy.heavyHit({ x: dir * CFG.upperX, y: CFG.upperUp });
  } else if (down) {
    const m = A.wk || 1;
    enemy.heavyHit({ x: dir * CFG.knockHeavy * m, y: CFG.knockUp * (A.weapon ? 1.2 : 1) * (ko ? 1.15 : 1) });
  } else {
    enemy.lightHit(dir, heavy ? 2.5 : A.stagger || 1);
  }
  if (ko) game.onKO(enemy);
}

// Score : dégâts × 10, multipliés par le combo en cours (+10 % par coup, plafonné à ×3)
export function award(game, dmg) {
  game.ui.addScore(Math.round(dmg * 10 * (1 + Math.min(game.ui.comboN, 20) * 0.1)));
}

// Charged Punch : dégâts et projection selon la charge (k de 0 à 1), énergie orange, onde de choc.
function resolveCharged(game, enemy, point, dir, k) {
  const { juice, time } = game;
  const armored = enemy.resists(CHARGED, true);
  const dmg = (CHARGED.dmg + 30 * k) * CFG.damageMult * (armored && enemy.T.boss ? CFG.bossArmorDmg : 1);
  enemy.hp -= dmg;
  award(game, dmg);
  game.hero.gainSpecial(CFG.specialHeavy * (1 + k));
  const ko = enemy.hp <= 0;
  if (!ko && armored) { // boss : encaisse sans tomber
    time.hitstop(CFG.hitstopHeavy); juice.shake(CFG.shakeHeavy); juice.flash(enemy.rig); juice.energyBurst(point, 0.6 + k); sfx.charged(k); game.ui.combo();
    return;
  }
  time.hitstop(CFG.hitstopHeavy + 0.1 * k);
  if (k > 0.95) time.slowmo(0.35);
  juice.shake(CFG.shakeHeavy * (1.1 + 0.6 * k));
  juice.camPunch(CFG.camPunch * (1.5 + k));
  juice.flash(enemy.rig);
  juice.hit(point, dir, 2, enemy.headPos(_l), 'heavy');
  juice.energyBurst(point, 0.6 + k);
  if (k > 0.95) juice.scorch(enemy.x, enemy.z); // charge pleine : brûlure au sol
  sfx.charged(k);
  game.ui.combo();
  enemy.heavyHit({ x: dir * CFG.knockHeavy * (1 + CFG.chargeKnock * k * 0.6), y: CFG.knockUp * (1 + 0.4 * k) });
  if (ko) game.onKO(enemy);
}

// Projection d'un ennemi saisi : dégâts immédiats, puis chute animée (renverse ceux qu'il percute)
export function resolveThrow(game, enemy, dir) {
  enemy.hp -= CFG.throwDmg * CFG.damageMult;
  award(game, CFG.throwDmg * CFG.damageMult);
  game.hero.gainSpecial(CFG.specialHeavy);
  enemy.bowled.clear();
  enemy.knock(dir * CFG.throwV, CFG.throwUp);
  enemy.facing = -dir;
  game.juice.shake(CFG.shakeHeavy * 0.7);
  sfx.whoosh(true);
  game.ui.combo();
  if (enemy.hp <= 0) game.onKO(enemy);
}

// Coup sur un ennemi en l'air (chute animée) : on le relance (juggle).
export function resolveJuggle(game, A, enemy, point) {
  const { juice, time, hero } = game;
  const m = A.wk || 1;
  const dir = Math.sign(enemy.x - hero.x) || hero.facing;
  hero.gainSpecial(CFG.specialHit);
  if (A.launcher) enemy.juggle(dir * CFG.upperX, CFG.upperUp * 0.85);
  else enemy.juggle(dir * CFG.juggleX * (A.heavy ? 2.5 * m : 1), CFG.juggleUp * (A.heavy ? 1.15 : 1));
  enemy.t = 0; // relance le délai de relevé / respawn tant qu'on le garde en l'air
  if (!enemy.ko) {
    enemy.hp -= A.dmg * CFG.damageMult * 0.6;
    award(game, A.dmg * CFG.damageMult * 0.6 * 1.5); // bonus aérien
    if (enemy.hp <= 0) game.onKO(enemy);
  }
  time.hitstop((A.heavy ? CFG.hitstopHeavy : CFG.hitstopLight) * 0.8);
  juice.shake(A.heavy ? CFG.shakeHeavy * 0.8 : CFG.shakeLight);
  juice.flash(enemy.rig);
  juice.hit(point, Math.sign(point.x - hero.x) || hero.facing, A.weapon ? 2 : A.heavy ? 1 : 0, enemy.headPos(_l), A.weapon ? 'blade' : A.heavy ? 'heavy' : 'light');
  sfx.at(enemy.x); if (A.weapon) sfx[A.sfx](); else sfx.punch(A.heavy);
  game.ui.combo();
}
