// Motiv coveru „Kam vlastně chodí Ježíšek“ (otazník jen jako kresba) (27. 12. 2026, podle vzoru od Kateřiny): tichá noční mapa Evropy,
// zlatý otazník se stáčí nad Skandinávií a končí nad Českem, které je tečkou otazníku – září oranžově s bílou hvězdou.
// 29. 12. 2026: hvězdičky kolem otazníku pohádkovější (třpytky s úhlopříčnými paprsky a září, prach teček kolem oblouku).
// Barvy jen ze závazné palety (ThemeProvider.tsx): brand (karmínová), brandNavy, brandYellow, brandOrange, background.
// 29. 12. 2026: pevnina v přechodu karmínová (západ) → tmavě modrá (východ), vybrala Kateřina.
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
// třpytka (29. 12. 2026): štíhlá čtyřcípá hvězda s kratšími úhlopříčnými paprsky a měkkou září – pohádkový třpyt
const trpyt = (x, y, r, barva, op = 1) => {
  const t = r * 0.13, k = r * 0.42, kt = k * 0.2, dd = k * 0.7071;
  const kriz = `M${x - dd} ${y - dd} Q${x - kt} ${y} ${x - dd} ${y + dd} Q${x} ${y + kt} ${x + dd} ${y + dd} Q${x + kt} ${y} ${x + dd} ${y - dd} Q${x} ${y - kt} ${x - dd} ${y - dd} Z`;
  const hlavni = `M${x} ${y - r} Q${x + t} ${y - t} ${x + r} ${y} Q${x + t} ${y + t} ${x} ${y + r} Q${x - t} ${y + t} ${x - r} ${y} Q${x - t} ${y - t} ${x} ${y - r} Z`;
  return `<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${(r * 0.75).toFixed(1)}" fill="url(#trpyt)"/><path d="${kriz}" fill="${barva}" opacity="0.75"/><path d="${hlavni}" fill="${barva}"/></g>`;
};
const BOD = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
// otazník: tečkou je Česko (cx, cy); oblouk vlevo nahoře začíná zlatou tečkou; kolem něj pohádkový prach hvězdiček
const OBLOUK = [
  [[-172, -417], [-172, -560], [-60, -612], [40, -610]],
  [[40, -610], [160, -608], [255, -525], [255, -425]],
  [[255, -425], [255, -335], [200, -292], [130, -252]],
  [[130, -252], [60, -212], [0, -175], [0, -112]],
];
function otaznik(cx, cy, q) {
  const P = (dx, dy) => `${(cx + dx * q).toFixed(1)} ${(cy + dy * q).toFixed(1)}`;
  const sirka = (12 * q + 2).toFixed(1);
  const d = `M${P(...OBLOUK[0][0])}` + OBLOUK.map(([, b, c, e]) => ` C${P(...b)} ${P(...c)} ${P(...e)}`).join('');
  const lesk = `M${P(-138, -420)} C${P(-138, -505)} ${P(-80, -560)} ${P(58, -556)}`;
  const [tx, ty] = [cx - 172 * q, cy - 417 * q];
  // prach: drobné tečky kolem oblouku (deterministicky), víc vně oblouku, slábnou ke konci
  let s = 23; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const prach = [];
  OBLOUK.forEach((u) => { for (let k = 0; k < 16; k++) {
    const t = r(); const x = BOD(u[0][0], u[1][0], u[2][0], u[3][0], t), y = BOD(u[0][1], u[1][1], u[2][1], u[3][1], t);
    const uh = r() * Math.PI * 2, vz = 18 + r() * 70;
    prach.push(`<circle cx="${(cx + (x + Math.cos(uh) * vz) * q).toFixed(1)}" cy="${(cy + (y + Math.sin(uh) * vz) * q).toFixed(1)}" r="${((0.8 + r() * 2.2) * (0.55 + q * 0.5)).toFixed(1)}" fill="${r() < 0.55 ? ZLATA : KREM}" opacity="${(0.35 + r() * 0.5).toFixed(2)}"/>`);
  } });
  return [
    `<path d="${d}" fill="none" stroke="${ZLATA}" stroke-width="${(sirka * 2.6).toFixed(1)}" stroke-linecap="round" opacity="0.12"/>`,
    prach.join(''),
    `<path d="${d}" fill="none" stroke="${ZLATA}" stroke-width="${sirka}" stroke-linecap="round"/>`,
    `<path d="${lesk}" fill="none" stroke="${KREM}" stroke-width="${(3 * q + 0.6).toFixed(1)}" stroke-linecap="round" opacity="0.85"/>`,
    `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(19 * q + 3).toFixed(1)}" fill="${ZLATA}"/>`,
    // souhvězdí třpytek různé velikosti kolem otazníku
    trpyt(cx + 292 * q, cy - 628 * q, 46 * q, KREM),
    trpyt(cx + 385 * q, cy - 700 * q, 14 * q, ZLATA, 0.9),
    trpyt(cx + 335 * q, cy - 330 * q, 24 * q, KREM, 0.9),
    trpyt(cx + 195 * q, cy - 198 * q, 22 * q, ZLATA),
    trpyt(cx - 330 * q, cy - 400 * q, 30 * q, ZLATA),
    trpyt(cx - 268 * q, cy - 505 * q, 12 * q, KREM, 0.85),
    trpyt(cx + 390 * q, cy - 520 * q, 16 * q, KREM, 0.8),
    trpyt(cx + 70 * q, cy - 470 * q, 10 * q, ZLATA, 0.8),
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
    parts.push(`<defs><radialGradient id="trpyt"><stop offset="0" stop-color="${KREM}" stop-opacity="0.45"/><stop offset="1" stop-color="${KREM}" stop-opacity="0"/></radialGradient><radialGradient id="zare"><stop offset="0" stop-color="${ZLATA}" stop-opacity="0.55"/><stop offset="0.45" stop-color="${ZLATA}" stop-opacity="0.2"/><stop offset="1" stop-color="${ZLATA}" stop-opacity="0"/></radialGradient></defs>`);
    parts.push(hvezdy(F.w, F.h, Math.round((F.w * F.h) / 9000)));
    // přechod je svázaný se zeměpisnou délkou (16° z. d. sytá karmínová → 29° v. d. modrá), aby byla červená stejně sytá ve všech formátech
    const gx1 = proj([-16, 47])[0], gx2 = proj([29, 48.5])[0];
    // pevnina: přechod od syté karmínové na západě (brand.7 #c5143c) k tiché modré na východě (brandNavy.8);
    // u horního okraje se červená ztrácí do modré, aby štítek a kicker (červený „KONTEXT“) zůstaly čitelné
    parts.push(`<defs><linearGradient id="pevnina" gradientUnits="userSpaceOnUse" x1="${gx1.toFixed(1)}" y1="0" x2="${gx2.toFixed(1)}" y2="0"><stop offset="0" stop-color="#c5143c"/><stop offset="0.3" stop-color="#c5143c"/><stop offset="1" stop-color="${ZEM}"/></linearGradient><linearGradient id="horni" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${F.h}"><stop offset="0" stop-color="${ZEM}" stop-opacity="1"/><stop offset="0.1" stop-color="${ZEM}" stop-opacity="0.9"/><stop offset="0.26" stop-color="${ZEM}" stop-opacity="0"/></linearGradient></defs>`);
    const zemeD = zeme.filter((z) => z.id !== 'CZ').map((z) => `<path d="${z.d}"/>`).join('');
    parts.push(`<g fill="url(#pevnina)" stroke="${NAVY}" stroke-width="${(1.6 * m).toFixed(2)}" stroke-linejoin="round">${zemeD}</g>`);
    parts.push(`<g fill="url(#horni)" stroke="${NAVY}" stroke-width="${(1.6 * m).toFixed(2)}" stroke-linejoin="round">${zemeD}</g>`);
    parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(190 * m).toFixed(1)}" fill="url(#zare)"/>`);
    parts.push(`<path d="${zeme.find((z) => z.id === 'CZ').d}" fill="${CESKO}" stroke="${KREM}" stroke-width="${(2 * m).toFixed(2)}" stroke-linejoin="round"/>`);
    parts.push(trpyt(cx, cy, 42 * m, KREM));
    parts.push(otaznik(cx, cy, F.q));
    fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${F.w}" height="${F.h}" viewBox="0 0 ${F.w} ${F.h}">${parts.join('')}</svg>`);
    console.log(`motiv-${klic}.svg`);
  }
})();
