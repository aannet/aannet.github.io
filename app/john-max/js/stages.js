// Données de chaque stage : thème du décor, zones et vagues, pool d'ennemis, props, vitrines, armes, musique.
// Le stage joué vient de l'URL (?stage=2) ; le passage au suivant recharge la page (rien à démonter).
export const LAST_STAGE = 3;
export const STAGE_N = Math.min(LAST_STAGE, Math.max(1, +new URLSearchParams(location.search).get('stage') || 1));

// disposition de base d'une zone de 18 m (caisses, poubelles), reprise et décalée zone par zone
const BASE_PROPS = [
  { kind: 'crate', x: 2.6, z: -1.2, y: 0.28 }, { kind: 'crate', x: 2.6, z: -1.2, y: 0.84 }, { kind: 'crate', x: 3.2, z: -1.25, y: 0.28 },
  { kind: 'crate', x: -4.2, z: 0.6, y: 0.28 }, { kind: 'can', x: -2.4, z: -1.35, y: 0.36 }, { kind: 'can', x: -1.8, z: -1.4, y: 0.36 },
  { kind: 'can', x: 5.6, z: 0.9, y: 0.36 }, { kind: 'crate', x: 6.6, z: -1.1, y: 0.28 }, { kind: 'can', x: 7.3, z: -1.3, y: 0.36 },
  { kind: 'crate', x: -6.5, z: -1.2, y: 0.28 },
];
// une caisse isolée par zone cache de la nourriture ; flip : disposition miroir (variante)
const zoneProps = (offs, flip = false) => offs.flatMap((off) => BASE_PROPS.map((d) => ({ ...d, x: off + (flip ? -d.x : d.x), food: off > 0 && d.x === -4.2 })));

export const STAGES = {
  1: {
    theme: 'street',
    place: 'NEO-TOKYO',
    zones: [
      { x0: -9, x1: 9, name: 'SEC-01', waves: [['thug', 'thug'], ['thug', 'thrower']] },
      { x0: 9, x1: 27, name: 'SEC-02', waves: [['rusher', 'thug'], ['thug', 'rusher', 'thrower'], ['thug', 'rusher', 'thug', 'thrower']] },
      { x0: 27, x1: 45, name: 'SEC-03', waves: [['brute', 'thug'], ['thrower', 'thug', 'rusher'], ['brute', 'thug', 'rusher', 'thug']] },
      { x0: 45, x1: 63, name: 'SEC-04', boss: true, waves: [['boss']] },
    ],
    pool: { thug: 3, rusher: 1, brute: 1, thrower: 1, boss: 1 },
    bossName: 'ONI',
    rageAdds: ['thug', 'thug'],
    props: [
      ...zoneProps([0, 18, 36]),
      { kind: 'can', x: 47.5, z: -1.35, y: 0.36 }, { kind: 'can', x: 60.5, z: 0.9, y: 0.36 },
      { kind: 'crate', x: 49, z: 0.7, y: 0.28, food: true }, { kind: 'crate', x: 59, z: -1.2, y: 0.28, food: true },
    ],
    glass: [ // abribus
      { x: -6.6, z0: -1.45, z1: -0.45 }, { x: 5.9, z0: -0.2, z1: 0.8 },
      { x: 29.4, z0: -1.45, z1: -0.45 }, { x: 41.9, z0: -0.2, z1: 0.8 },
    ],
    weapons: [{ type: 'bat', x: -6.8, z: 0.3 }, { type: 'pipe', x: 14, z: 1.0 }, { type: 'sign', x: 34.5, z: -0.6 }],
    music: { transpose: 0, bpm: 120, track: 'pink', boss: 'portal' },
    rank: [32000, 24000, 16000], // seuils S, A, B (en dessous : C)
    moods: [0xff4fa0, 0x3fe0ff, 0xffa040, 0xff3040], // lumière d'ambiance par zone : on sent qu'on avance
  },
  2: {
    theme: 'metro',
    place: 'KYŪ-SHINJUKU METRO',
    zones: [
      { x0: -9, x1: 9, name: 'PLATFORM 1', waves: [['knife', 'thug'], ['thug', 'knife']] },
      { x0: 9, x1: 27, name: 'PLATFORM 2', waves: [['rusher', 'knife'], ['brute', 'thug', 'knife'], ['knife', 'rusher', 'thug', 'thrower']] },
      { x0: 27, x1: 45, name: 'PLATFORM 3', waves: [['thrower', 'rusher', 'knife'], ['brute', 'knife', 'thug'], ['brute', 'knife', 'rusher', 'knife']] },
      { x0: 45, x1: 63, name: 'TUNNEL', boss: true, waves: [['boss2']] },
    ],
    pool: { thug: 2, knife: 2, rusher: 1, brute: 1, thrower: 1, boss2: 1 },
    bossName: 'KAGE',
    rageAdds: ['knife', 'knife'],
    props: [
      ...zoneProps([0, 18, 36], true),
      { kind: 'can', x: 48, z: 0.9, y: 0.36 }, { kind: 'crate', x: 50, z: -1.2, y: 0.28, food: true },
      { kind: 'crate', x: 58.5, z: 0.7, y: 0.28, food: true }, { kind: 'can', x: 61, z: -1.35, y: 0.36 },
    ],
    glass: [ // vitres des anciens guichets
      { x: 13.5, z0: -1.45, z1: -0.45 }, { x: 31.5, z0: -0.2, z1: 0.8 },
    ],
    weapons: [{ type: 'pipe', x: -6.5, z: 0.6 }, { type: 'bat', x: 20, z: -0.8 }, { type: 'sign', x: 38, z: 0.9 }],
    music: { transpose: -5, bpm: 112, track: 'portal' },
    rank: [36000, 27000, 18000],
    moods: [0x86ffd0, 0x6a9cff, 0xffb040, 0xb060ff],
  },
  3: {
    theme: 'park',
    place: 'SHINJUKU GYOEN',
    zones: [
      { x0: -9, x1: 9, name: 'GATE', waves: [['thug', 'thug'], ['thrower', 'thug', 'knife']] },
      { x0: 9, x1: 27, name: 'MAPLE ROW', waves: [['rusher', 'knife'], ['brute', 'thug', 'thrower'], ['knife', 'rusher', 'thug', 'thug']] },
      { x0: 27, x1: 45, name: 'POND', waves: [['brute', 'knife', 'thrower'], ['rusher', 'knife', 'thug'], ['brute', 'brute', 'knife', 'thrower']] },
      { x0: 45, x1: 63, name: 'PAVILION', boss: true, waves: [['boss']] },
    ],
    pool: { thug: 2, knife: 2, rusher: 1, brute: 2, thrower: 1, boss: 1 },
    bossName: 'ONI',
    rageAdds: ['thug', 'knife'],
    props: [
      ...zoneProps([0, 18, 36]),
      { kind: 'can', x: 48, z: -1.35, y: 0.36 }, { kind: 'crate', x: 51, z: 0.7, y: 0.28, food: true },
      { kind: 'crate', x: 59, z: -1.2, y: 0.28, food: true }, { kind: 'can', x: 61, z: 0.9, y: 0.36 },
    ],
    glass: [],
    weapons: [{ type: 'bat', x: -6, z: -0.6 }, { type: 'sign', x: 21, z: 0.8 }, { type: 'pipe', x: 39, z: -0.8 }],
    music: { transpose: 0, bpm: 120, track: 'pink', boss: 'portal' },
    rank: [36000, 27000, 18000],
    moods: [0xffa860, 0xff7a40, 0xffc070, 0xff5040],
  },
};
export const S = STAGES[STAGE_N];
