// Motiv coveru: jeřáb odnáší tečkovaný vánoční strom (Čchung-čching, noc na 24. 12. 2026). Světla dole už zhasla, pár jich padá.
// node motiv.cjs → motiv-<formát>.svg, pak tools/cover-generator.cjs
const fs = require('fs'), path = require('path');
const ZLATA = '#ffcf02', ORANZ = '#f76800', KARMIN = '#de1743', MODRA = '#6267a3', TMAVA = '#4c4f8e', SVETLA = '#d2d8e9';
let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
// strom v jednotkách: špička [0,0], výška 1; tři patra
const patra = [[0.06, 0.36, 0.19], [0.26, 0.64, 0.30], [0.50, 0.94, 0.41]];
const sirka = (y) => Math.max(0, ...patra.map(([a, b, w]) => (y >= a && y <= b ? 0.03 + (w - 0.03) * ((y - a) / (b - a)) : 0)));
const body = [];
const K = 0.0245;
for (let y = 0.07, r = 0; y <= 0.94; y += K * 0.87, r++) { const w = sirka(y); for (let x = -0.6 + (r % 2 ? K / 2 : 0); x <= 0.6; x += K) if (Math.abs(x) <= w) {
  const n = rnd(), zhasle = y > 0.6 && rnd() < (y - 0.6) * 2.3;
  body.push([x, y, zhasle ? MODRA : n < 0.13 ? KARMIN : n < 0.34 ? ORANZ : ZLATA, zhasle ? 0.0068 : n < 0.13 ? 0.0112 : n < 0.34 ? 0.0098 : 0.0074]);
} }
for (let y = 0.965; y <= 1.05; y += K * 0.87) for (let x = -0.05; x <= 0.05; x += K) body.push([x, y, TMAVA, 0.0075]);
const padaji = [[-0.27, 1.06, ZLATA], [0.1, 1.14, KARMIN], [0.31, 1.09, ORANZ], [-0.12, 1.2, ORANZ], [0.22, 1.24, ZLATA], [-0.34, 1.25, MODRA], [0.02, 1.3, MODRA]];
// [šířka, výška, x špičky, y špičky, výška stromu, y ramene jeřábu]
const F = { homepage: [1500, 1200, 1175, 440, 630, 312], og: [1200, 630, 930, 118, 400, 34], square: [1080, 1080, 835, 385, 555, 255], instagram: [1080, 1350, 835, 470, 620, 335], story: [1080, 1920, 790, 1040, 560, 925], web: [1500, 1200, 750, 330, 660, 150] };
for (const [k, [W, H, X, Y, V, J]] of Object.entries(F)) {
  const t = V * 0.0034; let o = '';
  // rameno: příhradový nosník od pravého okraje
  const h = V * 0.062, x0 = X - V * (k === 'web' ? 0.3 : 0.08), krok = h * 1.15;
  o += `<g stroke="${MODRA}" stroke-width="${(t * 1.5).toFixed(1)}" fill="none" stroke-linejoin="round"><path d="M${W + 20} ${J - h}H${x0 + krok}L${x0} ${J}H${W + 20}"/>`;
  let p = `M${x0 + krok / 2} ${J}`; for (let x = x0 + krok, i = 0; x < W + krok; x += krok / 2, i++) p += `L${x.toFixed(1)} ${i % 2 ? J : J - h}`;
  o += `<path d="${p}"/></g>`;
  // kladka, lano, hák
  o += `<rect x="${X - h * 0.5}" y="${J}" width="${h}" height="${h * 0.38}" rx="3" fill="${SVETLA}"/>`;
  const hak = Y - V * 0.055;
  o += `<path d="M${X} ${J + h * 0.38}V${hak}" stroke="${SVETLA}" stroke-width="${(t * 1.4).toFixed(1)}"/><circle cx="${X}" cy="${hak}" r="${(V * 0.012).toFixed(1)}" fill="${SVETLA}"/>`;
  const hv = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.022 : 0.052; hv.push(`${(Math.cos(a) * r * V).toFixed(1)},${(0.03 * V + Math.sin(a) * r * V).toFixed(1)}`); }
  o += `<g transform="translate(${X} ${Y}) rotate(7 0 ${-V * 0.05})">`
    + body.map(([x, y, c, r]) => `<circle cx="${(x * V).toFixed(1)}" cy="${(y * V).toFixed(1)}" r="${(r * V).toFixed(1)}" fill="${c}"/>`).join('')
    + `<polygon points="${hv.join(' ')}" fill="${ZLATA}"/></g>`;
  o += padaji.map(([x, y, c]) => `<circle cx="${(X + (x - 0.1) * V).toFixed(1)}" cy="${(Y + y * V).toFixed(1)}" r="${(0.0105 * V).toFixed(1)}" fill="${c}"/>`).join('');
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${o}</svg>`);
}
