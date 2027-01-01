// GISCO vede Tchaj-wan jako součást geometrie CN. Vydělí ho do samostatné geometrie TW, ať se v mapě neobarví s Čínou.
// NM=<repo>/node_modules node oddel-tchajwan.cjs
const fs = require('fs'), path = require('path');
const topo = require(path.join(process.env.NM, 'topojson-client'));
const f = path.join(__dirname, '..', 'svet.json'), w = JSON.parse(fs.readFileSync(f, 'utf8'));
const G = w.objects.zeme.geometries;
if (G.some((g) => g.id === 'TW')) { console.log('TW už je samostatně'); process.exit(); }
const cn = G.find((g) => g.id === 'CN');
const jeTW = (arcs) => { const r = topo.feature(w, { type: 'Polygon', arcs }).geometry.coordinates[0]; return r.every(([x, y]) => (x > 119.2 && x < 122.3 && y > 21.5 && y < 25.6) || (x > 118.1 && x < 118.6 && y > 24.3 && y < 24.6)); };
const tw = cn.arcs.filter(jeTW);
if (!tw.length) throw new Error('Tchaj-wan nenalezen');
cn.arcs = cn.arcs.filter((a) => !jeTW(a));
G.push({ type: 'MultiPolygon', arcs: tw, id: 'TW', ...(cn.properties ? { properties: {} } : {}) });
fs.writeFileSync(f, JSON.stringify(w)); console.log('odděleno polygonů:', tw.length);
