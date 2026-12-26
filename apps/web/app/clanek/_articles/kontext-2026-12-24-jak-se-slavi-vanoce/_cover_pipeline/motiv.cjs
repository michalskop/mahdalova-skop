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
  homepage: { w: 1500, h: 1200, box: [730, 420, 1500, 1170], pismo: 1.15 },
  og: { w: 1200, h: 630, box: [560, -10, 1220, 650], pismo: 0.85 },
  square: { w: 1080, h: 1080, box: [380, 400, 1060, 940], pismo: 0.95 },
  instagram: { w: 1080, h: 1350, box: [250, 560, 1080, 1140], pismo: 1.0 },
  story: { w: 1080, h: 1920, box: [150, 790, 1150, 1450], pismo: 1.05 },
};
const POPISKY = [
  { t: 'Ježíšek', lon: 15.3, lat: 49.7, s: 30 },
  { t: 'Père Noël', lon: 2.4, lat: 46.8, s: 26 },
  { t: 'Sinterklaas', lon: 5.2, lat: 52.1, s: 20 },
  { t: 'Joulupukki', lon: 26.2, lat: 63.0, s: 24 },
  { t: 'Ded Moroz', lon: 38.0, lat: 56.0, s: 26 },
  { t: 'Reyes Magos', lon: -3.8, lat: 40.0, s: 24 },
];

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
    const parts = [];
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
    fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${F.w}" height="${F.h}" viewBox="0 0 ${F.w} ${F.h}">${parts.join('')}</svg>`);
    console.log(`motiv-${klic}.svg`);
  }
})();
