// ================= Battle engine (real-time with pause) =================
// Terrain: c = movement cost multiplier, cv = cover (0..1), blk = blocks sight, hill = elevation
const TER = {
  g: { c: 1, cv: 0 },          // grass / meadow
  f: { c: 1.1, cv: .1 },       // fields
  F: { c: 1.8, cv: .45, blk: 1 }, // forest
  s: { c: 2.6, cv: 0 },        // swamp / ford
  w: { c: Infinity, cv: 0 },   // water
  b: { c: .8, cv: 0 },         // bridge
  r: { c: .7, cv: 0 },         // road
  h: { c: 2, cv: .55, blk: 1 },// house / farmstead
  H: { c: 1.3, cv: .15, hill: 1 }, // hill
  o: { c: 1.5, cv: .7 },       // earthworks / redoubt / barricade
  u: { c: 1.7, cv: .5, blk: 1 },// ruins
  t: { c: .8, cv: .05 },       // street / square
  R: { c: 1, cv: .05 },        // railway
  W: { c: Infinity, cv: 0 },   // wall (impassable)
};
function rng(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash2(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

function genMap(spec) {
  const W = spec.w || 40, H = spec.h || 26, seed = spec.seed || 1, R = rng(seed);
  const g = new Array(W * H).fill(spec.base || 'g');
  const ok = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const get = (x, y) => g[y * W + x];
  const set = (x, y, v) => { if (ok(x, y)) g[y * W + x] = v; };
  function blob(cx, cy, r, code, dens, keep) {
    for (let y = Math.floor(cy - r - 2); y <= cy + r + 2; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) {
      if (!ok(x, y)) continue;
      const d = Math.hypot(x + .5 - cx, y + .5 - cy) / r + (hash2(x, y, seed) - .5) * .55;
      if (d < 1 && (dens == null || hash2(x, y, seed + 7) < dens)) {
        const cur = get(x, y);
        if (keep && keep.includes(cur)) continue;
        set(x, y, code);
      }
    }
  }
  function line(pts, code, wdt, over) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 3);
      for (let k = 0; k <= n; k++) {
        const x = x1 + (x2 - x1) * k / n, y = y1 + (y2 - y1) * k / n;
        const rr = (wdt || 1) / 2;
        for (let yy = Math.floor(y - rr); yy <= Math.floor(y + rr - .01); yy++) for (let xx = Math.floor(x - rr); xx <= Math.floor(x + rr - .01); xx++) {
          if (!ok(xx, yy)) continue;
          over(xx, yy);
        }
      }
    }
  }
  for (const f of (spec.f || [])) {
    const k = f[0];
    if (k === 'forest') blob(f[1], f[2], f[3], 'F', f[4], ['w', 'r', 'b', 'R']);
    else if (k === 'swamp') blob(f[1], f[2], f[3], 's', f[4], ['w', 'r', 'b', 'R']);
    else if (k === 'hill') blob(f[1], f[2], f[3], 'H', null, ['w', 'r', 'b', 'R', 'h', 'F']);
    else if (k === 'field') blob(f[1], f[2], f[3], 'f', null, ['w', 'r', 'b', 'R', 'h', 'F', 'H', 's']);
    else if (k === 'lake') blob(f[1], f[2], f[3], 'w');
    else if (k === 'ruins') blob(f[1], f[2], f[3], 'u', f[4] || .6, ['w', 't', 'r']);
    else if (k === 'village') {
      const [, cx, cy, r, dens] = f;
      for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
        if (!ok(x, y)) continue;
        const d = Math.hypot(x + .5 - cx, y + .5 - cy) / r + (hash2(x, y, seed + 3) - .5) * .5;
        if (d < 1 && !['w', 'r', 'b', 'R'].includes(get(x, y))) set(x, y, hash2(x, y, seed + 11) < (dens || .45) ? 'h' : 'g');
      }
    }
    else if (k === 'river') line(f[1], 'w', f[2] || 1, (x, y) => { if (get(x, y) !== 'b') set(x, y, 'w'); });
    else if (k === 'road') line(f[1], 'r', 1, (x, y) => { const c = get(x, y); set(x, y, c === 'w' || c === 'b' ? 'b' : c === 'R' ? 'R' : 'r'); });
    else if (k === 'street') line(f[1], 't', f[2] || 1, (x, y) => { const c = get(x, y); set(x, y, c === 'w' || c === 'b' ? 'b' : 't'); });
    else if (k === 'rail') line(f[1], 'R', 1, (x, y) => set(x, y, 'R'));
    else if (k === 'ford') blob(f[1], f[2], f[3] || 1, 's');
    else if (k === 'bridge') { for (let d = -2; d <= 2; d++) { const x = f[1] + (f[3] === 'h' ? d : 0), y = f[2] + (f[3] === 'h' ? 0 : d); if (ok(x, y) && get(x, y) === 'w') set(x, y, 'b'); } }
    else if (k === 'town') {
      const [, x1, y1, x2, y2, ruin, sx, sy] = f, gx = sx || 5, gy = sy || 4;
      for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) {
        if (!ok(x, y) || get(x, y) === 'w' || get(x, y) === 'b' || get(x, y) === 'R') continue;
        const street = (x - x1) % gx === 0 || (y - y1) % gy === 0;
        if (street) set(x, y, 't');
        else set(x, y, ruin && hash2(x, y, seed + 5) < ruin ? 'u' : (hash2(x, y, seed + 9) < .08 ? 't' : 'h'));
      }
    }
    else if (k === 'fort') { const [, x1, y1, x2, y2] = f; for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) if (x === x1 || x === x2 || y === y1 || y === y2) set(x, y, 'o'); }
    else if (k === 'trench') line(f[1], 'o', 1, (x, y) => { if (get(x, y) !== 'w') set(x, y, 'o'); });
    else if (k === 'rect') { const [, x1, y1, x2, y2, c] = f; for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) set(x, y, c); }
    else if (k === 'tile') set(f[1], f[2], f[3]);
    else if (k === 'trees') { for (let i = 0; i < f[1]; i++) { const x = Math.floor(R() * W), y = Math.floor(R() * H); if (['g', 'f'].includes(get(x, y))) set(x, y, 'F'); } }
  }
  return { W, H, g, winter: !!spec.winter, urban: !!spec.urban };
}
function tAt(m, x, y) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= m.W || y >= m.H) return 'W'; return m.g[y * m.W + x]; }

// ---------- pathfinding (A*, 8-dir) ----------
function moveCost(u, code) {
  const c = TER[code].c;
  if (u.d.cls === 'train') return code === 'R' || code === 'b' ? 1 : Infinity;
  if (u.d.cls === 'tank') { if (code === 'h' || code === 's') return Infinity; if (code === 'F') return 3; }
  if (u.d.cls === 'art' && code === 's') return 5;
  if (u.d.cls === 'cav' && (code === 'F' || code === 'h')) return c * 1.4;
  return c;
}
function findPath(B, u, gx, gy) {
  const m = B.map, W = m.W, H = m.H;
  let sx = Math.floor(u.x), sy = Math.floor(u.y);
  gx = Math.max(0, Math.min(W - 1, gx)); gy = Math.max(0, Math.min(H - 1, gy));
  let tx = Math.floor(gx), ty = Math.floor(gy);
  if (moveCost(u, m.g[ty * W + tx]) === Infinity) {
    let best = null, bd = 1e9;
    for (let r = 1; r <= 4 && !best; r++) for (let y = ty - r; y <= ty + r; y++) for (let x = tx - r; x <= tx + r; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      if (moveCost(u, m.g[y * W + x]) === Infinity) continue;
      const d = Math.hypot(x - tx, y - ty); if (d < bd) { bd = d; best = [x, y]; }
    }
    if (!best) return [];
    tx = best[0]; ty = best[1]; gx = tx + .5; gy = ty + .5;
  }
  if (sx === tx && sy === ty) return [[gx, gy]];
  const N = W * H, gS = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  const heap = []; const push = (i, f) => { heap.push([f, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break;[heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (; ;) { const l = 2 * k + 1, r = l + 1; let s = k; if (l < heap.length && heap[l][0] < heap[s][0]) s = l; if (r < heap.length && heap[r][0] < heap[s][0]) s = r; if (s === k) break;[heap[s], heap[k]] = [heap[k], heap[s]]; k = s; } } return top; };
  const si = sy * W + sx, ti = ty * W + tx; gS[si] = 0; push(si, 0);
  let it = 0;
  while (heap.length && it++ < 6000) {
    const [, i] = pop(); if (closed[i]) continue; closed[i] = 1; if (i === ti) break;
    const x = i % W, y = (i / W) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue; const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const ni = ny * W + nx; if (closed[ni]) continue;
      const c = moveCost(u, m.g[ni]); if (c === Infinity) continue;
      if (dx && dy && (moveCost(u, m.g[y * W + nx]) === Infinity || moveCost(u, m.g[ny * W + x]) === Infinity)) continue;
      const ng = gS[i] + (dx && dy ? 1.414 : 1) * (c + moveCost(u, m.g[i])) / 2;
      if (ng < gS[ni]) { gS[ni] = ng; came[ni] = i; push(ni, ng + Math.hypot(nx - tx, ny - ty) * .7); }
    }
  }
  if (came[ti] < 0) return [];
  const path = []; let c = ti; while (c !== si && c >= 0) { path.push([c % W + .5, ((c / W) | 0) + .5]); c = came[c]; }
  path.reverse(); path[path.length - 1] = [gx, gy];
  // simple smoothing: drop every other point on straight runs
  const out = []; for (let i = 0; i < path.length; i++) { if (i > 0 && i < path.length - 1 && i % 2 === 1) { const a = path[i - 1], b = path[i + 1]; if (Math.abs((b[0] - a[0]) * (path[i][1] - a[1]) - (b[1] - a[1]) * (path[i][0] - a[0])) < .01) continue; } out.push(path[i]); }
  return out;
}

// ---------- battle state ----------
let B = null;
const DIFF = [{ e: .75, p: 1.15 }, { e: 1, p: 1 }, { e: 1.25, p: .9 }, { e: 1.5, p: .82 }];
function mkUnit(side, sp, extra) {
  const [k, x, y, o] = sp; const d = U[k]; if (!d) { console.warn('unknown unit', k); return null; }
  const opt = o || {};
  const men = opt.men || d.men;
  const morMax = Math.min(100, (opt.mor || d.mor) + (extra && extra.mor || 0) + (side === 'E' && B.legend ? 12 : 0));
  const u = {
    id: ++B.nid, k, d, side, x: x + .5, y: y + .5, men, max: men, mor: morMax, morMax, cd: Math.random() * 2, path: [], tgt: null, order: 'idle',
    ai: opt.ai || (side === 'E' ? 'defend' : null), wake: opt.wake, wakeT: opt.wakeT, goal: opt.goal, post: [x + .5, y + .5],
    rout: false, gone: null, lastHit: -99, face: side === 'P' ? (B.home === 'w' ? 0 : B.home === 'e' ? Math.PI : B.home === 'n' ? Math.PI / 2 : -Math.PI / 2) : 0,
    charge: 0, chargedId: 0, name: opt.name || null, isCmd: d.cls === 'cmd', vis: side === 'P', visE: false, melee: false, moving: false, repath: 0, think: Math.random(),
    arm: d.arm || 0, armMax: d.arm || 0, fireM: (extra && extra.fire) || 1, seed: Math.floor(Math.random() * 1e6), rid: opt.rid || null,
  };
  if (side === 'E') u.face = B.home === 'w' ? Math.PI : B.home === 'e' ? 0 : B.home === 'n' ? -Math.PI / 2 : Math.PI / 2;
  return u;
}
function startBattle(spec, opt) {
  B = {
    spec, opt, map: genMap(spec.map), units: [], nid: 0, t: 0, fx: [], msgs: [], over: null, sel: new Set(), speed: 1, paused: false,
    home: spec.home || 'w', obj: spec.obj || { type: 'rout' }, diff: Object.assign({}, DIFF[opt.diff == null ? 1 : opt.diff]), legend: !!spec.legend, acc: 0, visT: 0, chkT: 0,
    escaped: 0, startMen: 0, lostE: 0, lostP: 0, hold: 0, lostT: 0, noActiveT: 0, events: (spec.ev || []).map(e => Object.assign({ done: false }, e)),
    reinf: (spec.R || []).map(r => Object.assign({ done: false }, r)), flags: opt.flags || {}, captured: 0,
  };
  if (B.legend) B.diff.e *= 1.3;
  const ex = { fire: 1 + .08 * (opt.train || 0), mor: 8 * (opt.supply || 0) };
  for (const s of spec.P || []) { const u = mkUnit('P', s, ex); if (u) { B.units.push(u); B.startMen += u.men; } }
  for (const s of spec.E || []) { const u = mkUnit('E', s); if (u) B.units.push(u); }
  // reserves from camp
  const P0 = B.units.filter(u => u.side === 'P');
  if (opt.reserve && opt.reserve.length && P0.length) {
    let cx = 0, cy = 0; P0.forEach(u => { cx += u.x; cy += u.y; }); cx /= P0.length; cy /= P0.length;
    const back = { w: [-1, 0], e: [1, 0], n: [0, -1], s: [0, 1] }[B.home];
    const side = [back[1], -back[0]];
    opt.reserve.forEach((r, i) => {
      const off = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 1.6 + (opt.reserve.length % 2 ? 0 : .8);
      let x = cx + back[0] * 2.5 + side[0] * off, y = cy + back[1] * 2.5 + side[1] * off;
      x = Math.max(.5, Math.min(B.map.W - .5, x)); y = Math.max(.5, Math.min(B.map.H - .5, y));
      const u = mkUnit('P', [r.k, Math.floor(x), Math.floor(y), { men: r.men, rid: r.rid }], ex);
      if (u) { u.res = true; nudgePassable(u); B.units.push(u); B.startMen += u.men; }
    });
  }
  B.units.forEach(nudgePassable);
  // camera
  const P = B.units.filter(u => u.side === 'P');
  let cx = B.map.W / 2, cy = B.map.H / 2; if (P.length) { cx = P.reduce((s, u) => s + u.x, 0) / P.length; cy = P.reduce((s, u) => s + u.y, 0) / P.length; }
  B.cam = { x: cx, y: cy, z: 34 };
  updateVis();
  return B;
}
function nudgePassable(u) {
  if (moveCost(u, tAt(B.map, u.x, u.y)) !== Infinity) return;
  for (let r = 1; r < 6; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (moveCost(u, tAt(B.map, u.x + dx, u.y + dy)) !== Infinity) { u.x = Math.floor(u.x + dx) + .5; u.y = Math.floor(u.y + dy) + .5; return; }
  }
}
const alive = u => u && !u.gone;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const isRanged = u => u.d.rng > 0 && !['melee', 'cav', 'cmd'].includes(u.d.cls);
const isShock = u => ['melee', 'cav'].includes(u.d.cls) || u.k === 'zuawi';
function sightOf(u) { return (u.d.cls === 'cav' ? 10 : 9) + (TER[tAt(B.map, u.x, u.y)].hill ? 3 : 0); }
function canSee(a, b) {
  const d = dist(a, b); if (d > sightOf(a)) return false;
  const tb = TER[tAt(B.map, b.x, b.y)]; if (tb.blk && d > 2.6 && !b.firedRecently) return false;
  const n = Math.ceil(d * 2); let blk = 0; const ah = TER[tAt(B.map, a.x, a.y)].hill;
  for (let i = 2; i < n - 1; i++) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; if (TER[tAt(B.map, x, y)].blk) blk++; }
  return blk < (ah ? 4 : 3);
}
function updateVis() {
  const P = B.units.filter(u => alive(u) && u.side === 'P'), E = B.units.filter(u => alive(u) && u.side === 'E');
  for (const e of E) e.vis = P.some(p => canSee(p, e));
  for (const p of P) p.visE = E.some(e => canSee(e, p));
  for (const u of B.units) { u.firedRecently = B.t - (u.lastFire || -99) < 3; }
}
const seenBy = (side, u) => side === 'P' ? u.vis : u.visE;
function enemiesOf(u) { return B.units.filter(o => alive(o) && o.side !== u.side && (!o.spawnT || B.t >= o.spawnT)); }
function msg(text, cls) { B.msgs.push({ text, t: B.t, cls: cls || '' }); if (B.msgs.length > 6) B.msgs.shift(); }
function uname(u) { return u.name ? L(u.name) : L(u.d.n); }

function pHome() { return B.obj.type === 'escape' ? B.obj.edge : B.home; }
function homePoint(u) {
  const side = u.side === 'P' ? pHome() : { w: 'e', e: 'w', n: 's', s: 'n' }[B.home];
  const m = B.map;
  if (side === 'w') return [.3, u.y]; if (side === 'e') return [m.W - .3, u.y]; if (side === 'n') return [u.x, .3]; return [u.x, m.H - .3];
}
function atEdge(u, side) {
  const m = B.map;
  return (side === 'w' && u.x < 1.2) || (side === 'e' && u.x > m.W - 1.2) || (side === 'n' && u.y < 1.2) || (side === 's' && u.y > m.H - 1.2);
}
function setPath(u, x, y) { u.path = findPath(B, u, x, y); u.repath = 2.5; }
function orderMove(u, x, y) { if (u.rout) return; u.order = 'move'; u.tgt = null; u.charge = 0; setPath(u, x, y); }
function orderAttack(u, t, charge) {
  if (u.rout) return; u.order = 'attack'; u.tgt = t.id; u.wantCharge = !!charge;
  if (isRanged(u) && dist(u, t) <= u.d.rng * .95 && seenBy(u.side, t)) { u.path = []; return; }
  setPath(u, t.x, t.y);
}
function orderStop(u) { u.order = 'idle'; u.tgt = null; u.path = []; u.charge = 0; }
function orderRetreat(u) { if (u.rout) return; u.order = 'retreat'; u.tgt = null; const [x, y] = homePoint(u); setPath(u, x, y); }

function applyCas(t, cas, src, kind) {
  if (!alive(t) || cas <= 0) return;
  if (t.arm) return;
  cas = Math.min(cas, t.men);
  t.men -= cas; t.lastHit = B.t;
  if (t.side === 'P') B.lostP += cas; else B.lostE += cas;
  t.mor -= cas / t.max * 100 * 1.0 + (kind === 'art' ? 1 : 0);
  if (t.men <= .6) {
    if (t.d.cls === 'art' && kind === 'melee' && src && src.side !== t.side && src.d.cls !== 'art') { captureGun(t, src); return; }
    kill(t);
  }
}
function dmgArm(t, v) {
  if (!alive(t) || !t.arm) return; t.arm -= v; t.lastHit = B.t; t.mor -= v / t.armMax * 30;
  if (t.arm <= 0) { if (t.side === 'P') B.lostP += t.max; else B.lostE += t.max; t.men = 0; kill(t); B.fx.push({ k: 'boom', x: t.x, y: t.y, t: B.t, d: 1.4 }); }
}
function kill(u) {
  u.gone = 'dead'; u.men = 0; B.sel.delete(u.id);
  msg(uname(u) + ' — ' + T('unitDestroyed'), u.side === 'P' ? 'bad' : 'good');
  if (u.isCmd) cmdLost(u.side);
}
function cmdLost(side) {
  msg(side === 'P' ? T('cmdDead') : '★ ' + T('cmdDead').split('!')[0] + '!', side === 'P' ? 'bad' : 'good');
  for (const o of B.units) if (alive(o) && o.side === side) o.mor -= 15;
}
function captureGun(t, src) {
  t.side = src.side; t.men = 6; t.max = 14; t.mor = 50; t.morMax = 66; t.rout = false; t.path = []; t.order = 'idle'; t.tgt = null; t.ai = src.side === 'E' ? 'defend' : null;
  t.vis = true; t.captured = true; B.captured++;
  if (src.side === 'P') { B.lostE += 8; msg(T('gunsCaptured'), 'good'); }
}

function bestTarget(u) {
  let best = null, bs = 1e9; const r = u.d.rng * (TER[tAt(B.map, u.x, u.y)].hill ? 1.2 : 1);
  for (const o of enemiesOf(u)) {
    if (!seenBy(u.side, o)) continue;
    const d = dist(u, o); if (d > r) continue;
    let s = d; if (o.arm && !(u.d.at || u.d.cls === 'art')) s += 50; if (o.rout) s += 6; if (u.d.at && o.arm) s -= 4;
    if (s < bs) { bs = s; best = o; }
  }
  return best;
}
function fire(u, t) {
  const d = dist(u, t); const rEff = u.d.rng * (TER[tAt(B.map, u.x, u.y)].hill ? 1.2 : 1);
  u.cd = u.d.rel * (.85 + Math.random() * .3); u.face = Math.atan2(t.y - u.y, t.x - u.x); u.lastFire = B.t;
  const mul = (u.side === 'P' ? B.diff.p : B.diff.e) * u.fireM * (.5 + Math.min(u.mor, 100) / 200);
  const cover = TER[tAt(B.map, t.x, t.y)].cv * (t.moving ? .6 : 1);
  const acc = 1 - .55 * Math.min(1, d / rEff);
  const cls = u.d.cls;
  B.fx.push({ k: cls === 'art' ? 'cannon' : 'flash', x: u.x, y: u.y, tx: t.x, ty: t.y, t: B.t, d: cls === 'art' ? 1.2 : .25, era20: B.spec.era >= 1900, side: u.side });
  sfx(cls === 'art' ? 'cannon' : (cls === 'mg' || cls === 'tank' || cls === 'train') ? 'mg' : 'shot', u);
  if (cls === 'art') {
    const sc = Math.min(2.2, .4 + d / rEff * 1.6);
    const ix = t.x + (Math.random() - .5) * sc, iy = t.y + (Math.random() - .5) * sc;
    B.fx.push({ k: 'impact', x: ix, y: iy, t: B.t + .25, d: 1.1 });
    for (const o of enemiesOf(u)) {
      const dd = Math.hypot(o.x - ix, o.y - iy); if (dd > 1.3) continue;
      const f = 1 - dd / 1.5;
      if (o.arm) { dmgArm(o, u.d.fire * 7 * f * (.5 + Math.random())); continue; }
      const cv = TER[tAt(B.map, o.x, o.y)].cv;
      applyCas(o, u.d.fire * f * (1 - cv * .6) * (.6 + Math.random() * .8) * mul, u, 'art');
      o.mor -= 1.5 * f;
    }
    return;
  }
  if (t.arm) { if (u.d.at) dmgArm(t, u.d.at * (.6 + Math.random() * .8) * acc * mul); return; }
  let cas;
  if (cls === 'mg' || cls === 'tank' || cls === 'train') cas = u.d.fire * 9 * acc * (1 - cover) * (.6 + Math.random() * .8) * mul * Math.min(1, u.men / 3);
  else cas = Math.min(u.men, 60) * u.d.fire * acc * (1 - cover) * (.6 + Math.random() * .8) * mul;
  if (cls === 'tank' || cls === 'train') { cas *= 1.2; t.mor -= 1.5; }
  applyCas(t, cas, u, 'fire');
}

function step(dt) {
  B.t += dt;
  // reinforcements & events
  for (const r of B.reinf) if (!r.done && B.t >= r.t) {
    r.done = true; for (const s of r.u) { const u = mkUnit(r.side, s, r.side === 'P' ? { fire: 1 + .08 * (B.opt.train || 0), mor: 8 * (B.opt.supply || 0) } : null); if (u) { nudgePassable(u); B.units.push(u); if (r.side === 'P') B.startMen += u.men; } }
    msg(r.msg ? L(r.msg) : T(r.side === 'P' ? 'reinfP' : 'reinfE'), r.side === 'P' ? 'good' : 'bad');
  }
  for (const e of B.events) if (!e.done && B.t >= e.t) {
    e.done = true;
    if (e.type === 'defect') for (const u of B.units) if (alive(u) && u.side === 'E' && u.k === e.k) { u.side = 'P'; u.ai = null; u.order = 'idle'; u.path = []; u.tgt = null; u.vis = true; u.mor = u.morMax = 70; B.startMen += Math.round(u.men); }
    if (e.type === 'panic') for (const u of B.units) if (alive(u) && u.side === (e.side || 'E')) u.mor -= e.v || 25;
    if (e.type === 'wake') for (const u of B.units) if (alive(u) && u.side === 'E' && (!e.k || u.k === e.k)) u.ai = 'attack';
    if (e.msg) msg(L(e.msg), e.cls || 'info');
  }
  B.visT -= dt; if (B.visT <= 0) { B.visT = .5; updateVis(); }
  const live = B.units.filter(alive);
  // AI
  for (const u of live) { u.think -= dt; if (u.think <= 0) { u.think = 1; think(u); } }
  for (const u of live) {
    if (!alive(u)) continue;
    u.cd -= dt; if (u.charge > 0) u.charge -= dt; u.repath -= dt;
    // melee contact
    let foe = null, fd = .9;
    if (u.d.cls !== 'tank' && u.d.cls !== 'train') for (const o of live) { if (!alive(o) || o.side === u.side || o.d.cls === 'train') continue; const d = dist(u, o); if (d < fd) { fd = d; foe = o; } }
    u.melee = !!foe;
    if (foe && !u.rout) {
      u.path = []; u.moving = false; u.face = Math.atan2(foe.y - u.y, foe.x - u.x);
      if (u.charge > 0 && u.chargedId !== foe.id) {
        u.chargedId = foe.id; const cvF = TER[tAt(B.map, foe.x, foe.y)].cv;
        foe.mor -= 10 * (u.d.cls === 'cav' ? 1.3 : 1) * (cvF >= .45 ? .35 : 1) * (foe.d.cls === 'cav' ? .5 : 1);
        sfx('charge', u);
      }
      if (foe.arm) { if (u.d.at) dmgArm(foe, u.d.at * .4 * dt); }
      else {
        const cvF = TER[tAt(B.map, foe.x, foe.y)].cv;
        const mul = (u.side === 'P' ? B.diff.p : B.diff.e) * u.fireM;
        let dmg = Math.min(u.men, 50) * u.d.mel * .015 * dt * mul * (u.charge > 0 ? 1.6 : 1) * (cvF >= .45 && !foe.rout ? .7 : 1) * (foe.rout ? 2 : 1) * (.5 + Math.min(u.mor, 100) / 200);
        applyCas(foe, dmg, u, 'melee');
      }
      if (!alive(u)) continue;
    } else if (u.rout) {
      // run
    }
    // ordered attack bookkeeping
    if (!u.rout && u.order === 'attack') {
      const t = B.units.find(o => o.id === u.tgt);
      if (!alive(t) || t.side === u.side) { orderStop(u); }
      else {
        const d = dist(u, t);
        if (isRanged(u) && d <= u.d.rng * .95 && seenBy(u.side, t)) { u.path = []; }
        else if (!u.melee && (u.repath <= 0 || !u.path.length)) setPath(u, t.x, t.y);
        if ((isShock(u) || u.wantCharge) && d < 3.5 && u.mor > 40 && u.charge <= 0 && !u.melee && u.chargedId !== t.id) u.charge = 4;
      }
    }
    // movement
    if (u.path.length && (!u.melee || u.rout)) {
      const [tx, ty] = u.path[0]; const dx = tx - u.x, dy = ty - u.y, d = Math.hypot(dx, dy);
      const c = moveCost(u, tAt(B.map, u.x, u.y));
      let sp = u.d.spd / (c === Infinity ? 1 : c) * (u.rout ? 1.25 : 1) * (u.charge > 0 ? 1.6 : 1) * (u.mor < 35 && !u.rout ? .85 : 1);
      const s = sp * dt;
      if (d <= s) { u.x = tx; u.y = ty; u.path.shift(); } else { u.x += dx / d * s; u.y += dy / d * s; }
      u.face = Math.atan2(dy, dx); u.moving = true;
    } else u.moving = false;
    if (!u.path.length && u.order === 'move') u.order = 'idle';
    // retreat / rout exit
    if (u.rout || u.order === 'retreat') {
      const side = u.side === 'P' ? pHome() : { w: 'e', e: 'w', n: 's', s: 'n' }[B.home];
      if (u.side === 'P' && B.obj.type === 'escape' && atEdge(u, side)) { u.gone = 'escaped'; B.escaped += u.men * .7; B.sel.delete(u.id); continue; }
      if (atEdge(u, side)) { u.gone = 'fled'; B.sel.delete(u.id); if (u.isCmd) cmdLost(u.side); continue; }
      if (!u.path.length) { const [x, y] = homePoint(u); setPath(u, x, y); if (!u.path.length) { u.path = [[x, y]]; } }
    }
    if (B.obj.type === 'escape' && u.side === 'P' && !u.rout && atEdge(u, B.obj.edge)) { u.gone = 'escaped'; B.escaped += u.men; B.sel.delete(u.id); continue; }
    // firing
    if (!u.rout && !u.moving && (!u.melee || u.d.cls === 'tank' || u.d.cls === 'train') && u.d.rng > 0 && u.cd <= 0) {
      let t = null; const tt = u.tgt && B.units.find(o => o.id === u.tgt);
      const rEff = u.d.rng * (TER[tAt(B.map, u.x, u.y)].hill ? 1.2 : 1);
      if (alive(tt) && tt.side !== u.side && seenBy(u.side, tt) && dist(u, tt) <= rEff && !(tt.arm && !u.d.at && u.d.cls !== 'art')) t = tt; else t = bestTarget(u);
      if (t && !(t.arm && !u.d.at && u.d.cls !== 'art')) fire(u, t);
    }
    // idle player melee units counter-charge nearby enemies
    if (u.side === 'P' && !u.rout && u.order === 'idle' && isShock(u) && !u.melee) {
      let n = null, nd = 2.5; for (const o of enemiesOf(u)) { if (!o.vis) continue; const d = dist(u, o); if (d < nd) { nd = d; n = o; } }
      if (n) orderAttack(u, n, true);
    }
    // morale
    const hitRecently = B.t - u.lastHit < 4;
    if (!hitRecently) {
      let reg = 1.2 * dt; const cmd = live.find(o => o.isCmd && o.side === u.side && alive(o) && o !== u && dist(o, u) < 5); if (cmd) reg += 1.5 * dt;
      u.mor = Math.min(u.morMax, u.mor + reg);
    }
    if (!u.rout && u.mor < 18) {
      u.rout = true; u.order = 'rout'; u.tgt = null; u.charge = 0; B.sel.delete(u.id); const [x, y] = homePoint(u); setPath(u, x, y);
      msg(uname(u) + ' ' + T('routing'), u.side === 'P' ? 'bad' : 'good');
      for (const o of live) if (o !== u && o.side === u.side && alive(o) && dist(o, u) < 2.5) o.mor -= 3;
    } else if (u.rout && u.mor >= 35 && B.t - u.lastHit > 5) {
      u.rout = false; u.order = 'idle'; u.path = []; msg(uname(u) + ' — ' + T('unitRallied'), u.side === 'P' ? 'good' : 'bad');
    }
    if (u.rout && u.men < 15 && !u.arm) { const near = enemiesOf(u).some(o => !o.rout && dist(o, u) < 1.1); if (near) { if (u.side === 'P') B.lostP += u.men; else B.lostE += u.men; u.gone = 'dead'; u.men = 0; if (u.isCmd) cmdLost(u.side); } }
  }
  // separation
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
    const a = live[i], b = live[j]; if (!alive(a) || !alive(b) || a.side !== b.side) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d > .75 || d < 1e-4) continue;
    const p = (.75 - d) * .06; const nx = dx / d * p, ny = dy / d * p;
    if (moveCost(a, tAt(B.map, a.x - nx, a.y - ny)) !== Infinity) { a.x -= nx; a.y -= ny; }
    if (moveCost(b, tAt(B.map, b.x + nx, b.y + ny)) !== Infinity) { b.x += nx; b.y += ny; }
  }
  B.fx = B.fx.filter(f => B.t - f.t < f.d + 2);
  B.chkT -= dt; if (B.chkT <= 0) { B.chkT = .5; checkEnd(); }
}

function think(u) {
  if (u.side !== 'E' || u.rout || !alive(u)) return;
  const foes = enemiesOf(u).filter(o => o.visE);
  if (u.ai === 'hold' || u.ai === 'defend') {
    if ((u.wake != null && foes.some(o => dist(o, u) < u.wake)) || (u.wakeT != null && B.t >= u.wakeT)) { u.ai = 'attack'; }
    else {
      if (isShock(u) || u.d.cls === 'cmd') {
        let n = null, nd = u.ai === 'hold' ? 1.6 : 3.5; for (const o of foes) { const d = dist(u, o); if (d < nd) { nd = d; n = o; } }
        if (n) { orderAttack(u, n, true); return; }
      }
      if (u.order === 'attack') { const t = B.units.find(o => o.id === u.tgt); if (!alive(t) || dist(u, t) > 5) orderStop(u); }
      if (u.order === 'idle' && Math.hypot(u.x - u.post[0], u.y - u.post[1]) > 1.5 && !foes.some(o => dist(o, u) < u.d.rng)) setPath(u, u.post[0], u.post[1]);
      return;
    }
  }
  if (u.ai === 'attack') {
    let t = null, bs = 1e9;
    for (const o of foes) { let s = dist(u, o); if (o.arm && !u.d.at && u.d.cls !== 'art') s += 30; if (o.rout) s += 5; if (s < bs) { bs = s; t = o; } }
    if (t) {
      if (u.d.cls === 'art') {
        if (dist(u, t) > u.d.rng * .95) { const a = Math.atan2(u.y - t.y, u.x - t.x); setPath(u, t.x + Math.cos(a) * u.d.rng * .8, t.y + Math.sin(a) * u.d.rng * .8); u.order = 'move'; }
        else { u.path = []; u.tgt = t.id; }
        return;
      }
      if (u.order !== 'attack' || u.tgt !== t.id) orderAttack(u, t, isShock(u));
      return;
    }
    const g = u.goal || B.aiGoal || aiDefaultGoal();
    if (Math.hypot(u.x - g[0], u.y - g[1]) > 1.5 && (!u.path.length || u.order !== 'move')) { orderMove(u, g[0] + (Math.random() - .5) * 2, g[1] + (Math.random() - .5) * 2); u.order = 'move'; }
  }
}
function aiDefaultGoal() {
  const o = B.obj; if ((o.type === 'capture' || o.type === 'hold') && o.x != null) return [o.x, o.y];
  const P = B.units.filter(u => alive(u) && u.side === 'P'); if (!P.length) return [B.map.W / 2, B.map.H / 2];
  return [P.reduce((s, u) => s + u.x, 0) / P.length, P.reduce((s, u) => s + u.y, 0) / P.length];
}
function inZone(u) { const o = B.obj; return Math.hypot(u.x - o.x, u.y - o.y) <= o.r; }
function pending(side) { return B.reinf.some(r => !r.done && r.side === side); }
function checkEnd() {
  if (B.over) return;
  const P = B.units.filter(u => alive(u) && u.side === 'P'), E = B.units.filter(u => alive(u) && u.side === 'E');
  const Pa = P.filter(u => !u.rout), Ea = E.filter(u => !u.rout);
  const o = B.obj;
  if (!Pa.length) B.noActiveT += .5; else B.noActiveT = 0;
  const lose = () => end(false), win = () => end(true);
  if (o.type === 'escape') {
    if (B.escaped >= (o.min || .5) * B.startMen) return win();
    if (!Pa.length && !pending('P') && (B.noActiveT > 6 || !P.length)) return lose();
  } else if (!Pa.length && !pending('P') && (B.noActiveT > 20 || !P.length)) return lose();
  if (o.limit && B.t > o.limit && o.type !== 'hold') return lose();
  const allE = !Ea.length && !pending('E');
  if (o.type === 'rout') { if (allE) return win(); }
  else if (o.type === 'guns') { const g = E.filter(u => u.d.cls === 'art'); const pendArt = B.reinf.some(r => !r.done && r.side === 'E' && r.u.some(s => U[s[0]].cls === 'art')); if ((!g.length && !pendArt) || allE) return win(); }
  else if (o.type === 'capture') {
    const pin = Pa.some(inZone), ein = Ea.some(inZone);
    if (pin && !ein) B.hold += .5; else B.hold = Math.max(0, B.hold - .25);
    if (B.hold >= (o.hold || 30) || allE) return win();
  } else if (o.type === 'hold') {
    const pin = Pa.some(inZone), ein = Ea.some(inZone);
    if (!pin && ein) B.lostT += .5; else B.lostT = Math.max(0, B.lostT - .5);
    if (B.lostT > 15) return lose();
    if (B.t >= o.time || allE) return win();
  }
}
function end(win) {
  B.over = { win, t: B.t };
  const surv = B.units.filter(u => u.side === 'P' && (alive(u) || u.gone === 'fled' || u.gone === 'escaped')).reduce((s, u) => s + u.men, 0);
  B.over.lossP = Math.max(0, Math.round(B.startMen - surv));
  B.over.startMen = B.startMen;
  B.over.lossE = Math.round(B.lostE);
  const lr = B.over.lossP / Math.max(1, B.startMen);
  B.over.stars = win ? (lr < .25 ? 3 : lr < .5 ? 2 : 1) : 0;
  B.over.reserve = B.units.filter(u => u.res && u.side === 'P' && (alive(u) || u.gone === 'fled' || u.gone === 'escaped')).map(u => ({ rid: u.rid, men: Math.max(1, Math.round(u.men)) }));
}

// ---------- sound ----------
let AC = null, sndOn = true, lastSnd = 0;
function sfx(kind, u) {
  if (!sndOn || typeof window === 'undefined' || !window.AudioContext) return;
  if (B && B.headless) return;
  const now = performance.now(); if (kind !== 'cannon' && now - lastSnd < 70) return; lastSnd = now;
  if (u && B.cam && typeof BV !== 'undefined' && BV.cv) { const s = w2s(u.x, u.y); if (s[0] < -50 || s[1] < -50 || s[0] > BV.cv.clientWidth + 50 || s[1] > BV.cv.clientHeight + 50) return; }
  try {
    if (!AC) AC = new AudioContext();
    const len = kind === 'cannon' ? .7 : kind === 'charge' ? .5 : kind === 'mg' ? .35 : .14;
    const buf = AC.createBuffer(1, Math.floor(AC.sampleRate * len), AC.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length; let env = Math.pow(1 - t, kind === 'cannon' ? 2.5 : 4);
      if (kind === 'mg') env = (Math.floor(t * 7) % 2 ? .15 : 1) * (1 - t);
      d[i] = (Math.random() * 2 - 1) * env;
    }
    const src = AC.createBufferSource(); src.buffer = buf;
    const f = AC.createBiquadFilter(); f.type = kind === 'cannon' ? 'lowpass' : 'bandpass'; f.frequency.value = kind === 'cannon' ? 260 : kind === 'charge' ? 500 : 1400 + Math.random() * 600;
    const gn = AC.createGain(); gn.gain.value = kind === 'cannon' ? .6 : kind === 'charge' ? .12 : .16;
    src.connect(f); f.connect(gn); gn.connect(AC.destination); src.start();
  } catch (e) { }
}

if (typeof module !== 'undefined') module.exports = { genMap, startBattle, step, get B() { return B; }, TER, orderAttack, orderMove };
