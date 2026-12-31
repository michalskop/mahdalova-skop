// Tečková Kuba z hranic Eurostat GISCO (země 2020, 1 : 10 mil., © EuroGeographics;
// https://gisco-services.ec.europa.eu/distribution/v2/countries/distribution/CU-region-10m-4326-2020.geojson uložit jako cu.geojson) → kuba.json
// NM=<repo>/node_modules node tecky-kuby.mjs
import fs from 'fs'; import path from 'path'; import { pathToFileURL, fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), NM = process.env.NM;
const { geoContains } = await import(pathToFileURL(path.join(NM, 'd3-geo/src/index.js')));
const g = JSON.parse(fs.readFileSync(path.join(D, 'cu.geojson'))), f = g.features?.[0] ?? g;
const K = 0.125, kx = Math.cos((21.5 * Math.PI) / 180), out = []; let j = 0;
for (let la = 19.7; la < 23.5; la += K * 0.866, j++) for (let x = -80; x < -67; x += K) { const lo = (x + (j % 2) * K / 2) / kx; if (geoContains(f, [lo, la])) out.push([+(lo * kx).toFixed(3), +la.toFixed(3)]); }
fs.writeFileSync(path.join(D, 'kuba.json'), JSON.stringify(out)); console.log(out.length, 'teček', Math.min(...out.map((p) => p[0])), Math.max(...out.map((p) => p[0])));
