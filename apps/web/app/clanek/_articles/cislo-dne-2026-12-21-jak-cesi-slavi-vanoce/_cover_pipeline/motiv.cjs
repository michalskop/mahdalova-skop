// Cover key visual: carols by age (CVVM, December 2026, Table 2; ../_data_pipeline/vystup.txt). Two fields of 100 notes
// = 100 households each: gold 66 of 100 people aged 20-29, teal 47 of 100 aged 65+. node motiv.cjs -> motiv-<format>.svg
const fs = require('fs'), path = require('path');
const SKUPINY = [[66, '#ffcf02'], [47, '#1a9fbd']], TLUM = '#6267a3', SL = 10;
// [width, height, box [x0, y0, x1, y1], fields side by side?]
const F = { homepage: [1500, 1200, [700, 640, 1440, 1100], true], web: [1500, 1200, [110, 300, 1390, 1000], true], og: [1200, 630, [560, 150, 1150, 540], true], square: [1080, 1080, [430, 610, 1030, 990], true], instagram: [1080, 1350, [110, 690, 970, 1180], true], story: [1080, 1920, [130, 950, 950, 1450], true] };
const f = (v) => v.toFixed(1);
// note in a unit box: head, stem, flag
const NOTA = (x, y, a, b, plna) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(a)})" opacity="${plna ? 1 : 0.5}"><ellipse cx=".36" cy=".76" rx=".21" ry=".155" transform="rotate(-20 .36 .76)" fill="${plna ? b : 'none'}" stroke="${plna ? b : TLUM}" stroke-width=".05"/><path d="M.555 .72V.12C.6 .3 .82 .32 .78 .56" fill="none" stroke="${plna ? b : TLUM}" stroke-width=".07" stroke-linecap="round" stroke-linejoin="round"/></g>`;
for (const [k, [W, H, [x0, y0, x1, y1]]] of Object.entries(F)) {
  const mezera = (x1 - x0) * 0.08, a = Math.min((x1 - x0 - mezera) / 2 / SL, (y1 - y0) / SL);
  const ox = x0 + (x1 - x0 - mezera - 2 * SL * a) / 2, oy = y0 + (y1 - y0 - SL * a) / 2;
  let s = '';
  SKUPINY.forEach(([n, b], g) => { for (let i = 0; i < 100; i++) s += NOTA(ox + g * (SL * a + mezera) + (i % SL) * a, oy + (SL - 1 - Math.floor(i / SL)) * a, a, b, i < n); });
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
