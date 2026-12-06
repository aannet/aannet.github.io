// Moments de la journée : un préréglage par contrat (pas de cycle continu). Données pures, testables sous Node.
// La fiche MOOD est lue par le rendu (soleil, ciel, brouillard, eau) et, à partir de v0.12.2, par la physique.
//   sun : direction vers le soleil · sunC / sunI : couleur et intensité · hemiS / hemiG / hemiI : ciel, sol, intensité
//   zen / hor / glow : zénith, horizon (aussi couleur du brouillard), halo autour du soleil · fogN / fogF : brouillard
//   sea / seaSpec : mer · tint : teinte des eaux dessinées sans éclairage (rivière, écume) · birds / crickets : ambiance sonore
export const MOMENTS = {
  dawn: { id: 'dawn', name: 'Aube', icon: '🌅', sun: [.8, .34, .5], sunC: 0xffc196, sunI: 2.6, hemiS: 0xeed8e6, hemiG: 0x7c6a5c, hemiI: 1.2,
    zen: 0x7f93c6, hor: 0xf4c3a8, glow: 0xffd09a, fogN: 35, fogF: 190, sea: 0x5f93b5, seaSpec: 0xffc8a0, tint: [1, .9, .9], birds: 1.7, crickets: 0 },
  noon: { id: 'noon', name: 'Midi', icon: '☀️', sun: [-.5, 1, .38], sunC: 0xfff0d6, sunI: 3.1, hemiS: 0xdcefff, hemiG: 0x6a5638, hemiI: 1.05,
    zen: 0x5ea6d6, hor: 0xa9d2e6, glow: 0xfff4d8, fogN: 70, fogF: 240, sea: 0x2c9fc6, seaSpec: 0xa8e4ff, tint: [1, 1, 1], birds: 1, crickets: 0 },
  golden: { id: 'golden', name: 'Golden hour', icon: '🌇', sun: [-.82, .34, -.46], sunC: 0xffb466, sunI: 2.8, hemiS: 0xffe6c8, hemiG: 0x725a40, hemiI: 1.0,
    zen: 0x6d93c4, hor: 0xffc27e, glow: 0xffb45c, fogN: 80, fogF: 260, sea: 0x3d84a6, seaSpec: 0xffc07a, tint: [1.08, .92, .76], birds: .6, crickets: 1 },
};
export const ORDER = ['dawn', 'noon', 'golden'];
// Hasard : tiré de la graine de l'île et du numéro de contrat (même moment pour tout le monde sur l'île du jour)
export function momentFor(seed, n) { let h = 2166136261; for (const c of 'm' + seed + ':' + n) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ORDER[(h >>> 0) % ORDER.length]; }
export const MOOD = { ...MOMENTS.noon };
export function setMood(id) { Object.assign(MOOD, MOMENTS[id] || MOMENTS.noon); return MOOD; }
