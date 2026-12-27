// Cover key visual: 336 ČHMÚ stations on a dotted map of Czechia. White = snow on 24 December at least once in
// 2011–2025 (the bigger, the more often), orange = never. Data: ../data/mapa-stanic.json. node motiv.cjs → motiv-<format>.svg
const fs = require('fs'), path = require('path');
const st = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/mapa-stanic.json'), 'utf8')).data.values;
const dots = require(path.join(__dirname, '../../volby-cr-2026-10-10-senat-komunalni-2026-predikce/senat-mapa.json')).dots;
const F = { homepage: [1500, 1200, [560, 600, 1490, 1140]], web: [1500, 1200, [40, 170, 1460, 1060]], og: [1200, 630, [480, 90, 1180, 560]], square: [1080, 1080, [250, 520, 1050, 1000]], instagram: [1080, 1350, [30, 640, 1050, 1210]], story: [1080, 1920, [30, 880, 1050, 1470]] };
const lon = dots.map((d) => d[0]), lat = dots.map((d) => d[1]);
const [a0, a1, b0, b1] = [Math.min(...lon), Math.max(...lon), Math.min(...lat), Math.max(...lat)];
const kx = Math.cos(49.8 * Math.PI / 180), f = (v) => v.toFixed(1);
for (const [k, [W, H, [x0, y0, x1, y1]]] of Object.entries(F)) {
  const sc = Math.min((x1 - x0) / ((a1 - a0) * kx), (y1 - y0) / (b1 - b0));
  const ox = x0 + (x1 - x0 - (a1 - a0) * kx * sc) / 2, oy = y0 + (y1 - y0 - (b1 - b0) * sc) / 2;
  const P = (lo, la) => [ox + (lo - a0) * kx * sc, oy + (b1 - la) * sc];
  let s = dots.map(([lo, la]) => { const [x, y] = P(lo, la); return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(1.5, sc * 0.016))}" fill="#4c4f8e"/>`; }).join('');
  for (const v of [...st].sort((p, q) => (p.k === 0) - (q.k === 0) || p.k - q.k)) {
    const [x, y] = P(v.lon, v.lat);
    s += v.k ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(sc * (0.02 + 0.021 * Math.sqrt(v.k)))}" fill="#f8f6f0" fill-opacity="${(0.55 + 0.45 * Math.min(1, v.k / 6)).toFixed(2)}"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(sc * 0.05)}" fill="#f76800" stroke="#101432" stroke-width="${f(sc * 0.008)}"/>`;
  }
  const [px, py] = P(14.42, 50.08);
  s += `<text x="${f(px + sc * 0.13)}" y="${f(py + sc * 0.05)}" font-family="IBM Plex Sans" font-weight="700" font-size="${f(sc * 0.17)}" fill="#fda668" stroke="#101432" stroke-width="${f(sc * 0.045)}" paint-order="stroke fill">Praha</text>`;
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
