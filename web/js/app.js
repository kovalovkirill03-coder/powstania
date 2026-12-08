// ================= App: screens, progress, campaign map, camp, encyclopedia =================
const SKEY = 'powstania_v1';
let S = load();
function load() { try { return Object.assign({ lang: 'pl', snd: true, diff: 1, c: {}, seen: {} }, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { return { lang: 'pl', snd: true, diff: 1, c: {}, seen: {} }; } }
function save() { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) { } }
LANG = S.lang; sndOn = S.snd;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
let CUR = null, CB = null, stack = [];

function show(id, push) {
  document.querySelectorAll('.scr').forEach(e => e.classList.toggle('on', e.id === id));
  if (push !== false) stack.push(id);
  const f = { menu: drawMenu, camps: drawCamps, cmap: drawCmap, camp: drawCamp, ency: drawEncy, help: drawHelp, settings: drawSettings }[id];
  if (f) f();
}
function back() {
  if ($('mod').classList.contains('on')) { if (modalCancel) modalCancel(); else closeModal(); return true; }
  const cur = stack[stack.length - 1];
  if (cur === 'battle') { battleMenu(); return true; }
  if (stack.length <= 1) return false;
  stack.pop(); show(stack[stack.length - 1], false); return true;
}
window.goBack = back;
document.querySelectorAll('[data-back]').forEach(b => b.onclick = back);

// ---------- modal ----------
let modalCancel = null;
function modal(html, btns, cancel) {
  $('modBody').innerHTML = html; const bb = $('modBtns'); bb.innerHTML = '';
  for (const [t, f] of btns) { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { closeModal(); f && f(); }; bb.appendChild(b); }
  modalCancel = cancel || null; $('mod').classList.add('on');
}
function closeModal() { $('mod').classList.remove('on'); modalCancel = null; }

// ---------- static labels ----------
function labels() {
  document.documentElement.lang = LANG === 'uk' ? 'uk' : LANG;
  $('mTitle').textContent = T('title'); $('mSub').textContent = T('subtitle');
  $('bCamp').textContent = T('campaigns'); $('bEncy').textContent = T('ency'); $('bHelp').textContent = T('help'); $('bSet').textContent = T('settings');
  document.querySelectorAll('[data-back]').forEach(b => b.textContent = '‹ ' + T('back'));
  $('campsTitle').textContent = T('campaigns'); $('encyTitle').textContent = T('ency'); $('helpTitle').textContent = T('help'); $('setTitle').textContent = T('settings');
  $('cmCamp').textContent = '⛺ ' + T('camp'); $('brGo').textContent = '⚔ ' + T('startBattle');
  $('ball').textContent = T('selectAll'); $('bstop').textContent = T('stop'); $('bcharge').textContent = T('charge'); $('bretreat').textContent = T('retreat');
  $('langs').innerHTML = ['pl', 'en', 'uk'].map(l => `<button class="small ${l === LANG ? 'on' : ''}" data-l="${l}">${l === 'uk' ? 'UA' : l.toUpperCase()}</button>`).join('');
  $('langs').querySelectorAll('button').forEach(b => b.onclick = () => setLang(b.dataset.l));
}
function setLang(l) { LANG = S.lang = l; save(); labels(); const cur = stack[stack.length - 1]; show(cur, false); }

// ---------- map drawing (shared) ----------
function proj(bb, W, H) {
  const [lo0, la0, lo1, la1] = bb, k = Math.cos((la0 + la1) / 2 * Math.PI / 180);
  const sx = W / ((lo1 - lo0) * k), sy = H / (la1 - la0), s = Math.min(sx, sy);
  const ox = (W - (lo1 - lo0) * k * s) / 2, oy = (H - (la1 - la0) * s) / 2;
  return (lat, lon) => [ox + (lon - lo0) * k * s, oy + (la1 - lat) * s];
}
function drawGeo(c, P, W, H, hl, opt) {
  opt = opt || {};
  // sea
  const sea = c.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, '#24506e'); sea.addColorStop(1, '#173a54');
  c.fillStyle = sea; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(200,230,255,.18)'; c.lineWidth = 1;
  for (let i = 0; i < W * H / 9000; i++) { const x = hash2(i, 7, 3) * W, y = hash2(i, 8, 3) * H; c.beginPath(); c.arc(x, y, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  // land
  const land = new Path2D(), hot = new Path2D();
  for (const [iso, polys] of Object.entries(GEO.c)) for (const poly of polys) {
    const pp = new Path2D(); poly.forEach(([lo, la], i) => { const [x, y] = P(la, lo); i ? pp.lineTo(x, y) : pp.moveTo(x, y); }); pp.closePath();
    land.addPath(pp); if (hl.includes(iso)) hot.addPath(pp);
  }
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.fillStyle = '#5f7a38'; c.fill(land); c.restore();
  c.save(); c.clip(land);
  c.fillStyle = c.createPattern(groundPattern('#6a8a3e', 11, false), 'repeat'); c.fillRect(0, 0, W, H);
  // shore sand
  c.strokeStyle = 'rgba(214,196,140,.55)'; c.lineWidth = 5; c.stroke(land);
  c.restore();
  // scenery inside the land: forests, hills, Carpathian mountains
  const props = [], step = Math.max(26, Math.min(W, H) / 22);
  for (let gy = -step; gy < H + step; gy += step * .8) for (let gx = -step; gx < W + step; gx += step) {
    const x = gx + (hash2(gx | 0, gy | 0, 1) - .5) * step * .9 + ((gy / step | 0) % 2) * step / 2, y = gy + (hash2(gx | 0, gy | 0, 2) - .5) * step * .7;
    if (!c.isPointInPath(land, x, y)) continue;
    const r = hash2(gx | 0, gy | 0, 3), v = (hash2(gx | 0, gy | 0, 4) * 8) | 0;
    const ll = opt.inv ? opt.inv(x, y) : null, mtn = ll && ll[0] < 49.7 && ll[0] > 47 && ll[1] > 18.8 && ll[1] < 26.5;
    if (mtn && r < .75) props.push({ x, y, t: 'mtn', v, s: 1.1 + r * .6 });
    else if (r < .28) { for (let i = 0; i < 3; i++) props.push({ x: x + (hash2(i, v, 5) - .5) * step * .6, y: y + (hash2(i, v, 6) - .5) * step * .4, t: hash2(i, v, 7) < .45 ? 'pine' : 'oak', v: (v + i) % 8, s: .8 + hash2(i, v, 8) * .3 }); }
    else if (r < .40) props.push({ x, y, t: 'hill', v, s: 1 });
  }
  props.sort((p, q) => p.y - q.y);
  const k = step / 26;
  for (const p of props) {
    if (p.t === 'mtn') { const w = 40 * k * p.s, h = w * 26 / 40; c.drawImage(mountainSprite(p.v, p.v % 3 === 0), p.x - w / 2, p.y - h * .92, w, h); }
    else if (p.t === 'hill') { const w = 30 * k, h = w * 14 / 30; c.drawImage(hillSprite(p.v, false), p.x - w / 2, p.y - h, w, h); }
    else { const w = 15 * k * p.s, h = w * 30 / 22; c.drawImage(treeSprite(p.t, false, p.v), p.x - w / 2, p.y - h * .93, w, h); }
  }
  // rivers
  for (const l of GEO.r) { const pp = new Path2D(); l.forEach(([lo, la], i) => { const [x, y] = P(la, lo); i ? pp.lineTo(x, y) : pp.moveTo(x, y); });
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#1e3e58'; c.lineWidth = 4.6; c.stroke(pp); c.strokeStyle = '#3f7ea8'; c.lineWidth = 3; c.stroke(pp); c.strokeStyle = 'rgba(190,225,250,.5)'; c.lineWidth = 1; c.stroke(pp); }
  // shroud over foreign lands (land minus ours, even-odd)
  const shroud = new Path2D(); shroud.addPath(land); shroud.addPath(hot);
  c.fillStyle = 'rgba(12,16,24,.45)'; c.fill(shroud, 'evenodd');
  c.strokeStyle = 'rgba(30,18,6,.8)'; c.lineWidth = 3.4; c.stroke(hot);
  c.setLineDash([6, 4]); c.strokeStyle = '#e0b848'; c.lineWidth = 1.6; c.stroke(hot); c.setLineDash([]);
  // vignette
  const vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);
}
function projInv(bb, W, H) {
  const [lo0, la0, lo1, la1] = bb, k = Math.cos((la0 + la1) / 2 * Math.PI / 180);
  const sx = W / ((lo1 - lo0) * k), sy = H / (la1 - la0), s = Math.min(sx, sy);
  const ox = (W - (lo1 - lo0) * k * s) / 2, oy = (H - (la1 - la0) * s) / 2;
  return (x, y) => [la1 - (y - oy) / s, lo0 + (x - ox) / (k * s)];
}
// parchment ribbon label
function ribbon(c, txt, x, y, size, bold) {
  c.font = `${bold ? 'bold ' : ''}${size}px Georgia,serif`; const w = c.measureText(txt).width + 14, h = size + 7;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - w / 2 + 2, y - h / 2 + 2, w, h);
  const g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#f2e2b4'); g.addColorStop(1, '#c8ae74');
  c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2 - 5, y - h / 2); c.lineTo(x + w / 2 + 5, y - h / 2); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2 + 5, y + h / 2); c.lineTo(x - w / 2 - 5, y + h / 2); c.lineTo(x - w / 2, y); c.closePath(); c.fill();
  c.strokeStyle = '#5a3a14'; c.lineWidth = 1; c.stroke();
  c.fillStyle = '#2a1806'; c.textAlign = 'center'; c.fillText(txt, x, y + size * .36); c.textAlign = 'left';
}
// HoMM-like movement arrows along a segment
function arrows(c, x0, y0, x1, y1, col) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.floor((d - 30) / 15), a = Math.atan2(y1 - y0, x1 - x0);
  for (let i = 1; i <= n; i++) {
    const t = (i * 15 + 8) / d, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    c.save(); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.moveTo(-5, -5); c.lineTo(2, 0); c.lineTo(-5, 5); c.lineTo(-2.4, 0); c.closePath();
    c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(0,0,0,.75)'; c.lineWidth = 1; c.stroke(); c.restore();
  }
}
function fitCanvas(cv) { const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, W, H]; }

// ---------- menu ----------
function drawMenu() {
  labels();
  const cv = $('menuMap'); const [c, W, H] = fitCanvas(cv);
  const P = proj([14, 44.3, 40.3, 55], W, H); drawGeo(c, P, W, H, ['POL', 'UKR'], { inv: projInv([14, 44.3, 40.3, 55], W, H) });
  c.fillStyle = '#7a1a1a';
  for (const cp of CAMPAIGNS) for (const b of cp.battles) { const [x, y] = P(b.ll[0], b.ll[1]); c.drawImage(bannerSprite(cp.flagP.join(','), false), x - 5, y - 17, 12, 17); }
}
$('bCamp').onclick = () => show('camps'); $('bEncy').onclick = () => { CUR = null; show('ency'); }; $('bHelp').onclick = () => show('help'); $('bSet').onclick = () => show('settings');

// ---------- progress helpers ----------
function cs(cp) {
  if (!S.c[cp.id]) S.c[cp.id] = { done: {}, gold: cp.gold0 || 300, reserve: [], train: 0, supply: 0, rid: 0 };
  return S.c[cp.id];
}
function unlocked(cp, i) { return i === 0 || !!cs(cp).done[cp.battles[i - 1].id]; }
function dateStr(d) { if (!d) return ''; const [y, m, dd] = d.split('-'); const M = { pl: ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], uk: ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'] }[LANG];
  if (!m) return y; if (!dd) return M[+m - 1].replace(/a$/, 'iec') + ' ' + y; return LANG === 'en' ? `${M[+m - 1]} ${+dd}, ${y}` : `${+dd} ${M[+m - 1]} ${y}`; }
function starStr(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }

// ---------- campaign list ----------
function drawCamps() {
  labels();
  $('campList').innerHTML = CAMPAIGNS.map((cp, i) => {
    const st = cs(cp); const n = cp.battles.filter(b => st.done[b.id]).length; const stars = cp.battles.reduce((s, b) => s + ((st.done[b.id] || {}).stars || 0), 0);
    const fl = cp.region === 'UA' ? 'linear-gradient(#2f6fd0 50%,#f2cc30 50%)' : 'linear-gradient(#fff 50%,#d22 50%)';
    return `<div class="card" data-i="${i}"><div class="fl" style="background:${fl}"></div><div class="yr">${cp.years}</div><div class="tt">${esc(L(cp.title))}</div><div class="pr">${cp.region === 'UA' ? T('ukraine') : T('poland')} · ${n}/${cp.battles.length} ${T('battles')} · <span class="stars">${'★'.repeat(stars)}</span></div></div>`;
  }).join('');
  $('campList').querySelectorAll('.card').forEach(e => e.onclick = () => openCampaign(CAMPAIGNS[+e.dataset.i]));
}
function openCampaign(cp) {
  CUR = cp; show('cmap');
  if (!S.seen['c_' + cp.id]) { S.seen['c_' + cp.id] = 1; save(); modal(`<h2>${esc(L(cp.title))}</h2><p style="line-height:1.55">${L(cp.intro)}</p>`, [[T('next'), null]]); }
}

// ---------- campaign map ----------
let cmapHit = [];
function drawCmap() {
  labels(); const cp = CUR, st = cs(cp);
  $('cmTitle').textContent = cp.years + ' · ' + L(cp.title); $('cmGold').textContent = '⚜ ' + st.gold;
  const cv = $('cmapCv'); const [c, W, H] = fitCanvas(cv);
  let lo0 = 99, la0 = 99, lo1 = -99, la1 = -99; for (const b of cp.battles) { lo0 = Math.min(lo0, b.ll[1]); lo1 = Math.max(lo1, b.ll[1]); la0 = Math.min(la0, b.ll[0]); la1 = Math.max(la1, b.ll[0]); }
  const mlo = (lo0 + lo1) / 2, mla = (la0 + la1) / 2, slo = Math.max(3.2, (lo1 - lo0) * 1.5), sla = Math.max(2, (la1 - la0) * 1.5);
  const BB = [mlo - slo / 2, mla - sla / 2, mlo + slo / 2, mla + sla / 2], P = proj(BB, W, H);
  drawGeo(c, P, W, H, cp.region === 'UA' ? ['UKR'] : ['POL'], { inv: projInv(BB, W, H) });
  const fP = cp.flagP.join(','), fE = cp.flagE.join(',');
  // towns for orientation
  for (const [n, la, lo] of CITIES) { const [x, y] = P(la, lo); if (x < 20 || y < 30 || x > W - 20 || y > H - 10) continue;
    c.drawImage(townSprite(false, null), x - 14, y - 24, 28, 25); c.font = 'italic 12px Georgia,serif'; c.fillStyle = '#f4e8c8'; c.strokeStyle = 'rgba(20,12,4,.85)'; c.lineWidth = 3; c.textAlign = 'center'; c.strokeText(n[LANG] || n.pl, x, y + 13); c.fillText(n[LANG] || n.pl, x, y + 13); c.textAlign = 'left'; }
  // road between battlefields, green arrows on the stretch you can march now
  const pts = cp.battles.map(b => P(b.ll[0], b.ll[1]));
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = 'rgba(40,24,8,.75)'; c.lineWidth = 9; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  c.strokeStyle = '#b8945a'; c.lineWidth = 6; c.stroke(); c.strokeStyle = 'rgba(255,235,190,.35)'; c.lineWidth = 1.5; c.setLineDash([3, 6]); c.stroke(); c.setLineDash([]);
  let nextI = cp.battles.findIndex((b, i) => unlocked(cp, i) && !st.done[b.id]);
  if (nextI > 0) arrows(c, pts[nextI - 1][0], pts[nextI - 1][1], pts[nextI][0], pts[nextI][1], '#4ad04a');
  for (let i = Math.max(1, nextI + 1); nextI >= 0 && i < pts.length; i++) arrows(c, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], 'rgba(200,60,50,.75)');
  cmapHit = [];
  const frame = ((performance.now() / 400) | 0) % 2;
  cp.battles.forEach((b, i) => {
    const [x, y] = pts[i]; const d = st.done[b.id], un = unlocked(cp, i);
    // site ring
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y + 2, 17, 7, 0, 0, 7); c.fill();
    c.strokeStyle = d ? (d.won ? '#f0c850' : '#c04030') : un ? '#7af07a' : '#8a8070'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y + 1, 16, 6.5, 0, 0, 7); c.stroke();
    if (d) c.drawImage(bannerSprite(d.won ? fP : fE, !d.won), x - 6, y - 25, 18, 26);
    else if (un) c.drawImage(heroSprite(cp.flagP[0], fP, frame), x - 24, y - 56, 48, 61);
    else { c.globalAlpha = .85; c.drawImage(tentSprite(), x - 16, y - 21, 32, 25); c.globalAlpha = 1; }
    // number shield
    const bx = x + 15, by = y - 4; c.beginPath(); c.moveTo(bx - 8, by - 8); c.lineTo(bx + 8, by - 8); c.lineTo(bx + 8, by + 2); c.lineTo(bx, by + 9); c.lineTo(bx - 8, by + 2); c.closePath();
    const sg = c.createLinearGradient(0, by - 8, 0, by + 9); sg.addColorStop(0, un ? '#6a4ab0' : '#5a5248'); sg.addColorStop(1, un ? '#2a1a60' : '#2a2620'); c.fillStyle = sg; c.fill(); c.strokeStyle = '#e0b848'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#fff4d0'; c.font = 'bold 11px Georgia,serif'; c.textAlign = 'center'; c.fillText(i + 1, bx, by + 2.5); c.textAlign = 'left';
    ribbon(c, L(b.name), x, y + (un && !d ? -66 : -38), 13, un && !d);
    if (d && d.won) { c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText(starStr(d.stars), x + 1, y + 21); c.fillStyle = '#ffd040'; c.fillText(starStr(d.stars), x, y + 20); c.textAlign = 'left'; }
    cmapHit.push([x, y - 10, i]);
  });
  // side list
  $('cmSide').innerHTML = `<div style="opacity:.85;margin-bottom:6px">${L(cp.intro)}</div>` + cp.battles.map((b, i) => {
    const d = st.done[b.id], un = unlocked(cp, i), nx = un && !d;
    return `<div class="bl ${un ? '' : 'lock'} ${nx ? 'next' : ''}" data-i="${i}"><b>${i + 1}. ${b.legend ? '☠ ' : ''}${esc(L(b.name))}</b> ${d ? (d.won ? `<span class="stars">${starStr(d.stars)}</span>` : '✗') : ''}<div class="d">${dateStr(b.date)}${un ? '' : ' · ' + T('locked')}</div></div>`;
  }).join('') + (cp.battles.every(b => st.done[b.id]) ? `<div class="hist"><b>${T('campaignEnd')}</b><br>${L(cp.outro)}</div>` : '');
  $('cmSide').querySelectorAll('.bl').forEach(e => e.onclick = () => { const i = +e.dataset.i; if (unlocked(cp, i)) openBrief(i); });
  cv.onclick = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; for (const [hx, hy, i] of cmapHit) if (Math.hypot(hx - x, hy - y) < 28 && unlocked(cp, i)) { openBrief(i); return; } };
}
$('cmCamp').onclick = () => show('camp');
window.addEventListener('resize', () => { const cur = stack[stack.length - 1]; if (cur === 'cmap' || cur === 'menu') show(cur, false); });

// ---------- camp ----------
const TRAIN = [150, 250, 400], SUPPLY = [120, 200, 320];
function drawCamp() {
  labels(); const cp = CUR, st = cs(cp);
  $('campTitle').textContent = T('camp') + ' · ' + L(cp.title); $('campGold').textContent = '⚜ ' + st.gold;
  const up = (k, arr, lbl) => { const lv = st[k]; const c = arr[lv]; return `<div class="row"><div class="grow">${lbl}<br><span style="opacity:.7">${'■'.repeat(lv)}${'□'.repeat(3 - lv)}</span></div>${lv >= 3 ? `<i>${T('maxed')}</i>` : `<button class="small" data-up="${k}" ${st.gold < c ? 'disabled' : ''}>⚜ ${c}</button>`}</div>`; };
  $('campRec').innerHTML = `<h3>${T('upgrades')}</h3>` + up('train', TRAIN, T('train')) + up('supply', SUPPLY, T('supply')) +
    `<h3 style="margin-top:14px">${T('recruit')}</h3>` + (cp.recruit || []).map(k => `<div class="row"><div class="grow">${CLS_ICON[U[k].cls]} ${L(U[k].n)} <span style="opacity:.7">(${U[k].men} ${T('men')})</span></div><button class="small" data-rec="${k}" ${st.gold < U[k].cost || st.reserve.length >= 6 ? 'disabled' : ''}>⚜ ${U[k].cost}</button></div>`).join('');
  $('campRes').innerHTML = `<h3>${T('reserve')} (${st.reserve.length}/6)</h3>` + (st.reserve.length ? st.reserve.map((r, i) => {
    const miss = r.max - r.men, cost = Math.ceil(miss * U[r.k].cost / r.max * .8);
    return `<div class="row"><div class="grow">${CLS_ICON[U[r.k].cls]} ${L(U[r.k].n)}<br><span style="opacity:.7">${r.men}/${r.max} ${T('men')}</span></div>${miss > 0 ? `<button class="small" data-ref="${i}" ${st.gold < cost ? 'disabled' : ''}>${T('refill')} ⚜ ${cost}</button>` : ''}<button class="small" data-dis="${i}">✗</button></div>`;
  }).join('') : '<i style="opacity:.6">—</i>');
  const B_ = (sel, f) => document.querySelectorAll(sel).forEach(b => b.onclick = () => { f(b); save(); drawCamp(); });
  B_('[data-up]', b => { const k = b.dataset.up, c = (k === 'train' ? TRAIN : SUPPLY)[st[k]]; if (st.gold >= c) { st.gold -= c; st[k]++; } });
  B_('[data-rec]', b => { const k = b.dataset.rec; if (st.gold >= U[k].cost && st.reserve.length < 6) { st.gold -= U[k].cost; st.reserve.push({ rid: ++st.rid, k, men: U[k].men, max: U[k].men }); } });
  B_('[data-ref]', b => { const r = st.reserve[+b.dataset.ref], cost = Math.ceil((r.max - r.men) * U[r.k].cost / r.max * .8); if (st.gold >= cost) { st.gold -= cost; r.men = r.max; } });
  B_('[data-dis]', b => { st.reserve.splice(+b.dataset.dis, 1); });
}

// ---------- briefing ----------
function objLabel(o) { return { rout: T('objRout'), guns: T('objGuns'), capture: T('objCapture'), hold: T('objHold') + ` (${fmtT(o.time)})`, escape: T('objEscape') }[o.type] + (o.limit ? ` · ${T('timeLeft')}: ${fmtT(o.limit)}` : ''); }
let BR_ERA = 1800;
function forceList(list, extra) {
  const g = {}; for (const s of list) { const k = s[0], o = s[3] || {}; const key = o.name ? L(o.name) + ' — ' + L(U[k].n) : L(U[k].n); g[key] = g[key] || { n: 0, men: 0, icon: unitPortrait(k, U[k], BR_ERA) }; g[key].n++; g[key].men += o.men || U[k].men; }
  return Object.entries(g).map(([k, v]) => `<div class="fu"><img src="${v.icon}" alt=""><span>${v.n > 1 ? v.n + '× ' : ''}${esc(k)} <span style="opacity:.65">(${v.men})</span></span></div>`).join('') + (extra || '');
}
function openBrief(i) {
  const cp = CUR, b = cp.battles[i], st = cs(cp); CB = i; BR_ERA = +b.date.slice(0, 4);
  $('brTitle').textContent = `${i + 1}. ${L(b.name)}`; $('brDate').textContent = dateStr(b.date) + (b.place ? ' · ' + L(b.place) : '');
  $('brTxt').innerHTML = `<p>${L(b.brief)}</p>`;
  $('brObj').innerHTML = `<b>${T('objective')}:</b> ${objLabel(b.obj || { type: 'rout' })}` + (b.legend ? `<div style="color:#ff8a70;margin-top:6px">${T('legend')}</div>` : '');
  const res = st.reserve.length ? `<br><i>+ ${T('reserve')}: ${st.reserve.map(r => L(U[r.k].n)).join(', ')}</i>` : '';
  const pr = (b.R || []).filter(r => r.side === 'P').flatMap(r => r.u), er = (b.R || []).filter(r => r.side === 'E').flatMap(r => r.u);
  $('brForces').innerHTML = `<div><h3>${T('yourForces')}</h3>${forceList(b.P.concat(pr), res)}</div><div><h3>${T('enemyForces')}</h3>${forceList(b.E.concat(er))}</div>`;
  show('brief');
}
$('brGo').onclick = () => launch();
function launch() {
  const cp = CUR, b = cp.battles[CB], st = cs(cp);
  const spec = Object.assign({}, b, { dateStr: dateStr(b.date), era: +b.date.slice(0, 4) });
  show('battle');
  openBattle(spec, { diff: S.diff, train: st.train, supply: st.supply, reserve: st.reserve.map(r => ({ k: r.k, men: r.men, rid: r.rid })), flags: { P: cp.flagP, E: b.flagE || cp.flagE } }, res => battleEnd(res));
}

// ---------- battle controls ----------
$('bpause').onclick = () => { if (!B) return; B.paused = !B.paused; setSpeedBtn(); };
$('bspeed').onclick = () => { if (!B) return; B.speed = B.speed >= 3 ? 1 : B.speed + 1; setSpeedBtn(); };
$('bmulti').onclick = () => { BV.multi = !BV.multi; setSpeedBtn(); };
$('ball').onclick = () => selCmd('all'); $('bstop').onclick = () => selCmd('stop'); $('bcharge').onclick = () => selCmd('charge'); $('bretreat').onclick = () => selCmd('retreat');
$('bmenu').onclick = battleMenu;
function battleMenu() {
  if (!B || B.over) return; const wasP = B.paused; B.paused = true; setSpeedBtn();
  modal(`<h2>${esc(L(B.spec.name))}</h2><p>${objText()}</p><p style="opacity:.8;font-size:13px">${T('tipSelect')}</p>`,
    [[T('surrender'), () => { B.paused = false; end(false); }], [T('resume'), () => { B.paused = wasP; setSpeedBtn(); }]], () => { closeModal(); B.paused = wasP; setSpeedBtn(); });
}

// ---------- results ----------
function battleEnd(r) {
  const cp = CUR, b = cp.battles[CB], st = cs(cp);
  const reward = r.win ? (150 + 60 * r.stars) * (b.legend ? 2 : 1) : 0;
  // reserves: survivors keep men, others lost
  const surv = {}; for (const x of r.reserve) surv[x.rid] = x.men;
  st.reserve = st.reserve.filter(x => surv[x.rid] != null).map(x => Object.assign(x, { men: Math.min(x.max, surv[x.rid]) }));
  const prev = st.done[b.id];
  if (r.win) { st.gold += reward; st.done[b.id] = { won: true, stars: Math.max(r.stars, prev && prev.won ? prev.stars : 0) }; }
  save();
  const hr = { win: T('histWin'), loss: T('histLoss'), draw: T('histDraw') }[b.hres || 'win'];
  const html = `<h2>${r.win ? '🏆 ' + T('victory') : T('defeat')}</h2>${r.win ? `<div class="stars" style="font-size:24px">${starStr(r.stars)}</div>` : ''}
    <p>${T('losses')}: ${r.lossP} / ${r.startMen} ${T('men')} · ${T('enemyLosses')}: ${r.lossE}${r.win ? ` · ${T('reward')}: ⚜ ${reward}` : ''}</p>
    <div class="hist"><b>${T('history')}</b> <i>(${T('historical')}: ${hr})</i><p id="resTxt">${L(b.hist)}</p></div>`;
  const btns = [];
  if (!r.win) {
    btns.push([T('retry'), () => launch()]);
    if (!prev) btns.push([T('continueAnyway'), () => { st.done[b.id] = { won: false, stars: 0 }; st.gold += 60; save(); toMap(); }]);
    btns.push([T('toMap'), () => toMap()]);
  } else btns.push([T('toMap'), () => toMap()]);
  modal(html, btns, () => { closeModal(); toMap(); });
}
function toMap() {
  closeBattle(); stack = stack.filter(s => s !== 'battle' && s !== 'brief'); show('cmap', false);
  const cp = CUR, st = cs(cp);
  if (cp.battles.every(b => st.done[b.id]) && !S.seen['o_' + cp.id]) { S.seen['o_' + cp.id] = 1; save(); modal(`<h2>${T('campaignEnd')}</h2><h3>${esc(L(cp.title))}</h3><p style="line-height:1.55">${L(cp.outro)}</p>`, [[T('next'), null]]); }
}

// ---------- encyclopedia ----------
let encySel = null;
function encyEntries() {
  const out = [];
  for (const cp of CAMPAIGNS) {
    out.push({ id: 'c_' + cp.id, cat: 'up', title: cp.years + ' — ' + L(cp.title), text: `<h2>${esc(L(cp.title))} (${cp.years})</h2>${L(cp.about || cp.intro)}<h3>${T('history')}</h3><p>${L(cp.outro)}</p>`, open: true });
    const st = cs(cp);
    for (const b of cp.battles) out.push({ id: 'b_' + b.id, cat: cp.id, title: L(b.name) + ' (' + b.date.slice(0, 4) + ')', text: `<h2>${esc(L(b.name))}</h2><p style="opacity:.75">${dateStr(b.date)}</p><p>${L(b.hist)}</p>`, open: !!st.done[b.id] || !!S.seen['b_' + b.id] });
  }
  for (const e of ENCY) out.push({ id: 'e_' + e.id, cat: 'other', title: L(e.title), text: `<h2>${esc(L(e.title))}</h2>${L(e.text)}`, open: true });
  return out;
}
function drawEncy() {
  labels(); const E = encyEntries();
  let h = `<div style="font-size:12px;opacity:.7">${T('encyIntro')}</div><div class="ecat">${T('uprisings')}</div>`;
  h += E.filter(e => e.cat === 'up').map(e => `<div class="el ${encySel === e.id ? 'on' : ''}" data-id="${e.id}">${esc(e.title)}</div>`).join('');
  for (const cp of CAMPAIGNS) { h += `<div class="ecat">${cp.years} · ${esc(L(cp.title))}</div>` + E.filter(e => e.cat === cp.id).map(e => `<div class="el ${e.open ? '' : 'lock'} ${encySel === e.id ? 'on' : ''}" data-id="${e.id}">${e.open ? '' : '🔒 '}${esc(e.title)}</div>`).join(''); }
  h += `<div class="ecat">${T('otherEntries')}</div>` + E.filter(e => e.cat === 'other').map(e => `<div class="el ${encySel === e.id ? 'on' : ''}" data-id="${e.id}">${esc(e.title)}</div>`).join('');
  $('encyList').innerHTML = h;
  const cur = E.find(e => e.id === encySel) || E[0];
  $('encyTxt').innerHTML = cur.open ? cur.text : `<h2>🔒 ${esc(cur.title)}</h2><p>${T('locked')}</p>`;
  $('encyList').querySelectorAll('.el').forEach(e => e.onclick = () => { encySel = e.dataset.id; drawEncy(); $('encyTxt').scrollTop = 0; });
}

// ---------- help & settings ----------
function drawHelp() { labels(); $('helpTxt').innerHTML = T('helpText'); }
function drawSettings() {
  labels();
  $('setBody').innerHTML = `<div class="row"><div class="grow">${T('language')}</div>${['pl', 'en', 'uk'].map(l => `<button class="small ${l === LANG ? 'on' : ''}" data-l="${l}">${I18N.langName[l]}</button>`).join('')}</div>
  <div class="row"><div class="grow">${T('sound')}</div><button class="small ${S.snd ? 'on' : ''}" id="sOn">${T('on')}</button><button class="small ${!S.snd ? 'on' : ''}" id="sOff">${T('off')}</button></div>
  <div class="row"><div class="grow">${T('difficulty')}</div>${[0, 1, 2, 3].map(d => `<button class="small ${S.diff === d ? 'on' : ''}" data-d="${d}">${T('diff' + d)}</button>`).join('')}</div>
  <div class="row"><div class="grow"></div><button class="small" id="sReset">${T('resetProgress')}</button></div>`;
  $('setBody').querySelectorAll('[data-l]').forEach(b => b.onclick = () => setLang(b.dataset.l));
  $('setBody').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { S.diff = +b.dataset.d; save(); drawSettings(); });
  $('sOn').onclick = () => { S.snd = sndOn = true; save(); drawSettings(); }; $('sOff').onclick = () => { S.snd = sndOn = false; save(); drawSettings(); };
  $('sReset').onclick = () => modal(`<p>${T('resetConfirm')}</p>`, [[T('no'), null], [T('yes'), () => { S = { lang: LANG, snd: S.snd, diff: S.diff, c: {}, seen: {} }; save(); drawSettings(); }]]);
}

const CITIES = [
  [N('Warszawa', 'Warsaw', 'Варшава'), 52.23, 21.01], [N('Kraków', 'Kraków', 'Краків'), 50.06, 19.94], [N('Poznań', 'Poznań', 'Познань'), 52.41, 16.93],
  [N('Lwów', 'Lviv', 'Львів'), 49.84, 24.03], [N('Kijów', 'Kyiv', 'Київ'), 50.45, 30.52], [N('Katowice', 'Katowice', 'Катовіце'), 50.26, 19.02],
  [N('Lublin', 'Lublin', 'Люблін'), 51.25, 22.57], [N('Kielce', 'Kielce', 'Кельце'), 50.87, 20.63], [N('Czerkasy', 'Cherkasy', 'Черкаси'), 49.44, 32.06],
  [N('Łuck', 'Lutsk', 'Луцьк'), 50.75, 25.33], [N('Równe', 'Rivne', 'Рівне'), 50.62, 26.25], [N('Humań', 'Uman', 'Умань'), 48.75, 30.22],
  [N('Bydgoszcz', 'Bydgoszcz', 'Бидгощ'), 53.12, 18.0], [N('Opole', 'Opole', 'Ополе'), 50.67, 17.93], [N('Wrocław', 'Wrocław', 'Вроцлав'), 51.11, 17.03],
  [N('Białystok', 'Białystok', 'Білосток'), 53.13, 23.16], [N('Żytomierz', 'Zhytomyr', 'Житомир'), 50.25, 28.66], [N('Kamieniec Podolski', 'Kamianets-Podilskyi', 'Кам’янець-Подільський'), 48.68, 26.58],
  [N('Czehryń', 'Chyhyryn', 'Чигирин'), 49.08, 32.66], [N('Biała Cerkiew', 'Bila Tserkva', 'Біла Церква'), 49.8, 30.11], [N('Radom', 'Radom', 'Радом'), 51.4, 21.15],
];

// ---------- boot ----------
labels(); show('menu');
