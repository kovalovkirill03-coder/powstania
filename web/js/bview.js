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
  // painted base: one pixel per tile, smoothly upscaled, then a brush texture on top
  const baseOf = (k, x, y) => { let b = k; if (k === 'r' || k === 'b' || k === 'R' || k === 'w') b = 'g'; if (k === 'h') b = m.urban ? 't' : 'g'; if (k === 'F') b = 'F'; return b; };
  const lo = document.createElement('canvas'); lo.width = m.W; lo.height = m.H; const lc = lo.getContext('2d');
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { lc.fillStyle = shade(P[baseOf(m.g[y * m.W + x])] || P.g, (hash2(x, y, 77) - .5) * .16); lc.fillRect(x, y, 1, 1); }
  c.imageSmoothingEnabled = true; c.drawImage(lo, -TS / 2, -TS / 2, (m.W + 1) * TS, (m.H + 1) * TS);
  c.drawImage(lo, 0, 0, 1, m.H, -TS, 0, TS * 1.5, m.H * TS);
  c.save(); c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .9; c.fillStyle = c.createPattern(groundPattern('#808080', 3, win), 'repeat'); c.fillRect(0, 0, cv.width, cv.height); c.restore();
  // high ground: soft shadow below-right, soft light on top
  { const hm = document.createElement('canvas'); hm.width = m.W; hm.height = m.H; const hc = hm.getContext('2d');
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.g[y * m.W + x] === 'H') { hc.fillStyle = '#fff'; hc.fillRect(x, y, 1, 1); }
    const tint = (col) => { const t = document.createElement('canvas'); t.width = m.W; t.height = m.H; const tc = t.getContext('2d'); tc.drawImage(hm, 0, 0); tc.globalCompositeOperation = 'source-in'; tc.fillStyle = col; tc.fillRect(0, 0, m.W, m.H); return t; };
    c.save(); c.globalAlpha = .28; c.drawImage(tint(win ? '#6a7480' : '#2a2008'), -TS / 2 + TS * .3, -TS / 2 + TS * .4, m.W * TS, m.H * TS);
    c.globalAlpha = .16; c.drawImage(tint('#fff8d0'), -TS / 2, -TS / 2, m.W * TS, m.H * TS); c.restore(); }
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    const k = m.g[y * m.W + x], h = hash2(x, y, 77);
    if (k === 'f') { c.strokeStyle = shade(P.f, -.12); c.lineWidth = 1.5; for (let i = 4; i < TS; i += 6) { c.beginPath(); c.moveTo(x * TS, y * TS + i); c.lineTo(x * TS + TS, y * TS + i); c.stroke(); } }
    if (k === 's') { c.fillStyle = win ? '#9fb3bd' : '#4c6a6a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(x * TS + hash2(x, y, i) * TS, y * TS + hash2(y, x, i) * TS, 5, 2.5, 0, 0, 7); c.fill(); } c.strokeStyle = win ? '#7a8a7a' : '#3e5030'; c.lineWidth = 1; for (let i = 0; i < 5; i++) { const px = x * TS + hash2(x, y, i + 9) * TS, py = y * TS + hash2(x, y, i + 19) * TS; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 1, py - 6); c.stroke(); } }
    if (k === 'u') { c.fillStyle = 'rgba(60,55,50,.25)'; c.fillRect(x * TS + 2, y * TS + 2, TS - 4, TS - 4); }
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
      if (code.includes(at(x + 1, y)) && code.includes(at(x, y + 1)) && code.includes(at(x + 1, y + 1))) { c.fillStyle = col; c.fillRect(cx, cy, TS, TS); }
      if (edge) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (!at(x + dx, y + dy)) { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + dx * TS, cy + dy * TS); c.stroke(); } }
    }
  }
  net(['w', 'b'], P.w, TS * 1.15, true);
  { const wl = 'rgba(' + (win ? '240,248,252' : '170,210,235') + ',.35)'; c.strokeStyle = wl; c.lineWidth = 1.2;
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.g[y * m.W + x] === 'w') for (let i = 0; i < 2; i++) { const px = x * TS + hash2(x, y, i + 70) * TS, py = y * TS + hash2(x, y, i + 80) * TS; c.beginPath(); c.arc(px, py, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    c.save(); c.globalAlpha = .5; c.strokeStyle = win ? '#f4f8fa' : '#d8cc98'; c.lineWidth = 2;
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { if (m.g[y * m.W + x] !== 'w') continue; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = at(x + dx, y + dy); if (n && n !== 'w' && n !== 'b') { c.beginPath(); if (dx) { const xx = x * TS + (dx > 0 ? TS * 1.05 : -TS * .05); c.moveTo(xx, y * TS); c.lineTo(xx, y * TS + TS); } else { const yy = y * TS + (dy > 0 ? TS * 1.05 : -TS * .05); c.moveTo(x * TS, yy); c.lineTo(x * TS + TS, yy); } c.stroke(); } } }
    c.restore(); }
  net(['r', 'b'], win ? '#a89c88' : '#9c8460', TS * .42, true);
  net(['r', 'b'], P.r, TS * .3, true);
  net(['R'], '#6b6358', TS * .28, true);
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    const k = m.g[y * m.W + x];
    if (k === 'R') { c.strokeStyle = '#3a342c'; c.lineWidth = 2; for (let i = 0; i < TS; i += 8) { const v = at(x, y - 1) === 'R' || at(x, y + 1) === 'R'; c.beginPath(); if (v) { c.moveTo(x * TS + 8, y * TS + i); c.lineTo(x * TS + TS - 8, y * TS + i); } else { c.moveTo(x * TS + i, y * TS + 8); c.lineTo(x * TS + i, y * TS + TS - 8); } c.stroke(); } }
    if (k === 'b') { c.fillStyle = '#7a5a36'; c.fillRect(x * TS + 2, y * TS + 2, TS - 4, TS - 4); c.strokeStyle = '#4a3420'; c.lineWidth = 1; for (let i = 4; i < TS; i += 5) { c.beginPath(); c.moveTo(x * TS + 2, y * TS + i); c.lineTo(x * TS + TS - 2, y * TS + i); c.stroke(); } }

  }
  // earthworks: rampart band + trench, palisade stakes (before 1900) or sandbags (after)
  const modern = (typeof B !== 'undefined' && B && B.spec && B.spec.era >= 1900);
  net(['o'], win ? '#9a9080' : '#6a5232', TS * .78, false);
  net(['o'], win ? '#c8c0b0' : '#9a7a4e', TS * .56, false);
  net(['o'], win ? '#7a7266' : '#4a3620', TS * .2, false);
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    if (m.g[y * m.W + x] !== 'o') continue;
    for (let i = 0; i < 5; i++) {
      const px = x * TS + 3 + hash2(x, y, i + 50) * (TS - 6), py = y * TS + 3 + hash2(x, y, i + 60) * (TS - 6);
      if (modern) { c.fillStyle = shade(win ? '#c8c0a8' : '#a89468', (hash2(x, y, i) - .5) * .3); c.beginPath(); c.ellipse(px, py, 4, 2.6, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,30,10,.6)'; c.lineWidth = .8; c.stroke(); }
      else { c.strokeStyle = '#2a1a0c'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(px, py + 3); c.lineTo(px + 1, py - 7); c.stroke(); c.strokeStyle = '#8a6438'; c.lineWidth = 1.8; c.stroke(); c.fillStyle = '#c8a070'; c.beginPath(); c.arc(px + 1, py - 7, 1, 0, 7); c.fill(); }
    }
  }
  // upright scenery (trees, houses), sorted by depth
  const props = [];
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    const k = m.g[y * m.W + x];
    if (k === 'F') for (let i = 0; i < 3; i++) props.push({ x: x * TS + 3 + hash2(x, y, i) * (TS - 6), y: y * TS + 6 + hash2(x, y, i + 4) * (TS - 4), t: hash2(x, y, i + 9) < .35 ? 'pine' : 'oak', v: (hash2(x, y, i + 2) * 8) | 0, s: .95 + hash2(x, y, i + 8) * .4 });
    if (k === 'u') props.push({ x: x * TS + TS / 2, y: y * TS + TS * .9, t: 'ruin', v: (hash2(x, y, 6) * 8) | 0, s: 1 });
    if (k === 'h') props.push({ x: x * TS + TS / 2 + (m.urban ? 0 : (hash2(x, y, 1) - .5) * 6), y: y * TS + TS * .88, t: 'house', v: (hash2(x, y, 3) * 16) | 0, s: m.urban ? 1.25 : 1 });
    if (k === 'g' && !m.urban && hash2(x, y, 31) < .025) props.push({ x: x * TS + TS / 2, y: y * TS + TS * .8, t: 'oak', v: (hash2(x, y, 5) * 8) | 0, s: .9 });
  }
  props.sort((p, q) => p.y - q.y);
  for (const p of props) {
    if (p.t === 'ruin') { const w = TS * 1.1, h = w * 22 / 26; c.drawImage(ruinSprite(p.v, win), p.x - w / 2, p.y - h, w, h); continue; }
    if (p.t === 'house') { const w = TS * 1.15 * p.s, h = w * 24 / 26; c.drawImage(houseSprite(p.v, win, !!m.urban), p.x - w * .54, p.y - h, w, h); }
    else { const w = TS * .95 * p.s, h = w * 30 / 22; c.drawImage(treeSprite(p.t, win, p.v), p.x - w / 2, p.y - h * .93, w, h); }
  }
  // vignette edges
  const gr = c.createLinearGradient(0, 0, 0, cv.height); gr.addColorStop(0, 'rgba(0,0,0,.15)'); gr.addColorStop(.1, 'rgba(0,0,0,0)'); gr.addColorStop(.9, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.15)'); c.fillStyle = gr; c.fillRect(0, 0, cv.width, cv.height);
  return cv;
}

function unitFigures(u, z, now) {
  // returns [{x,y,spr,w,h,flip}] in screen offsets relative to unit centre
  const cls = u.d.cls, era = B.spec.era || 1800, col = u.d.col, k = u.k || '';
  const dir = Math.cos(u.face) >= 0 ? 1 : -1, S = z / 32;
  const rot = (px, py) => [py, px * .55];   // 3/4 view: px = depth (ranks), py = width (files)
  const out = [], mv = u.moving && !u.melee, t = now / 170;
  const fig = (px, py, i) => { const [ox, oy] = rot(px * S, py * S); const fr = u.melee ? ((t + i) | 0) % 2 ? 3 : 0 : mv ? 1 + (((t + i * .5) | 0) % 2) : 0;
    const h = z * .82, w = h * 16 / 26; out.push({ x: ox, y: oy, spr: soldierSprite(k, cls, col, era, fr), w, h, ax: .5, ay: 24 / 26, flip: dir < 0 }); };
  if (cls === 'tank' || cls === 'train') {
    const w = z * (cls === 'train' ? 2.4 : 1.5), h = w * 22 / 40;
    out.push({ x: 0, y: 0, spr: tankSprite(k, col), w, h, ax: .5, ay: 20 / 22, flip: dir < 0 }); return out;
  }
  if (cls === 'art') {
    const w = z * 1.15, h = w * 18 / 28;
    out.push({ x: 0, y: 0, spr: cannonSprite(era, col), w, h, ax: .45, ay: 16 / 18, flip: dir < 0 });
    const n = Math.max(1, Math.min(3, Math.ceil(u.men / 5)));
    for (let i = 0; i < n; i++) out.push(Object.assign(unitFigures({ ...u, d: { ...u.d, cls: 'inf' }, men: 9, melee: false }, z, now)[0], { x: -dir * (z * .42 + i * z * .16), y: (i - (n - 1) / 2) * z * .26 - z * .05 }));
    return out;
  }
  if (cls === 'mg' || cls === 'at') {
    const w = z * .75, h = w * 10 / 18;
    out.push({ x: dir * z * .12, y: 0, spr: mgSprite(era), w, h, ax: .5, ay: .9, flip: dir < 0 });
    const n = Math.max(1, Math.min(3, Math.ceil(u.men / 2)));
    for (let i = 0; i < n; i++) out.push(Object.assign(unitFigures({ ...u, d: { ...u.d, cls: 'inf' }, men: 9, melee: false }, z, now)[0], { x: -dir * (z * .3 + (i >> 1) * z * .2), y: (i & 1 ? .18 : -.18) * z }));
    return out;
  }
  if (cls === 'cmd' && era >= 1900) {
    const h = z * .95, w = h * 16 / 26; out.push({ x: 0, y: 0, spr: soldierSprite('cmd', 'cmd', col, era, mv ? 1 + (((t) | 0) % 2) : 0), w, h, ax: .5, ay: 24 / 26, flip: dir < 0 });
    for (let i = 0; i < 2; i++) fig(-6, (i ? 1 : -1) * 9, i); return out;
  }
  if (cls === 'cav' || cls === 'cmd') {
    const n = cls === 'cmd' ? 1 : Math.max(1, Math.min(6, Math.ceil(u.men / 9))), files = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) {
      const f = i % files, r = Math.floor(i / files);
      let px = -r * 13 + 6, py = (f - (files - 1) / 2) * 16;
      if (u.rout) { px += (hash2(i, u.seed, 3) - .5) * 30; py += (hash2(i, u.seed, 4) - .5) * 30; }
      const [ox, oy] = rot(px * S, py * S), h = z * (cls === 'cmd' ? 1.25 : 1.1), w = h;
      const fr = (mv || u.melee) ? ((t * 1.4 + i) | 0) % 2 : 0;
      out.push({ x: ox, y: oy, spr: cls === 'cmd' ? heroSprite(col, (B.flags[u.side] || ['#fff', '#c33']).join(','), fr) : riderSprite(k, col, era, fr, (u.seed + i) % 6),
        w: cls === 'cmd' ? w * 30 / 30 : w, h: cls === 'cmd' ? h * 38 / 30 : h, ax: .45, ay: cls === 'cmd' ? 36 / 38 : 28 / 30, flip: dir < 0 });
    }
    return out;
  }
  // infantry / skirmishers / melee mobs
  const loose = cls === 'skirm' || cls === 'melee';
  const n = Math.max(1, Math.min(loose ? 8 : 9, Math.ceil(u.men / (loose ? 12 : 9))));
  const ranks = n > 6 ? 3 : n > 1 ? 2 : 1, files = Math.ceil(n / ranks), sp = (loose ? 11 : 9.5), rsp = 10;
  for (let i = 0; i < n; i++) {
    const f = i % files, r = Math.floor(i / files);
    let px = -r * rsp + rsp, py = (f - (files - 1) / 2) * sp;
    if (loose) { px += (hash2(i, u.seed, 1) - .5) * 6; py += (hash2(i, u.seed, 2) - .5) * 5; }
    if (u.rout) { px += (hash2(i, u.seed, 3) - .5) * 26; py += (hash2(i, u.seed, 4) - .5) * 26; }
    if (u.melee) px += Math.sin(now / 90 + i) * 1.2;
    fig(px, py, i);
  }
  return out;
}
function drawUnit(c, u, z, now) {
  const [sx, sy] = w2s(u.x, u.y);
  if (sx < -90 || sy < -90 || sx > BV.cv.clientWidth + 90 || sy > BV.cv.clientHeight + 90) return;
  const sel = B.sel.has(u.id), P = u.side === 'P';
  c.save(); c.translate(sx, sy);
  // ground marker: tinted ellipse, gold when selected
  c.fillStyle = P ? 'rgba(70,140,255,.20)' : 'rgba(230,60,40,.22)';
  c.beginPath(); c.ellipse(0, z * .1, z * .78, z * .42, 0, 0, 7); c.fill();
  if (sel) {
    const pulse = .65 + Math.sin(now / 220) * .2;
    c.strokeStyle = `rgba(255,220,110,${pulse})`; c.lineWidth = 2.4; c.beginPath(); c.ellipse(0, z * .1, z * .82, z * .45, 0, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(80,50,10,.8)'; c.lineWidth = .8; c.beginPath(); c.ellipse(0, z * .1, z * .82 + 1.6, z * .45 + 1.6, 0, 0, 7); c.stroke();
  }
  const figs = unitFigures(u, z, now).sort((a, b) => a.y - b.y);
  for (const f of figs) {
    c.save(); c.translate(f.x, f.y); if (f.flip) c.scale(-1, 1);
    c.drawImage(f.spr, -f.w * f.ax, -f.h * f.ay, f.w, f.h);
    c.restore();
  }
  c.restore();
  // banner above the group
  const fl = B.flags[u.side] || (P ? ['#fff', '#c33'] : ['#333', '#999']);
  const fx = sx - z * .2, fy = sy - z * 1.05;
  if (u.d.cls !== 'cmd') {
    c.strokeStyle = '#1b130b'; c.lineWidth = 2; c.beginPath(); c.moveTo(fx, fy + z * .55); c.lineTo(fx, fy - 3); c.stroke();
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 1; c.stroke();
    c.fillStyle = '#e0b840'; c.beginPath(); c.arc(fx, fy - 3.5, 1.8, 0, 7); c.fill();
    const fw = Math.max(10, z * .4), fh = Math.max(7, z * .26), wv = Math.sin(now / 300 + u.seed) * 1.5;
    fl.forEach((cc, i) => { const y0 = fy - 1 + i * fh / fl.length, y1 = y0 + fh / fl.length + .4; c.fillStyle = cc; c.beginPath(); c.moveTo(fx + 1, y0); c.quadraticCurveTo(fx + fw / 2, y0 + wv, fx + fw, y0); c.lineTo(fx + fw, y1); c.quadraticCurveTo(fx + fw / 2, y1 + wv, fx + 1, y1); c.closePath(); c.fill(); });
    c.strokeStyle = 'rgba(0,0,0,.65)'; c.lineWidth = .8; c.beginPath(); c.moveTo(fx + 1, fy - 1); c.quadraticCurveTo(fx + fw / 2, fy - 1 + wv, fx + fw, fy - 1); c.lineTo(fx + fw, fy - 1 + fh); c.quadraticCurveTo(fx + fw / 2, fy - 1 + fh + wv, fx + 1, fy - 1 + fh); c.stroke();
  }
  if (u.isCmd) { c.fillStyle = '#ffd860'; c.strokeStyle = '#3a2200'; c.lineWidth = 2; c.font = `bold ${Math.max(11, z * .42)}px Georgia,serif`; c.strokeText('★', fx - z * .55, fy + z * .3); c.fillText('★', fx - z * .55, fy + z * .3); }
  // stack plate (count) with health & morale stripes
  const txt = u.arm ? Math.round(u.arm / u.armMax * 100) + '%' : Math.ceil(u.men) + '';
  const fs = Math.max(10, Math.min(15, z * .36)); c.font = `bold ${fs}px Georgia,serif`;
  const tw = Math.max(c.measureText(txt).width + 8, fs * 2.1), th = fs + 5, px = sx + z * .28, py = sy + z * .38;
  const g = c.createLinearGradient(0, py, 0, py + th);
  if (P) { g.addColorStop(0, '#5a4aa8'); g.addColorStop(1, '#2a1e60'); } else { g.addColorStop(0, '#b03a30'); g.addColorStop(1, '#5a1410'); }
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(px + 1.5, py + 1.5, tw, th + 5);
  c.fillStyle = g; c.fillRect(px, py, tw, th);
  c.strokeStyle = sel ? '#fff2b0' : '#d8b048'; c.lineWidth = sel ? 2 : 1.4; c.strokeRect(px + .5, py + .5, tw - 1, th - 1);
  c.fillStyle = '#fff6d8'; c.textAlign = 'center'; c.fillText(txt, px + tw / 2, py + th - 4.5); c.textAlign = 'left';
  const hp = u.arm ? u.arm / u.armMax : u.men / u.max, mor = Math.max(0, Math.min(1, u.mor / 100));
  c.fillStyle = '#140e08'; c.fillRect(px, py + th, tw, 5);
  c.fillStyle = hp > .5 ? '#6ad05a' : hp > .25 ? '#e0c050' : '#e05a40'; c.fillRect(px + 1, py + th + .5, (tw - 2) * Math.max(0, hp), 1.8);
  c.fillStyle = u.rout ? '#ff4040' : '#5ab0ff'; c.fillRect(px + 1, py + th + 2.7, (tw - 2) * mor, 1.8);
  if (u.rout) { c.font = `bold ${Math.max(12, z * .5)}px sans-serif`; c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 2.5; c.strokeText('⚐', sx - z * .7, sy - z * .5); c.fillText('⚐', sx - z * .7, sy - z * .5); }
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
  B.units.filter(u => alive(u) && (u.side === 'P' || u.vis)).sort((a, b) => a.y - b.y).forEach(u => drawUnit(c, u, z, now));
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
