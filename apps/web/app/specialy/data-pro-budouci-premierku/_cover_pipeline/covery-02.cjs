// Covery kapitoly 2 Zdravotnictví a péče (9. 12. 2026) – podle COVERY-PRAVIDLA-A-PONAUCENI.md (stejný systém jako covery-03.cjs):
//   každý článek vlastní motiv a vlastní barevný přechod pozadí, jedno sdělení, lidské titulky, žádné desetinné číslo, žádná legenda.
//   motivy: tecky100 (mřížky ze sta), pocet (mřížka teček o daném počtu), rady (řady teček, i zlomky), tvar (obrázek z teček), evropa (mapa Evropy po zemích)
// node covery-02.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '02-zdravotnictvi-a-pece');
const MP = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa-okresy.json'), 'utf8'));
const EU = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa-evropa.json'), 'utf8'));

const NAVY = '#101432', CORAL = '#a9aff3', CORS = '#cdd1f8', TEALS = '#5fcce6', BILA = '#f8f6f0', ZLU = '#ffcf02', ORA = '#f76800', DIM = '#3a3e75', SED = '#4c4f8e';
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('#ffcf02', '@a').replace('#f76800', '@b').replace('#101432', '@c')
  .replace('@a', '#101432').replace('@b', '#3f46a8').replace('@c', '#b9bef7')
  .replace('fill="#de1743"', `fill="${CORAL}"`)
  .replace('viewBox="-8 -8 716 716"', 'viewBox="-4 -4 548 701"')
  .replace('<svg ', '<svg style="height:100%;width:100%;transform:scaleX(-1)" ');

const zvyrazni = (t, w, c) => (w && t.includes(w) ? t.replace(w, `<span style="background:${c || ZLU};color:#101432;padding:0 .2em;border-radius:.14em;text-shadow:none;-webkit-box-decoration-break:clone;box-decoration-break:clone">${w.replace(/ /g, '&nbsp;')}</span>`) : t);
const typo = (s) => s
  .replace(/(^|[\s>])([vkszouaiVKSZOUAI]) /g, '$1$2&nbsp;')
  .replace(/([A-Za-zÁ-ž]) (\d)/g, '$1&nbsp;$2')
  .replace(/(\d)–(\d)/g, '$1⁠–⁠$2')
  .replace(/(\d) (%|žen|dětí|let|mil\.|tis\.|tisíc|milionů|milionu|obcí|žáků|mezd|ročních)/g, '$1&nbsp;$2');

// ---------- formáty: m = okraj, rect = plocha mapy [x, y, w, h], rectE = plocha mapy Evropy [x0, y0, x1, y1] ----------
const FM = {
  homepage: { W: 1500, H: 1200, m: 180, top: 70, bot: 80, head: 110, hl: 42, kick: 21, t: 80, sub: 33, dt: 46, rect: [230, 530, 1270, 610], rectE: [0, 200, 1500, 1180] },
  square: { W: 1080, H: 1080, m: 70, top: 48, bot: 56, head: 90, hl: 34, kick: 19, t: 62, sub: 27, dt: 38, rect: [90, 400, 990, 590], rectE: [0, 260, 1080, 1060] },
  instagram: { W: 1080, H: 1350, m: 70, top: 90, bot: 100, head: 100, hl: 36, kick: 20, t: 70, sub: 30, dt: 40, rect: [40, 540, 1040, 640], rectE: [0, 380, 1080, 1330] },
  story: { W: 1080, H: 1920, m: 80, top: 260, bot: 340, head: 115, hl: 40, kick: 22, t: 84, sub: 36, dt: 44, rect: [0, 700, 1080, 800], rectE: [0, 520, 1080, 1700] },
};

const halo = (fs_) => `stroke="${NAVY}" stroke-width="${(fs_ * 0.3).toFixed(1)}" paint-order="stroke" stroke-linejoin="round"`;
const T = (x, y, t, anchor, fill, fs_, weight = 700) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="${weight}" font-size="${fs_.toFixed(1)}" fill="${fill}" ${halo(fs_)}>${t}</text>`;
const svg = (w, h, inner) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${inner}</svg>`;
const KRAJ = { praha: 'CZ010', stc: 'CZ020', jhc: 'CZ031', plk: 'CZ032', kvk: 'CZ041', ulk: 'CZ042', lbk: 'CZ051', hkk: 'CZ052', pak: 'CZ053', vys: 'CZ063', jhm: 'CZ064', olk: 'CZ071', zlk: 'CZ072', msk: 'CZ080' };
const jeKraj = (...ks) => (kod) => ks.some((k) => kod.startsWith(KRAJ[k]));
const BODY = { praha: [14.43, 50.08], brno: [16.6, 49.2], usti: [14.04, 50.66], ostrava: [18.27, 49.82], kv: [12.9, 50.23] };
const [LON0, LON1, LAT0, LAT1] = [Math.min(...MP.dots.map((d) => d[0])), Math.max(...MP.dots.map((d) => d[0])), Math.min(...MP.dots.map((d) => d[1])), Math.max(...MP.dots.map((d) => d[1]))];
const KX = Math.cos((49.8 * Math.PI) / 180);
const fOf = (w) => Math.max(22, Math.min(46, w * 0.043));

// ---------- tečková mapa ČR (okresy) ----------
function mapa(w, h, s) {
  const sc = Math.min((w * 0.98) / ((LON1 - LON0) * KX), (h * 0.98) / (LAT1 - LAT0));
  const mw = (LON1 - LON0) * KX * sc, ox = w - mw, oy = (h - (LAT1 - LAT0) * sc) / 2;
  const P = (lo, la) => [ox + (lo - LON0) * KX * sc, oy + (LAT1 - la) * sc];
  const f = fOf(w), r = Math.max(2.3, sc * 0.0185);
  let dim = '', hi = '';
  for (const [lo, la, kod] of MP.dots) {
    const c = s.barva(kod, MP.okresy[kod]);
    const [x, y] = P(lo, la);
    if (!c) dim += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${DIM}"/>`;
    else hi += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 1.18).toFixed(1)}" fill="${c}"/>`;
  }
  let bub = '';
  for (const b of s.body || []) { const [x, y] = P(...b.at); bub += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * b.k).toFixed(1)}" fill="${b.barva}" fill-opacity="${b.op ?? 0.95}" stroke="${NAVY}" stroke-width="${(r * 0.7).toFixed(1)}"/>`; }
  let lab = '';
  for (const l of s.popisky || []) {
    const [x, y] = P(...l.at), fs_ = f * (l.s ?? 1), tw = l.t.length * fs_ * 0.58;
    let tx = x + l.dx;
    const an = l.a || 'start';
    if (an === 'end') tx = Math.max(tx, tw + 20); else if (an === 'start') tx = Math.min(tx, w - tw - 20); else tx = Math.min(Math.max(tx, tw / 2 + 20), w - tw / 2 - 20);
    if (l.cara) lab += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(an === 'end' ? tx + 8 : an === 'start' ? tx - 8 : tx).toFixed(1)}" y2="${(y + l.dy - fs_ * 0.3).toFixed(1)}" stroke="${l.c}" stroke-width="${(f * 0.07).toFixed(1)}" stroke-opacity=".8"/>`;
    lab += T(tx, y + l.dy, l.t, an, l.c, fs_, l.w || 700);
  }
  return svg(w, h, dim + hi + bub + lab);
}

// ---------- mřížky 10×10: s.mrizky = [{ text, nazev, popis, casti: [[kolik, barva], …] }] ----------
function tecky100(w, h, s) {
  const f = fOf(w), n = s.mrizky.length, gap = f * 1.6, capH = f * 5.0;
  if (n === 1 && w > h * 1.6) {
    const m0 = s.mrizky[0], side1 = Math.min(h * 0.98, w * 0.42), step1 = side1 / 10, tw = w * 0.4, gx1 = (w - side1 - f * 2 - tw) / 2, gy1 = (h - side1) / 2;
    let o = '';
    for (let i = 0; i < 100; i++) {
      const row = Math.floor(i / 10), col = i % 10, idx = (9 - row) * 10 + col;
      let c = DIM, a = 0; for (const [nn, cc] of m0.casti) { a += nn; if (idx < a) { c = cc; break; } }
      o += `<circle cx="${(gx1 + (col + 0.5) * step1).toFixed(1)}" cy="${(gy1 + (row + 0.5) * step1).toFixed(1)}" r="${(step1 * 0.37).toFixed(1)}" fill="${c}"/>`;
    }
    const tx1 = gx1 + side1 + f * 2;
    const fit = (t, fs) => Math.min(fs, (w - tx1 - f * 0.4) / (t.length * 0.53));
    return svg(w, h, o + T(tx1, h / 2 - f * 0.3, m0.text, 'start', m0.barva, f * 5) + T(tx1, h / 2 + f * 1.3, m0.nazev, 'start', BILA, fit(m0.nazev, f * 1.05), 700) + T(tx1, h / 2 + f * 2.5, m0.popis, 'start', BILA, fit(m0.popis, f * 0.9), 500));
  }
  const side = Math.min((w - gap * (n - 1)) / n, h - capH), step = side / 10, r = step * 0.37, x0 = (w - (side * n + gap * (n - 1))) / 2;
  let out = '';
  s.mrizky.forEach((m, k) => {
    const gx = x0 + k * (side + gap), gy = capH;
    for (let i = 0; i < 100; i++) {
      const row = Math.floor(i / 10), col = i % 10, idx = (9 - row) * 10 + col;
      let c = DIM, a = 0; for (const [nn, cc] of m.casti) { a += nn; if (idx < a) { c = cc; break; } }
      out += `<circle cx="${(gx + (col + 0.5) * step).toFixed(1)}" cy="${(gy + (row + 0.5) * step).toFixed(1)}" r="${r.toFixed(1)}" fill="${c}"/>`;
    }
    out += T(gx, f * 2.1, m.text, 'start', m.barva, f * 2.4) + T(gx, f * 3.5, m.nazev, 'start', BILA, f * 0.9, 700) + T(gx, f * 4.5, m.popis, 'start', BILA, f * 0.72, 500);
  });
  return svg(w, h, out);
}

// ---------- řady teček: s.rady = [{ nazev, pozn, hodnota, text, barva, duch }] (jedna tečka = jedna jednotka, zlomek = část tečky) ----------
function rady(w, h, s) {
  const f = fOf(w), n = s.rady.length, maxV = Math.max(...s.rady.map((r) => r.hodnota));
  const L = f * (s.L || 6.2), R = f * 0.8 + Math.max(...s.rady.map((r) => (r.text || '').length)) * f * 0.95, d = Math.min((w - L - R) / Math.ceil(maxV), (h - f * 2.6) / n * 0.8), lane = (h - f * 2.2) / n;
  let out = '', id = 0;
  s.rady.forEach((r, k) => {
    const cy = lane * (k + 0.5);
    for (let i = 0; i < Math.ceil(r.hodnota); i++) {
      const frac = Math.min(1, r.hodnota - i), cx = L + (i + 0.5) * d, rr = d * 0.42;
      if (r.duch) out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(rr * 0.95).toFixed(1)}" fill="none" stroke="${r.barva}" stroke-width="${(d * 0.1).toFixed(1)}" stroke-dasharray="${(d * 0.2).toFixed(1)} ${(d * 0.2).toFixed(1)}"/>`;
      else if (frac >= 0.999) out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${r.barva}"/>`;
      else { id++; out += `<clipPath id="cr${id}"><rect x="${(cx - rr).toFixed(1)}" y="${(cy - rr).toFixed(1)}" width="${(2 * rr * frac).toFixed(1)}" height="${(2 * rr).toFixed(1)}"/></clipPath><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${DIM}"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${r.barva}" clip-path="url(#cr${id})"/>`; }
    }
    if (r.pozn) out += T(L - f * 0.7, cy + f * 1.4, r.pozn, 'end', BILA, f * 0.8, 500);
    out += T(L - f * 0.7, cy + f * 0.38 - (r.pozn ? f * 0.2 : 0), r.nazev, 'end', BILA, f * 1.1, 700);
    if (r.text) out += T(L + r.hodnota * d + f * 0.5, cy + f * 0.55, r.text, 'start', r.barva, f * 1.7);
  });
  if (s.jednotka) out += `<text x="${L}" y="${h - f * 0.3}" font-family="IBM Plex Sans" font-weight="500" font-size="${Math.min(f * 0.8, (w - L - f * 0.3) / (s.jednotka.length * 0.52))}" fill="${BILA}" fill-opacity=".85">${s.jednotka}</text>`;
  return svg(w, h, out);
}

// ---------- mřížka teček o daném počtu: s.celkem, s.zvyrazneno, s.cols, s.text, s.nazev, s.popis, s.barva ----------
function pocet(w, h, s) {
  const f = fOf(w), rows = Math.ceil(s.celkem / s.cols), side = w > h * 1.6, capH = side ? 0 : f * 5.0;
  const step = Math.min((side ? w * 0.42 : w * 0.9) / s.cols, (side ? h * 0.98 : h - capH) / rows), gw = step * s.cols, gh = step * rows;
  const tw = side ? w * 0.4 : 0, gx = side ? (w - gw - f * 2 - tw) / 2 : (w - gw) / 2, gy = side ? (h - gh) / 2 : capH;
  let o = '';
  for (let i = 0; i < s.celkem; i++) {
    const row = Math.floor(i / s.cols), col = i % s.cols, idx = (rows - 1 - row) * s.cols + col;
    o += `<circle cx="${(gx + (col + 0.5) * step).toFixed(1)}" cy="${(gy + (row + 0.5) * step).toFixed(1)}" r="${(step * 0.38).toFixed(1)}" fill="${idx < s.zvyrazneno ? s.barva : DIM}"/>`;
  }
  if (side) { const tx = gx + gw + f * 2, fit = (t, fs) => Math.min(fs, (w - tx - f * 0.4) / (t.length * 0.53)); return svg(w, h, o + T(tx, h / 2 - f * 0.3, s.text, 'start', s.barva, f * 5) + T(tx, h / 2 + f * 1.3, s.nazev, 'start', BILA, fit(s.nazev, f * 1.05), 700) + T(tx, h / 2 + f * 2.5, s.popis, 'start', BILA, fit(s.popis, f * 0.9), 500)); }
  return svg(w, h, o + T(gx, f * 2.1, s.text, 'start', s.barva, f * 2.4) + T(gx, f * 3.5, s.nazev, 'start', BILA, f * 0.9, 700) + T(gx, f * 4.5, s.popis, 'start', BILA, f * 0.72, 500));
}

// ---------- obrázek z teček: s.tvar = řádky ('#' barva, 'o' tlumená), s.levy / s.pravy = popisky po stranách, s.napis = popisek pod obrázkem ----------
function tvar(w, h, s) {
  const f = fOf(w), rows = s.tvar.length, cols = Math.max(...s.tvar.map((r) => r.length)), capB = s.napis ? f * 2.2 : 0, sidePad = (s.levy || s.pravy) ? f * 7 : 0;
  const step = Math.min((w - 2 * sidePad) / cols, (h - capB) / rows), gw = step * cols, gh = step * rows, gx = (w - gw) / 2, gy = (h - capB - gh) / 2;
  let o = '';
  s.tvar.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '.') return; o += `<circle cx="${(gx + (i + 0.5) * step).toFixed(1)}" cy="${(gy + (j + 0.5) * step).toFixed(1)}" r="${(step * 0.4).toFixed(1)}" fill="${ch === 'o' ? DIM : s.barva}"/>`; }));
  if (s.levy) o += T(gx - f * 0.8, gy + gh / 2 + f * 0.4, s.levy, 'end', BILA, f * 1.3);
  if (s.pravy) o += T(gx + gw + f * 0.8, gy + gh / 2 + f * 0.4, s.pravy, 'start', s.barva, f * 1.3);
  if (s.napis) o += T(w / 2, h - f * 0.4, s.napis, 'middle', BILA, Math.min(f * 1.1, (w * 0.96) / (s.napis.length * 0.55)), 600);
  return svg(w, h, o);
}

// ---------- sloupce teček (s.sloupce = [{ nazev, hodnota, text, barva, duch }]); duch = obrys bez výplně ----------
function sloupce(w, h, s) {
  const f = fOf(w), n = s.sloupce.length, maxV = Math.ceil(Math.max(...s.sloupce.map((c) => c.hodnota)));
  const capT = f * 2.4, capB = f * 3.4, colW = w / n, d = Math.min((h - capT - capB) / maxV, colW * 0.6);
  let out = '';
  s.sloupce.forEach((c, k) => {
    const cx = colW * (k + 0.5), base = h - capB;
    for (let i = 0; i < c.hodnota; i++) {
      const cy = base - (i + 0.5) * d;
      out += c.duch ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(d * 0.42).toFixed(1)}" fill="none" stroke="${c.barva}" stroke-width="${(d * 0.1).toFixed(1)}" stroke-dasharray="${(d * 0.2).toFixed(1)} ${(d * 0.2).toFixed(1)}"/>` : `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(d * 0.43).toFixed(1)}" fill="${c.barva}"/>`;
    }
    out += T(cx, base - c.hodnota * d - f * 0.5, c.text, 'middle', c.barva, f * 1.35) + T(cx, h - f * 1.9, c.nazev, 'middle', BILA, f * 1.05, 700);
    if (c.pozn) out += T(cx, h - f * 0.5, c.pozn, 'middle', BILA, f * 0.78, 500);
  });
  return svg(w, h, out);
}

// ---------- tečková mapa Evropy po zemích: s.barva(kódZemě) → barva zvýraznění, s.zaklad(kódZemě) → barva ostatních ----------
function evropa(w, h, s) {
  const D = EU.dots.filter((d) => d[1] <= (s.yMax || 4160) && d[0] >= (s.xMin || 2650)), xs = D.map((d) => d[0]), ys = D.map((d) => d[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let sc = Math.min((w * 0.98) / (x1 - x0), (h * 0.98) / (y1 - y0)), ox = s.stred ? (w - (x1 - x0) * sc) / 2 : w - (x1 - x0) * sc, oy = (h - (y1 - y0) * sc) / 2;
  if (s.zoom) { // přiblížení na vybrané země: jejich okénko vyplní zadaný podíl plochy, okolní země pokračují pod textem
    const Z = EU.dots.filter((d) => s.zoom.includes(d[2].slice(0, 2))), zx0 = Math.min(...Z.map((d) => d[0])), zx1 = Math.max(...Z.map((d) => d[0])), zy0 = Math.min(...Z.map((d) => d[1])), zy1 = Math.max(...Z.map((d) => d[1]));
    sc = Math.min((w * (s.zoomW || 0.9)) / (zx1 - zx0), (h * (s.zoomH || 0.55)) / (zy1 - zy0));
    ox = w / 2 - ((zx0 + zx1) / 2 - x0) * sc; oy = (s.zoomY || 0.58) * h - (y1 - (zy0 + zy1) / 2) * sc;
  }
  const P = (x, y) => [ox + (x - x0) * sc, oy + (y1 - y) * sc];
  const r = 33 * sc * 0.42, f = Math.max(22, Math.min(40, w * 0.05));
  const cent = {};
  let dim = '', hi = '';
  for (const [x, y, k] of D) {
    const z = k.slice(0, 2), c = s.barva(z), [px, py] = P(x, y);
    if (px < -30 || px > w + 30 || py < -30 || py > h + 30) continue;
    (cent[z] = cent[z] || []).push([px, py]);
    if (c) hi += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 1.12).toFixed(1)}" fill="${c}"${s.obrys && s.obrys.includes(z) ? ` stroke="${BILA}" stroke-width="${(r * 0.35).toFixed(1)}"` : ''}/>`;
    else dim += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}" fill="${s.zaklad ? s.zaklad(z) : '#2a2f66'}"/>`;
  }
  let lab = '';
  for (const l of s.popisky || []) {
    const pts = l.zeme.flatMap((z) => cent[z] || []), cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length, fs_ = f * (l.s ?? 1), tw = l.t.length * fs_ * 0.58;
    let tx = cx + l.dx; const an = l.a || 'start';
    if (an === 'end') tx = Math.max(tx, tw + 20); else if (an === 'start') tx = Math.min(tx, w - tw - 20); else tx = Math.min(Math.max(tx, tw / 2 + 20), w - tw / 2 - 20);
    lab += T(tx, cy + l.dy, l.t, an, l.c, fs_, l.w || 700);
  }
  return svg(w, h, dim + hi + lab);
}
const MOTIVY = { tecky100, pocet, rady, tvar, evropa };

// ---------- zadání coverů ----------
// zdroje dat k mapám: Zdrojová data\Eurostat (hlth_hlye 2023, hlth_sha11_hf 2023, hlth_silc_08 2025, důvod WLIST), zapsáno v CSU\ZDROJE.md
const HLY = { BE: 11.5, BG: 11.3, CZ: 7.7, DK: 9.9, DE: 8.7, EE: 7.6, IE: 11.7, EL: 8.2, ES: 10.3, FR: 11.3, HR: 6.0, IT: 10.8, CY: 8.6, LV: 4.8, LT: 7.4, HU: 7.5, MT: 12.5, NL: 9.1, AT: 9.3, PL: 8.7, PT: 8.4, RO: 4.0, SI: 11.5, SK: 4.9, FI: 9.4, SE: 13.9, NO: 14.0, CH: 10.6 };
const SHA = { BE: 10.79, BG: 7.93, CZ: 8.38, DK: 9.61, DE: 11.64, EE: 7.44, IE: 6.34, EL: 8.41, ES: 9.22, FR: 11.33, HR: 6.96, IT: 8.37, CY: 7.77, LV: 7.34, LT: 7.27, LU: 5.59, HU: 6.4, MT: 8.68, NL: 10.04, AT: 11.18, PL: 7.14, PT: 9.95, RO: 5.76, SI: 9.32, SK: 7.37, FI: 10.49, SE: 11.24, IS: 8.64, CH: 11.2 };
const WL = { BE: 0.1, BG: 0.0, CZ: 0.2, DK: 2.3, DE: 0.8, EE: 6.9, IE: 2.1, EL: 2.0, ES: 1.5, FR: 1.4, HR: 0.5, IT: 0.9, CY: 0.0, LV: 4.8, LT: 2.9, LU: 0.9, HU: 1.1, MT: 0.1, NL: 0.2, AT: 0.6, PL: 2.2, PT: 1.5, RO: 0.6, SI: 3.0, SK: 1.0, FI: 7.3, SE: 1.7, NO: 0.9 };
const NEUT = '#262a52';
const rampaH = (z) => { const v = HLY[z]; return v == null ? NEUT : v >= 11 ? '#3b5bb0' : v >= 9 ? '#5f6fc0' : v >= 8 ? '#8a6fbe' : v >= 6.5 ? '#d6609a' : '#ff7a4d'; };
const rampaS = (z) => { const v = SHA[z]; return v == null ? NEUT : v < 7 ? '#3a3e8e' : v < 8.5 ? '#5a62b8' : v < 10 ? '#8a80d0' : v < 11 ? '#b09ae0' : '#dccffc'; };
const rampaW = (z) => { const v = WL[z]; return v == null ? NEUT : v < 0.5 ? '#3b5bb0' : v < 1.5 ? '#6a6fc4' : v < 3 ? '#a06ec0' : '#e0609a'; };
const ZUB = ['.###...###.', '#####.#####', '###########', '###########', '###########', '###########', '.#########.', '.#########.', '.####.####.', '.###...###.', '.###...###.', '.###...###.', '..##...##..'];
const OTAZNIK = ['.#####.', '#######', '##...##', '.....##', '....##.', '...##..', '..##...', '..##...', '.......', '..##...', '..##...'];
const KRIZ = ['...###...', '...###...', '...###...', '#########', '#########', '#########', '...###...', '...###...', '...###...'];
const SIPKA = ['.........#....', '..........##..', '..............', '#############.', '#############.', '..........##..', '.........#....'].map((r, i) => r);
const DEF = {
  '01-pyramida': { zvyraz: 'Polovina', zdroj: 'ÚZIS, ČSÚ', glow: ['#3a2a8a', '#6a3a14'], motiv: 'tecky100', titulek: 'Polovina praktických lékařů dosáhne do deseti let důchodového věku', pod: 'Lékařů je v součtu nejvíc v historii, jenže ordinace zavírají tam, kde lékař skončí bez náhrady',
    spec: { mrizky: [{ text: '53', nazev: 'ze sta praktických lékařů', popis: 'bude za deset let v důchodovém věku', casti: [[53, ZLU]], barva: ZLU }] } },
  '02-stari': { zbarva: '#d6609a', zvyraz: 'osm let', zdroj: 'Eurostat 2023', glow: ['#1a4a8a', '#5a1a4a'], motiv: 'evropa', titulek: 'Po pětašedesátce prožijí Češi ve zdraví osm let, Švédové skoro čtrnáct', pod: 'Dožíváme se vyššího věku, ale s nemocemi žijeme déle než v západní Evropě',
    spec: { barva: (z) => (HLY[z] != null ? rampaH(z) : null), obrys: ['CZ'], zaklad: () => NEUT } },
  '03-digital': { zvyraz: 'polovina', zdroj: 'ÚZIS', glow: ['#5a1a6a', '#0a4a5a'], motiv: 'pocet', titulek: 'Skoro polovina dětských psychiatrů dosáhne do pěti let důchodového věku', pod: 'Dětských psychiatrů je v celé zemi 157 a lůžek je o třetinu míň, než by bylo potřeba',
    spec: { celkem: 157, zvyrazneno: 74, cols: 14, text: '74', nazev: 'ze 157 dětských psychiatrů', popis: 'dosáhne do pěti let důchodového věku', barva: ZLU } },
  '04-sestry-a-skupinove-praxe': { zbarva: '#5fcce6', zvyraz: '16 sester', zdroj: 'OECD', rubrika: 'Evropa', glow: ['#0a5a6a', '#4a2a7a'], motiv: 'rady', titulek: 'Na tisíc Norů připadá 16 sester, na tisíc Čechů devět', pod: 'Rakousko řeší ubývání praktických lékařů jinak: podporuje ordinace, kde pracuje víc lékařů pohromadě',
    spec: { jednotka: 'jedna tečka je jedna sestra na tisíc obyvatel', rady: [{ nazev: 'Norsko', hodnota: 15.6, text: '16', barva: '#5fcce6' }, { nazev: 'Česko', hodnota: 9, text: '9', barva: ZLU }] } },
  '07-zubari': { zbarva: '#dfe3ff', zvyraz: 'sedm tisíc', zdroj: 'ČSÚ', glow: ['#6a2a5a', '#14405a'], motiv: 'tvar', titulek: 'Zubařů je skoro sedm tisíc, a přesto nový pacient často nikoho nenajde', pod: 'Rozhoduje smlouva s pojišťovnou, kapacita ordinací a místo, ne celkový počet',
    spec: { tvar: ZUB, barva: '#dfe3ff', napis: 'skoro 7 000 zubních lékařů, o 176 víc než před čtyřmi lety' } },
  '09-nemocnice': { zvyraz: 'neměří', zdroj: 'ÚZIS', glow: ['#1a3a7a', '#6a2a2a'], motiv: 'tvar', titulek: 'Miliardy do nemocnic se utrácejí, ale nikdo neměří, zda se zkrátí čekání', pod: 'Nová budova je vidět hned, výsledky léčby se dají změřit, zatím se to ale neděje',
    spec: { tvar: OTAZNIK, barva: ZLU } },
  '10-kdo-se-postara': { zvyraz: 'dva lidé', zdroj: 'OECD, ČSÚ', glow: ['#4a1a7a', '#0a5a4a'], motiv: 'rady', titulek: 'V péči o seniory pracují v Česku dva lidé na sto seniorů, v Norsku třináct', pod: 'Kolik péče navíc zvládají rodiny, statistika neukazuje',
    spec: { L: 8, jednotka: 'jedna tečka je jeden pracovník na sto seniorů nad 65 let', rady: [{ nazev: 'Česko', hodnota: 2, text: '2', barva: ZLU }, { nazev: 'vyspělé země', hodnota: 5, text: '5', barva: '#899aeb' }, { nazev: 'Norsko', hodnota: 13, text: '13', barva: '#5fcce6' }] } },
  '11-kdo-vlastni-peci': { zvyraz: 'pětadvacet korporací', zdroj: 'Investigate Europe', rubrika: 'Investigace', glow: ['#6a1a4a', '#14305a'], motiv: 'pocet', titulek: 'Domovy pro stovky tisíc seniorů v Evropě ovládá jen pětadvacet korporací', pod: 'Za čtyři roky jejich kapacita vzrostla o pětinu a kdo domovy vlastní, je hůř vidět',
    spec: { celkem: 25, zvyrazneno: 25, cols: 5, text: '25', nazev: 'největších korporací', popis: 'spravuje domovy pro 455 tisíc lidí', barva: ZLU } },
  '12-treti-navrat-vojtecha': { zvyraz: '21 miliard', zdroj: 'Ministerstvo zdravotnictví', rubrika: 'Kontext', glow: ['#2a2a8a', '#6a4a0a'], motiv: 'rady', titulek: 'Vláda chtěla zdravotnictví přidat 21 miliard, poslanci navrhují 13', pod: 'Jde o platbu státu za děti, seniory, studenty a rodiče na rodičovské',
    spec: { jednotka: 'jedna tečka je miliarda korun', rady: [{ nazev: 'vláda', hodnota: 21, text: '21', barva: ZLU }, { nazev: 'poslanci', hodnota: 13, text: '13', barva: '#899aeb' }] } },
  '13-cekaci-doby': { zvyraz: 'stát neměří', zdroj: 'Eurostat 2025', glow: ['#4a1a8a', '#0a4a4a'], motiv: 'evropa', titulek: 'Jak dlouho se v Česku čeká na lékaře, stát neměří', pod: 'Jediný ukazatel Česko chválí, ale délku čekání neříká: kvůli čekání zůstanou bez vyšetření 2 lidé z tisíce',
    spec: { barva: (z) => (WL[z] != null ? rampaW(z) : null), obrys: ['CZ'], zaklad: () => NEUT } },
  '14-kolik-stoji-kdo-plati': { zvyraz: '14 sami', zdroj: 'OECD', glow: ['#1a4a7a', '#6a1a3a'], motiv: 'tecky100', titulek: 'Ze sta korun, které se v Česku utratí za zdraví, zaplatí pacienti 14 sami', pod: 'Zbytek hradí zdravotní pojištění a státní rozpočet',
    spec: { mrizky: [{ text: '14', nazev: 'ze sta korun platíme sami', popis: 'zbytek hradí veřejné peníze', casti: [[14, ZLU]], barva: ZLU }] } },
  '15-sousede-stredni-evropa': { zbarva: '#dccffc', zvyraz: 'třetinu', zdroj: 'Eurostat 2023', rubrika: 'Komparace', glow: ['#14406a', '#5a2a6a'], motiv: 'evropa', titulek: 'Rakousko dává na zdraví o třetinu větší díl bohatství než Česko', pod: 'Česko necelých devět procent toho, co za rok vyrobí, Rakousko skoro dvanáct',
    spec: { barva: (z) => (SHA[z] != null ? rampaS(z) : null), obrys: ['CZ', 'AT'], zaklad: () => NEUT, popisky: [{ zeme: ['AT'], dx: 70, dy: -50, t: 'Rakousko', a: 'start', c: '#fff', s: 0.75, w: 600 }] } },
  'explainer-drg': { zvyraz: 'podle diagnózy', zdroj: 'ÚZIS', rubrika: 'Explainer', glow: ['#2a2a7a', '#0a5a5a'], motiv: 'tvar', titulek: 'Nemocnice dostávají zaplaceno podle diagnózy, ne podle dní v posteli', pod: 'Pacienti o tom většinou nevědí, přitom to ovlivňuje, co nemocnice dělají',
    spec: { tvar: SIPKA, barva: ZLU, levy: 'diagnóza', pravy: 'platba' } },
  'one-pager': { zvyraz: 'péče v regionech mizí', zdroj: 'ÚZIS, OECD', rubrika: 'Přehled', glow: ['#3a2a8a', '#0a4a6a'], motiv: 'tvar', titulek: 'Lékařů přibývá, ale péče v regionech mizí', pod: 'Rozhoduje věk lékařů, jejich rozmístění a úvazky. Do zdravotnictví jde míň než v Rakousku',
    spec: { tvar: KRIZ, barva: ZLU } },
  'svet-japonsko-stari': { zbarva: '#d6609a', zvyraz: 'čtvrt století', zdroj: 'OECD', rubrika: 'Svět', glow: ['#6a1a3a', '#14406a'], motiv: 'tecky100', titulek: 'Japonsko ukazuje, jak bude vypadat Česko za čtvrt století', pod: 'Skoro třetina Japonců je starší 65 let, v Česku to bude podobně kolem roku 2050',
    spec: { mrizky: [{ text: '21', nazev: 'ze sta Čechů', popis: 'je dnes starší 65 let', casti: [[21, '#899aeb']], barva: '#899aeb' }, { text: '27', nazev: 'ze sta Čechů', popis: 'bude v roce 2050', casti: [[27, '#d6609a']], barva: '#d6609a' }, { text: '29', nazev: 'ze sta Japonců', popis: 'je dnes starší 65 let', casti: [[29, ZLU]], barva: ZLU }] } },
  'svet-jizni-korea-lekari': { zbarva: '#5fcce6', zvyraz: 'o dvě pětiny méně lékařů', zdroj: 'OECD', rubrika: 'Svět', glow: ['#0a4a6a', '#6a2a5a'], motiv: 'rady', titulek: 'Jižní Korea má o dvě pětiny méně lékařů než Česko a méně zbytečných úmrtí', pod: 'Úmrtí, kterým mohla včasná léčba předejít, je tam o polovinu méně',
    spec: { jednotka: 'jedna tečka je jeden praktikující lékař na tisíc obyvatel', rady: [{ nazev: 'Česko', hodnota: 4.3, barva: ZLU }, { nazev: 'Jižní Korea', hodnota: 2.6, barva: '#5fcce6' }] } },
};

// ---------- sestavení stránky ----------
const BG = (g) => `background:radial-gradient(ellipse 85% 70% at 0% 0%,${g[0]}d9 0%,${g[0]}00 62%),radial-gradient(ellipse 80% 65% at 100% 100%,${g[1]}d9 0%,${g[1]}00 70%),${NAVY}`;

function coverHtml(F, d, fmt, og) {
  const { W, H, m } = F;
  const dlouhy = d.titulek.length > 50, tz = (dlouhy ? 0.92 : 1) * (d.tz || 1), tl = dlouhy ? 1.17 : 1.1;
  const rG = [m, F.rect[1], W - 2 * m, H - F.bot - F.dt * 1.4 - 30 - F.rect[1]];
  const rE = F.rectE, rEw = [rE[0], rE[1], rE[2] - rE[0], rE[3] - rE[1]];
  const [rx, ry, rw, rh] = d.motiv === 'evropa' ? rEw : ['tecky100', 'pocet', 'rady', 'tvar'].includes(d.motiv) ? rG : F.rect;
  return `<div id="cv" ${d.motiv === 'evropa' ? 'data-fix="1"' : ''} style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${og ? '' : BG(d.glow)};font-family:'IBM Plex Sans',Arial,sans-serif;color:#fff;display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="position:relative;z-index:2;display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.84}px">
      <div style="height:${F.head * 0.84}px;width:${F.head * 0.84 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl}px/1.05 'IBM Plex Serif',Georgia,serif;color:${CORAL};white-space:nowrap">Data pro budoucí premiérku</div>
    </div>
    <div style="position:relative;z-index:2;flex:none;margin-top:${F.head * 0.1}px;align-self:flex-end;font:600 ${F.kick}px 'IBM Plex Sans';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap"><span style="color:${CORAL};border-bottom:3px solid ${CORAL};padding-bottom:5px">${d.rubrika || 'Analýza'}</span><span style="margin-left:${F.kick * 1.4}px">02 Zdravotnictví</span></div>
    <div style="margin-top:${F.head * 0.1}px;font:700 ${F.t * tz}px/${tl} 'IBM Plex Serif',Georgia,serif;flex:none;position:relative;z-index:2;text-wrap:balance;${d.motiv === 'evropa' ? 'text-shadow:0 0 22px #101432,0 0 8px #101432;' : ''}">${zvyrazni(typo(d.titulek), d.zvyraz, d.zbarva)}</div>
    <div id="sub" style="margin-top:${F.t * 0.35}px;font:500 ${F.sub * (d.podZ || 1)}px/1.3 'IBM Plex Sans';color:#e2e5fb;max-width:${(W - 2 * m) * (d.motiv === 'evropa' ? 0.6 : 0.92)}px;flex:none;position:relative;z-index:2;${d.motiv === 'evropa' ? 'text-shadow:0 0 14px #101432,0 0 6px #101432;' : ''}">${typo(d.pod)}</div>
    ${d.zdroj ? `<div style="position:absolute;right:${m}px;bottom:${F.bot}px;z-index:3;font:500 ${F.dt * 0.62}px 'IBM Plex Sans';color:#e2e5fb;opacity:.8">Zdroj: ${d.zdroj}</div>` : ''}
    ${d.motiv === 'evropa' ? `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H * 0.5}px;${og ? '-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);' : ''}z-index:1;background:linear-gradient(180deg,#101432e6 0%,#101432b3 55%,#10143200 100%);pointer-events:none"></div><div style="position:absolute;left:0;bottom:0;width:${W}px;height:${H * 0.14}px;${og ? '-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);' : ''}z-index:1;background:linear-gradient(0deg,#101432e6 0%,#10143200 100%);pointer-events:none"></div>` : ''}
    <div id="motiv" style="position:absolute;left:${rx}px;top:${ry}px;width:${rw}px;height:${rh}px;z-index:${d.motiv === 'evropa' ? 0 : 1}"></div>
    <div style="position:absolute;left:${m}px;bottom:${F.bot}px;z-index:3;display:flex;align-items:center;gap:12px;font:700 ${F.dt}px 'IBM Plex Serif',Georgia,serif;color:#fff"><span style="width:${F.dt * 1.4}px;height:${F.dt * 1.4}px;display:block">${donut}</span>DataTimes.cz</div>
  </div>`;
}

(async () => {
  const [, , which = 'all', ...fm] = process.argv;
  const ids = which === 'all' ? Object.keys(DEF) : [which];
  const formats = fm.length ? fm : ['homepage', 'square', 'og', 'instagram', 'story'];
  const b = await chromium.launch({ channel: 'msedge' });
  for (const id of ids) {
    const d = DEF[id];
    if (!d) throw new Error('Neznámé id ' + id);
    const dir = path.join(OUTROOT, id);
    fs.mkdirSync(dir, { recursive: true });
    for (const fmt of formats) {
      const og = fmt === 'og';
      const F = FM[og ? 'square' : fmt];
      const W = og ? 1200 : F.W, H = og ? 630 : F.H;
      const inner = coverHtml(F, d, fmt, og);
      const wrap = og
        ? `<div style="position:relative;width:1200px;height:630px;overflow:hidden;${BG(d.glow)}"><div style="position:absolute;left:285px;top:0;width:630px;height:630px;overflow:hidden"><div style="transform:scale(${630 / 1080});transform-origin:0 0">${inner}</div></div></div>`
        : inner;
      const html = `<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,700;1,400&family=IBM+Plex+Sans:wght@500;600;700&display=swap" rel="stylesheet"><style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}</style></head><body>${wrap}</body></html>`;
      const pg = await b.newPage({ viewport: { width: W, height: H } });
      await pg.setContent(html, { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      const box = await pg.evaluate(() => {
        const m = document.querySelector('#motiv'), sub = document.querySelector('#sub');
        const bottom = sub.offsetTop + sub.offsetHeight + 18, top0 = m.offsetTop, end = top0 + m.offsetHeight;
        if (!document.querySelector('#cv').dataset.fix && bottom > top0) { m.style.top = bottom + 'px'; m.style.height = Math.max(200, end - bottom) + 'px'; }
        return [m.offsetWidth, m.offsetHeight];
      });
      const html2 = MOTIVY[d.motiv](Math.floor(box[0]), Math.floor(box[1]), d.spec);
      await pg.evaluate((h) => { document.querySelector('#motiv').innerHTML = h; }, html2);
      await pg.waitForTimeout(250);
      const file = path.join(dir, og ? 'cover-og.jpg' : fmt === 'homepage' ? 'cover-homepage.png' : fmt === 'square' ? 'cover-square.png' : fmt === 'instagram' ? 'cover-instagram.png' : 'cover-story.png');
      for (let t = 0; ; t++) { try { const buf = await pg.screenshot(file.endsWith('.jpg') ? { type: 'jpeg', quality: 88 } : {}); fs.writeFileSync(file, buf); break; } catch (e) { if (t >= 5) throw e; await new Promise((r) => setTimeout(r, 1500)); } }
      await pg.close();
      console.log(path.relative(REPO, file), `${W}×${H}`, `${Math.round(fs.statSync(file).size / 1024)} kB`);
    }
  }
  await b.close();
})();
