// Motiv coveru: tečkovaný glóbus ve chvíli, kdy v Česku odbije půlnoc. Svítí místa, kde už platí rok 2027 (tecky.json). node motiv.cjs
const fs = require('fs'), path = require('path');
const t = JSON.parse(fs.readFileSync(path.join(__dirname, '../tecky.json'), 'utf8'));
const RAD = Math.PI / 180, LON = 22, LAT = 24;
const P = (lon, lat, R, x, y) => { const l = (lon - LON) * RAD, f = lat * RAD, g = LAT * RAD; const z = Math.sin(g) * Math.sin(f) + Math.cos(g) * Math.cos(f) * Math.cos(l); return [x + R * Math.cos(f) * Math.sin(l), y - R * (Math.cos(g) * Math.sin(f) - Math.sin(g) * Math.cos(f) * Math.cos(l)), z]; };
// [šířka, výška, střed x, střed y, poloměr]
const F = { homepage: [1500, 1200, 1010, 1010, 590], og: [1200, 630, 905, 330, 285], square: [1080, 1080, 640, 930, 480], instagram: [1080, 1350, 600, 1080, 520], story: [1080, 1920, 540, 1290, 500], web: [1500, 1200, 750, 510, 455] };
for (const [k, [W, H, x, y, R]] of Object.entries(F)) {
  const c = t.b.map(([lo, la, i]) => { const q = P(lo, la, R, x, y); if (q[2] < 0.03) return ''; const sviti = t.posuny[i] >= 1; return `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(R * 0.0082 * (0.55 + 0.45 * q[2])).toFixed(1)}" fill="${sviti ? '#ffcf02' : '#6267a3'}"/>`; }).join('');
  const [px, py] = P(15.3, 49.8, R, x, y);
  const kruhy = [0.05, 0.1, 0.16].map((q, i) => `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(R * q).toFixed(1)}" fill="none" stroke="#ff1a4a" stroke-width="${(R * 0.007).toFixed(1)}" opacity="${[1, 0.75, 0.45][i]}"/>`).join('');
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><circle cx="${x}" cy="${y}" r="${R}" fill="#161730" opacity="0.75"/>${c}<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(R * 0.02).toFixed(1)}" fill="#ff1a4a"/>${kruhy}</svg>`);
}
