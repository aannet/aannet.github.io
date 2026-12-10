// Injection de code dans les shaders Three.js (onBeforeCompile) : une seule façon de faire pour tout le jeu.
// patch = { uniforms, vertex: [[repère, remplacement], …], fragment: [[…], …] } ; key : clé de cache du programme.
export function patchShader(mat, key, { uniforms = null, vertex = [], fragment = [] } = {}) {
  mat.onBeforeCompile = (sh) => {
    if (uniforms) Object.assign(sh.uniforms, uniforms);
    for (const [a, b] of vertex) sh.vertexShader = sh.vertexShader.replace(a, b);
    for (const [a, b] of fragment) sh.fragmentShader = sh.fragmentShader.replace(a, b);
  };
  if (key) mat.customProgramCacheKey = () => key;
  if (uniforms) mat.userData.u = uniforms; // le nettoyage libère les textures non partagées qu'ils portent
  return mat;
}
// UV recadrée dans une tuile d'atlas choisie par l'attribut d'instance aTile
export const tileUv = (cols, rows, inset = 0) => [
  ['#include <common>', '#include <common>\nattribute float aTile;'],
  ['#include <uv_vertex>', `#include <uv_vertex>
  vMapUv = ${inset ? `clamp(vMapUv, 0.0, 1.0) * ${(1 / cols - 2 * inset).toFixed(4)} + ${inset.toFixed(4)}` : `vMapUv * vec2(${1 / cols}, ${1 / rows})`} + vec2(mod(aTile, ${cols.toFixed(1)}) * ${1 / cols}, floor(aTile / ${cols.toFixed(1)}) * ${1 / rows});`],
];
