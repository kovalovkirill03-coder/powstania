// ================= Battle view: rendering + input + HUD =================
const BV = { cv: null, ctx: null, terr: null, TS: 32, raf: 0, last: 0, ptrs: new Map(), pinch: null, onEnd: null, hudT: 0 };
function w2s(x, y) { const c = B.cam; return [(x - c.x) * c.z + BV.cv.clientWidth / 2, (y - c.y) * c.z + BV.cv.clientHeight / 2]; }
function s2w(sx, sy) { const c = B.cam; return [(sx - BV.cv.clientWidth / 2) / c.z + c.x, (sy - BV.cv.clientHeight / 2) / c.z + c.y]; }

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
function renderTerrain(m) {
  const TS = BV.TS, cv = document.createElement('canvas'); cv.width = m.W * TS; cv.height = m.H * TS;
  const c = cv.getContext('2d'); const win = m.winter;
  const P = win ? { g: '#e4e8ea', f: '#d9dfe0', F: '#dde2e4', s: '#b9c2bc', w: '#a9c0cf', b: '#8a7458', r: '#c4baa8', h: '#d7d2c6', H: '#eef1f2', o: '#9a8f80', u: '#9a958c', t: '#b8b4ac', R: '#c4baa8', W: '#555' }
    : { g: '#7d9a4e', f: '#a9a058', F: '#5f7d3c', s: '#5d6e48', w: '#3f6f8f', b: '#8a6a44', r: '#b8a27a', h: '#8f9a5a', H: '#94a865', o: '#8a7350', u: '#8d8a82', t: '#a8a49a', R: '#8a8478', W: '#555' };
  const at = (x, y) => (x < 0 || y < 0 || x >= m.W || y >= m.H) ? null : m.g[y * m.W + x];
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    const k = m.g[y * m.W + x], h = hash2(x, y, 77);
    let base = k; if (k === 'r' || k === 'b' || k === 'R') base = win ? 'g' : 'g'; if (k === 'h' && m.urban) base = 't'; if (k === 'F' || k === 'h') base = k === 'F' ? 'F' : (m.urban ? 't' : 'g');
    c.fillStyle = shade(P[base] || P.g, (h - .5) * .12); c.fillRect(x * TS, y * TS, TS + 1, TS + 1);
    if (k === 'f') { c.strokeStyle = shade(P.f, -.12); c.lineWidth = 1.5; for (let i = 4; i < TS; i += 6) { c.beginPath(); c.moveTo(x * TS, y * TS + i); c.lineTo(x * TS + TS, y * TS + i); c.stroke(); } }
    if (k === 's') { c.fillStyle = win ? '#9fb3bd' : '#4c6a6a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(x * TS + hash2(x, y, i) * TS, y * TS + hash2(y, x, i) * TS, 5, 2.5, 0, 0, 7); c.fill(); } c.strokeStyle = win ? '#7a8a7a' : '#3e5030'; c.lineWidth = 1; for (let i = 0; i < 5; i++) { const px = x * TS + hash2(x, y, i + 9) * TS, py = y * TS + hash2(x, y, i + 19) * TS; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 1, py - 6); c.stroke(); } }
    if (k === 'H') { c.fillStyle = 'rgba(255,255,230,.12)'; c.fillRect(x * TS, y * TS, TS, TS); c.strokeStyle = win ? 'rgba(120,130,140,.35)' : 'rgba(70,60,30,.35)'; c.lineWidth = 1; for (let d = -1; d <= 1; d++) for (let e = -1; e <= 1; e++) { if (Math.abs(d) + Math.abs(e) !== 1) continue; if (at(x + d, y + e) !== 'H') { c.beginPath(); if (d) { const xx = x * TS + (d > 0 ? TS - 2 : 2); c.moveTo(xx, y * TS); c.lineTo(xx, y * TS + TS); } else { const yy = y * TS + (e > 0 ? TS - 2 : 2); c.moveTo(x * TS, yy); c.lineTo(x * TS + TS, yy); } c.stroke(); } } }
    if (k === 'u') { for (let i = 0; i < 5; i++) { c.fillStyle = shade('#7d7870', (hash2(x, y, i + 40) - .5) * .4); c.fillRect(x * TS + hash2(x, y, i) * (TS - 8), y * TS + hash2(x, y, i + 3) * (TS - 8), 4 + hash2(x, y, i + 5) * 8, 4 + hash2(x, y, i + 6) * 7); } c.strokeStyle = '#555'; c.lineWidth = 2; c.strokeRect(x * TS + 3, y * TS + 3, TS - 6, TS - 6); }
    if (k === 't') { c.strokeStyle = 'rgba(0,0,0,.08)'; c.lineWidth = 1; for (let i = 0; i < TS; i += 6) { c.beginPath(); c.moveTo(x * TS, y * TS + i); c.lineTo(x * TS + TS, y * TS + i); c.stroke(); } }
  }
  // water & roads drawn as connected strokes
  function net(code, col, wdt, edge) {
    c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = wdt;
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
      if (!code.includes(at(x, y))) continue;
      const cx = x * TS + TS / 2, cy = y * TS + TS / 2; let any = false;
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        if (!code.includes(at(x + dx, y + dy))) continue;
        if (dx && dy && (code.includes(at(x + dx, y)) || code.includes(at(x, y + dy)))) continue;
        any = true; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + dx * TS, cy + dy * TS); c.stroke();
      }
      c.beginPath(); c.arc(cx, cy, wdt / 2, 0, 7); c.fillStyle = col; c.fill();
      if (edge) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (!at(x + dx, y + dy)) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + dx * TS, cy + dy * TS); c.stroke(); } }
    }
  }
  net(['w', 'b'], P.w, TS * 1.15, true);
  c.globalAlpha = .25; net(['w', 'b'], win ? '#e9f2f7' : '#6aa0c0', TS * .5, true); c.globalAlpha = 1;
  net(['r', 'b'], win ? '#a89c88' : '#9c8460', TS * .42, true);
  net(['r', 'b'], P.r, TS * .3, true);
  net(['R'], '#6b6358', TS * .28, true);
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    const k = m.g[y * m.W + x];
    if (k === 'R') { c.strokeStyle = '#3a342c'; c.lineWidth = 2; for (let i = 0; i < TS; i += 8) { const v = at(x, y - 1) === 'R' || at(x, y + 1) === 'R'; c.beginPath(); if (v) { c.moveTo(x * TS + 8, y * TS + i); c.lineTo(x * TS + TS - 8, y * TS + i); } else { c.moveTo(x * TS + i, y * TS + 8); c.lineTo(x * TS + i, y * TS + TS - 8); } c.stroke(); } }
    if (k === 'b') { c.fillStyle = '#7a5a36'; c.fillRect(x * TS + 2, y * TS + 2, TS - 4, TS - 4); c.strokeStyle = '#4a3420'; c.lineWidth = 1; for (let i = 4; i < TS; i += 5) { c.beginPath(); c.moveTo(x * TS + 2, y * TS + i); c.lineTo(x * TS + TS - 2, y * TS + i); c.stroke(); } }
    if (k === 'o') { c.fillStyle = win ? '#b0a698' : '#7a6240'; c.fillRect(x * TS + 3, y * TS + 3, TS - 6, TS - 6); c.strokeStyle = win ? '#6a6258' : '#4a3a22'; c.lineWidth = 3; c.strokeRect(x * TS + 6, y * TS + 6, TS - 12, TS - 12); }
  }
  // trees
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    if (m.g[y * m.W + x] !== 'F') continue;
    for (let i = 0; i < 4; i++) {
      const px = x * TS + 4 + hash2(x, y, i) * (TS - 8), py = y * TS + 4 + hash2(x, y, i + 4) * (TS - 8), r = 7 + hash2(x, y, i + 8) * 6;
      c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(px + 3, py + 3, r, 0, 7); c.fill();
      c.fillStyle = win ? shade('#3f5a46', (hash2(x, y, i + 2) - .5) * .3) : shade('#3e5e2c', (hash2(x, y, i + 2) - .5) * .35); c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
      c.fillStyle = win ? 'rgba(255,255,255,.55)' : 'rgba(255,255,200,.12)'; c.beginPath(); c.arc(px - r * .3, py - r * .3, r * .5, 0, 7); c.fill();
    }
  }
  // houses
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    if (m.g[y * m.W + x] !== 'h') continue;
    const urb = m.urban, ww = urb ? TS - 2 : TS * .62, hh = urb ? TS - 2 : TS * .48;
    const px = x * TS + (TS - ww) / 2 + (urb ? 0 : (hash2(x, y, 1) - .5) * 6), py = y * TS + (TS - hh) / 2 + (urb ? 0 : (hash2(x, y, 2) - .5) * 6);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(px + 3, py + 3, ww, hh);
    const roof = win ? '#f2f4f5' : urb ? shade('#9a5a40', (hash2(x, y, 3) - .5) * .4) : (hash2(x, y, 4) < .6 ? shade('#b59a5a', (hash2(x, y, 3) - .5) * .3) : '#8a5a3a');
    c.fillStyle = roof; c.fillRect(px, py, ww, hh);
    c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1; c.strokeRect(px, py, ww, hh); c.beginPath(); c.moveTo(px, py + hh / 2); c.lineTo(px + ww, py + hh / 2); c.stroke();
  }
  // vignette edges
  const gr = c.createLinearGradient(0, 0, 0, cv.height); gr.addColorStop(0, 'rgba(0,0,0,.15)'); gr.addColorStop(.1, 'rgba(0,0,0,0)'); gr.addColorStop(.9, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.15)'); c.fillStyle = gr; c.fillRect(0, 0, cv.width, cv.height);
  return cv;
}

function drawUnit(c, u, z, now) {
  const [sx, sy] = w2s(u.x, u.y), cls = u.d.cls;
  if (sx < -60 || sy < -60 || sx > BV.cv.clientWidth + 60 || sy > BV.cv.clientHeight + 60) return;
  const sel = B.sel.has(u.id), col = u.d.col, dark = shade(col, -.45);
  c.save(); c.translate(sx, sy);
  if (sel) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.arc(0, 0, z * .85, 0, 7); c.stroke(); c.setLineDash([]); }
  // base ring by side
  c.fillStyle = u.side === 'P' ? 'rgba(80,170,255,.22)' : 'rgba(255,70,50,.22)'; c.beginPath(); c.arc(0, 0, z * .62, 0, 7); c.fill();
  c.rotate(u.face);
  const S = z / 32;
  if (cls === 'tank' || cls === 'train') {
    const L = cls === 'train' ? 46 : 22, Wd = cls === 'train' ? 14 : 15;
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-L / 2 * S + 2, -Wd / 2 * S + 2, L * S, Wd * S);
    c.fillStyle = col; c.fillRect(-L / 2 * S, -Wd / 2 * S, L * S, Wd * S); c.strokeStyle = dark; c.lineWidth = 1.5; c.strokeRect(-L / 2 * S, -Wd / 2 * S, L * S, Wd * S);
    if (cls === 'tank') { c.fillStyle = shade(col, -.15); c.beginPath(); c.arc(0, 0, 5.5 * S, 0, 7); c.fill(); c.fillRect(0, -1.3 * S, 15 * S, 2.6 * S); }
    else { for (let i = -1; i <= 1; i++) { c.fillStyle = shade(col, -.2); c.fillRect((i * 15 - 5) * S, -5 * S, 10 * S, 10 * S); } }
  } else if (cls === 'art') {
    c.fillStyle = '#3a2a1a'; c.beginPath(); c.arc(-3 * S, -6 * S, 4 * S, 0, 7); c.arc(-3 * S, 6 * S, 4 * S, 0, 7); c.fill();
    c.fillStyle = '#2a2a2a'; c.fillRect(-6 * S, -2.5 * S, 18 * S, 5 * S);
    const n = Math.max(1, Math.min(5, Math.ceil(u.men / 3)));
    for (let i = 0; i < n; i++) { const a = -2.2 + i * .9; man(c, Math.cos(a) * 11 * S - 6 * S, Math.sin(a) * 11 * S, S, col, dark); }
  } else if (cls === 'mg' || cls === 'at') {
    c.fillStyle = '#222'; c.fillRect(0, -1.5 * S, 12 * S, 3 * S);
    const n = Math.max(1, Math.min(5, Math.ceil(u.men / 2)));
    for (let i = 0; i < n; i++) man(c, -4 * S - (i >> 1) * 6 * S, ((i & 1) ? 5 : -5) * S, S, col, dark);
  } else {
    const per = cls === 'cav' ? 4 : 4, n = Math.max(1, Math.min(cls === 'cmd' ? 4 : 28, Math.ceil(u.men / per)));
    const ranks = cls === 'cav' ? 2 : cls === 'skirm' || cls === 'melee' ? 3 : 3;
    const files = Math.ceil(n / ranks), sp = (cls === 'cav' ? 7.5 : 5.2) * S, rsp = (cls === 'cav' ? 10 : 6) * S;
    for (let i = 0; i < n; i++) {
      const f = i % files, r = Math.floor(i / files);
      let px = -r * rsp + rsp, py = (f - (files - 1) / 2) * sp;
      if (cls === 'skirm' || cls === 'melee') { px += (hash2(i, u.seed, 1) - .5) * 5 * S; py += (hash2(i, u.seed, 2) - .5) * 4 * S; }
      if (u.rout) { px += (hash2(i, u.seed, 3) - .5) * 26 * S; py += (hash2(i, u.seed, 4) - .5) * 26 * S; }
      if (u.melee) { px += Math.sin(now / 90 + i) * 1.5 * S; }
      if (cls === 'cav') horse(c, px, py, S, col, dark); else man(c, px, py, S, col, dark, u.k === 'kosy' || u.k === 'czern');
    }
  }
  c.restore();
  // flag + bars
  const fl = B.flags[u.side] || (u.side === 'P' ? ['#fff', '#c33'] : ['#333', '#999']);
  const fx = sx - z * .5, fy = sy - z * .95;
  c.strokeStyle = '#2a2018'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(fx, fy + z * .5); c.lineTo(fx, fy - 2); c.stroke();
  const fw = Math.max(9, z * .36), fh = Math.max(6, z * .24);
  fl.forEach((cc, i) => { c.fillStyle = cc; c.fillRect(fx + 1, fy - 2 + i * fh / fl.length, fw, fh / fl.length + .5); });
  c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = .8; c.strokeRect(fx + 1, fy - 2, fw, fh);
  if (u.isCmd) { c.fillStyle = '#ffd860'; c.font = `bold ${Math.max(10, z * .4)}px sans-serif`; c.fillText('★', fx + fw + 2, fy + fh); }
  const bw = z * 1.1, bx = sx - bw / 2, by = sy + z * .62;
  c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(bx - 1, by - 1, bw + 2, 7);
  const hp = u.arm ? u.arm / u.armMax : u.men / u.max;
  c.fillStyle = hp > .5 ? '#7fd06a' : hp > .25 ? '#e0c050' : '#e05a40'; c.fillRect(bx, by, bw * Math.max(0, hp), 2.5);
  c.fillStyle = u.rout ? '#ff4040' : '#6ab0ff'; c.fillRect(bx, by + 3, bw * Math.max(0, Math.min(1, u.mor / 100)), 2.5);
  if (z > 26) { c.font = `${Math.max(9, z * .3)}px sans-serif`; c.fillStyle = '#fff'; c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineWidth = 2.5; const tx = u.arm ? '' : Math.ceil(u.men) + ''; c.strokeText(tx, bx + bw + 3, by + 6); c.fillText(tx, bx + bw + 3, by + 6); }
  if (u.rout) { c.font = `bold ${Math.max(11, z * .45)}px sans-serif`; c.fillStyle = '#fff'; c.fillText('⚐', sx + z * .3, sy - z * .4); }
}
function man(c, x, y, S, col, dark, scythe) {
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.arc(x + 1, y + 1, 2.4 * S, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 2 * S, 2.8 * S, 0, 0, 7); c.fill();
  c.fillStyle = '#e6c8a0'; c.beginPath(); c.arc(x + .6 * S, y, 1.2 * S, 0, 7); c.fill();
  c.strokeStyle = scythe ? '#ccc' : '#2a1e12'; c.lineWidth = Math.max(.7, .8 * S); c.beginPath(); c.moveTo(x - 1 * S, y + 1.5 * S); c.lineTo(x + 4.5 * S, y + 1.5 * S); c.stroke();
}
function horse(c, x, y, S, col, dark) {
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 1.5, y + 1.5, 4.8 * S, 2 * S, 0, 0, 7); c.fill();
  c.fillStyle = '#5a3c24'; c.beginPath(); c.ellipse(x, y, 4.8 * S, 1.9 * S, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(x + 4.6 * S, y, 1.6 * S, 1.1 * S, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.arc(x - .5 * S, y, 1.9 * S, 0, 7); c.fill();
  c.fillStyle = '#e6c8a0'; c.beginPath(); c.arc(x - .3 * S, y, 1 * S, 0, 7); c.fill();
}

function drawFx(c, z) {
  for (const f of B.fx) {
    const a = B.t - f.t; if (a < 0) continue;
    const [sx, sy] = w2s(f.x, f.y);
    if (f.k === 'flash' || f.k === 'cannon') {
      if (a < .12) { c.fillStyle = '#ffe9a0'; c.beginPath(); c.arc(sx, sy, z * (f.k === 'cannon' ? .35 : .18), 0, 7); c.fill(); }
      if (f.era20 && a < .1 && f.k === 'flash') { const [tx, ty] = w2s(f.tx, f.ty); c.strokeStyle = 'rgba(255,230,150,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(sx, sy); c.lineTo(tx, ty); c.stroke(); }
      if (!f.era20 || f.k === 'cannon') { const k = a / (f.d + 2); if (k < 1) { c.fillStyle = `rgba(230,230,225,${.45 * (1 - k)})`; c.beginPath(); c.arc(sx + a * z * .15, sy - a * z * .1, z * (.25 + a * .25) * (f.k === 'cannon' ? 1.6 : 1), 0, 7); c.fill(); } }
    } else if (f.k === 'impact' || f.k === 'boom') {
      const k = a / f.d; if (k > 1) continue;
      c.fillStyle = `rgba(120,90,60,${.6 * (1 - k)})`; c.beginPath(); c.arc(sx, sy, z * (.3 + k * .7) * (f.k === 'boom' ? 1.5 : 1), 0, 7); c.fill();
      if (k < .2) { c.fillStyle = 'rgba(255,200,80,.8)'; c.beginPath(); c.arc(sx, sy, z * .3, 0, 7); c.fill(); }
    }
  }
}
function render() {
  const cv = BV.cv, c = BV.ctx, W = cv.clientWidth, H = cv.clientHeight, dpr = window.devicePixelRatio || 1;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = '#1a1712'; c.fillRect(0, 0, W, H);
  const z = B.cam.z; const [ox, oy] = w2s(0, 0);
  c.imageSmoothingEnabled = true;
  c.drawImage(BV.terr, ox, oy, B.map.W * z, B.map.H * z);
  const o = B.obj;
  if ((o.type === 'capture' || o.type === 'hold') && o.x != null) {
    const [zx, zy] = w2s(o.x, o.y);
    c.fillStyle = 'rgba(255,215,90,.12)'; c.strokeStyle = 'rgba(255,215,90,.85)'; c.lineWidth = 2; c.setLineDash([8, 6]);
    c.beginPath(); c.arc(zx, zy, o.r * z, 0, 7); c.fill(); c.stroke(); c.setLineDash([]);
  }
  if (o.type === 'escape') {
    c.fillStyle = 'rgba(255,215,90,.25)'; const m = B.map; const [x0, y0] = w2s(0, 0), [x1, y1] = w2s(m.W, m.H);
    if (o.edge === 'w') c.fillRect(x0, y0, z, y1 - y0); if (o.edge === 'e') c.fillRect(x1 - z, y0, z, y1 - y0);
    if (o.edge === 'n') c.fillRect(x0, y0, x1 - x0, z); if (o.edge === 's') c.fillRect(x0, y1 - z, x1 - x0, z);
  }
  // paths of selected
  for (const u of B.units) if (alive(u) && B.sel.has(u.id) && u.path.length) {
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.5; c.setLineDash([4, 5]); c.beginPath(); let [sx, sy] = w2s(u.x, u.y); c.moveTo(sx, sy);
    for (const p of u.path) { [sx, sy] = w2s(p[0], p[1]); c.lineTo(sx, sy); } c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(sx, sy, 3, 0, 7); c.fill();
  }
  const now = performance.now();
  for (const u of B.units) if (alive(u) && (u.side === 'P' || u.vis)) drawUnit(c, u, z, now);
  drawFx(c, z);
  if (B.paused && !B.over) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); c.fillStyle = '#f0e0b0'; c.font = 'bold 28px Georgia,serif'; c.textAlign = 'center'; c.fillText(T('paused'), W / 2, H / 2); c.textAlign = 'left'; }
}

// ---------- HUD ----------
function objText() {
  const o = B.obj; let s = '';
  if (o.type === 'rout') s = T('objRout');
  else if (o.type === 'guns') s = T('objGuns');
  else if (o.type === 'capture') s = T('objCapture') + ` — ${Math.floor(B.hold)}/${o.hold || 30} ${T('sec')}`;
  else if (o.type === 'hold') s = T('objHold') + ` — ${T('timeLeft')}: ${fmtT(Math.max(0, o.time - B.t))}`;
  else if (o.type === 'escape') s = T('objEscape') + ` — ${T('escaped')}: ${Math.round(B.escaped)}/${Math.ceil((o.min || .5) * B.startMen)}`;
  if (o.limit && o.type !== 'hold') s += ` · ${T('timeLeft')}: ${fmtT(Math.max(0, o.limit - B.t))}`;
  return s;
}
function fmtT(s) { s = Math.ceil(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function hud() {
  const h = document.getElementById('bhud');
  h.querySelector('.bobj').textContent = objText();
  h.querySelector('.btime').textContent = fmtT(B.t);
  const ml = h.querySelector('.bmsgs');
  ml.innerHTML = B.msgs.filter(m => B.t - m.t < 9).map(m => `<div class="m ${m.cls}">${m.text}</div>`).join('');
  const sel = [...B.sel].map(id => B.units.find(u => u.id === id)).filter(u => alive(u));
  const p = document.getElementById('bsel');
  if (!sel.length) { p.innerHTML = B.t < 20 ? `<div class="hint">${T('tipSelect')}</div>` : ''; p.style.display = p.innerHTML ? '' : 'none'; return; }
  p.style.display = '';
  if (sel.length === 1) {
    const u = sel[0]; const st = u.rout ? T('routing') : u.melee ? T('melee') : u.moving ? T('moving') : (B.t - (u.lastFire || -99) < 2 ? T('firing') : T('idle'));
    p.innerHTML = `<div class="un"><b>${CLS_ICON[u.d.cls] || ''} ${uname(u)}</b>${u.name ? ` <i>(${L(u.d.n)})</i>` : ''}<br>${u.arm ? Math.round(u.arm / u.armMax * 100) + '%' : Math.ceil(u.men) + '/' + u.max + ' ' + T('men')} · ${T('morale')} ${Math.round(u.mor)} · ${st}</div>`;
  } else {
    p.innerHTML = `<div class="un"><b>${sel.length} ${T('units')}</b> · ${Math.round(sel.reduce((s, u) => s + u.men, 0))} ${T('men')}</div>`;
  }
}
function selCmd(k) {
  const sel = [...B.sel].map(id => B.units.find(u => u.id === id)).filter(u => alive(u) && !u.rout);
  if (k === 'all') { B.sel = new Set(B.units.filter(u => alive(u) && u.side === 'P' && !u.rout).map(u => u.id)); return; }
  for (const u of sel) {
    if (k === 'stop') orderStop(u);
    if (k === 'retreat') orderRetreat(u);
    if (k === 'charge') {
      let n = null, nd = 7; for (const o of enemiesOf(u)) { if (!o.vis) continue; const d = dist(u, o); if (d < nd) { nd = d; n = o; } }
      if (n) { orderAttack(u, n, true); u.charge = Math.min(4, u.charge + (nd < 3.5 ? 4 : 0)); }
    }
  }
}

// ---------- input ----------
function onTap(sx, sy) {
  if (B.over) return;
  const [wx, wy] = s2w(sx, sy), rad = Math.max(.75, 22 / B.cam.z);
  let best = null, bd = rad;
  for (const u of B.units) { if (!alive(u) || u.side !== 'P') continue; const d = Math.hypot(u.x - wx, u.y - wy); if (d < bd) { bd = d; best = u; } }
  if (best) {
    if (best.rout) return;
    if (BV.multi) { if (B.sel.has(best.id)) B.sel.delete(best.id); else B.sel.add(best.id); }
    else if (B.sel.size === 1 && B.sel.has(best.id)) { /* keep */ }
    else B.sel = new Set([best.id]);
    return;
  }
  let foe = null; bd = rad * 1.2;
  for (const u of B.units) { if (!alive(u) || u.side !== 'E' || !u.vis) continue; const d = Math.hypot(u.x - wx, u.y - wy); if (d < bd) { bd = d; foe = u; } }
  const sel = [...B.sel].map(id => B.units.find(u => u.id === id)).filter(u => alive(u) && !u.rout);
  if (!sel.length) return;
  if (foe) { for (const u of sel) orderAttack(u, foe, false); B.fx.push({ k: 'mark', x: foe.x, y: foe.y, t: B.t, d: .5 }); return; }
  let cx = 0, cy = 0; sel.forEach(u => { cx += u.x; cy += u.y; }); cx /= sel.length; cy /= sel.length;
  for (const u of sel) {
    let ox = (u.x - cx) * .7, oy = (u.y - cy) * .7; const l = Math.hypot(ox, oy); if (l > 3.5) { ox *= 3.5 / l; oy *= 3.5 / l; }
    orderMove(u, wx + (sel.length > 1 ? ox : 0), wy + (sel.length > 1 ? oy : 0));
  }
}
function clampCam() { const c = B.cam, m = B.map; c.z = Math.max(14, Math.min(80, c.z)); c.x = Math.max(0, Math.min(m.W, c.x)); c.y = Math.max(0, Math.min(m.H, c.y)); }
function bindInput(cv) {
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); BV.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false });
    if (BV.ptrs.size === 2) { const [a, b] = [...BV.ptrs.values()]; BV.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: B.cam.z }; } };
  cv.onpointermove = e => {
    const p = BV.ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.sx, p.y - p.sy) > 10) p.moved = true;
    if (BV.ptrs.size === 1 && p.moved) { B.cam.x -= dx / B.cam.z; B.cam.y -= dy / B.cam.z; clampCam(); }
    else if (BV.ptrs.size === 2 && BV.pinch) { const [a, b] = [...BV.ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); B.cam.z = BV.pinch.z * d / BV.pinch.d; clampCam(); }
  };
  const up = e => {
    const p = BV.ptrs.get(e.pointerId); BV.ptrs.delete(e.pointerId);
    if (BV.ptrs.size < 2) BV.pinch = null;
    if (p && !p.moved && BV.ptrs.size === 0 && performance.now() - p.t < 450 && !p.wasPinch) { const r = cv.getBoundingClientRect(); onTap(e.clientX - r.left, e.clientY - r.top); }
    for (const q of BV.ptrs.values()) q.wasPinch = true;
  };
  cv.onpointerup = up; cv.onpointercancel = e => { BV.ptrs.delete(e.pointerId); BV.pinch = null; };
  cv.onwheel = e => { e.preventDefault(); B.cam.z *= e.deltaY < 0 ? 1.12 : 1 / 1.12; clampCam(); };
}
function loop(ts) {
  if (!B) return;
  const dt = Math.min(.1, (ts - (BV.last || ts)) / 1000); BV.last = ts;
  if (!B.paused && !B.over) { B.acc += dt * B.speed; let n = 0; while (B.acc >= .1 && n++ < 8) { B.acc -= .1; step(.1); if (B.over) break; } }
  render();
  BV.hudT -= dt; if (BV.hudT <= 0) { BV.hudT = .25; hud(); }
  if (B.over && !BV.ended) { BV.ended = true; setTimeout(() => BV.onEnd && BV.onEnd(B.over), 900); }
  BV.raf = requestAnimationFrame(loop);
}
function openBattle(spec, opt, onEnd) {
  startBattle(spec, opt);
  BV.cv = document.getElementById('bcv'); BV.ctx = BV.cv.getContext('2d'); BV.onEnd = onEnd; BV.ended = false; BV.multi = false; BV.last = 0;
  BV.terr = renderTerrain(B.map);
  bindInput(BV.cv);
  document.getElementById('btitle').textContent = L(spec.name) + ' · ' + spec.dateStr;
  setSpeedBtn();
  cancelAnimationFrame(BV.raf); BV.raf = requestAnimationFrame(loop);
}
function closeBattle() { cancelAnimationFrame(BV.raf); B = null; }
function setSpeedBtn() { document.getElementById('bspeed').textContent = '×' + B.speed; document.getElementById('bpause').textContent = B.paused ? '▶' : '⏸'; document.getElementById('bmulti').classList.toggle('on', !!BV.multi); }
