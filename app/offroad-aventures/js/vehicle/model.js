// Maillage du Defender, fusionné : caisse en 3 maillages (peinture, vitres, feux), une roue = un maillage.
// Avant M0 : ~118 maillages séparés (~240 appels de rendu avec les ombres).
import { T, scene } from '../render/ctx.js';
import { mergeParts, mt } from '../render/geom.js';
import { wheels, RAD } from './physics.js';
import { PI } from '../util.js';

const GRN = 0x4c6040, WHT = 0xeeeadf, BLK = 0x1d1f1d;
const paint = [], glass = [], lights = [];
const box = (list, w, h, d, c, x, y, z) => list.push([new T.BoxGeometry(w, h, d), c, mt(x, y, z)]);
const B = (w, h, d, c, x, y, z) => box(paint, w, h, d, c, x, y, z);
const G = (w, h, d, x, y, z) => box(glass, w, h, d, 0x1c2a31, x, y, z);

B(1.1, .16, 4, 0x2a2a28, 0, -.47, 0);               // châssis
B(1.28, .74, 4.3, GRN, 0, -.06, -.05);              // caisse centrale
for (const s of [-1, 1]) {
  B(.25, .74, 1.6, GRN, s * .765, -.06, 0);         // portes
  B(.25, .28, 1.3, GRN, s * .765, .17, 1.45);       // ailes avant
  B(.25, .28, 1.2, GRN, s * .765, .17, -1.5);       // ailes arrière
  B(.25, .44, .22, GRN, s * .765, -.13, -2.08);
  B(.11, .09, 1.06, BLK, s * .94, .04, 1.4); B(.11, .09, 1.06, BLK, s * .94, .04, -1.4); // élargisseurs
  G(.03, .4, .74, s * .857, .79, .38); G(.03, .4, .78, s * .857, .79, -.52); G(.03, .4, .7, s * .857, .79, -1.42);
  B(.06, .14, .2, BLK, s * .98, .6, .78);           // rétros
  lights.push([new T.CylinderGeometry(.11, .11, .06, 10).rotateX(PI / 2), 0xfff4c8, mt(s * .56, .15, 2.13)]);
  B(.12, .06, .04, 0xf2a33a, s * .56, -.04, 2.13); B(.1, .18, .04, 0xb3261e, s * .76, .02, -2.21);
  B(.05, .05, 2.7, BLK, s * .8, 1.23, -.6);
}
B(1.66, .12, 1.3, GRN, 0, .37, 1.45);               // capot
B(1.0, .3, .05, BLK, 0, .13, 2.11);                 // calandre
B(1.92, .18, .2, BLK, 0, -.32, 2.24); B(.5, .13, .12, 0x3a3a36, 0, -.32, 2.38); // pare-chocs + treuil
B(1.8, .14, .14, BLK, 0, -.34, -2.24);
B(1.7, .76, 2.9, GRN, 0, .69, -.6);                 // cellule
B(1.74, .07, 2.95, WHT, 0, 1.1, -.6);               // toit alpine
G(1.56, .48, .03, 0, .7, .86);                      // pare-brise
G(1.0, .38, .03, 0, .8, -2.06);
for (const z of [.6, -.1, -.8, -1.6]) B(1.65, .04, .05, BLK, 0, 1.23, z);
B(1.1, .08, .08, BLK, 0, 1.3, .68); for (const x of [-.4, -.13, .13, .4]) box(lights, .14, .1, .04, 0xfff4c8, x, 1.3, .73);
B(.11, .85, .11, BLK, .93, .62, .92); B(.16, .1, .22, BLK, .93, 1.08, .98);        // snorkel
paint.push([new T.CylinderGeometry(.38, .38, .24, 12).rotateX(PI / 2), BLK, mt(0, .35, -2.3)]);        // roue de secours
paint.push([new T.CylinderGeometry(.22, .22, .25, 8).rotateX(PI / 2), 0xd8d2c0, mt(0, .35, -2.31)]);
B(.17, .42, .32, 0x5a6b3a, -.45, 1.46, -1.65); B(.17, .42, .32, 0xb3261e, -.2, 1.46, -1.65);          // jerricans
paint.push([new T.CylinderGeometry(.17, .17, 1.3, 8).rotateZ(PI / 2), 0x2f4b5c, mt(0, 1.42, -.45)]);  // tente roulée
B(.62, .26, .5, 0xb8a27a, .35, 1.38, -1.4);

// Saleté : la boue monte sur le bas de caisse et couvre les roues ; l'eau la lave.
export const dirtU = { value: 0 };
function dirty(m, full) {
  m.onBeforeCompile = s => {
    s.uniforms.uDirt = dirtU;
    s.vertexShader = 'varying float vDy;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvDy=position.y;');
    s.fragmentShader = 'uniform float uDirt;varying float vDy;\n' + s.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n{float m=uDirt*' + (full ? '1.' : 'smoothstep(.85,-.55,vDy)') + ';diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.12,.075),clamp(m,0.,.88));}');
  };
  m.customProgramCacheKey = () => 'dirt' + (full ? 1 : 0);   // sinon caisse et roues partagent le même programme
  return m;
}
export const carG = new T.Group();
const body = new T.Group(); carG.add(body); scene.add(carG);
const mesh = (geo, mat) => { const m = new T.Mesh(geo, mat); m.castShadow = true; body.add(m); return m; };
mesh(mergeParts(paint), dirty(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), false));
mesh(mergeParts(glass), new T.MeshPhongMaterial({ color: 0xffffff, vertexColors: true, shininess: 110, specular: 0x8fb2c2, flatShading: true }));
mesh(mergeParts(lights), new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x5e5426 }));

// Roue : pneu, jante, moyeu et 12 crampons dans un seul maillage partagé par les 4 roues.
const wheelParts = [
  [new T.CylinderGeometry(RAD, RAD, .3, 14).rotateZ(PI / 2), 0x222321, mt(0, 0, 0)],
  [new T.CylinderGeometry(.25, .25, .32, 10).rotateZ(PI / 2), 0xd8d2c0, mt(0, 0, 0)],
  [new T.BoxGeometry(.33, .05, .05), 0x8f8a7c, mt(0, 0, 0)],
];
for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; wheelParts.push([new T.BoxGeometry(.31, .07, .13), 0x2c2d2a, mt(0, Math.cos(a) * .43, Math.sin(a) * .43, a)]); }
const wheelGeo = mergeParts(wheelParts), wheelMat = dirty(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), true);
export const wheelViz = wheels.map(wh => {
  const piv = new T.Group(), spin = new T.Mesh(wheelGeo, wheelMat);
  spin.castShadow = true; piv.add(spin); body.add(piv); piv.position.copy(wh.hp);
  return { piv, spin };
});

// Cargaison sanglée sur la galerie (visible quand le 4x4 est chargé).
export const cargoG = (() => {
  const p = [];
  for (const [x, z, w, h, c] of [[-.38, -.35, .62, .48, 0x9a7a4c], [.36, -.4, .56, .42, 0x8a6c42], [0, -1.15, 1.25, .38, 0x6f7f4a]]) p.push([new T.BoxGeometry(w, h, .7), c, mt(x, 1.38 + h / 2, z)]);
  p.push([new T.BoxGeometry(1.5, .04, .05), 0xf2a33a, mt(0, 1.88, -.38)], [new T.BoxGeometry(1.5, .04, .05), 0xf2a33a, mt(0, 1.79, -1.15)]);
  const m = new T.Mesh(mergeParts(p), dirty(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), false)); m.castShadow = true; m.visible = false; body.add(m); return m;
})();

// Équipements visibles achetés au garage : jerricans et plaques sur la galerie, caisse relevée par la suspension.
const rackKit = (() => {
  const p = [];
  for (const x of [-.55, -.3, .3, .55]) p.push([new T.BoxGeometry(.17, .42, .32), x < 0 ? 0x5a6b3a : 0xb3261e, mt(x, 1.46, .42)]);
  for (const s of [-1, 1]) p.push([new T.BoxGeometry(.06, .3, 1.1), 0xd9822b, mt(s * .9, 1.3, -.9)]);   // plaques de désensablement
  const m = new T.Mesh(mergeParts(p), dirty(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), false)); m.castShadow = true; m.visible = false; body.add(m); return m;
})();
export function setKit(owned) {
  rackKit.visible = !!owned.rack;
  for (const v of wheelViz) v.spin.scale.set(owned.tires ? 1.18 : 1, 1, 1);   // pneus boue : plus larges
}
