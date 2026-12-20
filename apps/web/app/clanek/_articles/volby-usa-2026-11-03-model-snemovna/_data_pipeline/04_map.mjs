// Promítne obrysy států (us-atlas, Census) a středy obvodů (Census Gazetteer, 119. Kongres)
// do Albersovy projekce USA a uloží out/map.json pro HTML mapu v článku.
// Spuštění: node 04_map.mjs (d3-geo a topojson-client z node_modules hlavního repa)
import { readFileSync, writeFileSync } from 'node:fs';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';

const here = new URL('.', import.meta.url);
const topo = JSON.parse(readFileSync(new URL('raw/states-10m.json', here)));
const districts = JSON.parse(readFileSync(new URL('out/districts.json', here)));

const W = 960, H = 600;
const proj = geoAlbersUsa().scale(1280).translate([W / 2, H / 2]);
const path = geoPath(proj);
const round = (s) => s.replace(/(\d+\.\d{1})\d+/g, '$1');

const nation = round(path(mesh(topo, topo.objects.nation)) || path(feature(topo, topo.objects.nation)));
const borders = round(path(mesh(topo, topo.objects.states, (a, b) => a !== b)));

// tečky: střed obvodu; překrývající se tečky (města) rozestrčíme jednoduchou silovou relaxací
const R = 4.2;
const pts = districts.map((d) => {
  const [x, y] = proj([d.lon, d.lat]) || [NaN, NaN];
  return { id: d.id, x, y, x0: x, y0: y };
});
const bad = pts.filter((p) => !Number.isFinite(p.x));
if (bad.length) console.log('mimo projekci:', bad.map((p) => p.id));
for (let it = 0; it < 300; it++) {
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j];
      let dx = b.x - a.x, dy = b.y - a.y;
      let dist = Math.hypot(dx, dy) || 0.01;
      const min = 2 * R + 0.6;
      if (dist < min) {
        const push = (min - dist) / 2;
        dx /= dist; dy /= dist;
        a.x -= dx * push; a.y -= dy * push;
        b.x += dx * push; b.y += dy * push;
      }
    }
  }
  // lehký tah zpět k původní poloze
  for (const p of pts) { p.x += (p.x0 - p.x) * 0.02; p.y += (p.y0 - p.y) * 0.02; }
}
const maxShift = Math.max(...pts.map((p) => Math.hypot(p.x - p.x0, p.y - p.y0)));
console.log('teček:', pts.length, 'největší posun (px):', maxShift.toFixed(1));

writeFileSync(new URL('out/map.json', here), JSON.stringify({
  w: W, h: H, r: R, nation, borders,
  pts: Object.fromEntries(pts.map((p) => [p.id, [+p.x.toFixed(1), +p.y.toFixed(1)]])),
}));
