// Script de niveau déclaratif. Un niveau décrit des événements { id, when, do } :
// le directeur évalue les conditions à chaque pas et exécute les actions une seule fois.
// Conditions : start | zone | after (+delay) | cleared | doorOpen | doorElapsed | all
// Actions : ambush { n, kinds, r: [min, max] } (+group : apparitions hors champ autour du héros, à distance de chemin) | objective (+track : '{n}' = ennemis restants du groupe, mis à jour en continu) | banner | toast | sfx | spawn (+group, dormant) | engage | openDoor | win | call
const inZone = (p, z) => (!z.x || (p.x > z.x[0] && p.x < z.x[1])) && (!z.z || (p.z > z.z[0] && p.z < z.z[1])) && (!z.r || Math.hypot(p.x - z.at[0], p.z - z.at[1]) < z.r);

export class Director {
  constructor(game, script, doors = {}) {
    this.g = game; this.t = 0; this.track = null;
    this.events = script.map((e, i) => ({ id: e.id || `#${i}`, when: e.when, do: [].concat(e.do || []), done: false, at: 0 }));
    this.byId = new Map(this.events.map((e) => [e.id, e]));
    this.groups = new Map();
    this.doors = new Map(Object.entries(doors).map(([id, d]) => [id, { ...d, id, t: 0, time: 0, el: 0, open: false, opening: false, sec: -1, countdown: null }]));
  }
  group(id) { let g = this.groups.get(id); if (!g) this.groups.set(id, (g = { id, members: [], started: false })); return g; }
  fire(id) { const e = this.byId.get(id); if (e && !e.done) this._run(e); }

  update(dt) {
    this.t += dt;
    for (const d of this.doors.values()) if (d.opening) this._door(d, dt);
    for (const e of this.events) if (!e.done && this._test(e.when)) this._run(e);
    const tr = this.track;
    if (tr) { // objectif chiffré : « Restants : {n} » (vivants + apparitions en attente)
      const n = tr.grp.members.reduce((k, m) => k + (m.dead ? 0 : 1), 0) + (tr.grp.pending || 0);
      if (n !== tr.n) { tr.n = n; this.g.hud.objective(tr.text.replace('{n}', n)); }
      // derniers restants (3 ou moins) loin ou sans chemin, hors champ depuis 3 s : rappelés près du héros, hors champ (pas de retour en arrière pour les chercher)
      if (n > 0 && n <= 3 && !tr.grp.pending && (tr.chk = (tr.chk || 0) - dt) <= 0) {
        tr.chk = 1; const g = this.g, h = g.hero, G = g.grid;
        for (const m of tr.grp.members) {
          if (m.dead) continue;
          const k = G.idx(m.pos.x, m.pos.z), far = Math.hypot(m.pos.x - h.pos.x, m.pos.z - h.pos.z) > 28 || k < 0 || G.dist[k] < 0;
          m.lostT = far && !g.inView(m.pos, 2) ? (m.lostT || 0) + 1 : 0;
          if (m.lostT >= 3 && g.recall(m)) m.lostT = 0;
        }
      }
    }
  }

  _test(w) {
    if (!w || w.start) return true;
    if (w.all) return w.all.every((c) => this._test(c));
    if (w.after) { const e = this.byId.get(w.after); if (!e || !e.done || this.t - e.at < (w.delay || 0)) return false; }
    if (w.zone && !inZone(this.g.hero.pos, w.zone)) return false;
    if (w.cleared) { const g = this.groups.get(w.cleared); if (!g || g.pending > 0 || !g.members.every((m) => m.dead)) return false; }
    if (w.doorOpen && !this.doors.get(w.doorOpen)?.open) return false;
    if (w.doorElapsed) { const [id, s] = w.doorElapsed, d = this.doors.get(id); if (!d || !d.opening || d.el < s) return false; }
    return true;
  }

  _run(e) {
    e.done = true; e.at = this.t;
    const g = this.g, hud = g.hud;
    for (const a of e.do) {
      if (a.objective) g.audio.play('stinger', { bus: 'ui', vol: 0.8, jitter: 0, gap: 1 }); // nouvel objectif : un signal (choix d'Alec)
      if (a.objective) { this.track = a.track ? { text: a.objective, grp: this.group(a.track), n: -1 } : null; if (!a.track) hud.objective(a.objective); }
      if (a.banner) hud.banner(a.banner);
      if (a.toast) hud.toast(a.toast);
      if (a.sfx) g.audio[a.sfx]?.();
      if (a.spawn) { const grp = this.group(a.group || e.id); for (const s of a.spawn) g.queueSpawn(s, grp, !!a.dormant); } // étalé sur plusieurs frames
      if (a.ambush) { // embuscade : la pression vient au héros où qu'il soit, jamais sous ses yeux
        const { n, kinds = ['walker'], r = [12, 24] } = a.ambush, grp = this.group(a.group || e.id), spots = g.spotsAround(Math.min(n, 12), r[0], r[1]);
        if (spots.length) for (let i = 0; i < n; i++) { const [x, z] = spots[i % spots.length]; g.queueSpawn([kinds[i % kinds.length], x + (Math.random() - 0.5) * 1.2, z + (Math.random() - 0.5) * 1.2, i % 3 === 1 ? 1 : 0], grp); }
      }
      if (a.engage) { const grp = this.group(a.engage); grp.started = true; for (const m of grp.members) m.wake?.(); for (const q of g.spawnQ) if (q[1] === grp) q[2] = false; }
      if (a.openDoor) { const d = this.doors.get(a.openDoor); g.audio.play('gate', { x: d.x, z: d.z, vol: 1.4, jitter: 0 }); d.opening = true; d.time = d.t = a.time || 0; d.el = 0; d.countdown = a.countdown || null; if (d.countdown) this.track = null; if (!d.time) this._door(d, 0); }
      if (a.win && g.state === 'play') g.win();
      if (a.call) a.call(g, this);
    }
  }

  _door(d, dt) {
    d.t = Math.max(0, d.t - dt); d.el = d.time - d.t;
    const k = d.time ? 1 - d.t / d.time : 1;
    if (d.mesh && d.slide) d.mesh.position.set(d.slide[0] * k, 0, (d.slide[1] || 0) * k);
    if (d.col && d.slide) { // le collider coulisse avec le vantail (passage ouvert dès qu'il l'est à l'écran)
      d.col0 ||= { ...d.col.translation() };
      d.col.setTranslationWrtParent({ x: d.col0.x + d.slide[0] * k, y: d.col0.y, z: d.col0.z + (d.slide[1] || 0) * k });
    }
    const sec = Math.ceil(d.t);
    if (d.countdown && sec !== d.sec) { d.sec = sec; this.g.hud.objective(d.countdown.replace('{s}', sec)); }
    if (d.t <= 0) {
      d.opening = false; d.open = true; this.g.audio.play('gate', { x: d.x, z: d.z, vol: 1.4, jitter: 0.05 }); // la grille finit de s'ouvrir
      if (d.col) this.g.phys.removeCollider(d.col);
      this.g.grid.openTag(d.id);
      if (d.mesh) d.mesh.visible = false;
    }
  }
}

// Sucre syntaxique : une rencontre « à la niveau 1 » (déclencheur en Z, dormants, pillards, renforts)
// devient une suite d'événements du directeur.
export function encounter({ id, triggerZ, label, idle = [], raiders = [], spawn = [], wave2 = null, objective = null }) {
  const ev = [
    { id: id + '.setup', when: { start: true }, do: [{ spawn: idle, group: id, dormant: true }, { spawn: raiders, group: id }] },
    { id, when: { zone: { z: [triggerZ, Infinity] } }, do: [{ spawn, group: id }, { engage: id }, { banner: label }, ...(objective ? [{ objective, track: id }] : [])] },
  ];
  if (wave2) ev.push({ id: id + '.wave2', when: { after: id, delay: wave2.delay }, do: [{ spawn: wave2.list, group: id }, { toast: wave2.toast }] });
  return ev;
}
