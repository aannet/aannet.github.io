// Garage : liste des améliorations, achat, crédits. Rien de la physique ici : on appelle onChange après un achat.
import { UPGRADES } from '../game/upgrades.js';
import { P, buy } from '../game/save.js';

const $ = id => document.getElementById(id);
export const fmtCr = n => Math.round(n).toLocaleString('fr-FR') + ' cr';
let onChange = () => {}, prevFocus = null;

function render() {
  $('gMoney').textContent = fmtCr(P.money);
  $('gList').replaceChildren(...UPGRADES.map(u => {
    const own = !!P.owned[u.id], row = document.createElement('div'); row.className = 'up' + (own ? ' own' : '');
    const b = document.createElement('b'); b.textContent = u.name;
    const s = document.createElement('small'); s.textContent = u.line;
    const bt = document.createElement('button');
    bt.textContent = own ? 'Installé' : fmtCr(u.price); bt.disabled = own || P.money < u.price;
    bt.setAttribute('aria-label', own ? `${u.name} : installé` : `Acheter ${u.name} pour ${fmtCr(u.price)}`);
    bt.onclick = () => { if (buy(u)) { onChange(u); render(); } };
    row.append(b, s, bt); return row;
  }));
}
export function openGarage() { prevFocus = document.activeElement; render(); $('garage').classList.add('on'); $('gClose').focus(); }
export function closeGarage() { $('garage').classList.remove('on'); if (prevFocus && prevFocus.focus) prevFocus.focus(); }
export function initGarage(cb) {
  onChange = cb; $('gClose').onclick = closeGarage;
  $('garage').addEventListener('click', e => { if (e.target.id === 'garage') closeGarage(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('garage').classList.contains('on')) closeGarage(); });
}
