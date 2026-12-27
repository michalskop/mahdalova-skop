// Motiv coveru „Kam vlastně chodí Ježíšek?“ (27. 12. 2026, podle vzoru od Kateřiny): tichá noční mapa Evropy,
// zlatý otazník se stáčí nad Skandinávií a končí nad Českem, které je tečkou otazníku – září oranžově s bílou hvězdou.
// Barvy jen ze závazné palety (ThemeProvider.tsx): brandNavy, brandYellow, brandOrange, background.
// Spuštění: node motiv.cjs → motiv-<format>.svg; pak node tools/cover-generator.cjs cover.config.cjs
const fs = require('fs');
const path = require('path');
const MAPA = path.join(__dirname, '..', '_data_pipeline', 'mapa');
const CFG = require(path.join(MAPA, 'mapa.config.cjs'));
const root = path.resolve(__dirname, '../../../../../../..');

const NAVY = '#101432', ZEM = '#2f325c', ZLATA = '#ffcf02', CESKO = '#ff7f2a', KREM = '#fdfbf7', HVEZDY = '#d2d8e9';
const CZ = [15.35, 49.8]; // střed Česka

// c = kde leží Česko (px), s = měřítko mapy (d3 scale), q = velikost otazníku (1 = výška ~600 px)
const FORMATY = {
  homepage: { w: 1500, h: 1200, c: [1060, 900], s: 1750, q: 0.75 },
  web: { w: 1500, h: 1200, c: [800, 820], s: 1900, q: 0.95 },
  og: { w: 1200, h: 630, c: [800, 470], s: 1150, q: 0.55 },
  square: { w: 1080, h: 1080, c: [770, 840], s: 1400, q: 0.62 },
  instagram: { w: 1080, h: 1350, c: [700, 960], s: 1500, q: 0.8 },
  story: { w: 1080, h: 1920, c: [600, 1420], s: 1650, q: 1.1 },
};

// čtyřcípá hvězdička (jiskra)
const jiskra = (x, y, r, barva, op = 1) => {
  const t = r * 0.22;
  return `<path d="M${x} ${y - r} Q${x + t} ${y - t} ${x + r} ${y} Q${x + t} ${y + t} ${x} ${y + r} Q${x - t} ${y + t} ${x - r} ${y} Q${x - t} ${y - t} ${x} ${y - r} Z" fill="${barva}" opacity="${op}"/>`;
};
// deterministické „náhodné“ hvězdy na obloze
function hvezdy(w, h, n) {
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, () => `<circle cx="${(r() * w).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(0.8 + r() * 1.4).toFixed(1)}" fill="${HVEZDY}" opacity="${(0.25 + r() * 0.45).toFixed(2)}"/>`).join('');
}
// otazník: tečkou je Česko (cx, cy); oblouk vlevo nahoře začíná zlatou tečkou
function otaznik(cx, cy, q) {
  const P = (dx, dy) => `${(cx + dx * q).toFixed(1)} ${(cy + dy * q).toFixed(1)}`;
  const sirka = (12 * q + 2).toFixed(1);
  const d = `M${P(-172, -417)} C${P(-172, -560)} ${P(-60, -612)} ${P(40, -610)} C${P(160, -608)} ${P(255, -525)} ${P(255, -425)} C${P(255, -335)} ${P(200, -292)} ${P(130, -252)} C${P(60, -212)} ${P(0, -175)} ${P(0, -112)}`;
  const lesk = `M${P(-138, -420)} C${P(-138, -505)} ${P(-80, -560)} ${P(58, -556)}`;
  const [tx, ty] = [cx - 172 * q, cy - 417 * q];
  return [
    `<path d="${d}" fill="none" stroke="${ZLATA}" stroke-width="${sirka}" stroke-linecap="round"/>`,
    `<path d="${lesk}" fill="none" stroke="${KREM}" stroke-width="${(3 * q + 0.6).toFixed(1)}" stroke-linecap="round" opacity="0.85"/>`,
    `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(19 * q + 3).toFixed(1)}" fill="${ZLATA}"/>`,
    jiskra(cx + 215 * q, cy - 560 * q, 44 * q, KREM),
    jiskra(cx + 128 * q, cy - 250 * q, 26 * q, ZLATA),
    jiskra(cx + 335 * q, cy - 330 * q, 20 * q, KREM, 0.9),
    jiskra(cx - 330 * q, cy - 400 * q, 32 * q, ZLATA),
  ].join('');
}

(async () => {
  const d3 = await import(require('url').pathToFileURL(require.resolve('d3-geo', { paths: [root] })).href);
  const L = (k) => JSON.parse(fs.readFileSync(path.join(MAPA, '.cache', `${k}.geojson`), 'utf8')).features;
  const cntr = L('cntr');
  for (const [klic, F] of Object.entries(FORMATY)) {
    const proj = d3.geoAzimuthalEqualArea().rotate([-CFG.stred[0], -CFG.stred[1]]).scale(F.s).translate([0, 0]);
    const [px, py] = proj(CZ);
    proj.translate([F.c[0] - px, F.c[1] - py]).clipExtent([[-10, -10], [F.w + 10, F.h + 10]]);
    const gp = d3.geoPath(proj);
    const [cx, cy] = proj(CZ);
    const zeme = cntr.map((f) => ({ id: f.properties.CNTR_ID, d: gp(f.geometry) })).filter((z) => z.d);
    const m = F.s / 1750;
    const parts = [];
    parts.push(`<defs><radialGradient id="zare"><stop offset="0" stop-color="${ZLATA}" stop-opacity="0.55"/><stop offset="0.45" stop-color="${ZLATA}" stop-opacity="0.2"/><stop offset="1" stop-color="${ZLATA}" stop-opacity="0"/></radialGradient></defs>`);
    parts.push(hvezdy(F.w, F.h, Math.round((F.w * F.h) / 9000)));
    parts.push(`<g fill="${ZEM}" stroke="${NAVY}" stroke-width="${(1.6 * m).toFixed(2)}" stroke-linejoin="round">${zeme.filter((z) => z.id !== 'CZ').map((z) => `<path d="${z.d}"/>`).join('')}</g>`);
    parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(190 * m).toFixed(1)}" fill="url(#zare)"/>`);
    parts.push(`<path d="${zeme.find((z) => z.id === 'CZ').d}" fill="${CESKO}" stroke="${KREM}" stroke-width="${(2 * m).toFixed(2)}" stroke-linejoin="round"/>`);
    parts.push(jiskra(cx, cy, 40 * m, KREM));
    parts.push(otaznik(cx, cy, F.q));
    fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${F.w}" height="${F.h}" viewBox="0 0 ${F.w} ${F.h}">${parts.join('')}</svg>`);
    console.log(`motiv-${klic}.svg`);
  }
})();
