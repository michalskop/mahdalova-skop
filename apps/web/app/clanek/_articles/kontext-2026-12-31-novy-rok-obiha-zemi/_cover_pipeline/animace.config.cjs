// Animace: nový rok oběhne Zemi za 25 hodin (tools/animation-generator.cjs). Čísla z lide.json.
const path = require('path');
const cover = require('./cover.config.cjs');
const { globus, podil, cislo, BARVY } = require('./globus.cjs');
const OD = 10, DO = 35, TRVANI = 10; // UTC: Kiritimati → Americká Samoa
const F = {
  story: { w: 1080, h: 1920, g: [540, 930, 400], cas: [80, 1470], pct: [1000, 1470, 'end'], v: 110 },
  instagram: { w: 1080, h: 1350, g: [540, 735, 335], cas: [70, 1200], pct: [1010, 1200, 'end'], v: 96 },
  square: { w: 1080, h: 1080, g: [700, 640, 340], cas: [70, 700], pct: [70, 900, 'start'], v: 90 },
};
const snimek = (t, klic) => {
  const f = F[klic], [x, y, R] = f.g;
  const k = Math.min(1, Math.max(0, (t - 0.5) / (TRVANI - 2))); // na začátku a na konci chvíli stojí
  const h = OD + (DO - OD) * k;
  const cz = h + 1, min = Math.floor((cz % 24) * 4 + 1e-6) * 15; // čas po čtvrthodinách, aby se dal číst
  const T = (px, py, s, vel, kotva, barva = BARVY.text, vaha = 700) => `<text x="${px}" y="${py}" font-family="IBM Plex Sans" font-size="${vel}" font-weight="${vaha}" fill="${barva}" text-anchor="${kotva}">${s}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f.w}" height="${f.h}" viewBox="0 0 ${f.w} ${f.h}">`
    + globus({ x, y, R, lon: (24 - h) * 15, h })
    + T(f.cas[0], f.cas[1], `${Math.floor(min / 60)}.${String(min % 60).padStart(2, '0')}`, f.v, 'start') + T(f.cas[0], f.cas[1] + 42, `v Česku, ${cz >= 24 ? '1. ledna' : '31. prosince'}`, 30, 'start', '#d2d8e9', 500)
    + T(f.pct[0], f.pct[1], `${cislo(podil(h))} %`, podil(h) < 0.1 ? f.v * (klic === 'square' ? 0.42 : 0.62) : f.v, f.pct[2], BARVY.slavi) + T(f.pct[0], f.pct[1] + 42, 'lidí už má rok 2027', 30, f.pct[2], '#d2d8e9', 500)
    + '</svg>';
};
module.exports = {
  nazev: 'novy-rok-obiha-zemi', vystup: path.join(__dirname, '..', 'social', 'animace'),
  cover: { ...cover, titulek: 'Nový rok oběhne<br>Zemi za 25 hodin', pod: null, legenda: null, logo: 'nahore', format: { story: { t: 92 }, instagram: { t: 80 }, square: { t: 72 } } },
  fps: 30, trvani: TRVANI, formaty: ['story', 'instagram', 'square'], snimek,
  gif: { format: 'square', sirka: 560, fps: 10, delka: TRVANI },
  nahledy: [0, 3, 5, 6, 9.9],
};
