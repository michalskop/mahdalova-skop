"""Podkres mapy pro cover: _cover_pipeline/podkres.json – pobřeží a hranice Izraele a sousedů (jako u článku o osadách
analyza-2026-10-31-osadnici-na-zapadnim-brehu, jen v širším výřezu a v síti ITM, ve které jsou i obce).

Vstupy (Natural Earth 1:10m, public domain; staženo 26. 12. 2026, do gitu nepatří):
https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
  SHA256 239eec57ac17f100a11e2536cffc56752c318b50ae765b0918ff7aab4ce8f255
https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_disputed_areas.geojson
  SHA256 9cafef8b7dfb6b164dc58f218f981f4ace9f716f6c03795d4c62d1ac9f3d50f5
Západní břeh = obrys OCHA COD-AB z článku o osadách (zelená linie včetně východního Jeruzaléma).

Natural Earth kreslí Golany a východní Jeruzalém jako součást Izraele. My ne (stejně jako mapa_obci.py): Izrael = území
uvnitř zelené linie, Golany jsou zvlášť (na mapě čárkovaně jako okupované území).

Spuštění: python -P -X utf8 podkres.py <countries.geojson> <disputed_areas.geojson>   (potřebuje shapely)
"""
import json
import math
import sys
from pathlib import Path

from shapely import make_valid
from shapely.geometry import Polygon, box, shape
from shapely.ops import transform, unary_union

ZDE = Path(__file__).parent
OSADY = ZDE.parent.parent / 'analyza-2026-10-31-osadnici-na-zapadnim-brehu' / '_cover_pipeline' / 'mapa.json'
VYSTUP = ZDE.parent / '_cover_pipeline' / 'podkres.json'
VYREZ = box(29.5, 27.5, 40.5, 36.5)
SOUSEDI = {'JOR', 'EGY', 'LBN', 'SYR', 'SAU', 'CYP', 'CYN', 'TUR', 'IRQ', 'ESB', 'WSB', 'CNM'}


def itm(lon, lat, z=None):
    """Zeměpisné souřadnice → izraelská síť ITM (EPSG:2039, Transverse Mercator na GRS80), bez posunu data (desítky m)."""
    a, f = 6378137.0, 1 / 298.257222101
    la0, lo0, k0, fe, fn = 31.7343936111111, 35.2045169444444, 1.0000067, 219529.584, 626907.39
    e2 = f * (2 - f)
    ep2 = e2 / (1 - e2)

    def m(p):
        return a * ((1 - e2 / 4 - 3 * e2**2 / 64 - 5 * e2**3 / 256) * p - (3 * e2 / 8 + 3 * e2**2 / 32 + 45 * e2**3 / 1024)
                    * math.sin(2 * p) + (15 * e2**2 / 256 + 45 * e2**3 / 1024) * math.sin(4 * p) - 35 * e2**3 / 3072 * math.sin(6 * p))

    def bod(lo, la):
        p = math.radians(la)
        n = a / math.sqrt(1 - e2 * math.sin(p) ** 2)
        t, c = math.tan(p) ** 2, ep2 * math.cos(p) ** 2
        q = math.radians(lo - lo0) * math.cos(p)
        x = fe + k0 * n * (q + (1 - t + c) * q**3 / 6 + (5 - 18 * t + t * t + 72 * c - 58 * ep2) * q**5 / 120)
        y = fn + k0 * (m(p) - m(math.radians(la0)) + n * math.tan(p) * (q * q / 2 + (5 - t + 9 * c + 4 * c * c) * q**4 / 24
                       + (61 - 58 * t + t * t + 600 * c - 330 * ep2) * q**6 / 720))
        return x, y

    if hasattr(lon, '__iter__'):
        return tuple(zip(*(bod(lo, la) for lo, la in zip(lon, lat))))
    return bod(lon, lat)


def polygony(g):
    if isinstance(g, Polygon):
        return [g]
    return [p for p in getattr(g, 'geoms', []) for p in polygony(p)]


def kruhy(g):
    out = []
    for p in polygony(transform(itm, g).simplify(120)):
        if p.area < 2e5:  # střípky po odečtení (pod 0,2 km²)
            continue
        out += [[[round(x), round(y)] for x, y in r.coords[:-1]] for r in [p.exterior, *p.interiors]]
    return out


def main():
    staty = {}
    for f in json.load(open(sys.argv[1], encoding='utf-8'))['features']:
        g = make_valid(shape(f['geometry']))
        if g.intersects(VYREZ):
            staty[f['properties']['ADM0_A3']] = g.intersection(VYREZ)
    sporne = {f['properties']['BRK_NAME']: make_valid(shape(f['geometry']))
              for f in json.load(open(sys.argv[2], encoding='utf-8'))['features']
              if f['properties']['BRK_NAME'] in ('Golan Heights', 'Gaza', 'West Bank')}
    breh = Polygon(json.load(open(OSADY, encoding='utf-8'))['obrys']).buffer(0)
    golany, gaza = sporne['Golan Heights'], sporne['Gaza']

    # souš bez mezer mezi zdroji (obrysy OCHA a Natural Earth se liší o stovky metrů)
    sous = unary_union([*staty.values(), breh]).buffer(0.004).buffer(-0.004)
    izrael = unary_union([staty['ISR'], sporne['West Bank']]).difference(unary_union([breh, golany, gaza]).buffer(0.0001))
    # jen hlavní část: zdroj má u Golan ještě farmy Šibáa, které k Izraeli nepočítáme
    izrael = max(polygony(izrael.buffer(-0.004).buffer(0.004)), key=lambda p: p.area)
    data = {
        'sous': kruhy(sous), 'izrael': kruhy(izrael), 'zapadniBreh': kruhy(breh), 'gaza': kruhy(gaza), 'golany': kruhy(golany),
        'sousedi': [r for k, g in staty.items() if k in SOUSEDI for r in kruhy(g.difference(unary_union([breh, golany])))],
    }
    VYSTUP.write_text(json.dumps(data, separators=(',', ':')), encoding='utf-8')
    print(sorted(staty), {k: (len(v), sum(map(len, v))) for k, v in data.items()}, VYSTUP.stat().st_size, 'B')
    print('Jeruzalém (kontrola ITM, očekáváno asi 220 000 / 631 000):', [round(v) for v in itm(35.2137, 31.7683)])


if __name__ == '__main__':
    main()
