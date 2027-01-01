"""Tečky pevniny s úředním časem 31. 12. 2026. python tecky.py <combined-now.json>
Hranice pásem: timezone-boundary-builder 2026f (OpenStreetMap, ODbL); pevnina a státy: Eurostat GISCO (svet.json z článku o Trumpovi)."""
import sys, json, math, pathlib, numpy as np, shapely
from shapely.geometry import shape
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from lide import posun
Z = pathlib.Path(__file__).parent.parent; KROK = 1.15
b = []; la = -56.0; r = 0
while la < 84:
    d = KROK / math.cos(math.radians(la)); lo = -180 + (d/2 if r % 2 else 0)
    while lo < 180: b.append((lo, la)); lo += d
    la += KROK * 0.9; r += 1
b = np.array(b); P = shapely.points(b)
# státy z topojsonu
t = json.load(open(Z.parent/'analyza-2026-12-28-trump-a-jeho-agrese/svet.json')); sx, sy = t['transform']['scale']; tx, ty = t['transform']['translate']
arcs = [np.cumsum(np.array(a), axis=0) * [sx, sy] + [tx, ty] for a in t['arcs']]
ring = lambda ix: np.concatenate([(arcs[i] if i >= 0 else arcs[~i][::-1]) for i in ix])
stat = np.array([''] * len(b), dtype=object)
for g in t['objects']['zeme']['geometries']:
    ps = [g['arcs']] if g['type'] == 'Polygon' else g['arcs'] if g['type'] == 'MultiPolygon' else []
    G = shapely.union_all([shapely.make_valid(shapely.Polygon(ring(p[0]), [ring(h) for h in p[1:]])) for p in ps])
    shapely.prepare(G); stat[shapely.contains(G, P) & (stat == '')] = g['id']
zem = stat != ''; b, P, stat = b[zem], P[zem], stat[zem]
o = np.full(len(b), np.nan); tz = np.array([''] * len(b), dtype=object)
for f in json.load(open(sys.argv[1], encoding='utf8'))['features']:
    G = shape(f['geometry']); shapely.prepare(G); m = shapely.contains_xy(G, b[:, 0], b[:, 1]); o[m] = posun(f['properties']['tzid']); tz[m] = f['properties']['tzid']
o[stat == 'CN'] = 8  # celá Čína má úředně pekingský čas; zdroj „now“ slučuje Ürümči s jinou zónou +6, výjimka podle názvu proto nestačí
print(len(b), 'teček, bez pásma', np.isnan(o).sum()); ok = ~np.isnan(o); b, o, stat = b[ok], o[ok], stat[ok]
od = o*60 - b[:, 0]*4; od = (od + 720) % 1440 - 720
S = sorted(set(stat)); O = sorted(set(o), reverse=True)
json.dump(dict(staty=S, posuny=O, b=[[round(x, 1), round(y, 1), O.index(p), S.index(s)] for (x, y), p, s in zip(b, o, stat)]), open(Z/'tecky.json', 'w'), separators=(',', ':'))
print('posuny na tečkách', len(O), O); print('podíl plochy: >30', (od > 30).mean(), '>60', (od > 60).mean(), '>90', (od > 90).mean(), '<-30', (od < -30).mean(), '|.|<=30', (abs(od) <= 30).mean())
import collections
v = collections.defaultdict(list); [v[s].append(x) for s, x in zip(stat, od)]
for s in ['CN','ES','FR','RU','AR','IN','US','CA','IS','DZ','KZ','CZ','GL','BR','AU','PT','UK']: print(s, len(v[s]), round(np.mean(v[s])), round(min(v[s])), round(max(v[s])))
i = np.argsort(od); print('extrémy', [(stat[k], b[k].round(1).tolist(), o[k], round(od[k])) for k in list(i[:4])+list(i[-8:])])
