// Vibration (Android). Silencieuse là où l'API manque (iOS, iframe sans autorisation).
let enabled = true;
try { enabled = localStorage.getItem('apo.vibe') !== 'off'; } catch { /* stockage indisponible */ }
let lastT = 0;
export function vibrate(pattern) {
  if (!enabled || !navigator.vibrate) return;
  const now = performance.now();
  if (typeof pattern === 'number' && pattern < 20 && now - lastT < 60) return; // pas de bourdonnement continu
  lastT = now;
  try { navigator.vibrate(pattern); } catch { /* refusé */ }
}
export function setVibration(on) { enabled = on; try { localStorage.setItem('apo.vibe', on ? 'on' : 'off'); } catch { /* stockage indisponible */ } }
export function vibrationOn() { return enabled; }
