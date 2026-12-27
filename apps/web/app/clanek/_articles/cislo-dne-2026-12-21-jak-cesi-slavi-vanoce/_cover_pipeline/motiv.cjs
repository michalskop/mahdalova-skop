// Cover key visual: 100 fish scales = 100 Czech households celebrating Christmas, the 56 golden ones put a scale
// under the plate (CVVM, December 2026; ../_data_pipeline/vystup.txt). node motiv.cjs → motiv-<format>.svg
const fs = require('fs'), path = require('path');
const ANO = 56;
// [width, height, box [x0, y0, x1, y1], columns]
const F = { homepage: [1500, 1200, [790, 620, 1440, 1140], 10], web: [1500, 1200, [190, 70, 1310, 1140], 10], og: [1200, 630, [690, 90, 1150, 560], 10], square: [1080, 1080, [480, 450, 1030, 1000], 10], instagram: [1080, 1350, [250, 610, 1010, 1190], 10], story: [1080, 1920, [130, 870, 950, 1450], 10] };
const f = (v) => v.toFixed(1);
for (const [k, [W, H, [x0, y0, x1, y1], sl]] of Object.entries(F)) {
  const radku = 100 / sl, w = Math.min((x1 - x0) / (sl + 0.5), (y1 - y0) / (radku * 0.8 + 0.5)), dy = w * 0.8, r = w * 0.52;
  const ox = x0 + (x1 - x0 - (sl + 0.5) * w) / 2, oy = y0 + (y1 - y0 - (radku * dy + 0.5 * w)) / 2;
  let s = `<defs><linearGradient id="z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a47d03"/><stop offset="1" stop-color="#ffcf02"/></linearGradient><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f325c"/><stop offset="1" stop-color="#4c4f8e"/></linearGradient></defs>`;
  for (let j = radku - 1; j >= 0; j--) for (let i = 0; i < sl; i++) { // lower rows first, upper scales overlap them
    const x = ox + (i + 0.5 + (j % 2) * 0.5) * w, y = oy + j * dy, zl = (radku - 1 - j) * sl + i < ANO;
    s += `<path d="M${f(x - r)} ${f(y)}V${f(y + r * 0.75)}A${f(r)} ${f(r)} 0 0 0 ${f(x + r)} ${f(y + r * 0.75)}V${f(y)}Z" fill="url(#${zl ? 'z' : 't'})" stroke="#101432" stroke-width="${f(w * 0.045)}"/>` +
      `<path d="M${f(x)} ${f(y + r * 0.75)}V${f(y + r * 1.35)}M${f(x - r * 0.4)} ${f(y + r * 0.75)}L${f(x - r * 0.5)} ${f(y + r * 1.2)}M${f(x + r * 0.4)} ${f(y + r * 0.75)}L${f(x + r * 0.5)} ${f(y + r * 1.2)}" stroke="#101432" stroke-opacity="${zl ? 0.3 : 0.45}" stroke-width="${f(w * 0.03)}" stroke-linecap="round"/>`;
  }
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
