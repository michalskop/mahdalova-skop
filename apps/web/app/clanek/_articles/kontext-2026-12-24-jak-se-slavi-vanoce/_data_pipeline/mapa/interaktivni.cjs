// Podklad pro interaktivní mapu s popupy o vánočních jídlech (komponenta VanocniMapa.tsx).
// Promítne mapu (stejná data a barvy jako scrolly mapa „kdo nosí dárky“), zjednoduší obrysy
// a přidá k zemím data z ../jidla-popupy.json. Výstup: ../../mapa-jidla.json (kořen článku,
// copyImages.js ho zkopíruje do public/, komponenta si ho načte).
// Spuštění: node interaktivni.cjs
const fs = require('fs');
const path = require('path');
const CFG = require('./mapa.config.cjs');
const root = path.resolve(__dirname, '../../../../../../../..');
const W = 1000, H = 860;

(async () => {
  const d3 = await import(require('url').pathToFileURL(require.resolve('d3-geo', { paths: [root] })).href);
  const L = (k) => JSON.parse(fs.readFileSync(path.join(__dirname, '.cache', `${k}.geojson`), 'utf8')).features;
  const cntr = L('cntr');
  const nuts = { 1: L('n1'), 2: L('n2'), 3: L('n3') };
  const proj = d3.geoAzimuthalEqualArea().rotate([-CFG.stred[0], -CFG.stred[1]])
    .fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: CFG.ramec });

  // zjednodušení: promítnout body, vynechat body bližší než `tol` px, zaokrouhlit na 0,1 px
  const ring = (r, tol) => {
    const out = [];
    for (const c of r) {
      const p = proj(c); if (!p || !isFinite(p[0])) continue;
      const q = [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
      const z = out[out.length - 1];
      if (!z || Math.hypot(q[0] - z[0], q[1] - z[1]) >= tol) out.push(q);
    }
    return out.length >= 3 ? out : null;
  };
  const venku = (pts) => pts.every(([x, y]) => x < -50) || pts.every(([x, y]) => x > W + 50) || pts.every(([, y]) => y < -50) || pts.every(([, y]) => y > H + 50);
  const cesta = (geo, tol) => {
    const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.coordinates;
    let d = '';
    for (const poly of polys) for (const r of poly) {
      const pts = ring(r, tol); if (!pts || venku(pts)) continue;
      d += 'M' + pts.map((p) => p.join(',')).join('L') + 'Z';
    }
    return d;
  };

  const mapa = CFG.prirazeni.kdo, kat = CFG.kategorie.kdo;
  const k = (id, zeme) => { for (let x = id; x.length >= 2; x = x.slice(0, -1)) if (mapa[x]) return mapa[x]; return mapa[zeme]; };
  const jednotky = [];
  const okoli = [];
  for (const f of cntr) {
    const id = f.properties.CNTR_ID;
    if (!CFG.evropa.includes(id)) { const d = cesta(f.geometry, 4); if (d) okoli.push(d); continue; }
    const lvl = CFG.rozdeleni[id];
    const casti = lvl ? nuts[lvl].filter((n) => n.properties.CNTR_CODE === id).map((n) => ({ id: n.properties.NUTS_ID, geo: n.geometry })) : [{ id, geo: f.geometry }];
    for (const c of casti) { const d = cesta(c.geo, 2); if (d) jednotky.push({ z: id, k: k(c.id, id) ?? null, d }); }
  }
  const hranice = cntr.filter((f) => CFG.evropa.includes(f.properties.CNTR_ID)).map((f) => cesta(f.geometry, 2)).filter(Boolean);

  const popupy = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'jidla-popupy.json'), 'utf8'));
  const zeme = {};
  for (const p of popupy) zeme[p.kod] = { ...p, kdo: kat[mapa[p.kod]]?.nazev ?? null };

  const out = {
    w: W, h: H,
    kategorie: Object.fromEntries(Object.entries(kat).map(([id, v]) => [id, { nazev: v.nazev, barva: v.barva }])),
    jednotky, okoli, hranice, zeme,
  };
  const cil = path.join(__dirname, '..', '..', 'mapa-jidla.json');
  fs.writeFileSync(cil, JSON.stringify(out));
  console.log(cil, (fs.statSync(cil).size / 1024).toFixed(0) + ' kB', jednotky.length, 'jednotek', Object.keys(zeme).length, 'zemí');
})();
