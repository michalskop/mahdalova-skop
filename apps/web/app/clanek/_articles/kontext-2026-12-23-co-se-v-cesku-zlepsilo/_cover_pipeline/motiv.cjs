// Cover key visual: 148 hearts = 14 834 deaths from acute myocardial infarction in 1994 (1 heart = 100 people),
// the 26 bright ones = 2 575 in 2024, the outlines = the drop. ČSÚ Tab. 01.01, ../_data_pipeline/vystup.txt
// node motiv.cjs → motiv-<format>.svg
const fs = require('fs'), path = require('path');
const DRIV = 148, DNES = 26;
const F = { homepage: [1500, 1200, [800, 490, 1440, 1120], 13], web: [1500, 1200, [190, 60, 1310, 990], 14], og: [1200, 630, [610, 55, 1150, 580], 13], square: [1080, 1080, [490, 440, 1020, 1010], 12], instagram: [1080, 1350, [230, 720, 1010, 1190], 17], story: [1080, 1920, [100, 960, 980, 1470], 17] };
const f = (v) => v.toFixed(1), SRDCE = 'M.5 .92L.13 .54A.22 .22 0 0 1 .5 .27A.22 .22 0 0 1 .87 .54Z';
for (const [k, [W, H, [x0, y0, x1, y1], sl]] of Object.entries(F)) {
  const radku = Math.ceil(DRIV / sl), a = Math.min((x1 - x0) / sl, (y1 - y0) / radku), ox = x0 + (x1 - x0 - sl * a) / 2, oy = y0 + (y1 - y0 - radku * a) / 2;
  let s = '';
  for (let i = 0; i < DRIV; i++) {
    const x = ox + (i % sl) * a, y = oy + (radku - 1 - Math.floor(i / sl)) * a - a * 0.09;
    s += `<path transform="translate(${f(x)} ${f(y)}) scale(${f(a * 1.12)})" d="${SRDCE}" ${i < DNES ? 'fill="#de1743"' : 'fill="none" stroke="#6267a3" stroke-width=".055"'}/>`;
  }
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
