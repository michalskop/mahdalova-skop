// Motiv coveru: tečkovaný glóbus, svítí osm zemí, na které USA od 20. 1. 2025 zaútočily (vlastní ověření z oznámení armády a Bílého domu, 28. 12. 2026; bez Ekvádoru).
// node motiv.cjs (NM = cesta k node_modules s d3-geo a topojson-client)
const fs = require('fs'), path = require('path'), { createRequire } = require('module');
const { pathToFileURL } = require('url');
const NM = process.env.NM;
(async () => {
  const d3 = await import(pathToFileURL(path.join(NM, 'd3-geo/src/index.js')));
  const topo = createRequire(path.join(NM, 'x.js'))('topojson-client');
  const w = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../../../public/specialy/dpbp/data/world-countries-110m.json'), 'utf8'));
  const zeme = topo.feature(w, w.objects.countries).features;
  const CIL = ['Cuba', 'Venezuela', 'Iran', 'Iraq', 'Syria', 'Yemen', 'Somalia', 'Nigeria'];
  const cile = zeme.filter((f) => CIL.includes(f.properties.name));
  if (cile.length !== 8) throw new Error('chybí země: ' + cile.map((f) => f.properties.name));
  const hranice = cile.map((f) => d3.geoBounds(f));
  const land = topo.feature(w, w.objects.land), landF = land.features ?? [land];
  const body = [];
  const sit = (krok, fn) => { for (let la = -58; la <= 80; la += krok) { const dlo = krok / Math.cos((la * Math.PI) / 180); for (let lo = -180; lo < 180; lo += dlo) fn(lo, la); } };
  const cil = (p) => cile.findIndex((f, i) => p[0] >= hranice[i][0][0] - 0.1 && p[0] <= hranice[i][1][0] + 0.1 && p[1] >= hranice[i][0][1] - 0.1 && p[1] <= hranice[i][1][1] + 0.1 && d3.geoContains(f, p));
  const STRED = [-13, 17]; // Kuba i Írán stejně daleko od okraje, ať jsou země na východě čitelné
  // společné hranice napadených zemí (Írán–Irák, Irák–Sýrie): řada modrých teček stejné velikosti a barvy jako ostatní pevnina
  const jeCil = (g) => CIL.includes(g.properties.name);
  const hrany = topo.mesh(w, w.objects.countries, (a, b) => a !== b && jeCil(a) && jeCil(b));
  const bodyHranic = hrany.coordinates.flatMap((l) => l.slice(1).flatMap((b, i) => { const f = d3.geoInterpolate(l[i], b); return Array.from({ length: 21 }, (_, k) => f(k / 20)); }));
  const uHranice = (p) => bodyHranic.some((b) => d3.geoDistance(b, p) < 0.0185);
  sit(1.9, (lo, la) => { const p = [lo, la]; if (d3.geoDistance(p, STRED) < 1.52 && cil(p) < 0 && landF.some((f) => d3.geoContains(f, p))) body.push([lo, la, -1]); });
  const jeKuba = (i) => i >= 0 && cile[i].properties.name === 'Cuba';
  sit(1.05, (lo, la) => { const i = cil([lo, la]); if (i >= 0 && !jeKuba(i) && !uHranice([lo, la])) body.push([lo, la, i]); });
  sit(0.75, (lo, la) => { const i = cil([lo, la]); if (jeKuba(i)) body.push([lo, la, i]); });
  // modré tečky ve stejných rozestupech po délce hranice
  const ROZESTUP = 0.0205;
  for (const l of hrany.coordinates) {
    const delka = d3.geoLength({ type: 'LineString', coordinates: l }), n = Math.max(1, Math.round(delka / ROZESTUP));
    const kum = [0]; l.slice(1).forEach((b, i) => kum.push(kum[i] + d3.geoDistance(l[i], b)));
    for (let k = 0; k <= n; k++) { const t = (delka * k) / n; let i = 1; while (i < l.length - 1 && kum[i] < t) i++; const u = (t - kum[i - 1]) / (kum[i] - kum[i - 1] || 1); body.push([...d3.geoInterpolate(l[i - 1], l[i])(Math.min(1, u)), -1]); }
  }
  // [šířka, výška, střed x, střed y, poloměr]
  const F = { homepage: [1500, 1200, 860, 890, 660], og: [1200, 630, 915, 365, 292], square: [1080, 1080, 580, 860, 500], instagram: [1080, 1350, 550, 960, 530], story: [1080, 1920, 540, 1260, 560], web: [1500, 1200, 750, 506, 440] };
  for (const [k, [W, H, x, y, R]] of Object.entries(F)) {
    const P = d3.geoOrthographic().rotate([-STRED[0], -STRED[1]]).scale(R).translate([x, y]).clipAngle(90);
    const c = body.map(([lo, la, i]) => { const q = P([lo, la]); const kuba = i >= 0 && cile[i].properties.name === 'Cuba';
      const r = R * (i < 0 ? 0.0075 : kuba ? 0.0115 : 0.0085);
      return `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${i < 0 ? '#6267a3' : kuba ? '#ff1a4a' : '#f76800'}"/>`; }).join('');
    const [kx, ky] = P([-79.5, 22]);
    const kruhy = [0.12, 0.18, 0.25].map((q, i) => `<circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="${(R * q).toFixed(1)}" fill="none" stroke="#ff1a4a" stroke-width="${(R * 0.006).toFixed(1)}" opacity="${[0.9, 0.55, 0.28][i]}"/>`).join('');
    fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><circle cx="${x}" cy="${y}" r="${R}" fill="#2f325c" opacity="0.35"/>${c}${kruhy}</svg>`);
  }
  console.log(body.length, cile.map((f) => f.properties.name).join(', '));
})();
