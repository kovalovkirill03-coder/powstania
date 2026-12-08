// ================= Art: painted sprites in the spirit of classic fantasy strategy games =================
// All sprites are drawn procedurally once and cached as offscreen canvases.
const ART = { cache: new Map(), R: 4 };   // R = internal resolution multiplier

function artShade(hex, f) {
  if (hex[0] !== '#') return hex;
  if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
function artCached(key, w, h, draw) {
  let cv = ART.cache.get(key);
  if (cv) return cv;
  cv = document.createElement('canvas'); cv.width = Math.ceil(w * ART.R); cv.height = Math.ceil(h * ART.R);
  const c = cv.getContext('2d'); c.scale(ART.R, ART.R); c.lineJoin = 'round'; c.lineCap = 'round';
  draw(c, w, h);
  ART.cache.set(key, cv);
  return cv;
}
// shape helpers: fill + dark outline (painted look)
function pth(c, pts) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); }
function fo(c, fill, line, lw) { c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || .45; c.stroke(); } }
function grad(c, x0, y0, x1, y1, a, b) { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
const INK = '#1b130b';

// ---------- what a soldier wears ----------
function artLook(k, cls, era) {
  const L = { hat: 'shako', wpn: 'musket', coat: 'long', pants: '#3a332a', belts: false };
  const has = (...a) => a.some(s => k.startsWith(s));
  if (era < 1700) { L.hat = 'kolpak'; L.pants = '#5a2a22'; }
  else if (era < 1800) { L.hat = 'tricorn'; L.belts = true; L.pants = '#d8d0b8'; }
  else if (era < 1880) { L.hat = 'shako'; L.belts = true; L.pants = '#cfc8b4'; }
  else { L.hat = 'helmet'; L.coat = 'short'; L.wpn = 'rifle'; L.pants = null; }
  if (has('kozak', 'hajdamak', 'koz_', 'reg_koz', 'ros_kozak', 'koz_konni')) { L.hat = era >= 1900 ? 'papakha' : 'kolpak'; L.pants = '#8a2a2a'; }
  if (has('czern', 'pow_ua', 'powst63', 'mieszczanie')) { L.hat = 'peasant'; L.coat = 'smock'; L.wpn = k === 'czern' ? 'fork' : (era >= 1900 ? 'rifle' : 'musket'); L.belts = false; L.pants = '#6a5a44'; }
  if (k === 'kosy') { L.hat = 'krakow'; L.coat = 'smock'; L.wpn = 'scythe'; L.belts = false; L.pants = '#d8d0b8'; }
  if (k === 'tatar') { L.hat = 'tatar'; L.wpn = 'bow'; L.pants = '#7a5a2a'; }
  if (k === 'husaria') { L.hat = 'hussar'; L.wpn = 'lance'; L.wings = true; }
  if (k === 'pancerni') { L.hat = 'misiurka'; L.wpn = 'saber'; }
  if (k === 'piech_nm' || k === 'dragon' || k === 'milicja') { L.hat = 'brim'; }
  if (k === 'konfed') { L.hat = 'krakow'; L.wpn = 'saber'; }
  if (has('ulani', 'krakusi')) { L.hat = 'czapka'; L.wpn = 'lance'; }
  if (k === 'zuawi') { L.hat = 'fez'; L.pants = '#2a2a2a'; }
  if (has('pol_', 'strzelcy') && era < 1880) L.hat = 'czapka';
  if (era >= 1900 && has('pow18', 'pow_sl', 'sicz', 'serdiuk', 'hetm', 'upa', 'ak_', 'bialy', 'czerw', 'czeka', 'nkvd')) L.hat = 'cap';
  if (k === 'czerw' || k === 'czerw_kaw') L.hat = 'budenovka';
  if (k === 'ak_szt' || k === 'ak_strz') L.hat = 'helmet';
  if (k === 'ak_szt') L.wpn = 'smg';
  if (cls === 'cav' && L.wpn === 'musket') L.wpn = era >= 1900 ? 'saber' : (k === 'tatar' ? 'bow' : 'saber');
  if (cls === 'cav' && L.wpn === 'rifle') L.wpn = 'saber';
  if (cls === 'melee' && L.wpn === 'musket') L.wpn = 'pike';
  if (cls === 'cmd') { L.wpn = era >= 1900 ? 'none' : 'saber'; L.cmd = true; if (era >= 1900) L.hat = 'cap'; }
  if (cls === 'mg' || cls === 'at' || cls === 'art') L.wpn = 'none';
  return L;
}

function drawHat(c, hat, col, x, y) {    // x,y = head centre (head r≈2.3)
  const dk = artShade(col, -.45);
  switch (hat) {
    case 'kolpak': pth(c, [[x - 2.6, y - .6], [x - 2.4, y - 3.4], [x + 2.4, y - 3.6], [x + 2.6, y - .6]]); fo(c, '#4a3220', INK);
      pth(c, [[x - 1.6, y - 3.3], [x + 2.2, y - 3.4], [x + 3.6, y - 1.6], [x + 1.4, y - 2.8]]); fo(c, col, INK); break;
    case 'papakha': pth(c, [[x - 2.6, y - .7], [x - 2.5, y - 3.8], [x + 2.5, y - 3.8], [x + 2.6, y - .7]]); fo(c, '#3a2a1e', INK);
      c.fillStyle = col; c.fillRect(x - 1.8, y - 4, 3.6, .8); break;
    case 'tricorn': pth(c, [[x - 3.3, y - 1.4], [x, y - 4.2], [x + 3.3, y - 1.4], [x, y - 2.2]]); fo(c, '#1e1a16', INK);
      c.fillStyle = '#d8c070'; c.fillRect(x - 3, y - 1.8, 6, .35); break;
    case 'shako': pth(c, [[x - 2.2, y - .9], [x - 2.5, y - 5], [x + 2.5, y - 5], [x + 2.2, y - .9]]); fo(c, '#17140f', INK);
      c.fillStyle = '#d8b850'; c.beginPath(); c.arc(x, y - 3, .7, 0, 7); c.fill();
      c.fillStyle = col; c.fillRect(x - .4, y - 6.3, .8, 1.5); c.fillStyle = '#111'; c.fillRect(x - 2.4, y - 1.1, 5.4, .6); break;
    case 'czapka': pth(c, [[x - 2, y - .9], [x - 2.2, y - 2.8], [x - 3, y - 4.6], [x + 3, y - 4.6], [x + 2.2, y - 2.8], [x + 2, y - .9]]); fo(c, col, INK);
      c.fillStyle = '#111'; c.fillRect(x - 2.2, y - 1.2, 5, .6); c.fillStyle = '#e8e8e0'; c.beginPath(); c.arc(x + .5, y - 2.4, .5, 0, 7); c.fill(); break;
    case 'krakow': pth(c, [[x - 2.3, y - .8], [x - 2.4, y - 3.2], [x + 2.6, y - 3.4], [x + 2.4, y - .8]]); fo(c, '#c03030', INK);
      c.fillStyle = '#e8e0d0'; c.fillRect(x - 2.5, y - 1.5, 5, .9);
      c.strokeStyle = '#3a8a6a'; c.lineWidth = .5; c.beginPath(); c.moveTo(x + 1.5, y - 3.2); c.quadraticCurveTo(x + 3, y - 6, x + 4.4, y - 6.5); c.stroke(); break;
    case 'peasant': c.beginPath(); c.ellipse(x, y - 1.4, 3.6, .9, 0, 0, 7); fo(c, '#a08850', INK);
      pth(c, [[x - 1.8, y - 1.4], [x - 1.5, y - 3.3], [x + 1.6, y - 3.3], [x + 1.8, y - 1.4]]); fo(c, '#a08850', INK); break;
    case 'tatar': pth(c, [[x - 2.6, y - .8], [x, y - 5], [x + 2.6, y - .8]]); fo(c, col, INK);
      c.fillStyle = '#5a4030'; c.fillRect(x - 2.8, y - 1.6, 5.6, 1); break;
    case 'hussar': c.beginPath(); c.arc(x, y - .9, 2.7, Math.PI, 0); fo(c, '#b8bcc0', INK);
      c.fillStyle = '#e0e4e8'; c.fillRect(x - .2, y - 3.9, .4, 1.4); c.fillStyle = '#9aa0a6'; c.fillRect(x - 2.9, y - 1, 1, 2.4); c.fillRect(x + .3, y - .9, .35, 2.2); break;
    case 'misiurka': c.beginPath(); c.arc(x, y - .9, 2.6, Math.PI, 0); fo(c, '#9aa0a6', INK);
      c.fillStyle = '#7a7f86'; c.fillRect(x - 2.6, y - .9, 5.2, 1.6); break;
    case 'brim': c.beginPath(); c.ellipse(x, y - 1.5, 3.8, 1, 0, 0, 7); fo(c, '#2a2420', INK);
      c.beginPath(); c.arc(x, y - 1.6, 2, Math.PI, 0); fo(c, '#2a2420', INK);
      c.fillStyle = col; c.fillRect(x + 1.4, y - 3.6, .6, 2); break;
    case 'fez': pth(c, [[x - 1.8, y - .9], [x - 1.6, y - 3.6], [x + 1.6, y - 3.6], [x + 1.8, y - .9]]); fo(c, '#b02020', INK);
      c.strokeStyle = '#222'; c.lineWidth = .4; c.beginPath(); c.moveTo(x, y - 3.6); c.lineTo(x - 2, y - 2); c.stroke(); break;
    case 'helmet': c.beginPath(); c.ellipse(x, y - 1, 3.2, 2.6, 0, Math.PI, 0); fo(c, artShade(col, -.2), INK);
      c.fillStyle = artShade(col, -.4); c.fillRect(x - 3.4, y - 1.1, 6.8, .6); break;
    case 'cap': pth(c, [[x - 2.3, y - .9], [x - 2.4, y - 2.6], [x - 2.8, y - 3.6], [x + 2.6, y - 3.6], [x + 2.3, y - 2.6], [x + 2.3, y - .9]]); fo(c, artShade(col, -.08), INK);
      c.fillStyle = '#1a1410'; c.fillRect(x - .2, y - 1.3, 3.2, .6); break;
    case 'budenovka': pth(c, [[x - 2.4, y - .8], [x - 2.2, y - 3], [x, y - 5.2], [x + 2.2, y - 3], [x + 2.4, y - .8]]); fo(c, '#5a5a48', INK);
      c.fillStyle = '#b02020'; c.beginPath(); c.arc(x + .3, y - 2.3, .6, 0, 7); c.fill(); break;
  }
}

// weapon drawn relative to the hand (hx,hy), facing right
function drawWeapon(c, w, hx, hy, f) {
  const wood = '#6a4424', steel = '#c8ccd0';
  c.lineCap = 'round';
  const line = (x0, y0, x1, y1, col, lw) => { c.strokeStyle = INK; c.lineWidth = lw + .6; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  switch (w) {
    case 'musket': line(hx - .4, hy + 3, hx + .8, hy - 9, wood, .9); line(hx + .6, hy - 7, hx + .9, hy - 11.2, steel, .45); break;
    case 'rifle': line(hx - .4, hy + 2.6, hx + .7, hy - 7.5, '#4a3018', .85); line(hx + .6, hy - 6, hx + .8, hy - 8.3, '#555', .45); break;
    case 'smg': line(hx - 1, hy + .6, hx + 3.4, hy - .2, '#2a2a2a', .9); line(hx + .2, hy + .4, hx + .4, hy + 2, '#2a2a2a', .6); break;
    case 'pike': line(hx, hy + 4, hx + .4, hy - 15, wood, .6); pth(c, [[hx + .1, hy - 15], [hx + .4, hy - 17.4], [hx + .8, hy - 15]]); fo(c, steel, INK); break;
    case 'scythe': line(hx, hy + 4, hx + .3, hy - 13, wood, .65);
      pth(c, [[hx + .2, hy - 12.6], [hx + .7, hy - 16.6], [hx + 1.4, hy - 12.8]]); fo(c, steel, INK, .35); break;
    case 'fork': line(hx, hy + 4, hx + .3, hy - 11, wood, .6);
      c.strokeStyle = '#888'; c.lineWidth = .4; for (const d of [-.9, 0, .9]) { c.beginPath(); c.moveTo(hx + .3 + d, hy - 11); c.lineTo(hx + .3 + d, hy - 13.4); c.stroke(); }
      c.beginPath(); c.moveTo(hx - .6, hy - 11); c.lineTo(hx + 1.2, hy - 11); c.stroke(); break;
    case 'saber': { const a = f ? -1.25 : -.75; line(hx, hy, hx + Math.cos(a) * 7, hy + Math.sin(a) * 7, steel, .55); c.fillStyle = '#c8a040'; c.fillRect(hx - .6, hy - .3, 1.2, .6); break; }
    case 'lance': line(hx - 4, hy + 3, hx + 9, hy - 14, wood, .55);
      pth(c, [[hx + 8, hy - 12.7], [hx + 9.6, hy - 15], [hx + 9, hy - 12.2]]); fo(c, steel, INK, .3); break;
    case 'bow': c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.arc(hx + 1, hy, 4, -1.3, 1.3); c.stroke();
      c.strokeStyle = '#8a5a2a'; c.lineWidth = .6; c.beginPath(); c.arc(hx + 1, hy, 4, -1.3, 1.3); c.stroke(); break;
  }
}

// ---------- foot soldier (16×26 box, feet at (8,24)) ----------
function soldierSprite(k, cls, col, era, frame) {
  const key = `s|${k}|${col}|${era >= 1900 ? 2 : era >= 1880 ? 1 : era}|${frame}`;
  return artCached(key, 16, 26, c => {
    const L = artLook(k, cls, era), dk = artShade(col, -.45), lt = artShade(col, .25);
    const X = 8, F = 24, step = frame === 1 ? 1 : frame === 2 ? -1 : 0;
    // legs
    const pants = L.pants || artShade(col, -.15);
    pth(c, [[X - 2, F - 7], [X - .2, F - 7], [X - 1 + step, F - .8], [X - 2.8 + step, F - .8]]); fo(c, pants, INK);
    pth(c, [[X + .2, F - 7], [X + 2, F - 7], [X + 2.6 - step, F - .8], [X + .8 - step, F - .8]]); fo(c, artShade(pants, -.12), INK);
    c.fillStyle = '#1a120c'; c.beginPath(); c.ellipse(X - 1.6 + step, F - .7, 1.5, .7, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(X + 1.9 - step, F - .7, 1.5, .7, 0, 0, 7); c.fill();
    // coat
    const top = F - 14.5, bot = L.coat === 'short' ? F - 7 : L.coat === 'smock' ? F - 5.5 : F - 5;
    pth(c, [[X - 2.8, top + .6], [X + 2.8, top + .6], [X + 3.3, bot], [X - 3.4, bot]]);
    fo(c, grad(c, X - 3, 0, X + 3, 0, lt, dk), INK);
    if (L.coat === 'smock') { c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(X - .3, top + 1, .6, bot - top - 1.5); }
    // belt / crossbelts
    c.fillStyle = L.belts ? '#e8e4d8' : '#2a1a10';
    c.fillRect(X - 3, F - 9, 6.3, .8);
    if (L.belts) { c.strokeStyle = '#e8e4d8'; c.lineWidth = .6; c.beginPath(); c.moveTo(X - 2.4, top + .9); c.lineTo(X + 2.6, F - 9); c.moveTo(X + 2.4, top + .9); c.lineTo(X - 2.6, F - 9); c.stroke(); }
    if (L.cmd) { c.fillStyle = '#d8b040'; c.fillRect(X - 2.8, top + .5, 1.4, .7); c.fillRect(X + 1.4, top + .5, 1.4, .7); c.fillStyle = '#b02020'; c.fillRect(X - 3, F - 9.2, 6.4, 1); }
    // wings (husaria on foot never, but commanders may)
    // head
    c.fillStyle = '#e8c49a'; c.beginPath(); c.arc(X + .3, top - 2.1, 2.3, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = .45; c.stroke();
    if (L.hat === 'kolpak' || L.hat === 'papakha') { c.strokeStyle = '#2a1a10'; c.lineWidth = .5; c.beginPath(); c.moveTo(X + .8, top - 1.2); c.quadraticCurveTo(X + 2.6, top - .6, X + 2.6, top + .8); c.stroke(); }   // moustache
    c.fillStyle = INK; c.fillRect(X + 1.2, top - 2.6, .55, .55);   // eye
    drawHat(c, L.hat, col, X + .3, top - 2.1);
    // arm + weapon
    const hx = X + 2.6, hy = F - 10.5;
    drawWeapon(c, L.wpn, hx, hy, frame === 3);
    pth(c, [[X + 1, top + 1], [X + 2.6, top + .8], [hx + .9, hy + .2], [hx - .5, hy + .9]]); fo(c, artShade(col, -.1), INK);
    c.fillStyle = '#e8c49a'; c.beginPath(); c.arc(hx + .2, hy + .3, .8, 0, 7); c.fill();
  });
}

// ---------- rider on horse (30×30 box, feet line at y=28) ----------
const HORSES = ['#6a3e22', '#3a2418', '#8a5a34', '#c8bca8', '#2a2420', '#7a4a2a'];
function riderSprite(k, col, era, frame, hv) {
  const key = `r|${k}|${col}|${era >= 1900 ? 2 : era}|${frame}|${hv}`;
  return artCached(key, 30, 30, c => {
    const L = artLook(k, 'cav', era), hc = HORSES[hv % HORSES.length], hd = artShade(hc, -.35), F = 28;
    const g = frame % 2 ? 1.2 : -1.2;
    // legs (gallop)
    const leg = (x, a, back) => { c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, F - 9); c.lineTo(x + a, F - 4.5); c.lineTo(x + a * .4, F - .6); c.stroke();
      c.strokeStyle = back ? hd : hc; c.lineWidth = 1; c.beginPath(); c.moveTo(x, F - 9); c.lineTo(x + a, F - 4.5); c.lineTo(x + a * .4, F - .6); c.stroke(); };
    leg(8, -g, true); leg(19, g, true);
    // tail
    c.strokeStyle = '#1a120c'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(5, F - 13); c.quadraticCurveTo(2, F - 11, 2.6, F - 6); c.stroke();
    // body
    c.beginPath(); c.ellipse(13, F - 11.5, 8.2, 4, 0, 0, 7); fo(c, grad(c, 0, F - 15, 0, F - 7, artShade(hc, .18), hd), INK, .55);
    // neck & head
    pth(c, [[18, F - 13], [21.5, F - 19], [24, F - 19.5], [21.8, F - 11]]); fo(c, hc, INK, .5);
    pth(c, [[21.4, F - 19.8], [24, F - 20.6], [27.4, F - 16.4], [26.4, F - 15.2], [23, F - 16.6]]); fo(c, hc, INK, .5);
    c.fillStyle = '#1a120c'; pth(c, [[20.6, F - 19.4], [22.4, F - 21.4], [23.2, F - 19.6]]); c.fill();
    c.strokeStyle = '#1a120c'; c.lineWidth = 1; c.beginPath(); c.moveTo(19, F - 14); c.lineTo(21.5, F - 19.4); c.stroke();   // mane
    c.fillStyle = INK; c.fillRect(24.2, F - 18.8, .6, .6);
    leg(9.5, g * .8, false); leg(20.5, -g * .8, false);
    // saddle cloth
    pth(c, [[9, F - 14.6], [16, F - 14.6], [16.6, F - 9.6], [9.6, F - 9.6]]); fo(c, artShade(col, -.15), INK, .4);
    c.fillStyle = '#d8b040'; c.fillRect(9.6, F - 10.2, 7, .5);
    // wings (husaria)
    if (L.wings) {
      c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(10.5, F - 15); c.quadraticCurveTo(5, F - 23, 9, F - 29.5); c.stroke();
      c.strokeStyle = '#f2ece0'; c.lineWidth = .9; c.beginPath(); c.moveTo(10.5, F - 15); c.quadraticCurveTo(5, F - 23, 9, F - 29.5); c.stroke();
      c.fillStyle = '#f8f4ea'; for (let i = 0; i < 6; i++) { const t = i / 6, x = 8 - Math.sin(t * 3) * 2.6 + t * .6, y = F - 17 - t * 11; c.beginPath(); c.ellipse(x - 1, y, 1.4, .55, -.6, 0, 7); c.fill(); }
    }
    // rider
    const X = 13, top = F - 21;
    pth(c, [[X - 2.4, top], [X + 2.4, top], [X + 2.8, F - 14], [X - 2.6, F - 14]]); fo(c, grad(c, X - 3, 0, X + 3, 0, artShade(col, .25), artShade(col, -.45)), INK);
    if (k === 'husaria' || k === 'pancerni') { c.fillStyle = 'rgba(220,225,230,.55)'; c.fillRect(X - 2.2, top + .6, 4.6, 3.6); }
    pth(c, [[X + .4, F - 14.4], [X + 2.4, F - 14.4], [X + 3, F - 10], [X + 1.4, F - 10]]); fo(c, L.pants || '#3a332a', INK, .4);
    c.fillStyle = '#e8c49a'; c.beginPath(); c.arc(X + .3, top - 2, 2.2, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = .45; c.stroke();
    c.fillStyle = INK; c.fillRect(X + 1.2, top - 2.5, .5, .5);
    drawHat(c, L.hat, col, X + .3, top - 2);
    const hx = X + 3.2, hy = top + 3;
    drawWeapon(c, L.wpn, hx, hy, frame % 2 === 1);
    if (L.wpn === 'lance') { c.fillStyle = col; pth(c, [[hx + 7.6, hy - 11.4], [hx + 4.4, hy - 12.6], [hx + 6.4, hy - 9.6]]); c.fill(); c.fillStyle = '#fff'; pth(c, [[hx + 7, hy - 10.8], [hx + 4.4, hy - 12.6], [hx + 5.2, hy - 10.6]]); c.fill(); }
    pth(c, [[X + .8, top + .6], [X + 2.4, top + .4], [hx + .8, hy + .2], [hx - .6, hy + 1]]); fo(c, artShade(col, -.1), INK);
  });
}

// ---------- guns & machines (facing right) ----------
function cannonSprite(era, col) {
  const modern = era >= 1880;
  return artCached(`c|${modern}|${col}`, 28, 18, c => {
    const F = 16;
    // trail
    pth(c, [[3, F - 1], [14, F - 6.5], [15, F - 5], [4, F]]); fo(c, modern ? '#4a4e44' : '#6a4424', INK);
    // barrel
    if (modern) { pth(c, [[11, F - 8.4], [26, F - 9.6], [26, F - 8], [11, F - 6.6]]); fo(c, grad(c, 0, F - 10, 0, F - 6, '#7a8070', '#3a3e34'), INK);
      pth(c, [[14, F - 14], [18, F - 14], [18, F - 4], [14, F - 4]]); fo(c, artShade(col, -.25), INK); }
    else { pth(c, [[8, F - 9.6], [24, F - 9], [24.4, F - 7], [8, F - 6]]); fo(c, grad(c, 0, F - 10, 0, F - 6, '#e0b860', '#7a5a20'), INK);
      c.fillStyle = '#6a4a18'; c.fillRect(23.6, F - 9.4, 1.4, 2.6); c.beginPath(); c.arc(8, F - 7.8, 1.6, 0, 7); c.fill(); }
    // wheel
    const wx = 15, wy = F - 5, r = 5;
    c.beginPath(); c.arc(wx, wy, r, 0, 7); c.strokeStyle = INK; c.lineWidth = 1.8; c.stroke(); c.strokeStyle = modern ? '#3a3a34' : '#7a5230'; c.lineWidth = 1.1; c.stroke();
    c.lineWidth = .5; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a) * r, wy + Math.sin(a) * r); c.stroke(); }
    c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(wx, wy, 1, 0, 7); c.fill();
  });
}
function mgSprite(era) {
  return artCached(`mg|${era >= 1930}`, 18, 10, c => {
    const F = 9;
    c.strokeStyle = INK; c.lineWidth = .8; c.beginPath(); c.moveTo(7, F - 4); c.lineTo(4, F); c.moveTo(7, F - 4); c.lineTo(10, F); c.stroke();
    pth(c, [[3, F - 6], [12, F - 6], [12, F - 3.6], [3, F - 3.6]]); fo(c, era >= 1930 ? '#3a3a36' : '#4a4e40', INK);
    pth(c, [[12, F - 5.4], [17.4, F - 5.4], [17.4, F - 4.4], [12, F - 4.4]]); fo(c, '#2a2a28', INK, .3);
    if (era < 1930) { c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.arc(4, F - 1.4, 1.6, 0, 7); c.arc(10, F - 1.4, 1.6, 0, 7); c.stroke(); }
  });
}
function tankSprite(k, col) {
  return artCached(`t|${k}|${col}`, 40, 22, c => {
    const F = 20, train = k.includes('poc') || k === 'pociag', car = k === 'panc_auto' || k === 'sow_panc' || k === 'taczanka', plane = k === 'samolot';
    if (plane) {
      pth(c, [[4, F - 10], [34, F - 11], [38, F - 9], [34, F - 7.6], [4, F - 8.6]]); fo(c, artShade(col, .1), INK);
      pth(c, [[14, F - 9.6], [24, F - 9.6], [20, F - 2], [17, F - 2]]); fo(c, artShade(col, -.2), INK);
      pth(c, [[3, F - 9.6], [7, F - 9.6], [5, F - 15]]); fo(c, artShade(col, -.1), INK);
      c.strokeStyle = '#555'; c.lineWidth = .6; c.beginPath(); c.moveTo(38.6, F - 13); c.lineTo(38.6, F - 5); c.stroke(); return;
    }
    if (k === 'taczanka') {   // horse cart with MG
      pth(c, [[3, F - 9], [17, F - 9], [17, F - 5], [3, F - 5]]); fo(c, '#6a4424', INK);
      for (const x of [6, 14]) { c.beginPath(); c.arc(x, F - 3.6, 3.2, 0, 7); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); c.strokeStyle = '#7a5230'; c.lineWidth = .7; c.stroke(); }
      pth(c, [[4, F - 12], [11, F - 12], [11, F - 10], [4, F - 10]]); fo(c, '#3a3e36', INK); c.fillStyle = '#2a2a28'; c.fillRect(0, F - 11.6, 4, .8);
      c.beginPath(); c.ellipse(28, F - 10, 6.6, 3.2, 0, 0, 7); fo(c, '#6a3e22', INK);
      pth(c, [[32, F - 11], [35, F - 16], [37.6, F - 13.6], [34.4, F - 9.4]]); fo(c, '#6a3e22', INK);
      c.strokeStyle = '#4a2a16'; c.lineWidth = 1; for (const x of [24, 32]) { c.beginPath(); c.moveTo(x, F - 8); c.lineTo(x + 1, F); c.stroke(); }
      c.strokeStyle = '#5a3a20'; c.lineWidth = .5; c.beginPath(); c.moveTo(17, F - 7); c.lineTo(22, F - 9); c.stroke(); return;
    }
    if (train) {
      pth(c, [[1, F - 13], [39, F - 13], [39, F - 4], [1, F - 4]]); fo(c, grad(c, 0, F - 13, 0, F - 4, artShade(col, .15), artShade(col, -.35)), INK);
      pth(c, [[12, F - 17], [26, F - 17], [26, F - 13], [12, F - 13]]); fo(c, artShade(col, -.15), INK); c.fillStyle = '#222'; c.fillRect(26, F - 16, 7, 1.2);
      c.fillStyle = 'rgba(0,0,0,.35)'; for (let x = 4; x < 38; x += 6) c.fillRect(x, F - 10.5, 2.4, 1.6);
      for (let x = 5; x < 38; x += 7.5) { c.beginPath(); c.arc(x, F - 2.6, 2.2, 0, 7); fo(c, '#2a2a28', INK, .4); }
      c.fillStyle = '#4a3a2a'; c.fillRect(0, F - .6, 40, .8); return;
    }
    if (car) {
      pth(c, [[4, F - 6], [6, F - 13], [24, F - 13], [32, F - 9], [34, F - 6]]); fo(c, grad(c, 0, F - 13, 0, F - 6, artShade(col, .15), artShade(col, -.35)), INK);
      pth(c, [[11, F - 13], [13, F - 16.4], [20, F - 16.4], [21, F - 13]]); fo(c, artShade(col, -.1), INK); c.fillStyle = '#222'; c.fillRect(20.6, F - 15.6, 6, 1);
      for (const x of [10, 27]) { c.beginPath(); c.arc(x, F - 4, 3.4, 0, 7); fo(c, '#1e1e1c', INK, .4); c.fillStyle = '#6a6a66'; c.beginPath(); c.arc(x, F - 4, 1.2, 0, 7); c.fill(); }
      return;
    }
    // tank
    pth(c, [[3, F - 7], [36, F - 7], [33, F - .8], [6, F - .8]]); fo(c, '#2e2e2a', INK);
    for (let x = 8; x < 33; x += 4.8) { c.beginPath(); c.arc(x, F - 3.8, 2.2, 0, 7); fo(c, '#4a4a44', INK, .4); }
    pth(c, [[4, F - 7], [6, F - 12], [32, F - 12], [36, F - 7]]); fo(c, grad(c, 0, F - 12, 0, F - 7, artShade(col, .15), artShade(col, -.3)), INK);
    pth(c, [[11, F - 12], [13, F - 16.6], [24, F - 16.6], [27, F - 12]]); fo(c, grad(c, 0, F - 17, 0, F - 12, artShade(col, .2), artShade(col, -.2)), INK);
    pth(c, [[26, F - 15.2], [39.6, F - 15.2], [39.6, F - 13.8], [26, F - 13.8]]); fo(c, artShade(col, -.25), INK, .4);
  });
}

// ---------- scenery ----------
function treeSprite(kind, winter, v) {
  return artCached(`tree|${kind}|${winter}|${v}`, 22, 30, c => {
    const h = n => { const s = Math.sin(v * 91.7 + n * 12.9) * 43758.5; return s - Math.floor(s); };
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(13, 28, 8, 2.2, 0, 0, 7); c.fill();
    if (kind === 'pine') {
      c.fillStyle = '#4a2e18'; c.fillRect(10, 22, 2.2, 6);
      const base = winter ? '#3a5446' : artShade('#2e5a2a', (h(1) - .5) * .3);
      for (let i = 0; i < 4; i++) { const y = 24 - i * 5.4, w = 9 - i * 1.9; pth(c, [[11 - w, y], [11, y - 8.5], [11 + w, y]]); fo(c, grad(c, 11 - w, 0, 11 + w, 0, artShade(base, .25), artShade(base, -.35)), INK, .5);
        if (winter) { c.fillStyle = '#f4f8fa'; pth(c, [[11 - w * .6, y - 3], [11, y - 8.5], [11 + w * .3, y - 4]]); c.fill(); } }
    } else {
      c.fillStyle = '#4a2e18'; pth(c, [[9.6, 28], [10.6, 16], [12.4, 16], [13.4, 28]]); c.fill(); c.strokeStyle = INK; c.lineWidth = .4; c.stroke();
      const base = winter ? '#6a6a5e' : artShade(['#3e6a28', '#4a7a2e', '#58802e', '#3a5e26'][v % 4], (h(2) - .5) * .2);
      if (winter) { c.strokeStyle = '#3a2a1e'; c.lineWidth = .7; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (h(i) - .5) * 2.2; c.beginPath(); c.moveTo(11.5, 17); c.lineTo(11.5 + Math.cos(a) * 9, 17 + Math.sin(a) * 9); c.stroke(); }
        c.fillStyle = 'rgba(240,244,246,.75)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(4 + h(i + 9) * 15, 6 + h(i + 19) * 10, 1.6, 0, 7); c.fill(); } return; }
      const blobs = [[11.5, 13, 7], [6.4, 16, 4.6], [16.6, 15.6, 4.8], [9, 8.6, 4.8], [14.6, 8.4, 4.6], [11.6, 5, 4]];
      for (const [x, y, r] of blobs) { c.beginPath(); c.arc(x + (h(x) - .5), y + (h(y) - .5), r, 0, 7); c.fillStyle = artShade(base, -.35); c.fill(); }
      for (const [x, y, r] of blobs) { c.beginPath(); c.arc(x - .5, y - .6, r * .86, 0, 7); c.fillStyle = base; c.fill(); }
      for (const [x, y, r] of blobs) { c.beginPath(); c.arc(x - r * .32, y - r * .36, r * .42, 0, 7); c.fillStyle = artShade(base, .22); c.fill(); }
      c.strokeStyle = 'rgba(20,30,10,.55)'; c.lineWidth = .4; for (const [x, y, r] of blobs.slice(0, 3)) { c.beginPath(); c.arc(x, y, r, .3, 2.6); c.stroke(); }
    }
  });
}
function houseSprite(v, winter, urban) {
  return artCached(`house|${v}|${winter}|${urban}`, 26, 24, c => {
    const roofs = urban ? ['#9a4a30', '#8a3a28', '#7a4a3a', '#6a5a52'] : ['#b8a05a', '#a88a48', '#8a5a3a', '#9a7a42'];
    const walls = urban ? ['#d8ccb0', '#c8b898', '#e0d4bc', '#bca88a'] : ['#e8dcc0', '#d8c8a4', '#e0d0b0', '#cfc0a0'];
    const roof = winter ? '#f2f5f7' : roofs[v % 4], wall = walls[(v >> 2) % 4];
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(14, 22.4, 11, 2.2, 0, 0, 7); c.fill();
    // front wall + side wall (3/4 view)
    pth(c, [[3, 22], [3, 12], [15, 12], [15, 22]]); fo(c, wall, INK);
    pth(c, [[15, 22], [15, 12], [23, 10], [23, 20]]); fo(c, artShade(wall, -.22), INK);
    if (urban) { pth(c, [[3, 12], [3, 8], [15, 8], [15, 12]]); fo(c, wall, INK); pth(c, [[15, 12], [15, 8], [23, 6], [23, 10]]); fo(c, artShade(wall, -.22), INK); }
    const ry = urban ? 8 : 12;
    // gable roof
    pth(c, [[1.6, ry + .4], [9, ry - 7], [21, ry - 9.4], [24.4, ry - 1.6], [16.4, ry + .4]]); fo(c, grad(c, 0, ry - 9, 0, ry, artShade(roof, .12), artShade(roof, -.25)), INK);
    pth(c, [[1.6, ry + .4], [9, ry - 7], [16.4, ry + .4]]); fo(c, artShade(wall, -.08), INK);
    if (!winter && !urban && v % 4 < 2) { c.strokeStyle = 'rgba(90,60,20,.45)'; c.lineWidth = .35; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(9 + i * 2.4, ry - 7 - i * .5); c.lineTo(16.4 + i * 1.6, ry + .4 - i * .4); c.stroke(); } }
    // door & windows
    c.fillStyle = '#4a2e18'; c.fillRect(7.8, 17, 2.6, 5); c.fillStyle = '#e8c860'; c.fillRect(4.4, 15, 2, 2); c.fillRect(11.6, 15, 2, 2);
    c.fillStyle = '#3a2a1a'; c.fillRect(18, 14.4, 2, 2);
    if (urban) { c.fillStyle = '#e8c860'; c.fillRect(4.4, 9.4, 2, 1.8); c.fillRect(8.2, 9.4, 2, 1.8); c.fillRect(11.6, 9.4, 2, 1.8); }
    // chimney
    c.fillStyle = '#7a4a3a'; c.fillRect(17, ry - 10.6, 1.8, 3.6); c.strokeStyle = INK; c.lineWidth = .4; c.strokeRect(17, ry - 10.6, 1.8, 3.6);
  });
}
function mountainSprite(v, snow) {
  return artCached(`mtn|${v}|${snow}`, 40, 26, c => {
    const h = n => { const s = Math.sin(v * 51.3 + n * 7.7) * 43758.5; return s - Math.floor(s); };
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(21, 24.4, 18, 2.6, 0, 0, 7); c.fill();
    const peaks = [[12 + h(1) * 3, 6 + h(2) * 4, 11], [26 + h(3) * 3, 3 + h(4) * 4, 13]];
    for (const [px, py, w] of peaks) {
      pth(c, [[px - w, 24], [px, py], [px + w, 24]]); fo(c, '#8a7a62', INK, .6);
      pth(c, [[px, py], [px + w, 24], [px + w * .2, 24], [px - w * .05, py + 8]]); c.fillStyle = '#5e5240'; c.fill();
      pth(c, [[px, py], [px - w * .34, py + 6], [px - w * .1, py + 5], [px + w * .2, py + 6.4]]); c.fillStyle = snow ? '#f4f6f8' : '#b8aa90'; c.fill();
    }
  });
}
function hillSprite(v, winter) {
  return artCached(`hill|${v}|${winter}`, 30, 14, c => {
    const g = winter ? ['#e8ecee', '#b8c2c4'] : ['#8aa050', '#4e6a2a'];
    c.beginPath(); c.moveTo(1, 13); c.quadraticCurveTo(8 + v % 3, 1, 16, 4); c.quadraticCurveTo(24, 2 + v % 2, 29, 13); c.closePath();
    fo(c, grad(c, 0, 2, 0, 13, g[0], g[1]), 'rgba(30,30,10,.6)', .5);
  });
}
// town icon for adventure map
function townSprite(big, flag) {
  return artCached(`town|${big}|${flag}`, 34, 30, c => {
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(17, 28, 15, 3, 0, 0, 7); c.fill();
    // wall
    pth(c, [[3, 28], [3, 18], [31, 18], [31, 28]]); fo(c, grad(c, 0, 18, 0, 28, '#c8b898', '#8a7a5a'), INK);
    c.fillStyle = '#8a7a5a'; for (let x = 3; x < 31; x += 3.5) { c.fillRect(x, 16.6, 2, 1.6); c.strokeStyle = INK; c.lineWidth = .3; c.strokeRect(x, 16.6, 2, 1.6); }
    c.fillStyle = '#3a2618'; c.beginPath(); c.arc(17, 28, 3, Math.PI, 0); c.fill();
    // towers
    const tower = (x, w, h, roof) => { pth(c, [[x - w, 28], [x - w, 28 - h], [x + w, 28 - h], [x + w, 28]]); fo(c, grad(c, x - w, 0, x + w, 0, '#d8ccb0', '#8a7a5a'), INK);
      pth(c, [[x - w - 1, 28 - h], [x, 28 - h - w * 2.4], [x + w + 1, 28 - h]]); fo(c, grad(c, x - w, 0, x + w, 0, artShade(roof, .2), artShade(roof, -.3)), INK);
      c.fillStyle = '#2a1a10'; c.fillRect(x - .6, 28 - h + 2.4, 1.2, 2); };
    tower(6, 3, 14, '#8a3a2a'); tower(28, 3, 14, '#8a3a2a');
    if (big) { tower(17, 4.4, 20, '#3a5a8a'); } else { tower(17, 3.4, 15, '#7a5a3a'); }
    if (flag) { const fx = 17, fy = big ? 28 - 20 - 4.4 * 2.4 : 28 - 15 - 3.4 * 2.4;
      c.strokeStyle = INK; c.lineWidth = .5; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx, fy - 5); c.stroke();
      flag.split(',').forEach((cc, i, a) => { c.fillStyle = cc; c.fillRect(fx, fy - 5 + i * 3 / a.length, 4.4, 3 / a.length + .1); }); }
  });
}
// banner planted at a won/lost battlefield
function bannerSprite(flag, lost) {
  return artCached(`ban|${flag}|${lost}`, 18, 26, c => {
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(6, 24.6, 5, 1.4, 0, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(5, 25); c.lineTo(lost ? 7 : 5, 3); c.stroke();
    c.strokeStyle = '#7a5a30'; c.lineWidth = .7; c.stroke();
    c.fillStyle = '#d8b040'; c.beginPath(); c.arc(lost ? 7 : 5, 2.6, 1, 0, 7); c.fill();
    const cols = flag.split(',');
    const wave = (y0, y1) => { c.beginPath(); c.moveTo(5.4, y0); c.quadraticCurveTo(10, y0 - 1.5, 16.6, y0 + 1); c.lineTo(16.6, y1 + 1); c.quadraticCurveTo(10, y1 - 1.5, 5.4, y1); c.closePath(); };
    if (lost) { c.save(); c.translate(7, 4); c.rotate(.9); c.translate(-7, -4); }
    cols.forEach((cc, i) => { const h = 8 / cols.length; wave(4 + i * h, 4 + (i + 1) * h); c.fillStyle = cc; c.fill(); });
    wave(4, 12); c.strokeStyle = INK; c.lineWidth = .5; c.stroke();
    if (lost) c.restore();
  });
}
// hero on horseback with banner (map marker for the next battle)
function heroSprite(col, flag, frame) {
  return artCached(`hero|${col}|${flag}|${frame}`, 30, 38, c => {
    const r = riderSprite('cmd', col, 1700, frame, 1);
    c.drawImage(r, 0, 8, 30, 30);
    const fx = 11.6, fy = 2;
    c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(fx, 28); c.lineTo(fx, fy); c.stroke(); c.strokeStyle = '#7a5a30'; c.lineWidth = .55; c.stroke();
    const cols = flag.split(','), w = frame % 2 ? 1 : -1;
    cols.forEach((cc, i) => { const h = 6 / cols.length, y0 = fy + 1 + i * h; c.beginPath(); c.moveTo(fx, y0); c.quadraticCurveTo(fx - 5, y0 + w, fx - 11, y0 + .5); c.lineTo(fx - 11, y0 + h + .5); c.quadraticCurveTo(fx - 5, y0 + h + w, fx, y0 + h); c.closePath(); c.fillStyle = cc; c.fill(); });
    c.strokeStyle = INK; c.lineWidth = .4; c.beginPath(); c.moveTo(fx, fy + 1); c.quadraticCurveTo(fx - 5, fy + 1 + w, fx - 11, fy + 1.5); c.lineTo(fx - 11, fy + 7.5); c.quadraticCurveTo(fx - 5, fy + 7 + w, fx, fy + 7); c.stroke();
  });
}
// camp tent (locked battle)
function tentSprite() {
  return artCached('tent', 20, 16, c => {
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(10, 14.6, 9, 1.6, 0, 0, 7); c.fill();
    pth(c, [[1, 15], [9, 3], [19, 15]]); fo(c, grad(c, 0, 3, 18, 15, '#e0d4b4', '#8a7a5a'), INK);
    pth(c, [[7.6, 15], [9.6, 8], [11.4, 15]]); c.fillStyle = '#3a2a1a'; c.fill();
    c.strokeStyle = INK; c.lineWidth = .5; c.beginPath(); c.moveTo(9, 3); c.lineTo(9, 0.6); c.stroke();
  });
}
// painted ground texture tile (seamless enough at small scale)
function groundPattern(base, seed, winter) {
  return artCached(`gnd|${base}|${seed}|${winter}`, 64, 64, c => {
    c.fillStyle = base; c.fillRect(0, 0, 64, 64);
    const h = n => { const s = Math.sin(seed * 13.1 + n * 78.233) * 43758.5; return s - Math.floor(s); };
    for (let i = 0; i < 70; i++) { const x = h(i) * 64, y = h(i + 100) * 64, r = 3 + h(i + 200) * 9;
      c.fillStyle = artShade(base, (h(i + 300) - .5) * .22); c.globalAlpha = .45; for (const dx of [-64, 0, 64]) for (const dy of [-64, 0, 64]) { c.beginPath(); c.arc(x + dx, y + dy, r, 0, 7); c.fill(); } }
    c.globalAlpha = 1;
    if (!winter) { c.strokeStyle = artShade(base, -.25); c.lineWidth = .35; for (let i = 0; i < 90; i++) { const x = h(i + 400) * 64, y = h(i + 500) * 64; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (h(i + 600) - .5) * 1.4, y - 1.4 - h(i) * 1.2); c.stroke(); } }
    c.fillStyle = winter ? 'rgba(255,255,255,.5)' : 'rgba(255,250,200,.12)'; for (let i = 0; i < 40; i++) c.fillRect(h(i + 700) * 64, h(i + 800) * 64, .8, .8);
  });
}

function ruinSprite(v, winter) {
  return artCached(`ruin|${v}|${winter}`, 26, 22, c => {
    const h = n => { const s = Math.sin(v * 33.1 + n * 9.7) * 43758.5; return s - Math.floor(s); };
    const st = winter ? '#b8b4ac' : '#9a9488', sd = artShade(st, -.3);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(13, 20.5, 12, 2.4, 0, 0, 7); c.fill();
    // two broken walls (3/4)
    const top = i => 8 + h(i) * 6;
    pth(c, [[2, 20], [2, top(1)], [5, top(2) - 2], [8, top(3)], [11, top(4) + 1], [13, 20]]); fo(c, st, INK);
    pth(c, [[13, 20], [13, top(5) + 2], [16, top(6)], [19, top(7) + 3], [23, top(8)], [23, 18]]); fo(c, sd, INK);
    c.fillStyle = '#2a2420'; c.fillRect(5, 13, 2.4, 3); c.fillRect(17, 12.5, 2, 3);
    // rubble
    for (let i = 0; i < 9; i++) { const x = 1 + h(i + 20) * 24, y = 17.5 + h(i + 30) * 3.5, r = .8 + h(i + 40) * 1.6; c.beginPath(); c.ellipse(x, y, r * 1.3, r, 0, 0, 7); fo(c, artShade(st, (h(i + 50) - .5) * .5), INK, .3); }
    if (!winter && v % 3 === 0) { c.fillStyle = 'rgba(60,60,60,.35)'; c.beginPath(); c.arc(9, 4 + h(9) * 2, 3, 0, 7); c.arc(11, 1.6, 2.4, 0, 7); c.fill(); }
  });
}

// framed portrait (data URL) for briefing lists
const PORTRAITS = {};
function unitPortrait(k, d, era) {
  const key = k + '|' + era; if (PORTRAITS[key]) return PORTRAITS[key];
  const cv = document.createElement('canvas'); cv.width = cv.height = 96; const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 96); g.addColorStop(0, '#7a9ab8'); g.addColorStop(.62, '#c8d4c0'); g.addColorStop(.63, '#6a8a3e'); g.addColorStop(1, '#3e5a22');
  c.fillStyle = g; c.fillRect(0, 0, 96, 96);
  const cls = d.cls;
  if (cls === 'tank' || cls === 'train') c.drawImage(tankSprite(k, d.col), 4, 34, 88, 48);
  else if (cls === 'art') { c.drawImage(cannonSprite(era, d.col), 14, 44, 76, 49); c.drawImage(soldierSprite(k, 'inf', d.col, era, 0), -2, 20, 44, 72); }
  else if (cls === 'mg' || cls === 'at') { c.drawImage(mgSprite(era), 30, 60, 60, 33); c.drawImage(soldierSprite(k, 'inf', d.col, era, 0), 4, 16, 46, 75); }
  else if (cls === 'cav' || (cls === 'cmd' && era < 1900)) c.drawImage(cls === 'cmd' ? heroSprite(d.col, '#f0c850,#b02020', 0) : riderSprite(k, d.col, era, 0, 1), cls === 'cmd' ? 10 : 2, cls === 'cmd' ? -4 : 6, cls === 'cmd' ? 76 : 92, cls === 'cmd' ? 98 : 92);
  else c.drawImage(soldierSprite(k, cls, d.col, era, 0), 18, 0, 60, 98);
  c.strokeStyle = '#d8b050'; c.lineWidth = 6; c.strokeRect(3, 3, 90, 90); c.strokeStyle = '#3a2208'; c.lineWidth = 2; c.strokeRect(1, 1, 94, 94); c.strokeRect(7, 7, 82, 82);
  return PORTRAITS[key] = cv.toDataURL();
}
