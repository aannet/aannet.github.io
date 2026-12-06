// Partie sauvegardée sur le téléphone : crédits, améliorations, meilleurs scores. Séparée du monde généré
// (l'île se recrée depuis sa graine). localStorage peut manquer ou refuser : on joue alors sans sauvegarde.
const KEY = 'oa-profile-v1';
export const P = { money: 0, owned: {}, best: {}, contracts: 0, done: 0 };
export function loadProfile() {
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') Object.assign(P, { ...s, owned: { ...s.owned }, best: { ...s.best } }); } catch (e) {}
  return P;
}
export function saveProfile() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
export function resetProfile() { Object.assign(P, { money: 0, owned: {}, best: {}, contracts: 0, done: 0 }); saveProfile(); }

// Île du jour : même graine pour tout le monde à la même date (heure locale)
export function dayKey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
export function dailySeed(d = new Date()) { let h = 2166136261; for (const ch of 'oa' + dayKey(d)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return 10000 + ((h >>> 0) % 90000); }

// Fin de contrat : crédite le gain, garde le meilleur score de l'île ; renvoie { best, record }
export function recordContract(seed, reward, ok) {
  P.contracts++; if (ok) P.done++; P.money += reward.total;
  const prev = P.best[seed] || 0, record = ok && reward.total > prev; if (record) P.best[seed] = reward.total;
  saveProfile(); return { best: Math.max(prev, ok ? reward.total : 0), record, prev };
}
export function buy(u) { if (P.owned[u.id] || P.money < u.price) return false; P.money -= u.price; P.owned[u.id] = true; saveProfile(); return true; }
