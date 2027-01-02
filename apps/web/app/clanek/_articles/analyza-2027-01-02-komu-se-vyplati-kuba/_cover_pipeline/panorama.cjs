// Dvojice slidů 04 a 05 carouselu „mapa poodjede a odkryje popisku“: jeden obraz 1588 × 1350 přes dva slidy 1080 × 1350.
// PW_PATH=<repo>/node_modules/playwright node panorama.cjs → ../social/carousel-panorama/{01,02,nahled}.png, pak teprve carousel-generator.cjs
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.PW_PATH || 'playwright');
const { feature } = require('topojson-client');
const { ostrov, cenovka, BARVY } = require('./motiv.cjs');
const KUBA = require('./kuba.json');
const svet = require('../../analyza-2026-12-28-trump-a-jeho-agrese/svet.json'); // okolní pevnina, © EuroGeographics
const VEN = path.join(__dirname, '..', 'social', 'carousel-panorama');
const W = 1588, A = 1080, H = 1350, ZBYTEK = W - A;
const O = [50, 560, 1480]; // ostrov: x, y, šířka
const kx = Math.cos((21.5 * Math.PI) / 180), xs = KUBA.map((p) => p[0]), X0 = Math.min(...xs), X1 = Math.max(...xs), Y1 = Math.max(...KUBA.map((p) => p[1]));
const m = O[2] / (X1 - X0), P = (lo, la) => [O[0] + (lo * kx - X0) * m, O[1] + (Y1 - la) * m];
const POPISKA = 'V&nbsp;kubánském dole Moa je nikl a&nbsp;kobalt do baterií. Polovinu má kanadská firma Sherritt, o&nbsp;kterou stojí dárce Donalda Trumpa.';
(async () => {
  const { geoContains, geoBounds } = await import('d3-geo');
  const zeme = Object.values(svet.objects).flatMap((o) => { const f = feature(svet, o); return f.features ?? [f]; });
  const lo0 = (X0 - O[0] / m) / kx, lo1 = (X0 + (W - O[0]) / m) / kx, la1 = Y1 + O[1] / m, la0 = Y1 - (H - O[1]) / m;
  const blizko = zeme.filter((f) => { const [[a, b], [c, d]] = geoBounds(f); return a < lo1 && c > lo0 && b < la1 && d > la0; });
  const K = 0.125, pevnina = []; let j = 0;
  for (let la = 19.7 - 40 * K * 0.866; la < la1 + K; la += K * 0.866, j++) for (let x = -90; x < -60; x += K) {
    const lo = (x + (j % 2) * K / 2) / kx, [px, py] = P(lo, la);
    if (px < -5 || px > W + 5 || py > H + 5) continue;
    if (KUBA.some(([a, b]) => Math.hypot(a - lo * kx, b - la) < 0.3)) continue; // hrubší obrys Kuby nekreslit přes náš
    if (blizko.some((f) => geoContains(f, [lo, la]))) pevnina.push([px, py]);
  }
  const [mx, my] = P(-74.94, 20.62), [hx, hy] = P(-82.38, 23.13);
  const T = (x, y, t, vel, barva, zbytek = '') => `<text x="${x}" y="${y}" font-size="${vel}" fill="${barva}" ${zbytek}>${t}</text>`;
  const obraz = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" style="position:absolute;top:0" font-family="IBM Plex Sans">
    <rect width="${W}" height="${H}" fill="#272a59"/>${pevnina.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(m * 0.047).toFixed(1)}" fill="#6267a3"/>`).join('')}
    ${ostrov(O)}${cenovka(O, [560, 860, 440, 12], [-79.6, 22.3])}
    ${T(800, 120, 'Florida', 44, '#d2d8e9', 'font-weight="500"')}
    <circle cx="${hx}" cy="${hy}" r="13" fill="#f8f6f0"/>${T(hx, hy - 34, 'Havana', 44, '#f8f6f0', 'font-weight="700" text-anchor="middle"')}
    <circle cx="${mx}" cy="${my}" r="24" fill="${BARVY.cena}" stroke="#101432" stroke-width="6"/>${T(mx + 34, my - 52, 'důl Moa', 44, BARVY.cena, 'font-weight="700" text-anchor="middle"')}</svg>`;
  const hlava = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@500;700&display=swap" rel="stylesheet"><style>*{margin:0;box-sizing:border-box}body{background:#101432;position:relative;overflow:hidden;font-family:"IBM Plex Sans"}</style>`;
  const plocha = `<div id="pop" style="position:absolute;left:${W}px;top:0;width:${2 * A - W}px;height:${H}px;background:#101432;padding:0 50px 110px 56px;display:flex;align-items:flex-end;font-size:43px;line-height:1.4;font-weight:500;color:#f8f6f0"><div>${POPISKA}</div></div>`;
  fs.mkdirSync(VEN, { recursive: true });
  const b = await chromium.launch({ channel: 'msedge' }), s = await b.newPage({ viewport: { width: 2 * A, height: H } });
  await s.setContent(hlava + obraz + plocha, { waitUntil: 'networkidle' }); await s.evaluate(() => document.fonts.ready);
  console.log('písmo', await s.evaluate(() => document.fonts.check('500 43px "IBM Plex Sans"')), 'zemí', blizko.length, 'teček okolí', pevnina.length);
  await s.screenshot({ path: path.join(VEN, 'nahled.png') });
  for (const i of [0, 1]) await s.screenshot({ path: path.join(VEN, `0${i + 1}.png`), clip: { x: i * A, y: 0, width: A, height: H } });
  await b.close();
})();
