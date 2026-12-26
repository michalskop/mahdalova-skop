"""Proč mapa výzkumnic vypadá tak, jak vypadá: rozklad podle sektorů (Eurostat).

Ověřuje, zda nízký podíl žen mezi výzkumníky v Česku, Německu, Nizozemsku, Francii či Švédsku
souvisí s tím, jak velká část výzkumníků pracuje ve firmách (kde je žen málo všude).
Spuštění: python -I -X utf8 sektory.py  → sektory.txt
Zdroje: Eurostat rd_p_femres (podíl žen podle sektoru, HC), rd_p_persocc (výzkumníci podle sektoru, HC).
"""
import json
import pathlib
import re
import statistics
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
src = (HERE / 'grafy.py').read_text(encoding='utf-8')
# převzít seznam zemí ze skriptu článku, ať jsou obě analýzy na stejném vzorku
ns = {}
exec(re.search(r'^COUNTRIES = \{.*?^\}\n', src, re.S | re.M).group(0), ns)
COUNTRIES = ns['COUNTRIES']
EU27 = [k for k in COUNTRIES if k not in ('NO', 'IS', 'CH', 'UK', 'RS', 'ME', 'MK', 'AL', 'BA', 'TR')]
out = []
log = lambda s: (print(s), out.append(s))
cz = lambda x: f'{x:.1f}'.replace('.', ',')


def eurostat(ds, params):
    geo = ''.join(f'&geo={g}' for g in list(COUNTRIES) + ['EU27_2020'])
    url = f'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{ds}?format=JSON&lang=EN&sinceTimePeriod=2018{params}{geo}'
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    d = json.loads(urllib.request.urlopen(req, timeout=180).read())
    dims, sizes = d['id'], d['size']
    cats = {k: {i: v for v, i in d['dimension'][k]['category']['index'].items()} for k in dims}
    res = {}
    for flat, val in d['value'].items():
        idx, coord = int(flat), {}
        for k, s in zip(reversed(dims), reversed(sizes)):
            coord[k] = cats[k][idx % s]
            idx //= s
        res[tuple(coord[k] for k in dims)] = val
    return dims, res


def latest(dims, res, fixed):
    o = {}
    for key, val in res.items():
        kd = dict(zip(dims, key))
        if all(kd[k] == v for k, v in fixed.items()):
            g, t = kd['geo'], int(kd['time'])
            if g not in o or t > o[g][1]:
                o[g] = (val, t)
    return o


d, r = eurostat('rd_p_femres', '&unit=PC_HC')
fem = {s: latest(d, r, {'sectperf': s, 'unit': 'PC_HC'}) for s in ('TOTAL', 'BES', 'HES', 'GOV')}
d, r = eurostat('rd_p_persocc', '&prof_pos=RSE&sex=T&unit=HC')
sect = {s: latest(d, r, {'sectperf': s, 'prof_pos': 'RSE', 'sex': 'T', 'unit': 'HC'}) for s in ('TOTAL', 'BES')}

rows = []
for g in list(COUNTRIES) + ['EU27_2020']:
    if g not in fem['TOTAL']:
        continue
    tot, bes = sect['TOTAL'].get(g), sect['BES'].get(g)
    podil_firem = round(100 * bes[0] / tot[0], 1) if tot and bes and tot[1] == bes[1] else None
    jm = COUNTRIES[g][1] if g in COUNTRIES else 'EU-27'
    rows.append((g, jm, fem['TOTAL'][g][0], fem['TOTAL'][g][1], fem['HES'].get(g, (None,))[0], fem['BES'].get(g, (None,))[0], podil_firem))

log('Země | ženy celkem % (rok) | ženy na VŠ % | ženy ve firmách % | výzkumníci ve firmách %')
for g, jm, t, rok, h, b, pf in sorted(rows, key=lambda x: x[2]):
    log(f'{jm:22} {cz(t):>5} ({rok}) | {cz(h) if h is not None else "–":>5} | {cz(b) if b is not None else "–":>5} | {cz(pf) if pf is not None else "–":>5}')

eu = [x for x in rows if x[0] in EU27 and x[6] is not None]
xs, ys = [x[6] for x in eu], [x[2] for x in eu]
log(f'\nEU-27 (n={len(eu)}): korelace podílu výzkumníků ve firmách a podílu žen celkem r = {statistics.correlation(xs, ys):.2f}')
hes = sorted((x for x in rows if x[0] in EU27 and x[4] is not None), key=lambda x: x[4])
log('Na vysokých školách od nejnižšího: ' + ', '.join(f'{x[1]} {cz(x[4])}' for x in hes[:6]) + ' … ' + ', '.join(f'{x[1]} {cz(x[4])}' for x in hes[-4:]))
(HERE / 'sektory.txt').write_text('\n'.join(out) + '\n', encoding='utf-8')
