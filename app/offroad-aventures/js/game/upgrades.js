// Améliorations du 4x4 : chacune change une valeur de la fiche véhicule (VEH), avec un effet qu'on sent en conduisant.
import { VEH, VEH_BASE } from '../vehicle/physics.js';

export const UPGRADES = [
  { id: 'tires', name: 'Pneus boue', price: 900, line: 'Accroche nettement mieux dans la boue, même en gamme haute.', apply: v => { v.mudGrip = 1.2; v.slick = .22; v.lug = .55; } },
  { id: 'rack', name: 'Galerie et jerricans', price: 700, line: 'Réservoir de 28 à 40 L : on part plus loin sans ravitailler.', apply: v => { v.tank = 40; } },
  { id: 'susp', name: 'Suspension renforcée', price: 1200, line: 'Les chocs abîment deux fois moins la cargaison (rochers, souches).', apply: v => { v.shockMin = 5.5; v.shockMul = .5; } },
  { id: 'winch', name: 'Treuil renforcé', price: 1000, line: 'Câble de 30 à 45 m, traction 60 % plus forte.', apply: v => { v.winchLen = 45; v.winchPull = 61000; } },
  { id: 'engine', name: 'Moteur préparé', price: 1500, line: 'Couple +20 %, vitesse max +12 %. Consomme 8 % de plus.', apply: v => { v.power = 1.2; v.vmax = 1.12; v.fuelMul = 1.08; } },
];
// Recalcule la fiche à partir de l'origine et des améliorations possédées (owned : { id: true })
export function applyUpgrades(owned) {
  Object.assign(VEH, VEH_BASE);
  for (const u of UPGRADES) if (owned[u.id]) u.apply(VEH);
  return VEH;
}
