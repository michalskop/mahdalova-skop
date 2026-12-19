// Covery kapitoly 4 Regionální propasti (6. 12. 2026) – každý článek vlastní motiv na tečkové mapě ČR (okresy), vlastní barevné pozadí.
//   motiv „mapa“: tečková mapa z volby-cr-2026-10-10-senat-komunalni-2026-predikce/senat-mapa.json, tečky přiřazené okresům
//   (mapa-okresy.json, počítá scratchpad/mapa_okresy.py: LAU1 okresy ČÚZK RÚIAN + data Exekutorské komory a voleb 2025 po okresech)
//   motiv „tecky100“: dvě mřížky 10×10 (podíl ze sta), motiv „sloupce“: sloupce z koleček (poměr nejbohatšího a nejchudšího regionu)
//   hlavička: logo speciálu + „Data pro budoucí premiérku“, štítek, titulek, podtitulek, motiv, logo DataTimes.cz
// node covery-04.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '04-regionalni-propasti');
const MP = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa-okresy.json'), 'utf8'));

const EU = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa-evropa.json'), 'utf8'));
const nuts2 = (kod) => ({ CZ010: 'CZ01', CZ020: 'CZ02', CZ031: 'CZ03', CZ032: 'CZ03', CZ041: 'CZ04', CZ042: 'CZ04', CZ051: 'CZ05', CZ052: 'CZ05', CZ053: 'CZ05', CZ063: 'CZ06', CZ064: 'CZ06', CZ071: 'CZ07', CZ072: 'CZ07', CZ080: 'CZ08' })[kod.slice(0, 5)];
const NAVY = '#101432', TEAL = '#1a9fbd', TEALS = '#5fcce6', BILA = '#f8f6f0', ZLU = '#ffcf02', ORA = '#f76800', RED = '#de1743', CORAL = '#ff6b57', DIM = '#3a3e75', SED = '#4c4f8e';
const uri = (f, m) => `data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('#ffcf02', '@a').replace('#f76800', '@b').replace('#101432', '@c')
  .replace('@a', '#101432').replace('@b', '#0c5a70').replace('@c', '#c4ecf6')
  .replace('fill="#de1743"', `fill="${TEAL}"`)
  .replace('viewBox="-8 -8 716 716"', 'viewBox="-4 -4 548 701"')
  .replace('<svg ', '<svg style="height:100%;width:100%;transform:scaleX(-1)" ');

const typo = (s) => s
  .replace(/(^|[\s>])([vkszouaiVKSZOUAI]) /g, '$1$2&nbsp;')
  .replace(/([A-Za-zÁ-ž]) (\d)/g, '$1&nbsp;$2')
  .replace(/(\d)–(\d)/g, '$1⁠–⁠$2')
  .replace(/(\d) (%|žen|dětí|let|mil\.|tis\.|tisíc|milionů|milionu|obcí|žáků)/g, '$1&nbsp;$2');

// ---------- formáty: m = okraj, rect = plocha motivu [x, y, w, h] ----------
const FM = {
  homepage: { W: 1500, H: 1200, m: 180, top: 70, bot: 80, head: 110, hl: 42, kick: 21, t: 80, sub: 33, dt: 46, rect: [230, 530, 1270, 610], rectE: [430, 330, 1070, 790], leg: 27 },
  square: { W: 1080, H: 1080, m: 70, top: 48, bot: 56, head: 90, hl: 34, kick: 19, t: 62, sub: 27, dt: 38, rect: [90, 400, 990, 590], rectE: [420, 330, 660, 700], leg: 22 },
  instagram: { W: 1080, H: 1350, m: 70, top: 90, bot: 100, head: 100, hl: 36, kick: 20, t: 70, sub: 30, dt: 40, rect: [40, 540, 1040, 640], rectE: [380, 480, 700, 830], leg: 24 },
  story: { W: 1080, H: 1920, m: 80, top: 260, bot: 340, head: 115, hl: 40, kick: 22, t: 84, sub: 36, dt: 44, rect: [0, 700, 1080, 800], rectE: [260, 640, 820, 1160], leg: 26 },
};

// ---------- tečková mapa ----------
const halo = (fs_) => `stroke="${NAVY}" stroke-width="${(fs_ * 0.3).toFixed(1)}" paint-order="stroke" stroke-linejoin="round"`;
const T = (x, y, t, anchor, fill, fs_, weight = 700) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="${weight}" font-size="${fs_.toFixed(1)}" fill="${fill}" ${halo(fs_)}>${t}</text>`;
const KRAJ = { praha: 'CZ010', stc: 'CZ020', jhc: 'CZ031', plk: 'CZ032', kvk: 'CZ041', ulk: 'CZ042', lbk: 'CZ051', hkk: 'CZ052', pak: 'CZ053', vys: 'CZ063', jhm: 'CZ064', olk: 'CZ071', zlk: 'CZ072', msk: 'CZ080' };
const jeKraj = (...ks) => (kod) => ks.some((k) => kod.startsWith(KRAJ[k]));
const BODY = { praha: [14.43, 50.08], karvina: [18.52, 49.86], litvinov: [13.62, 50.6], obrnice: [13.7, 50.52], usti: [14.04, 50.66], plzen: [13.38, 49.75], zdar: [15.94, 49.56], ostrava: [18.27, 49.82], most: [13.64, 50.5], brno: [16.6, 49.2], kv: [12.9, 50.23], chomutov: [13.4, 50.46] };
const [LON0, LON1, LAT0, LAT1] = [Math.min(...MP.dots.map((d) => d[0])), Math.max(...MP.dots.map((d) => d[0])), Math.min(...MP.dots.map((d) => d[1])), Math.max(...MP.dots.map((d) => d[1]))];
const KX = Math.cos((49.8 * Math.PI) / 180);

function mapa(w, h, s) {
  const sc = Math.min((w * 0.98) / ((LON1 - LON0) * KX), (h * 0.98) / (LAT1 - LAT0));
  const mw = (LON1 - LON0) * KX * sc, ox = w - mw, oy = (h - (LAT1 - LAT0) * sc) / 2;
  const P = (lo, la) => [ox + (lo - LON0) * KX * sc, oy + (LAT1 - la) * sc];
  const f = Math.max(22, Math.min(46, w * 0.043)), r = Math.max(2.3, sc * 0.0185);
  let dim = '', hi = '';
  for (const [lo, la, kod] of MP.dots) {
    const c = s.barva(kod, MP.okresy[kod]);
    const [x, y] = P(lo, la);
    if (!c) dim += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${DIM}"/>`;
    else hi += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 1.18).toFixed(1)}" fill="${Array.isArray(c) ? c[0] : c}"${Array.isArray(c) ? ` fill-opacity="${c[1]}"` : ''}/>`;
  }
  let sipky = '';
  if (s.sipky) {
    const { cil, pocet, R, barva } = s.sipky, [cx, cy] = P(...cil), Rp = R * sc;
    for (let i = 0; i < pocet; i++) {
      const a = (i / pocet) * Math.PI * 2 + 0.2, ux = Math.cos(a), uy = Math.sin(a);
      const x1 = cx + ux * Rp, y1 = cy + uy * Rp, x2 = cx + ux * Rp * 0.28, y2 = cy + uy * Rp * 0.28, hl = Rp * 0.14, nx = -uy, ny = ux;
      sipky += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x2 + ux * hl * 0.6).toFixed(1)}" y2="${(y2 + uy * hl * 0.6).toFixed(1)}" stroke="${barva}" stroke-width="${(r * 1.1).toFixed(1)}" stroke-linecap="round" stroke-opacity=".85"/>`
        + `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(x2 + ux * hl + nx * hl * 0.55).toFixed(1)},${(y2 + uy * hl + ny * hl * 0.55).toFixed(1)} ${(x2 + ux * hl - nx * hl * 0.55).toFixed(1)},${(y2 + uy * hl - ny * hl * 0.55).toFixed(1)}" fill="${barva}"/>`;
    }
  }
  let bub = '';
  for (const b of s.body || []) { const [x, y] = P(...b.at); bub += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * b.k).toFixed(1)}" fill="${b.barva}" fill-opacity="${b.op ?? 0.95}" stroke="${NAVY}" stroke-width="${(r * 0.7).toFixed(1)}"/>`; }
  let lab = '';
  for (const l of s.popisky || []) {
    const [x, y] = P(...l.at), fs_ = f * (l.s ?? 1);
    if (l.cara) lab += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + l.dx).toFixed(1)}" y2="${(y + l.dy - fs_ * 0.3).toFixed(1)}" stroke="${l.c}" stroke-width="${(f * 0.07).toFixed(1)}" stroke-opacity=".8"/>`;
    let tx = x + l.dx; const tw = l.t.length * fs_ * 0.58;
    if ((l.a || 'start') === 'end') tx = Math.max(tx, tw + 26); else tx = Math.min(tx, w - tw - 26);
    lab += T(tx, y + l.dy + (l.ln ? fs_ * 1.15 : 0), l.t, l.a || 'start', l.c, fs_, l.w || 700);
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${dim}${hi}${sipky}${bub}${lab}</svg>`;
}

// dvě mřížky 10×10: s.mrizky = [{ nazev, kolik, text, barva }]
function tecky100(w, h, s) {
  const f = Math.max(22, Math.min(46, w * 0.043)), n = s.mrizky.length, gap = f * 1.6, capH = f * 5.0;
  const side = Math.min((w - gap * (n - 1)) / n, h - capH), step = side / 10, r = step * 0.37, x0 = (w - (side * n + gap * (n - 1))) / 2;
  let out = '';
  s.mrizky.forEach((m, k) => {
    const gx = x0 + k * (side + gap), gy = capH;
    for (let i = 0; i < 100; i++) { const row = Math.floor(i / 10), col = i % 10, idx = (9 - row) * 10 + col; out += `<circle cx="${(gx + (col + 0.5) * step).toFixed(1)}" cy="${(gy + (row + 0.5) * step).toFixed(1)}" r="${r.toFixed(1)}" fill="${idx < m.kolik ? m.barva : DIM}"/>`; }
    out += T(gx, f * 2.1, m.text, 'start', m.barva, f * 2.4) + T(gx, f * 3.5, m.nazev, 'start', BILA, f * 1.0, 700) + T(gx, f * 4.5, m.popis, 'start', BILA, f * 0.8, 500);
  });
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${out}</svg>`;
}

// sloupce z koleček: s.sloupce = [{ nazev, hodnota, text, barva }]
function sloupce(w, h, s) {
  const f = Math.max(22, Math.min(46, w * 0.043)), n = s.sloupce.length, maxV = Math.ceil(Math.max(...s.sloupce.map((c) => c.hodnota)));
  const capT = f * 2.4, capB = f * 3.4, d = Math.min((h - capT - capB) / maxV, (w / n) * 0.5), colW = w / n;
  let out = '', id = 0;
  s.sloupce.forEach((c, k) => {
    const cx = colW * (k + 0.5), base = h - capB;
    for (let i = 0; i < Math.ceil(c.hodnota); i++) {
      const frac = Math.min(1, c.hodnota - i), cy = base - (i + 0.5) * d, rr = d * 0.47, col = i === 0 ? SED : c.barva;
      if (frac >= 0.999) out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${col}"/>`;
      else { id++; out += `<clipPath id="cp${id}"><rect x="${(cx - rr).toFixed(1)}" y="${(cy + rr - 2 * rr * frac).toFixed(1)}" width="${(2 * rr).toFixed(1)}" height="${(2 * rr * frac).toFixed(1)}"/></clipPath><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${DIM}"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${col}" clip-path="url(#cp${id})"/>`; }
    }
    out += T(cx, f * 1.7, c.text, 'middle', c.barva, f * 1.35) + T(cx, h - f * 1.9, c.nazev, 'middle', BILA, f * 1.15, 700);
  });
  out += `<text x="${w / 2}" y="${h - f * 0.4}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.8}" fill="${BILA}" fill-opacity=".85">${s.jednotka}</text>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${out}</svg>`;
}
// tečková mapa Evropy (regiony NUTS 2, hodnoty Eurostat nama_10r_2gdp 2024, GISCO NUTS 2021): s.barva(kódRegionu, hodnota) → barva zvýraznění
function evropa(w, h, s) {
  const D = EU.dots.filter((d) => d[1] <= 4150 && d[0] >= 2650), xs = D.map((d) => d[0]), ys = D.map((d) => d[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const sc = Math.min((w * 0.98) / (x1 - x0), (h * 0.98) / (y1 - y0)), ox = w - (x1 - x0) * sc, oy = (h - (y1 - y0) * sc) / 2;
  const P = (x, y) => [ox + (x - x0) * sc, oy + (y1 - y) * sc];
  const r = 33 * sc * 0.42, f = Math.max(22, Math.min(40, w * 0.05));
  const base = (v) => (v == null ? '#262a52' : v < 60 ? '#343870' : v < 90 ? '#424888' : v < 120 ? '#4f579c' : '#6069b0');
  const cent = {};
  let dim = '', hi = '';
  for (const [x, y, k] of D) {
    const v = EU.hdp[k], c = s.barva(k, v), [px, py] = P(x, y);
    (cent[k] = cent[k] || []).push([px, py]);
    if (c) hi += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 1.12).toFixed(1)}" fill="${c}"/>`;
    else dim += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}" fill="${base(v)}"/>`;
  }
  let lab = '';
  for (const l of s.popisky || []) {
    const pts = l.nuts.flatMap((k) => cent[k] || []), cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length, fs_ = f * (l.s ?? 1);
    if (l.cara) lab += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + l.dx).toFixed(1)}" y2="${(cy + l.dy - fs_ * 0.3).toFixed(1)}" stroke="${l.c}" stroke-width="${(f * 0.07).toFixed(1)}" stroke-opacity=".8"/>`;
    let tx = cx + l.dx; const tw = l.t.length * fs_ * 0.58;
    if ((l.a || 'start') === 'end') tx = Math.max(tx, tw + 26); else if ((l.a || 'start') === 'start') tx = Math.min(tx, w - tw - 26);
    lab += T(tx, cy + l.dy, l.t, l.a || 'start', l.c, fs_, l.w || 700);
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${dim}${hi}${lab}</svg>`;
}
const MOTIVY = { mapa, tecky100, sloupce, evropa };

// ---------- zadání coverů ----------
const dorov = (xs, cols) => (v) => cols[xs.filter((t) => v >= t).length];
const exBarva = dorov([4, 6, 8, 11], ['#3a3d86', '#7b3f98', '#c23c7d', ORA, ZLU]);
const abBarva = dorov([42, 46, 50, 55], ['#34407a', '#4d4a9a', '#8a4aa0', RED, '#ff7a8a']);
const DEF = {
  '01-regiony': { glow: ['#0a5a78', '#4a1230'], motiv: 'mapa', titulek: 'Na severozápadě se na jednoho<br>člověka za rok vyrobí jen 61 %<br>toho, co v Evropě v průměru', pod: 'Počítá se všechno zboží a služby. V Praze je to skoro dvojnásobek průměru',
    spec: { barva: (k) => (jeKraj('praha')(k) ? ZLU : jeKraj('kvk', 'ulk')(k) ? TEALS : null),
      popisky: [{ at: [12.15, 50.5], dx: -20, dy: 40, t: '61 %', a: 'end', c: TEALS, s: 2.4 }, { at: BODY.praha, dx: 60, dy: -60, t: '192 %', c: ZLU, s: 2.4, cara: true }] } },
  '02-exekuce-mapa': { glow: ['#6a2a00', '#3a0c3a'], motiv: 'mapa', titulek: 'Na severozápadě a Ostravsku<br>mají exekuci několikanásobně<br>víc lidí než na Vysočině', pod: 'Drobný dluh tam může vyrůst na desítky tisíc korun',
    spec: { barva: (k, o) => exBarva(o.ex) } },
  '03-energeticka-chudoba': { glow: ['#6a4a00', '#08394a'], motiv: 'mapa', titulek: 'Asi osmina českých<br>domácností je kvůli<br>cenám energií v tísni', pod: 'Nejvíc jich je v Ústeckém kraji, nejméně v Plzeňském',
    spec: { barva: (k) => (jeKraj('ulk')(k) ? ORA : jeKraj('plk')(k) ? TEALS : null),
      popisky: [{ at: BODY.usti, dx: -40, dy: 25, t: 'nejvíc', a: 'end', c: ORA, s: 1.0 }, { at: BODY.plzen, dx: -45, dy: 25, t: 'nejméně', a: 'end', c: TEALS, s: 1.0 }, { at: [16.4, 50.0], dx: 0, dy: 0, t: 'domácnosti zasažené', a: 'middle', c: BILA, s: 0.85 }, { at: [16.4, 50.0], dx: 0, dy: 1, t: 'energetickou chudobou', a: 'middle', c: BILA, s: 0.85, ln: 1 }] } },
  '06-slovinsko-konvergence': { rubrika: 'Komparace', glow: ['#3a1f7a', '#0a5a62'], motiv: 'evropa', titulek: 'Česko má jednu propast:<br>mezi Prahou a zbytkem země', pod: 'Ostatní regiony jsou si blíž než ve většině zemí EU',
    spec: { barva: (k) => (k === 'CZ01' ? ZLU : k === 'CZ04' ? CORAL : k.startsWith('CZ') ? TEALS : null), popisky: [{ nuts: ['CZ01', 'CZ02', 'CZ03', 'CZ04', 'CZ05', 'CZ06', 'CZ07', 'CZ08'], dx: 0, dy: -45, t: 'Česko', a: 'middle', c: TEALS, s: 1.3 }] } },
  '07-chudoba-a-vylouceni': { glow: ['#6a1030', '#12284f'], motiv: 'mapa', titulek: 'Lidé se potýkají s různými<br>formami chudoby, zvlášť na<br>severozápadě Čech a na Ostravsku', pod: 'Od sociálního vyloučení přes dluhy po bytovou nouzi',
    spec: { barva: (k, o) => (jeKraj('ulk')(k) ? ORA : jeKraj('kvk', 'msk')(k) ? '#ff9a4a' : dorov([6, 8], ['#34377a', '#5a3f90', '#8a3f98'])(o.ex)) } },
  '08-sluzby-na-dosah': { glow: ['#0a5a5a', '#3a1540'], motiv: 'mapa', tz: 0.9, titulek: 'Děti v Ústeckém kraji mají<br>4× menší šanci na psychologa<br>ve škole než děti v Praze', pod: 'Podobně špatně je na tom Liberecký a Plzeňský kraj',
    spec: { barva: (k) => (jeKraj('ulk')(k) ? CORAL : jeKraj('lbk', 'plk')(k) ? '#ff9a8a' : jeKraj('praha', 'jhm', 'olk')(k) ? TEALS : null), body: [{ at: BODY.praha, k: 2.2, barva: TEALS }],
      popisky: [{ at: BODY.usti, dx: -50, dy: 40, t: '4 312', a: 'end', c: CORAL, s: 2.3 }, { at: BODY.praha, dx: 60, dy: -75, t: '929', c: TEALS, s: 2.3, cara: true }] } },
  '09-penize-pro-regiony': { glow: ['#5a4a00', '#1a1a76'], motiv: 'mapa', titulek: 'Do chudších regionů se dostalo<br>méně státních investic a stát<br>nemá jak zjistit, jestli pomáhají', pod: 'U většiny programů si předem nestanovil cíl, který by šlo změřit',
    spec: { barva: (k) => (jeKraj('ulk', 'msk')(k) ? CORAL : jeKraj('kvk')(k) ? '#ff9a8a' : jeKraj('vys')(k) ? TEALS : null) } },
  '10-overili-exekuce-volby': { rubrika: 'Ověřeno', glow: ['#6a1030', '#1a1a76'], motiv: 'mapa', titulek: 'Kde je víc lidí v exekuci,<br>tam dostaly ANO a SPD<br>víc hlasů', pod: 'Nespokojenost s vládou se může odrážet hlavně tam, kde lidé řeší chudobu a exekuce',
    spec: { barva: (k, o) => abBarva(o.abs) } },
  'explainer-regionalni-mezera': { rubrika: 'Explainer', glow: ['#14602e', '#4a3a00'], motiv: 'mapa', tz: 0.88, titulek: 'Praha vypadá dvakrát bohatší,<br>ale Pražané mají v peněžence<br>jen o třetinu víc než průměrný Čech', pod: 'Práce 220 tisíc dojíždějících se počítá Praze, peníze z ní zůstávají u nich doma',
    spec: { barva: (k) => (jeKraj('praha')(k) ? ZLU : null), body: [{ at: BODY.praha, k: 2.6, barva: ZLU }], sipky: { cil: BODY.praha, pocet: 18, R: 0.95, barva: TEALS } } },
  'svet-italie-nemecko': { rubrika: 'Svět', glow: ['#3a1f7a', '#6a1030'], motiv: 'evropa', titulek: 'Peníze samy chudým regionům<br>nestačí. Potřebují i práci,<br>která tam udrží mladé', podZ: 1.25, pod: 'Ukazuje to východní Německo a jih Itálie, kam šly miliardy',
    spec: { barva: (k) => (['DE3', 'DE4', 'DE8', 'DED', 'DEE', 'DEG'].some((p) => k.startsWith(p)) ? TEALS : k.startsWith('ITF') || k.startsWith('ITG') ? ZLU : k === 'CZ04' ? CORAL : null),
      popisky: [{ nuts: ['DED2', 'DE40', 'DEE0'], dx: -25, dy: -30, t: 'východ Německa', a: 'end', c: TEALS, s: 1.0 }, { nuts: ['ITF3', 'ITF4', 'ITG1'], dx: 30, dy: 70, t: 'jih Itálie', c: ZLU, s: 1.0 }, { nuts: ['CZ04'], dx: -25, dy: 65, t: 'severozápad Česka', a: 'end', c: CORAL, s: 1.0, cara: true }] } },
  'one-pager': { rubrika: 'Přehled', glow: ['#4a1230', '#0a5a78'], motiv: 'mapa', titulek: 'Česko je v průměru<br>rovnostářské, jednotlivé<br>regiony se ale obrovsky liší', pod: 'Za rok se v Praze na obyvatele vyrobí třikrát víc než na severozápadě',
    spec: { barva: (k) => { const v = EU.hdp[nuts2(k)]; return v >= 150 ? ZLU : v >= 80 ? '#7fdcf0' : v >= 72 ? '#4cb8d6' : v >= 65 ? '#2f8fb8' : CORAL; } } },
};

// ---------- sestavení stránky ----------
const BG = (g) => `background:radial-gradient(ellipse 85% 70% at 0% 0%,${g[0]}d9 0%,${g[0]}00 62%),radial-gradient(ellipse 80% 65% at 100% 100%,${g[1]}d9 0%,${g[1]}00 70%),${NAVY}`;

function coverHtml(F, d, fmt, og) {
  const { W, H, m } = F;
  const dlouhy = d.titulek.replace(/<br>/g, ' ').length > 50, tz = (dlouhy ? 0.92 : 1) * (d.tz || 1), tl = dlouhy ? 1.17 : 1.1;
  const [rx, ry, rw, rh] = d.motiv === 'evropa' ? F.rectE : F.rect;
  return `<div id="cv" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${og ? '' : BG(d.glow)};font-family:'IBM Plex Sans',Arial,sans-serif;color:#fff;display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.84}px">
      <div style="height:${F.head * 0.84}px;width:${F.head * 0.84 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl}px/1.05 'IBM Plex Serif',Georgia,serif;color:${TEALS};white-space:nowrap">Data pro budoucí premiérku</div>
    </div>
    <div style="flex:none;margin-top:${F.head * 0.1}px;align-self:flex-end;font:600 ${F.kick}px 'IBM Plex Sans';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap"><span style="color:${TEALS};border-bottom:3px solid ${TEALS};padding-bottom:5px">${d.rubrika || 'Analýza'}</span><span style="margin-left:${F.kick * 1.4}px">04 Regiony</span></div>
    <div style="margin-top:${F.head * 0.1}px;font:700 ${F.t * tz}px/${tl} 'IBM Plex Serif',Georgia,serif;flex:none;position:relative;z-index:2">${typo(F.W < 1100 && F.H > 1300 ? d.titulek.replace(/<br>/g, ' ') : d.titulek)}</div>
    <div id="sub" style="margin-top:${F.t * 0.35}px;font:500 ${F.sub * (d.podZ || 1)}px/1.3 'IBM Plex Sans';color:#d9f2f9;max-width:${(W - 2 * m) * 0.92}px;flex:none;position:relative;z-index:2">${typo(d.pod)}</div>
    <div id="motiv" style="position:absolute;left:${rx}px;top:${ry}px;width:${rw}px;height:${rh}px;z-index:1"></div>
    <div style="position:absolute;left:${m}px;bottom:${F.bot + F.dt * 1.7}px;z-index:3;font:500 ${F.leg}px/1.35 'IBM Plex Sans';color:#f8f6f0;max-width:${W * 0.4}px">${(d.spec.legenda || []).map(([c, t]) => `<div style="display:flex;gap:${F.leg * 0.4}px;align-items:flex-start;margin-top:${F.leg * 0.15}px"><span style="flex:none;width:${F.leg * 0.62}px;height:${F.leg * 0.62}px;border-radius:50%;background:${c};margin-top:${F.leg * 0.3}px"></span><span>${t}</span></div>`).join('')}</div>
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
        const m = document.querySelector('#motiv'), sub = document.querySelector('#sub'), cv = document.querySelector('#cv');
        const bottom = sub.offsetTop + sub.offsetHeight + 18, top0 = m.offsetTop, end = top0 + m.offsetHeight;
        if (bottom > top0) { m.style.top = bottom + 'px'; m.style.height = Math.max(200, end - bottom) + 'px'; }
        return [m.offsetWidth, m.offsetHeight];
      });
      const html2 = MOTIVY[d.motiv](Math.floor(box[0]), Math.floor(box[1]), d.spec);
      await pg.evaluate((h) => { document.querySelector('#motiv').innerHTML = h; }, html2);
      await pg.waitForTimeout(250);
      const file = path.join(dir, og ? 'cover-og.jpg' : fmt === 'homepage' ? 'cover-homepage.png' : fmt === 'square' ? 'cover-square.png' : fmt === 'instagram' ? 'cover-instagram.png' : 'cover-story.png');
      await pg.screenshot(file.endsWith('.jpg') ? { path: file, type: 'jpeg', quality: 88 } : { path: file });
      await pg.close();
      console.log(path.relative(REPO, file), `${W}×${H}`, `${Math.round(fs.statSync(file).size / 1024)} kB`);
    }
  }
  await b.close();
})();
