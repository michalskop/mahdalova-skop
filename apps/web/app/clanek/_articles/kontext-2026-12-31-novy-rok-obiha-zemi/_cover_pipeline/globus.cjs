// Tečkovaný glóbus s hranicemi států pro animaci a carousel (stejná data jako PulnocGlobus na webu).
const fs = require('fs'), path = require('path');
const { mesh } = require('topojson-client');
const cti = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
const T = cti('tecky.json'), LIDE = cti('lide.json'), SVET = cti('svet.json');
const BARVY = { slavi: '#ffcf02', ceka: '#6267a3', napred: '#f76800', hranice: '#d2d8e9', koule: '#161730', cesko: '#ff1a4a', text: '#f8f6f0' };
const RAD = Math.PI / 180;
const vek = (lon, lat) => { const f = lat * RAD, l = lon * RAD; return [Math.cos(f) * Math.cos(l), Math.cos(f) * Math.sin(l), Math.sin(f)]; };
const BODY = T.b.map(([lon, lat, i]) => ({ v: vek(lon, lat), o: T.posuny[i] }));
// ostrovy menší než rozestup teček: stejný seznam jako na webu (MISTA v pulnocData.ts)
const WEB = fs.readFileSync(path.join(__dirname, '../../../../../components/charts/pulnocData.ts'), 'utf8').split('export const MISTA')[1].split('].map')[0];
const OSTROVY = [...WEB.matchAll(/\['[^']+', (-?[\d.]+), (-?[\d.]+), (-?[\d.]+)\]/g)].map((m) => ({ v: vek(+m[1], +m[2]), o: +m[3], velky: 1.6 }));
if (OSTROVY.length < 30) throw new Error(`ostrovy: ${OSTROVY.length}`);
BODY.push(...OSTROVY);
const CARY = mesh(SVET, SVET.objects.zeme).coordinates.map((l) => l.map(([a, b]) => vek(a, b)));
const n = (x) => x.toFixed(1);

// h = hodiny UTC od 31. 12. 2026 0.00; místo slaví, když h >= 24 − posun
function globus({ x, y, R, lon, lat = 18, h, cara = true, cesko = true }) {
  const sl = Math.sin(lon * RAD), cl = Math.cos(lon * RAD), sf = Math.sin(lat * RAD), cf = Math.cos(lat * RAD);
  const P = ([a, b, c]) => { const q = cl * a + sl * b; return [x + R * (cl * b - sl * a), y - R * (cf * c - sf * q), sf * c + cf * q]; };
  const d = { slavi: '', ceka: '' };
  for (const b of BODY) {
    const q = P(b.v); if (q[2] < 0.03) continue;
    const r = (b.velky ?? 1) * R * 0.0078 * (0.55 + 0.45 * q[2]);
    d[h >= 24 - b.o - 1e-6 ? 'slavi' : 'ceka'] += `M${n(q[0] - r)} ${n(q[1])}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`;
  }
  const lom = (l) => { let s = '', p = false; for (const v of l) { const q = P(v); if (q[2] > 0) { s += `${p ? 'L' : 'M'}${n(q[0])} ${n(q[1])}`; p = true; } else p = false; } return s; };
  const hr = CARY.map(lom).join('');
  let s = `<circle cx="${x}" cy="${y}" r="${R}" fill="${BARVY.koule}" opacity=".8" stroke="#363a7c" stroke-width="2"/>`
    + `<path d="${d.ceka}" fill="${BARVY.ceka}"/><path d="${d.slavi}" fill="${BARVY.slavi}"/>`
    + `<path d="${hr}" fill="none" stroke="${BARVY.koule}" stroke-width="3" stroke-linejoin="round"/><path d="${hr}" fill="none" stroke="${BARVY.hranice}" stroke-width="1.2" stroke-linejoin="round"/>`;
  if (cara) s += `<path d="${lom(Array.from({ length: 89 }, (_, i) => vek((24 - h) * 15, -88 + 2 * i)))}" fill="none" stroke="${BARVY.text}" stroke-width="3" stroke-dasharray="10 9"/>`;
  if (cesko) { const q = P(vek(15.3, 49.8)); if (q[2] > 0.05) s += `<circle cx="${n(q[0])}" cy="${n(q[1])}" r="${n(R * 0.035)}" fill="none" stroke="${BARVY.cesko}" stroke-width="5"/>`; }
  return s;
}
// podíl lidstva, které v čase h už má nový rok (lide.json)
const podil = (h) => LIDE.filter((l) => h >= 24 - l.posun - 1e-6).reduce((_, l) => l.podil, 0);
const cislo = (p) => (p < 0.1 ? 'méně než 0,1' : p < 1 ? p.toFixed(1).replace('.', ',') : String(Math.round(p)));
module.exports = { globus, podil, cislo, LIDE, BARVY };
