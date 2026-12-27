// Cover key visual: a plate as a clock. 102 dots = minutes of work for carp with potato salad in November 2016
// (outer ring = first hour, inner ring = the rest); the 69 bright dots = November 2026. Numbers: ../_data_pipeline/vystup.txt
// node motiv.cjs → motiv-<format>.svg for cover.config.cjs
const fs = require('fs'), path = require('path');
const DRIV = 102, LETOS = 69;
const ZLATA = '#ffcf02', TLUM = '#1a9fbd', TALIR = '#f8f6f0', RYBA = '#06677d', TMAVA = '#044d5e';
// [width, height, centre x, centre y, radius of the outer ring]
const F = { homepage: [1500, 1200, 1110, 825, 315], web: [1500, 1200, 750, 540, 490], og: [1200, 630, 905, 315, 262], square: [1080, 1080, 690, 700, 300], instagram: [1080, 1350, 640, 885, 355], story: [1080, 1920, 600, 1165, 340] };
const f = (v) => v.toFixed(1);
for (const [k, [W, H, cx, cy, R]] of Object.entries(F)) {
  let s = '';
  for (let i = 0; i < DRIV; i++) {
    const vnejsi = i < 60, a = ((i % 60) * 6 - 90) * Math.PI / 180, r = vnejsi ? R : R * 0.885, d = R * (vnejsi ? 0.041 : 0.037);
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    s += i < LETOS ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(d)}" fill="${ZLATA}"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(d * 0.8)}" fill="none" stroke="${TLUM}" stroke-width="${f(d * 0.4)}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.79)}" fill="${TALIR}"/><circle cx="${cx}" cy="${cy}" r="${f(R * 0.6)}" fill="none" stroke="#d8d4c4" stroke-width="${f(R * 0.012)}"/>`;
  // carp, drawn in a 200 × 100 box
  const u = R * 1.22 / 200; let supiny = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
    const x = 68 + c * 11 + (r % 2) * 5.5, y = 34 + r * 8;
    if (((x - 98) / 52) ** 2 + ((y - 50) / 25) ** 2 < 0.93) supiny += `<path d="M${x - 5} ${y - 4}A5.2 5.2 0 0 0 ${x - 5} ${y + 5}" fill="none" stroke="${ZLATA}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  s += `<g transform="translate(${f(cx - 100 * u)} ${f(cy - 50 * u)}) scale(${f(u * 100)}e-2)">` +
    `<path d="M150 50C166 38 178 26 192 20C186 38 186 62 192 80C178 74 166 62 150 50Z" fill="${TMAVA}"/><path d="M72 28C88 8 118 8 136 34Z" fill="${TMAVA}"/><path d="M84 74C88 88 100 90 108 74Z M122 68C126 80 136 80 140 62Z" fill="${TMAVA}"/>` +
    `<path d="M12 54C28 22 74 16 112 26C134 32 148 42 160 50C148 60 134 70 112 76C74 86 30 82 12 54Z" fill="${RYBA}"/>${supiny}` +
    `<path d="M48 30C58 42 58 62 48 76" fill="none" stroke="${TMAVA}" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="44" r="4.6" fill="${TALIR}"/><circle cx="34" cy="44" r="2.2" fill="#101432"/><path d="M13 56C18 60 23 60 27 58" fill="none" stroke="${TALIR}" stroke-width="2" stroke-linecap="round"/></g>`;
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
