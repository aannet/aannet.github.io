// Entrées : twin-stick tactile flottant, clavier/souris (test desktop), manette.
// Sortie normalisée en espace écran : move{x,y}, aim{x,y,active}; y écran vers le haut = +1.
export class Input {
  constructor(layer, ui) {
    this.move = { x: 0, y: 0 };
    this.aim = { x: 0, y: 0, active: false };
    this.fireHeld = false;
    this.reloadTap = false; this.switchTap = false;
    this.mouseAim = null; // {x,y} en pixels quand la souris vise
    this.usingMouse = false;
    this.sticks = { L: null, R: null };
    this.ui = ui;
    this.keys = new Set();
    this._bindTouch(layer);
    this._bindKeys();
    this._bindMouse(layer);
  }

  _stickEl(side) {
    const base = document.createElement('div');
    base.className = 'stick';
    const knob = document.createElement('div');
    knob.className = 'knob';
    base.appendChild(knob);
    this.ui.appendChild(base);
    return { base, knob };
  }

  _bindTouch(layer) {
    const R = 58;
    const els = { L: this._stickEl('L'), R: this._stickEl('R') };
    const wait = { L: [], R: [] }; // doigts posés sur un côté déjà pris : le plus ancien reprend le stick quand l'autre se lève
    // Roulade au double tap sur le côté gauche (D-43) : un tap bref et immobile, puis un second appui dans les 260 ms.
    // La roulade part quand ce second doigt glisse (dans sa direction) ou se lève (droit devant). Reprendre le stick
    // après l'avoir tenu ne compte pas : le premier appui doit durer moins de 220 ms et bouger de moins de 14 px.
    let lastTap = null;
    const grab = (side, id, x, y, now = performance.now()) => { // now : horodatage de l'événement, insensible aux frames lentes
      this.sticks[side] = { id, ox: x, oy: y, x0: x, y0: y, t0: now, far: 0 };
      if (side === 'L' && lastTap && now - lastTap.t < 260 && Math.hypot(x - lastTap.x, y - lastTap.y) < 60) { this.sticks.L.dbl = true; lastTap = null; }
      const { base, knob } = els[side];
      base.style.left = x - R + 'px'; base.style.top = y - R + 'px';
      base.classList.add('on'); knob.style.transform = 'translate(0,0)';
    };
    const start = (e) => {
      // un toucher perdu (geste système) ne doit pas verrouiller un stick
      for (const sd of ['L', 'R']) if (this.sticks[sd] && ![...e.touches].some((t) => t.identifier === this.sticks[sd].id)) { this.sticks[sd] = null; els[sd].base.classList.remove('on'); }
      for (const sd of ['L', 'R']) wait[sd] = wait[sd].filter((w) => [...e.touches].some((t) => t.identifier === w.id));
      for (const t of e.changedTouches) {
        const side = t.clientX < innerWidth * 0.5 ? 'L' : 'R';
        if (this.sticks[side]) { wait[side].push({ id: t.identifier, x: t.clientX, y: t.clientY }); continue; }
        grab(side, t.identifier, t.clientX, t.clientY, e.timeStamp);
      }
      this.usingMouse = false;
      e.preventDefault();
    };
    const moveH = (e) => {
      for (const t of e.changedTouches) {
        for (const sd of ['L', 'R']) for (const w of wait[sd]) if (w.id === t.identifier) { w.x = t.clientX; w.y = t.clientY; }
        for (const side of ['L', 'R']) {
          const s = this.sticks[side];
          if (!s || s.id !== t.identifier) continue;
          let dx = t.clientX - s.ox, dy = t.clientY - s.oy;
          const d = Math.hypot(dx, dy);
          s.far = Math.max(s.far, Math.hypot(t.clientX - s.x0, t.clientY - s.y0));
          if (s.dbl && d > 20) { s.dbl = false; this.slideTap = true; } // double tap puis glisser : roulade dans la direction du glisser
          if (d > R) { // le stick suit le doigt au-delà du rayon
            s.ox += dx * (1 - R / d); s.oy += dy * (1 - R / d);
            dx = t.clientX - s.ox; dy = t.clientY - s.oy;
            els[side].base.style.left = s.ox - R + 'px'; els[side].base.style.top = s.oy - R + 'px';
          }
          els[side].knob.style.transform = `translate(${dx}px,${dy}px)`;
          const v = side === 'L' ? this.move : this.aim;
          v.x = dx / R; v.y = -dy / R;
        }
      }
      e.preventDefault();
    };
    const end = (e) => {
      for (const t of e.changedTouches) {
        for (const side of ['L', 'R']) {
          wait[side] = wait[side].filter((w) => w.id !== t.identifier);
          const s = this.sticks[side];
          if (!s || s.id !== t.identifier) continue;
          this.sticks[side] = null;
          els[side].base.classList.remove('on');
          if (side === 'L') {
            if (s.dbl) this.slideTap = true; // double tap sans glisser : roulade droit devant
            else lastTap = e.timeStamp - s.t0 < 220 && s.far < 14 ? { t: e.timeStamp, x: s.x0, y: s.y0 } : null;
          }
          const v = side === 'L' ? this.move : this.aim;
          v.x = 0; v.y = 0;
          const w = wait[side].shift(); if (w) grab(side, w.id, w.x, w.y, e.timeStamp); // le doigt resté posé prend le relais
        }
      }
    };
    layer.addEventListener('touchstart', start, { passive: false });
    layer.addEventListener('touchmove', moveH, { passive: false });
    layer.addEventListener('touchend', end);
    layer.addEventListener('touchcancel', end);
  }

  _bindKeys() {
    // écran titre ou de fin affiché : Tab, Espace et Entrée gardent leur rôle de navigation
    const inMenu = () => document.body.classList.contains('menu') || document.getElementById('end')?.classList.contains('show');
    addEventListener('keydown', (e) => {
      if (e.target && e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter') && !inMenu()) { e.preventDefault(); e.target.blur(); }
      this.keys.add(e.code);
      if (e.code === 'Space') this.slideTap = true;
      if (e.code === 'KeyR') this.reloadTap = true;
      if (e.code === 'Digit1') { this.switchTap = true; this.switchTo = 'pistol'; }
      else if (e.code === 'Digit2') { this.switchTap = true; this.switchTo = 'shotgun'; }
      else if (e.code === 'Digit3') { this.switchTap = true; this.switchTo = 'rifle'; }
      else if (e.code === 'Digit4') { this.switchTap = true; this.switchTo = 'rpg'; }
      else if (e.code === 'Tab' && !inMenu()) { this.switchTap = true; this.switchTo = null; e.preventDefault(); }
      if (e.code === 'KeyE') this.slideTap = true;
      if (e.code === 'Escape' || e.code === 'KeyP') this.onPause?.(); // pause
      if (e.code === 'KeyG') this.lureTap = true; // pétard ou objet en main
      if (e.code === 'KeyF' || e.code === 'KeyV') this.meleeTap = true; // mêlée
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    const reset = () => { this.keys.clear(); this.mouseDown = false; this.padFire = false; this.move.x = this.move.y = this.aim.x = this.aim.y = 0; };
    addEventListener('blur', reset); document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  }

  _bindMouse(layer) {
    layer.addEventListener('mousemove', (e) => { this.mouseAim = { x: e.clientX, y: e.clientY }; this.usingMouse = true; });
    layer.addEventListener('mousedown', (e) => { if (e.button === 0) { this.mouseDown = true; this.usingMouse = true; } });
    addEventListener('mouseup', () => { this.mouseDown = false; });
    layer.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // Appelé une fois par frame : fusionne clavier + manette.
  poll() {
    const k = this.keys;
    if (k.size) {
      const x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('KeyQ') || k.has('ArrowLeft') ? 1 : 0);
      const y = (k.has('KeyW') || k.has('KeyZ') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
      if (!this.sticks.L) { const n = (Math.hypot(x, y) || 1) / (k.has('ControlLeft') || k.has('KeyC') ? 1 : 0.85); this.move.x = x / n; this.move.y = y / n; } // clavier : marche, Ctrl ou C pour sprinter
    } else if (!this.sticks.L && !this.pad) { this.move.x = 0; this.move.y = 0; }
    this.pad = false;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    if (!pads || ![...pads].some(Boolean)) { this.padFire = false; if (this.padAim) { this.aim.x = this.aim.y = 0; this.padAim = false; } } // manette débranchée
    for (const p of pads) {
      if (!p) continue;
      const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v);
      const lx = dz(p.axes[0]), ly = dz(p.axes[1]), rx = dz(p.axes[2]), ry = dz(p.axes[3]);
      if (lx || ly) { this.move.x = lx; this.move.y = -ly; this.pad = true; }
      if (rx || ry) { this.aim.x = rx; this.aim.y = -ry; this.padAim = true; }
      else if (this.padAim) { this.aim.x = 0; this.aim.y = 0; this.padAim = false; }
      const b = (i) => p.buttons[i] && p.buttons[i].pressed;
      if (b(0) && !this._a) { this.slideTap = true; this.onMenuConfirm?.(); } this._a = b(0); // A : roulade, ou valider l'écran affiché
      if (b(2) && !this._x) this.reloadTap = true; this._x = b(2);
      if (b(3) && !this._y) this.switchTap = true; this._y = b(3);
      if (b(1) && !this._b) this.meleeTap = true; this._b = b(1); // B : mêlée (A garde la roulade)
      if (b(4) && !this._lb) this.lureTap = true; this._lb = b(4); // LB : pétard
      if (b(9) && !this._st) this.onPause?.(); this._st = b(9); // Start : pause
      this.padFire = b(7) || b(5);
      this.usingMouse = false;
      break;
    }
    const mag = Math.hypot(this.aim.x, this.aim.y);
    this.aim.active = mag > 0.25 || (this.usingMouse && !!this.mouseDown) || (this.usingMouse && k.has('ShiftLeft'));
    this.fireHeld = mag > 0.45 || !!this.padFire || (this.usingMouse && !!this.mouseDown);
  }

  consume() { this.meleeTap = false; this.lureTap = false; this.reloadTap = false; this.slideTap = false; this.switchTap = false; this.switchTo = null; }
}
