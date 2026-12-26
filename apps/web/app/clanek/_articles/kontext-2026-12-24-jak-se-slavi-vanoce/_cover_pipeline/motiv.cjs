// Motiv coveru: mapa Evropy podle toho, kdo nosí dárky (stejná data a barvy jako scrolly mapa,
// ../_data_pipeline/mapa/mapa.config.cjs), na tmavém pozadí coveru. Pro každý formát vlastní výřez a poloha.
// Spuštění: node motiv.cjs → motiv-<format>.svg; pak node tools/cover-generator.cjs cover.config.cjs
const fs = require('fs');
const path = require('path');
const MAPA = path.join(__dirname, '..', '_data_pipeline', 'mapa');
const CFG = require(path.join(MAPA, 'mapa.config.cjs'));
const root = path.resolve(__dirname, '../../../../../../..');

// kam se mapa vejde: [x0, y0, x1, y1] v pixelech formátu
const FORMATY = {
  // mapa co největší, okraje kontinentu se smějí oříznout; pin = výška špendlíku s andílkem
  homepage: { w: 1500, h: 1200, box: [600, 300, 1560, 1240], pismo: 1.2, pin: 300 },
  web: { w: 1500, h: 1200, box: [40, -90, 1460, 1290], pismo: 1.45, pin: 400 },
  og: { w: 1200, h: 630, box: [500, -140, 1260, 770], pismo: 0.9, pin: 230 },
  square: { w: 1080, h: 1080, box: [320, 300, 1170, 1060], pismo: 1.05, pin: 280 },
  instagram: { w: 1080, h: 1350, box: [190, 400, 1170, 1210], pismo: 1.1, pin: 320 },
  story: { w: 1080, h: 1920, box: [60, 640, 1200, 1520], pismo: 1.15, pin: 380 },
};
// české názvy = kategorie mapy v článku (mapa.config.cjs): Père Noël, Father Christmas aj. = Vánoční muž,
// Reyes Magos = Tři králové, Ded Moroz = Děda Mráz, Sinterklaas = Mikuláš, Joulupukki a skandinávští skřítci = Skřítci,
// islandští jólasveinar = trollí chasníci (troll podle IJP ÚJČ) (Befana na coveru není: Itálie = Babbo Natale)
const POPISKY = [
  { t: 'Ježíšek', lon: 14.6, lat: 47.6, s: 30 },
  { t: 'Vánoční muž', lon: 2.4, lat: 46.6, s: 24 },
  { t: 'Otec Vánoc', lon: -1.9, lat: 52.9, s: 20 },
  { t: 'Mikuláš', lon: 31.5, lat: 49.0, s: 24 },
  { t: 'Skřítci', lon: 18.5, lat: 65.6, s: 24 },
  { t: 'Trollí chasníci', lon: -18.6, lat: 64.9, s: 18 },
  { t: 'Děda Mráz', lon: 38.0, lat: 56.0, s: 26 },
  { t: 'Tři králové', lon: -3.4, lat: 41.4, s: 24 },
];

// Andílek (stejná dětská kresba jako v adventních okénkách, VanocniOkna.tsx) v hlavičce špendlíku nad Českem.
const INK = '#101432', ST = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
const hvezda = (x, y, r) => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="#ffcf02" ${ST} stroke-width="2.4"/>`;
const ANDEL = [
  `<path d="M78 118 C40 92 30 140 52 160 C62 168 74 150 84 138 Z" fill="#ffffff" ${ST}/>`,
  `<path d="M122 118 C160 92 170 140 148 160 C138 168 126 150 116 138 Z" fill="#ffffff" ${ST}/>`,
  `<path d="M100 104 C84 106 70 160 62 194 L138 194 C130 160 116 106 100 104 Z" fill="#fff8e1" ${ST}/>`,
  `<path d="M86 150 q14 8 28 0" fill="none" ${ST} stroke="#efb704"/>`,
  `<ellipse cx="100" cy="50" rx="25" ry="7" fill="none" stroke="#efb704" stroke-width="5"/>`,
  ...[[78, 74], [80, 62], [90, 56], [102, 54], [114, 57], [122, 66], [123, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffcf02" ${ST}/>`),
  `<circle cx="100" cy="84" r="22" fill="#ffd9b8" ${ST}/>`,
  `<circle cx="89.4" cy="90.2" r="4.4" fill="#f59ab0" opacity="0.8"/><circle cx="110.6" cy="90.2" r="4.4" fill="#f59ab0" opacity="0.8"/>`,
  `<circle cx="93" cy="82.2" r="2.8" fill="${INK}"/><circle cx="107" cy="82.2" r="2.8" fill="${INK}"/>`,
  `<path d="M92 91.7 q8 8 16 0" fill="none" ${ST} stroke-width="2.6"/>`,
  `<path d="M128 150 L160 112" fill="none" ${ST} stroke-width="3.6"/>`, hvezda(163, 106, 13),
].join('');
// špendlík: hrot (x, y) na mapě, výška h; hlavička = zlaté kolo s andílkem, kolem záře
function pin(x, y, h) {
  const R = h * 0.36, cy = y - h + R, k = (R * 1.7) / 200;
  return `<g>
    <circle cx="${x}" cy="${cy}" r="${R * 1.75}" fill="url(#zare)"/>
    <ellipse cx="${x}" cy="${y}" rx="${R * 0.32}" ry="${R * 0.1}" fill="${INK}" opacity="0.55"/>
    <path d="M${x} ${y} C${x - R * 0.35} ${cy + R * 1.15} ${x - R} ${cy + R * 0.75} ${x - R} ${cy} A${R} ${R} 0 1 1 ${x + R} ${cy} C${x + R} ${cy + R * 0.75} ${x + R * 0.35} ${cy + R * 1.15} ${x} ${y} Z" fill="#efb704" stroke="${INK}" stroke-width="${(h * 0.014).toFixed(1)}" stroke-linejoin="round"/>
    <circle cx="${x}" cy="${cy}" r="${R * 0.84}" fill="#a81134" stroke="${INK}" stroke-width="${(h * 0.01).toFixed(1)}"/>
    <g transform="translate(${x - 100 * k} ${cy - 112 * k}) scale(${k})">${ANDEL}</g>
  </g>`;
}
const DEFS = `<defs><radialGradient id="zare"><stop offset="0" stop-color="#ffcf02" stop-opacity="0.55"/><stop offset="0.5" stop-color="#ffcf02" stop-opacity="0.18"/><stop offset="1" stop-color="#ffcf02" stop-opacity="0"/></radialGradient></defs>`;

(async () => {
  const d3 = await import(require('url').pathToFileURL(require.resolve('d3-geo', { paths: [root] })).href);
  const L = (k) => JSON.parse(fs.readFileSync(path.join(MAPA, '.cache', `${k}.geojson`), 'utf8')).features;
  const cntr = L('cntr');
  const nuts = { 1: L('n1'), 2: L('n2'), 3: L('n3') };
  const jednotky = [];
  for (const f of cntr) {
    const id = f.properties.CNTR_ID, lvl = CFG.rozdeleni[id];
    if (lvl) for (const r of nuts[lvl].filter((n) => n.properties.CNTR_CODE === id)) jednotky.push({ id: r.properties.NUTS_ID, zeme: id, geo: r.geometry });
    else jednotky.push({ id, zeme: id, geo: f.geometry });
  }
  const mapa = CFG.prirazeni.kdo, kat = CFG.kategorie.kdo;
  const k = (id, zeme) => { for (let x = id; x.length >= 2; x = x.slice(0, -1)) if (mapa[x]) return mapa[x]; return mapa[zeme]; };

  for (const [klic, F] of Object.entries(FORMATY)) {
    const [x0, y0, x1, y1] = F.box;
    const proj = d3.geoAzimuthalEqualArea().rotate([-CFG.stred[0], -CFG.stred[1]])
      .fitExtent([[x0, y0], [x1, y1]], { type: 'MultiPoint', coordinates: CFG.ramec }).clipExtent([[0, 0], [F.w, F.h]]);
    const gp = d3.geoPath(proj);
    const parts = [DEFS];
    for (const j of jednotky) {
      if (!CFG.evropa.includes(j.zeme)) continue; // mimo Evropu nic nekreslíme, pozadí coveru zůstane čisté
      const d = gp(j.geo); if (!d) continue;
      const c = kat[k(j.id, j.zeme)]?.barva ?? (CFG.evropa.includes(j.zeme) ? '#2f325c' : '#1b1f45');
      parts.push(`<path d="${d}" fill="${c}" stroke="${c}" stroke-width="0.8"/>`);
    }
    parts.push(`<g fill="none" stroke="#101432" stroke-width="1.4">${cntr.filter((f) => CFG.evropa.includes(f.properties.CNTR_ID)).map((f) => gp(f.geometry)).filter(Boolean).map((d) => `<path d="${d}"/>`).join('')}</g>`);
    for (const p of POPISKY) {
      const [x, y] = proj([p.lon, p.lat]);
      if (x < 0 || x > F.w || y < 0 || y > F.h) continue;
      const s = Math.round(p.s * F.pismo);
      parts.push(`<text x="${x.toFixed(1)}" y="${(y + s * 0.35).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="700" font-size="${s}" fill="#f8f6f0" stroke="#101432" stroke-width="${(s * 0.24).toFixed(1)}" stroke-linejoin="round" paint-order="stroke">${p.t}</text>`);
    }
    { const [px, py] = proj([15.0, 49.9]); parts.push(pin(px, py, F.pin)); }
    fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${F.w}" height="${F.h}" viewBox="0 0 ${F.w} ${F.h}">${parts.join('')}</svg>`);
    console.log(`motiv-${klic}.svg`);
  }
})();
