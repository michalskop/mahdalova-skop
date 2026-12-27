"""White Christmas in Czechia: snow depth on 24 December, 7 a.m. CET (06:00 UTC), at ČHMÚ stations, 1961–2025 (+ 2026).

Source: ČHMÚ open data, element SCE (total snow depth, cm), daily series per station
https://opendata.chmi.cz/meteorology/climate/historical_csv/data/daily/snow/ ; station list meta1.csv
December 2026: https://opendata.chmi.cz/meteorology/climate/recent/data/daily/ (operational, unverified, part of stations)
Extract of 24 December values: archive statisticka-data/cesko/pocasi/chmu-snih-stedry-den/20261227 (or env CSU_DATA).
White Christmas = snow depth of at least 1 cm (ČHMÚ definition). Only stations with nearly complete series:
≥27 of 30 values in 1961–1990 and in 1996–2025, ≥13 of 15 in 2011–2025. Run: python -I -X utf8 grafy.py
"""
import collections, csv, json, os, pathlib, random
HERE = pathlib.Path(__file__).resolve().parent; DATA = HERE.parent / 'data'
def archiv():
    if os.environ.get('CSU_DATA'): return pathlib.Path(os.environ['CSU_DATA'])
    for p in HERE.parents:
        for q in (p / 'csu-data', p / 'statisticka-data' / 'cesko'):
            if q.exists(): return q
    raise SystemExit('archiv nenalezen, nastav CSU_DATA')
Z = archiv() / 'pocasi/chmu-snih-stedry-den/20261227'
out = []
def log(*a): out.append(' '.join(str(x) for x in a))
def cz(x, d=0): return f'{x:,.{d}f}'.replace(',', '\u00a0').replace('.', ',')
M = {}
for r in csv.DictReader(open(Z / 'meta1.csv', encoding='utf-8-sig')):
    M[r['WSI']] = (' '.join(r['FULL_NAME'].split()), float(r['GEOGR1']), float(r['GEOGR2']), float(r['ELEVATION'] or 0))
D = collections.defaultdict(dict)
for r in csv.DictReader(open(Z / 'snih-2412-1961-2025.csv', encoding='utf-8')):
    if r['VALUE']: D[r['WSI']][int(r['DATE'][:4])] = float(r['VALUE'])
def okno(s, a, b):
    v = [D[s][y] for y in range(a, b + 1) if y in D[s]]
    return sum(x >= 1 for x in v), len(v)
OK = [s for s in D if s in M and okno(s, 1961, 1990)[1] >= 27 and okno(s, 1996, 2025)[1] >= 27 and okno(s, 2011, 2025)[1] >= 13]
log('stanic celkem', len(D), 'se skoro úplnou řadou', len(OK))
podil = lambda s, a, b: 100 * okno(s, a, b)[0] / okno(s, a, b)[1]
prum = lambda S, a, b: sum(podil(s, a, b) for s in S) / len(S)
OB = [(1961, 1990), (1996, 2025), (2011, 2025)]
PASMA = [(0, 300, 'do 300 m'), (300, 500, '300–500 m'), (500, 700, '500–700 m'), (700, 1000, '700–1 000 m'), (1000, 3000, 'nad 1 000 m')]
vyska = []
for a, b, n in PASMA:
    S = [s for s in OK if a <= M[s][3] < b]; p = [prum(S, *o) for o in OB]
    log(n, 'stanic', len(S), [cz(x, 1) for x in p])
    if len(S) >= 10: vyska.append({'pasmo': n, 'n': len(S), 'p1': round(p[0], 1), 'p2': round(p[2], 1), 't1': cz(p[0]) + ' %', 't2': cz(p[2]) + ' %', 't30': cz(p[1]) + ' %'})
log('všechny', [cz(prum(OK, *o), 1) for o in OB])
def rok(y):
    v = [D[s][y] for s in OK if y in D[s]]; return 100 * sum(x >= 1 for x in v) / len(v), len(v)
R = {y: rok(y) for y in range(1961, 2026)}
for a, b in ((1961, 1970), (1971, 1980), (1981, 1990), (1991, 2000), (2001, 2010), (2011, 2020), (2021, 2025)):
    log('dekáda', a, b, cz(sum(R[y][0] for y in range(a, b + 1)) / (b - a + 1), 1))
log('po letech', {y: round(v[0]) for y, v in R.items()})
log('Štědré dny se sněhem aspoň na polovině stanic:', {f'{a}–{b}': [y for y in range(a, b + 1) if R[y][0] >= 50] for a, b in ((1961, 1990), (1991, 2010), (2011, 2025))})
Y = list(R); V = [R[y][0] for y in Y]
def sklon(v):
    mx, mv = sum(Y) / len(Y), sum(v) / len(v); return sum((x - mx) * (q - mv) for x, q in zip(Y, v)) / sum((x - mx) ** 2 for x in Y)
random.seed(1); b0 = sklon(V); n = 5000; c = 0
for _ in range(n):
    v = V[:]; random.shuffle(v); c += abs(sklon(v)) >= abs(b0)
log('lineární trend', cz(10 * b0, 1), 'p. b. za desetiletí, permutační p =', c / n)
nul = [s for s in OK if okno(s, 2011, 2025)[0] == 0]
log('ani jednou od 2011:', len(nul), 'z', len(OK), '; dřív aspoň jednou', sum(okno(s, 1961, 1990)[0] > 0 for s in nul), sorted(M[s][0] for s in nul))
log('víc než dřív (1996–2025 × 1961–1990):', sum(podil(s, 1996, 2025) > podil(s, 1961, 1990) for s in OK), '; (2011–2025 × 1961–1990):', sum(podil(s, 2011, 2025) > podil(s, 1961, 1990) for s in OK), '; méně (2011–2025):', sum(podil(s, 2011, 2025) < podil(s, 1961, 1990) for s in OK))
for k in ('Praha', 'Brno Tuřany', 'Mošnov', 'Liberec', 'Plzeň', 'Olomouc Holice', 'Hradec Králové', 'Cheb', 'Karlovy Vary', 'Ústí nad Labem', 'Zlín', 'Lysá hora', 'Churáňov', 'Praděd', 'Svratouch', 'Přibyslav'):
    for s in D:
        if s in M and M[s][0].startswith(k): log(M[s][0], cz(M[s][3]), 'm', [okno(s, *o) for o in OB], 'naposledy', max((y for y in D[s] if D[s][y] >= 1), default=None), 'poslední údaj', max(D[s]))
L = {r['WSI']: float(r['VALUE']) for r in csv.DictReader(open(Z / 'snih-2412-2026-provozni.csv', encoding='utf-8'))}
se = [s for s in L if L[s] >= 1]
log('24. 12. 2026: stanic s údajem', len(L), 'se sněhem', len(se), '; pod 600 m', sum(M[s][3] < 600 for s in L), 'se sněhem', sum(M[s][3] < 600 for s in se), '; nad 600 m', sum(M[s][3] >= 600 for s in L), 'se sněhem', sum(M[s][3] >= 600 for s in se))
log(sorted([(M[s][3], M[s][0], L[s]) for s in se]))
log('Praha 2026', [(M[s][0], L[s]) for s in L if M[s][0].startswith('Praha')])

SCH = 'https://vega.github.io/schema/vega-lite/v5.json'; CFG = {'view': {'stroke': None}}
TEAL, ORANGE, INK, GREY = '#06677d', '#f76800', '#101432', '#bcbcb0'
SRC = '[ČHMÚ, denní výška sněhové pokrývky](https://opendata.chmi.cz/meteorology/climate/historical_csv/data/daily/snow/); výpočet DataTimes'
hod = [{'rok': y, 'p': round(v[0], 1), 't': cz(v[0]) + ' %', 'bile': 'ano' if v[0] >= 50 else 'ne', 'stanic': v[1]} for y, v in R.items()]
ch1 = {'$schema': SCH, 'title': {'text': f'Sníh aspoň na {{polovině stanic|{TEAL}}} ležel od roku 2011 na Štědrý den jednou', 'subtitle': f'Podíl z {len(OK)} meteorologických stanic, na kterých 24. prosince v 7 hodin ráno ležel aspoň centimetr sněhu'},
       'width': 'container', 'height': 280, 'config': CFG, 'data': {'values': hod},
       'mark': {'type': 'bar', 'cornerRadiusEnd': 1, 'width': {'band': .78}},
       'encoding': {'x': {'field': 'rok', 'type': 'ordinal', 'axis': {'title': None, 'values': [1961, 1970, 1980, 1990, 2000, 2010, 2025], 'labelAngle': 0, 'ticks': False, 'domain': False}},
                    'y': {'field': 'p', 'type': 'quantitative', 'scale': {'domain': [0, 100]}, 'axis': {'title': None, 'grid': False, 'ticks': False, 'domain': False, 'values': [0, 50, 100], 'labelExpr': "datum.value + ' %'"}},
                    'color': {'field': 'bile', 'type': 'nominal', 'legend': None, 'scale': {'domain': ['ano', 'ne'], 'range': [TEAL, GREY]}},
                    'tooltip': [{'field': 'rok', 'title': 'Štědrý den'}, {'field': 't', 'title': 'Stanice se sněhem'}, {'field': 'stanic', 'title': 'Stanic s údajem'}]}, '_source': SRC}
ch2 = {'$schema': SCH, 'title': {'text': f'V každé nadmořské výšce je sníh na Štědrý den {{dnes|{ORANGE}}} vzácnější než {{dřív|{TEAL}}}', 'subtitle': 'Podíl Štědrých dnů se sněhem, průměr stanic: 1961–1990 a 2011–2025'},
       'width': 'container', 'height': {'step': 46}, 'config': CFG, 'data': {'values': vyska},
       'encoding': {'y': {'field': 'pasmo', 'type': 'nominal', 'sort': [v['pasmo'] for v in vyska][::-1], 'axis': {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 13}},
                    'tooltip': [{'field': 'pasmo', 'title': 'Nadmořská výška'}, {'field': 't1', 'title': '1961–1990'}, {'field': 't30', 'title': '1996–2025'}, {'field': 't2', 'title': '2011–2025'}, {'field': 'n', 'title': 'Stanic'}]},
       'layer': [{'mark': {'type': 'rule', 'strokeWidth': 3, 'color': '#d8d4c4'}, 'encoding': {'x': {'field': 'p2', 'type': 'quantitative', 'scale': {'domain': [0, 90]}, 'axis': None}, 'x2': {'field': 'p1'}}},
                 {'mark': {'type': 'point', 'filled': True, 'size': 170, 'opacity': 1, 'color': TEAL}, 'encoding': {'x': {'field': 'p1', 'type': 'quantitative'}}},
                 {'mark': {'type': 'point', 'filled': True, 'size': 170, 'opacity': 1, 'color': ORANGE}, 'encoding': {'x': {'field': 'p2', 'type': 'quantitative'}}},
                 {'mark': {'type': 'text', 'align': 'left', 'dx': 12, 'fontWeight': 700, 'fontSize': 12, 'color': TEAL}, 'encoding': {'x': {'field': 'p1', 'type': 'quantitative'}, 'text': {'field': 't1'}}},
                 {'mark': {'type': 'text', 'align': 'right', 'dx': -12, 'fontWeight': 700, 'fontSize': 12, 'color': ORANGE}, 'encoding': {'x': {'field': 'p2', 'type': 'quantitative'}, 'text': {'field': 't2'}}}], '_source': SRC}
body = [{'n': M[s][0], 'lon': round(M[s][1], 4), 'lat': round(M[s][2], 4), 'v': cz(M[s][3]) + ' m', 'k': okno(s, 2011, 2025)[0], 't': f'{okno(s,2011,2025)[0]} z {okno(s,2011,2025)[1]}', 't0': f'{okno(s,1961,1990)[0]} z {okno(s,1961,1990)[1]}', 'nic': 'ani jednou' if okno(s, 2011, 2025)[0] == 0 else 'aspoň jednou'} for s in OK]
body.sort(key=lambda r: r['k'])
ch3 = {'$schema': SCH, 'title': {'text': f'Na {len(nul)} stanicích neležel od roku 2011 na Štědrý den sníh {{ani jednou|{ORANGE}}}', 'subtitle': 'Čím větší modrá tečka, tím víc Štědrých dnů se sněhem v letech 2011–2025'},
       'width': 'container', 'height': 340, 'config': CFG, 'projection': {'type': 'mercator'}, 'data': {'values': body},
       'mark': {'type': 'circle', 'opacity': .85, 'stroke': '#f8f6f0', 'strokeWidth': .6},
       'encoding': {'longitude': {'field': 'lon', 'type': 'quantitative'}, 'latitude': {'field': 'lat', 'type': 'quantitative'},
                    'size': {'field': 'k', 'type': 'quantitative', 'legend': None, 'scale': {'domain': [0, 15], 'range': [45, 420]}},
                    'color': {'field': 'nic', 'type': 'nominal', 'legend': None, 'scale': {'domain': ['ani jednou', 'aspoň jednou'], 'range': [ORANGE, TEAL]}},
                    'tooltip': [{'field': 'n', 'title': 'Stanice'}, {'field': 'v', 'title': 'Nadmořská výška'}, {'field': 't0', 'title': 'Bílé Štědré dny 1961–1990'}, {'field': 't', 'title': 'Bílé Štědré dny 2011–2025'}]}, '_source': SRC}
for n, c in (('bile-vanoce-po-letech', ch1), ('nadmorska-vyska', ch2), ('mapa-stanic', ch3)):
    (DATA / f'{n}.json').write_text(json.dumps(c, ensure_ascii=False, indent=None if n == 'mapa-stanic' else 1), encoding='utf-8')
(HERE / 'vystup.txt').write_text('\n'.join(out) + '\n', encoding='utf-8'); print('\n'.join(o[:1500] for o in out))
