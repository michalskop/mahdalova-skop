// Covery kapitoly 3 Nedostupnost bydlení (8. 12. 2026) – podle pravidel z COVERY-PRAVIDLA-A-PONAUCENI.md:
//   žádné karty a pruhy, každý článek vlastní motiv a vlastní barevný přechod pozadí, jedno sdělení, lidské titulky, žádné desetinné číslo,
//   žádná legenda, žádný popisek „Česko“ (obrys zná každý), popisky se nepřekrývají a nevyjdou z plátna.
//   motivy: rady (řady teček), tecky100 (mřížky 10×10), sloupce (sloupce teček, i s „duchem“), mapa (tečková mapa ČR), evropa (tečková mapa Evropy po zemích)
// node covery-03.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '03-nedostupnost-bydleni');
const MP = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa-okresy.json'), 'utf8'));
const EU = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa-evropa.json'), 'utf8'));

const NAVY = '#101432', CORAL = '#ff6b57', CORS = '#ff8a7c', TEALS = '#5fcce6', BILA = '#f8f6f0', ZLU = '#ffcf02', ORA = '#f76800', DIM = '#3a3e75', SED = '#4c4f8e';
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('#ffcf02', '@a').replace('#f76800', '@b').replace('#101432', '@c')
  .replace('@a', '#101432').replace('@b', '#a8281c').replace('@c', '#ffa397')
  .replace('fill="#de1743"', `fill="${CORAL}"`)
  .replace('viewBox="-8 -8 716 716"', 'viewBox="-4 -4 548 701"')
  .replace('<svg ', '<svg style="height:100%;width:100%;transform:scaleX(-1)" ');

const zvyrazni = (t, w, c) => (w && t.includes(w) ? t.replace(w, `<span style="background:${c || ZLU};color:#101432;padding:0 .2em;border-radius:.14em;text-shadow:none;-webkit-box-decoration-break:clone;box-decoration-break:clone">${w}</span>`) : t);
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

// ---------- řady teček: s.rady = [{ nazev, hodnota, text, barva }] (jedna tečka = jedna jednotka) ----------
function rady(w, h, s) {
  const f = fOf(w), n = s.rady.length, maxV = Math.max(...s.rady.map((r) => r.hodnota));
  const L = f * 6.2, R = f * 0.8 + Math.max(...s.rady.map((r) => r.text.length)) * f * 0.95, d = Math.min((w - L - R) / maxV, (h - f * 2.6) / n * 0.8), lane = (h - f * 2.2) / n;
  let out = '';
  s.rady.forEach((r, k) => {
    const cy = lane * (k + 0.5);
    for (let i = 0; i < r.hodnota; i++) out += r.duch ? `<circle cx="${(L + (i + 0.5) * d).toFixed(1)}" cy="${cy.toFixed(1)}" r="${(d * 0.4).toFixed(1)}" fill="none" stroke="${r.barva}" stroke-width="${(d * 0.1).toFixed(1)}" stroke-dasharray="${(d * 0.2).toFixed(1)} ${(d * 0.2).toFixed(1)}"/>` : `<circle cx="${(L + (i + 0.5) * d).toFixed(1)}" cy="${cy.toFixed(1)}" r="${(d * 0.42).toFixed(1)}" fill="${r.barva}"/>`;
    if (r.pozn) out += T(L - f * 0.7, cy + f * 1.4, r.pozn, 'end', BILA, f * 0.8, 500);
    out += T(L - f * 0.7, cy + f * 0.38 - (r.pozn ? f * 0.2 : 0), r.nazev, 'end', BILA, f * 1.1, 700) + T(L + r.hodnota * d + f * 0.5, cy + f * 0.55, r.text, 'start', r.barva, f * 1.7);
  });
  if (s.jednotka) out += `<text x="${L}" y="${h - f * 0.3}" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.8}" fill="${BILA}" fill-opacity=".85">${s.jednotka}</text>`;
  return svg(w, h, out);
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
const MOTIVY = { mapa, tecky100, rady, sloupce, evropa };

// ---------- zadání coverů ----------
// podíl chudších lidí, kterým bydlení spolkne přes 40 % příjmu, 2025 (Eurostat ilc_lvho07a, skupina pod 60 % mediánu příjmu; Zdrojová data\Bydleni)
const ZATIZENI = { BE: 31.3, BG: 27.0, CZ: 43.4, DK: 59.8, DE: 35.0, EE: 33.3, IE: 17.1, EL: 82.6, ES: 28.3, FR: 25.4, HR: 14.9, IT: 21.7, CY: 7.6, LV: 22.3, LT: 20.2, LU: 30.4, HU: 21.2, MT: 23.0, NL: 29.9, AT: 32.1, PL: 21.9, PT: 24.4, RO: 16.9, SI: 18.7, SK: 15.4, FI: 20.7, SE: 46.8, NO: 43.8 };
const rampaZ = (z) => { const v = ZATIZENI[z]; return v == null ? '#262a52' : v < 20 ? '#4d5aa8' : v < 30 ? '#7f59ae' : v < 40 ? '#b24f9c' : v < 50 ? '#e0486b' : '#ff7a4d'; };
const DEF = {
  '01-platy': { zvyraz: 'sedmnáct ročních mezd', zbarva: CORAL, zdroj: 'Deloitte Property Index 2026', glow: ['#7a2a14', '#14305a'], motiv: 'rady', titulek: 'Nový byt v Praze stojí sedmnáct ročních mezd, v Berlíně deset', pod: 'Z 49 evropských měst je hůř jen v albánské Vlorë. Počítá se průměrná hrubá mzda v každém městě',
    spec: { jednotka: 'jedna tečka je jedna roční mzda', rady: [{ nazev: 'Praha', hodnota: 17, text: '17', barva: CORAL }, { nazev: 'Berlín', hodnota: 10, text: '10', barva: TEALS }, { nazev: 'Varšava', hodnota: 9, text: '9', barva: TEALS }] } },
  '02-deficit': { zvyraz: 'šest bytů z deseti', zbarva: CORAL, zdroj: 'ČSÚ, IPR Praha', glow: ['#5a1a3a', '#0a4a5a'], motiv: 'tecky100', titulek: 'Praha dokončila jen šest bytů z deseti, které si naplánovala', pod: 'Kolik bytů chybí v celé zemi, nikdo přesně neví',
    spec: { mrizky: [{ text: '59', nazev: 'ze sta bytů, které město chce,', popis: 'se loni skutečně dokončilo', casti: [[59, CORAL]], barva: CORAL }] } },
  '03-rent': { zvyraz: 'Čtyřem z deseti', zbarva: '#f08cae', zdroj: 'Eurostat', glow: ['#3a1a6a', '#6a2a14'], motiv: 'evropa', titulek: 'Čtyřem z deseti chudších lidí v Česku bydlení spolkne víc než 40 % příjmu', pod: 'V EU necelým třem z deseti. Hůř jsou na tom jen Řecko, Dánsko a Švédsko',
    spec: { barva: (z) => (ZATIZENI[z] != null ? rampaZ(z) : null), obrys: ['CZ'], zaklad: () => '#262a52', popisky: [{ zeme: ['EL'], dx: 0, dy: 70, t: 'Řecko', a: 'middle', c: '#fff', s: 0.75, w: 600 }] } },
  '04-polsko-a-tokio': { zvyraz: 'nejvíc stavebních povolení', zbarva: CORAL, zdroj: 'Eurostat, Deloitte', rubrika: 'Komparace', glow: ['#0a4a6a', '#6a1a2a'], motiv: 'evropa', titulek: 'Polsko vydalo v EU nejvíc stavebních povolení, ceny nových bytů přesto vyskočily o pětinu', pod: 'Rychlé povolování samo ceny nesráží. Tokio staví víc než Praha a ceny bytů tam jsou dvojnásobné',
    spec: { zoom: ['PL', 'CZ'], zoomW: 0.8, zoomH: 0.4, zoomY: 0.67, barva: (z) => (z === 'PL' ? CORAL : z === 'CZ' ? '#7f59ae' : null), obrys: ['CZ'], popisky: [{ zeme: ['PL'], dx: 0, dy: -10, t: 'Polsko', a: 'middle', c: '#fff', s: 1.0 }] } },
  '05-overili-159-mezd': { zvyraz: 'nikde není', zbarva: ZLU, zdroj: 'Deloitte Property Index', rubrika: 'Ověřeno', glow: ['#5a2a6a', '#0a4a3a'], motiv: 'rady', titulek: 'Často citované číslo o cenách pražských bytů nikde není', pod: 'Správně je sedmnáct ročních mezd. Skoro šestnáct, jak se opakuje, Deloitte neuvádí',
    spec: { jednotka: 'jedna tečka je jedna roční mzda', rady: [{ nazev: 'loni', hodnota: 15, text: '15', barva: TEALS }, { nazev: 'v debatě', pozn: 'nikde není', hodnota: 16, text: 'skoro 16', barva: ZLU, duch: true }, { nazev: 'letos', hodnota: 17, text: '17', barva: CORAL }] } },
  '06-obecni-a-neziskove-bydleni': { zvyraz: 'víc prodalo', zbarva: CORAL, zdroj: 'IPR Praha, město Brno', glow: ['#14604a', '#5a1a2a'], motiv: 'mapa', titulek: 'Obecních bytů nepřibývá a Brno jich víc prodalo, než postavilo', pod: 'Ve Vídni drží obecní byty nájmy o třetinu níž, Česko nemá nic podobného',
    spec: { barva: () => null, body: [{ at: BODY.praha, k: 3.2, barva: CORAL }, { at: BODY.brno, k: 2.6, barva: CORAL }],
      popisky: [{ at: BODY.praha, dx: -55, dy: -35, t: 'Praha: fond neroste', a: 'end', c: CORS, s: 0.95, cara: true }, { at: BODY.brno, dx: -50, dy: 55, t: 'Brno: prodává víc, než staví', a: 'end', c: CORS, s: 0.95, cara: true }] } },
  '07-najmy-a-bytova-nouze': { zvyraz: 'sever Čech', zbarva: CORAL, zdroj: 'MPSV', glow: ['#6a2a1a', '#1a1a76'], motiv: 'mapa', titulek: 'Bytová nouze nejvíc doléhá na sever Čech a Ostravsko, ne na Prahu', pod: 'Asi 160 tisíc lidí žije na ulici, v azylovém domě, na ubytovně nebo o byt přichází',
    spec: { barva: (k) => (jeKraj('ulk', 'kvk', 'msk')(k) ? CORAL : null), body: [{ at: BODY.praha, k: 2.4, barva: ZLU }],
      popisky: [{ at: BODY.usti, dx: -75, dy: 62, t: 'nejvíc lidí v nouzi', a: 'end', c: CORS, s: 0.95 }, { at: BODY.praha, dx: 80, dy: 5, t: 'nejdražší nájmy', c: ZLU, s: 0.95, cara: true }] } },
  'one-pager': { zvyraz: 'drahé', zbarva: ZLU, zdroj: 'Deloitte, ČSÚ, MPSV', rubrika: 'Přehled', glow: ['#1a3a7a', '#6a2a14'], motiv: 'mapa', titulek: 'Bydlení v Praze je drahé, na severu a Ostravsku lidé bydlí v nouzi', pod: 'Praha navíc staví o dvě pětiny méně bytů, než sama plánuje',
    spec: { barva: (k) => (jeKraj('praha')(k) ? ZLU : jeKraj('ulk', 'kvk', 'msk')(k) ? CORAL : null), body: [{ at: BODY.praha, k: 2.4, barva: ZLU }],
      popisky: [{ at: BODY.praha, dx: 60, dy: -45, t: 'drahé a málo bytů', c: ZLU, s: 0.9, cara: true }, { at: BODY.usti, dx: -50, dy: 45, t: 'bytová nouze', a: 'end', c: CORS, s: 0.9 }] } },
  'svet-viden-socialni-bydleni': { zvyraz: 'pětkrát víc', zbarva: CORAL, zdroj: 'Statistik Austria, Wiener Wohnen', rubrika: 'Svět', glow: ['#6a1a3a', '#0a5a5a'], motiv: 'tecky100', titulek: 'Vídeň má na obyvatele pětkrát víc obecních bytů než Praha', pod: 'Nájem v nich je o třetinu nižší než v soukromých bytech',
    spec: { mrizky: [{ text: '11', nazev: 'obecních bytů', popis: 'na sto Vídeňanů', casti: [[11, CORAL]], barva: CORAL }, { text: '2', nazev: 'obecních bytů', popis: 'na sto Pražanů', casti: [[2, TEALS]], barva: TEALS }] } },
};

// ---------- sestavení stránky ----------
const BG = (g) => `background:radial-gradient(ellipse 85% 70% at 0% 0%,${g[0]}d9 0%,${g[0]}00 62%),radial-gradient(ellipse 80% 65% at 100% 100%,${g[1]}d9 0%,${g[1]}00 70%),${NAVY}`;

function coverHtml(F, d, fmt, og) {
  const { W, H, m } = F;
  const dlouhy = d.titulek.length > 50, tz = (dlouhy ? 0.92 : 1) * (d.tz || 1), tl = dlouhy ? 1.17 : 1.1;
  const rG = [m, F.rect[1], W - 2 * m, H - F.bot - F.dt * 1.4 - 30 - F.rect[1]];
  const rE = F.rectE, rEw = [rE[0], rE[1], rE[2] - rE[0], rE[3] - rE[1]];
  const [rx, ry, rw, rh] = d.motiv === 'evropa' ? rEw : ['tecky100', 'sloupce', 'rady'].includes(d.motiv) ? rG : F.rect;
  return `<div id="cv" ${d.motiv === 'evropa' ? 'data-fix="1"' : ''} style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${og ? '' : BG(d.glow)};font-family:'IBM Plex Sans',Arial,sans-serif;color:#fff;display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="position:relative;z-index:2;display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.84}px">
      <div style="height:${F.head * 0.84}px;width:${F.head * 0.84 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl}px/1.05 'IBM Plex Serif',Georgia,serif;color:${CORAL};white-space:nowrap">Data pro budoucí premiérku</div>
    </div>
    <div style="position:relative;z-index:2;flex:none;margin-top:${F.head * 0.1}px;align-self:flex-end;font:600 ${F.kick}px 'IBM Plex Sans';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap"><span style="color:${CORAL};border-bottom:3px solid ${CORAL};padding-bottom:5px">${d.rubrika || 'Analýza'}</span><span style="margin-left:${F.kick * 1.4}px">03 Bydlení</span></div>
    <div style="margin-top:${F.head * 0.1}px;font:700 ${F.t * tz}px/${tl} 'IBM Plex Serif',Georgia,serif;flex:none;position:relative;z-index:2;text-wrap:balance;${d.motiv === 'evropa' ? 'text-shadow:0 0 22px #101432,0 0 8px #101432;' : ''}">${zvyrazni(typo(d.titulek), typo(d.zvyraz || ''), d.zbarva)}</div>
    <div id="sub" style="margin-top:${F.t * 0.35}px;font:500 ${F.sub * (d.podZ || 1)}px/1.3 'IBM Plex Sans';color:#ffd9d3;max-width:${(W - 2 * m) * (d.motiv === 'evropa' ? 0.6 : 0.92)}px;flex:none;position:relative;z-index:2;${d.motiv === 'evropa' ? 'text-shadow:0 0 14px #101432,0 0 6px #101432;' : ''}">${typo(d.pod)}</div>
    ${d.motiv === 'evropa' ? `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H * 0.5}px;z-index:1;${og ? '-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);' : ''}background:linear-gradient(180deg,#101432e6 0%,#101432b3 55%,#10143200 100%)"></div><div style="position:absolute;left:0;bottom:0;width:${W}px;height:${H * 0.14}px;z-index:1;${og ? '-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);' : ''}background:linear-gradient(0deg,#101432e6 0%,#10143200 100%)"></div>` : ''}
    ${d.zdroj ? `<div style="position:absolute;right:${m}px;bottom:${F.bot}px;z-index:3;font:500 ${F.dt * 0.62}px 'IBM Plex Sans';color:#e2e5fb;opacity:.8">Zdroj: ${d.zdroj}</div>` : ''}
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
