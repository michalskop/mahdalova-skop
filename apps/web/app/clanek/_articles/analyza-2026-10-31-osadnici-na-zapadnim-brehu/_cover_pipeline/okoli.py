"""Okolí Západního břehu pro web náhled (cover-web): obrysy států z Natural Earth 1:10m, ořezané na výřez.

Vstup: ne_10m_admin_0_countries.geojson (Natural Earth, public domain),
https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
(staženo 11. 12. 2026; soubor se necommituje, v gitu je jen výřez okoli.json).
python okoli.py <cesta k geojson>  →  okoli.json {kód: [[ [lon, lat], … ], …]}
"""
import json, sys, os
LON0, LON1, LAT0, LAT1 = 33.6, 36.8, 30.6, 33.3
KODY = {'ISR': 'Izrael', 'PSX': 'Palestina', 'JOR': 'Jordánsko', 'EGY': 'Egypt', 'LBN': 'Libanon', 'SYR': 'Sýrie'}

def orez(ring):
    # Sutherland–Hodgman na obdélník výřezu
    def clip(pts, uvnitr, prusecik):
        out = []
        for i, b in enumerate(pts):
            a = pts[i - 1]
            if uvnitr(b):
                if not uvnitr(a): out.append(prusecik(a, b))
                out.append(b)
            elif uvnitr(a): out.append(prusecik(a, b))
        return out
    def px(x):
        return lambda a, b: [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]
    def py(y):
        return lambda a, b: [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y]
    pts = ring
    for u, p in [(lambda q: q[0] >= LON0, px(LON0)), (lambda q: q[0] <= LON1, px(LON1)),
                 (lambda q: q[1] >= LAT0, py(LAT0)), (lambda q: q[1] <= LAT1, py(LAT1))]:
        if not pts: break
        pts = clip(pts, u, p)
    return [[round(x, 4), round(y, 4)] for x, y in pts]

d = json.load(open(sys.argv[1], encoding='utf-8'))
vystup = {}
for f in d['features']:
    k = f['properties']['ADM0_A3']
    if k not in KODY: continue
    g = f['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    kruhy = [r for r in (orez(p[0]) for p in polys) if len(r) >= 3]
    if kruhy: vystup[k] = kruhy
json.dump(vystup, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'okoli.json'), 'w', encoding='utf-8'), separators=(',', ':'))
print({k: sum(len(r) for r in v) for k, v in vystup.items()})
