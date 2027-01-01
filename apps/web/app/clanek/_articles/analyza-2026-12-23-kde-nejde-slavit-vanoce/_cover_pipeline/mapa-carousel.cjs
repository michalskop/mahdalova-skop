// Mapa do carouselu: země z rolovacího glóbu (svet.json). NM = node_modules s d3-geo a topojson-client. node mapa-carousel.cjs
const fs = require('fs'), path = require('path'), { createRequire } = require('module'), { pathToFileURL } = require('url');
const NM = process.env.NM;
(async () => {
  const d3 = await import(pathToFileURL(path.join(NM, 'd3-geo/src/index.js')));
  const topo = createRequire(path.join(NM, 'x.js'))('topojson-client');
  const w = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'svet.json'), 'utf8'));
  const fc = topo.feature(w, w.objects.zeme);
  const P = d3.geoNaturalEarth1().rotate([-65, 0]).scale(375).center([0, 22]).translate([545, 765]).clipExtent([[0, 440], [1080, 1090]]);
  const G = d3.geoPath(P);
  const barvy = { MV: '#ffcf02', IR: '#ffcf02', CN: '#f76800', IN: '#de1743', SY: '#de1743', JO: '#de1743', PS: '#de1743', NG: '#d2d8e9' };
  const pop = { MV: ['Maledivy', 73.3, 3.8, 0, 62], IR: ['Írán', 54.5, 32.6, 0, 8], CN: ['Čína', 104, 35.5, 0, 8], IN: ['Indie', 79, 22.5, 0, 8], NG: ['Nigérie', 8, 9.6, 0, 62], SY: ['Sýrie', 38.3, 35.3, -20, -62] , PS: ['Betlém', 35.2, 31.7, -88, 6], JO: ['Jordánsko', 36.6, 31, 10, 66] };
  let o = `<path d="${G(fc)}" fill="#4c4f8e" stroke="#272a59" stroke-width="1"/>`;
  for (const f of fc.features) if (barvy[f.id]) o += `<path d="${G(f)}" fill="${barvy[f.id]}" stroke="#101432" stroke-width="1.5"/>`;
  const [mx, my] = P([73.3, 3.8]); o += `<circle cx="${mx}" cy="${my}" r="16" fill="#ffcf02"/>`;
  const [bx, by] = P([35.2, 31.7]); o += `<circle cx="${bx}" cy="${by}" r="7" fill="#de1743" stroke="#f8f6f0" stroke-width="2"/>`;
  for (const [id, [n, lo, la, dx, dy]] of Object.entries(pop)) { const [x, y] = P([lo, la]); o += `<text x="${x + dx}" y="${y + dy}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="700" font-size="30" fill="#f8f6f0" stroke="#101432" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${n}</text>`; }
  fs.writeFileSync(path.join(__dirname, 'mapa-carousel.svg.txt'), o);
})();
