// Planche d'icônes du HUD (D-43) : silhouettes originales en <symbol>, remplies avec currentColor.
// Armes à feu en 64×32, le reste en 24×24. Utilisation : <svg><use href="#i-pistol"/></svg>.
const P = 'M6 9h40l3 2v6H28l-1.6 2.6 2.8 1.1-.9 2.3-3.2-1.3L22 29h-9l3.4-11H9l-3-3z';
const S = {
  pistol: ['0 0 64 32', `<path d="${P}"/><path d="M46 10h4v3h-4z"/>`],
  shotgun: ['0 0 64 32', '<path d="M2 10h38v3H2zm0 4h38v3H2z"/><path d="M40 8h6l13 5 3 7-3 2-11-4h-3l-3 7h-6l3-8h1z"/><path d="M31 18h3l-1 4h-3z"/>'],
  rifle: ['0 0 64 32', '<path d="M2 12l9-1h3l2-2h22l2 1h14v3H42l-1 1H30l-2 1-3 9-5-1 2-7h-3l-2 2-4 1-1-1H11L3 16z"/><path d="M28 16h5l1 9-4 1z"/><path d="M40 11h3v-2h2v2h1v2h-6z"/>'],
  rpg: ['0 0 64 32', '<path d="M4 13h40v5H4z"/><path d="M44 11.5l8-1.5 10 5.5-10 5.5-8-1.5z"/><path d="M18 18h4l-1 7h-3zm9 0h4l-1 5h-3z"/><path d="M2 12h3v7H2z"/>'],
  petard: ['0 0 24 24', '<path d="M4 17.5l8.5-8.5 3.5 3.5L7.5 21z"/><path d="M14.5 9.5c.8-2.4 2.6-3.6 4.5-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="20" cy="4.5" r="1.8"/><path d="M20 1v1.5M23 4.5h-1.5M22.2 2.3l-1 1" stroke="currentColor" stroke-width="1.2"/>'],
  brique: ['0 0 24 24', '<path fill-rule="evenodd" d="M2 7h20v10H2zm0 4.6h20v.8H2zM11.6 7h.8v4.6h-.8zM6.6 12.4h.8V17h-.8zm10 0h.8V17h-.8z"/>'],
  parpaing: ['0 0 24 24', '<path fill-rule="evenodd" d="M2 6h20v12H2zm3 3h5.5v6H5zm8.5 0H19v6h-5.5z"/>'],
  bouteille: ['0 0 24 24', '<path d="M10 2h4v4.5l2.2 3.2V21a1 1 0 0 1-1 1H8.8a1 1 0 0 1-1-1V9.7L10 6.5z"/>'],
  pot: ['0 0 24 24', '<path d="M4 10h16v2.5H4zM5.5 13h13L17 21H7z"/><path d="M12 10c0-3.2 2.2-5.6 5.6-6.6.2 3.4-2 5.8-5.6 6.6zm0 0c0-2.6-1.6-4.6-4.4-5.4-.2 2.8 1.6 4.8 4.4 5.4z"/>'],
  bonbonne: ['0 0 24 24', '<path d="M9.5 2h5v3H15a4 4 0 0 1 4 4v9.5a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 18.5V9a4 4 0 0 1 4-4h.5z"/>'],
  extincteur: ['0 0 24 24', '<path d="M8.5 8h7v13a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zM10 4h4v3.5h-4zM14 4.5h4.5l2 3h-2.2l-1-1.4H14z"/>'],
  crosse: ['0 0 24 24', `<g transform="rotate(-38 12 12) translate(.5 6.3) scale(.36)"><path d="${P}"/></g>`],
  barre: ['0 0 24 24', '<path d="M4.5 20.5L17 6.5c1.2-1.4 3.5-1 3.6.9" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M4.5 20.5L2.5 19" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'],
  planche: ['0 0 24 24', '<path d="M2.5 18l13.5-13.5 3.5 3.5L6 21.5z"/><path d="M15.5 10.5l4.5-1.2.6.6-1.2 4.5z"/>'],
  batte: ['0 0 24 24', '<path d="M3.5 20.5l-1-1 2-2 1 1zM5.2 17.8L16.5 5.5c1.7-1.7 4.2-1.8 4.8-.8s0 3.2-1.8 4.8L7 19.2z"/>'],
  hache: ['0 0 24 24', '<path d="M4.5 21.5l-2-2L14 8l2 2z"/><path d="M12.5 3.2c3.6-.4 7 1.8 8.3 5.3l-4.3 1.6-5.8-5.8z"/>'],
  heart: ['0 0 24 24', '<path d="M12 21l-1.5-1.3C5.4 15.2 2 12.1 2 8.4 2 5.4 4.4 3 7.4 3c1.7 0 3.4.8 4.6 2.1C13.2 3.8 14.9 3 16.6 3 19.6 3 22 5.4 22 8.4c0 3.7-3.4 6.8-8.5 11.3z"/>'],
  shield: ['0 0 24 24', '<path d="M12 2.5l8 3v6c0 4.8-3.3 8.9-8 10.5-4.7-1.6-8-5.7-8-10.5v-6z" fill="none" stroke="currentColor" stroke-width="2"/><path class="sf" d="M12 5.6l5.2 2v3.9c0 3.2-2.1 6-5.2 7.3-3.1-1.3-5.2-4.1-5.2-7.3V7.6z"/>'],
  bio: ['0 0 24 24', '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7.5" r="4.3"/><circle cx="7.6" cy="15.2" r="4.3"/><circle cx="16.4" cy="15.2" r="4.3"/></g><circle cx="12" cy="12.6" r="1.9"/>'],
  compass: ['0 0 24 24', '<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'],
  gear: ['0 0 24 24', '<g transform="translate(12 12)">' + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="-1.9" y="-10.5" width="3.8" height="5" rx=".8" transform="rotate(${a})"/>`).join('') + '<circle r="6" fill="none" stroke="currentColor" stroke-width="3.6"/></g>'],
  pause: ['0 0 24 24', '<path d="M6.5 4.5h4v15h-4zm7 0h4v15h-4z"/>'],
  reload: ['0 0 24 24', '<path d="M19.2 13A7.3 7.3 0 1 1 17 6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M20.5 3v6.5H14z"/>'],
  roll: ['0 0 24 24', '<path d="M4.5 15.5a8 8 0 0 1 14.6-4.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M21.8 8.6l-.6 6.4-5.6-3.2z"/><circle cx="7" cy="7.5" r="2.3"/><path d="M2.5 20h19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'],
  tap: ['0 0 24 24', '<circle cx="12" cy="9" r="3" /><circle cx="12" cy="9" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10.6 11h2.8v10h-2.8z"/>'],
  aim: ['0 0 24 24', '<g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="7.5"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/></g><circle cx="12" cy="12" r="1.3"/>'],
};

export function iconSprite() {
  const body = Object.entries(S).map(([k, [vb, s]]) => `<symbol id="i-${k}" viewBox="${vb}">${s}</symbol>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">${body}</svg>`;
}
export const ICONS = Object.keys(S);
