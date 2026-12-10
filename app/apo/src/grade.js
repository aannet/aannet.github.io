import * as THREE from 'three';

// Étalonnage dans les shaders (aucune passe plein écran) : appliqué juste après le tone mapping de chaque matériau three.
// Désaturation, virage froid dans les ombres / chaud dans les hautes lumières, courbe de contraste douce.
// À installer avant la première compilation (ShaderChunk est global, la clé de programme n'en dépend pas).
export function installGrade({ sat = 1, shadow = [1, 1, 1], high = [1, 1, 1], contrast = 0, lift = 0 } = {}) {
  const v = (a) => `vec3(${a.map((x) => x.toFixed(3)).join(',')})`;
  THREE.ShaderChunk.tonemapping_fragment = `
#if defined( TONE_MAPPING )
  gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
  {
    vec3 gc = gl_FragColor.rgb;
    float gl = dot( gc, vec3( .2126, .7152, .0722 ) );
    gc = mix( vec3( gl ), gc, ${sat.toFixed(3)} );
    gc *= mix( ${v(shadow)}, ${v(high)}, smoothstep( .0, .55, gl ) );
    gc = clamp( gc + ${lift.toFixed(3)} * ( 1. - gc ), 0., 1. );
    gc = sqrt( gc ); // courbe en espace perceptif (≈ sRGB) : pivot au gris moyen, pas au gris linéaire 0,5 qui assombrirait tout
    gc = mix( gc, gc * gc * ( 3. - 2. * gc ), ${contrast.toFixed(3)} );
    gl_FragColor.rgb = gc * gc;
  }`;
}
