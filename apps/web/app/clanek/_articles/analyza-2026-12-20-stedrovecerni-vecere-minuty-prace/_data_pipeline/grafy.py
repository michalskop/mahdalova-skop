"""Minutes of work needed to pay for a Christmas Eve dinner for four (article analyza-2026-12-20-…).

Sources (archive Desktop/datatimes/statisticka-data/cesko, or env CSU_DATA):
- average consumer prices, ČSÚ open data CEN0101D (2009–2025) and CEN0101N (2026),
  https://data.csu.gov.cz/opendata/sady/CEN0101D/distribuce/csv  (…/CEN0101N/…)
- ČSÚ „Česko od roku 1989 v číslech“, 27. 8. 2026: Tab. 03.04 prices in December, 13.07 wages, 13.11 minimum wage
- gross wage 3rd quarter 2026: 50 463 Kč (+5.8 % y/y), https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2026
Hourly net wage = net monthly wage / (365.2425/7*40/12 h). Run: python -I -X utf8 grafy.py
"""
import csv, json, os, pathlib, openpyxl, warnings
warnings.filterwarnings('ignore')
HERE = pathlib.Path(__file__).resolve().parent
DATA = HERE.parent / 'data'
def archiv():
    if os.environ.get('CSU_DATA'): return pathlib.Path(os.environ['CSU_DATA'])
    for p in HERE.parents:
        for q in (p / 'csu-data', p / 'statisticka-data' / 'cesko'):
            if q.exists(): return q
    raise SystemExit('archiv nenalezen, nastav CSU_DATA')
ARCH = archiv()
SOUHRN = ARCH / 'souhrn/cesko-od-1989/20260827/data'
TEAL, ORANGE, INK, GREY, PURPLE, CRIMSON = '#06677d', '#f76800', '#101432', '#bcbcb0', '#6267a3', '#de1743'
out = []
def log(*a): out.append(' '.join(str(x) for x in a))
def cz(x, d=0): return f'{x:,.{d}f}'.replace(',', '\u00a0').replace('.', ',')

P = {}
for k in ('CEN0101D', 'CEN0101N'):
    with open(ARCH / f'ceny/{k}/20261227/{k}.csv', encoding='utf-8-sig') as f:
        for r in csv.DictReader(f):
            if r['Území'] == 'Česko' and r['Hodnota']:
                P[(r['Druh zboží'], r['CasM'])] = float(r['Hodnota'])
def tab(n): return list(openpyxl.load_workbook(SOUHRN / f'32018126_{n}.xlsx', data_only=True).active.iter_rows(values_only=True))
W = {r[0]: r[3] for r in tab('1307') if isinstance(r[0], int)}
HOD = 365.2425 / 7 * 40 / 12
def cista(g):  # 2024+ : employee insurance 7.1 % + 4.5 %, income tax 15 % minus 2 570 Kč credit
    return g * (1 - .071 - .045) - max(0, g * .15 - 2570)
log('kontrola čisté mzdy 2025: vzorec', cz(cista(48670)), 'ČSÚ', cz(W[2025]))
G26, RUST = 50463, 1.058
W[2026] = cista(G26); W3_25 = cista(G26 / RUST)
log('čistá mzda 3. čtvrtletí 2026', cz(W[2026]), 'Kč, za hodinu', cz(W[2026] / HOD, 1), '; 3. čtvrtletí 2025', cz(W3_25), 'za hodinu', cz(W3_25 / HOD, 1))

B, V, MR, C, O, MO, ML = ('Konzumní brambory [1 kg]', 'Vejce slepičí čerstvá [10 ks]', 'Mrkev [1 kg]', 'Cibule suchá [1 kg]',
                         'Olej rostlinný [1 l]', 'Pšeničná mouka hladká [1 kg]', 'Mléko polotučné pasterované [1 l]')
SALAT = {B: 1.5, V: .8, MR: .3, C: .2, O: .3, MO: .15, ML: .2}
MASO = {'kapr': ['Kapr chlazený [1 kg]', 'Kapr chlazený, mražený [1 kg]'], 'vepřový řízek': ['Vepřová kýta bez kosti [1 kg]'],
        'rybí filé': ['Filé mražené [1 kg]'], 'losos': ['Losos filet [1 kg]']}
def cena(jm, m):
    return next((P[(j, m)] for j in jm if (j, m) in P), None)
def vecere(v, m):
    c = cena(MASO[v], m)
    if c is None or any((n, m) not in P for n in SALAT): return None
    return sum(q * P[(n, m)] for n, q in SALAT.items()) + .8 * c
rada = []
for y in range(2009, 2027):
    for v in MASO:
        k = vecere(v, f'{y}-11')
        if k is None: continue
        mi = k / (W[y] / HOD) * 60
        rada.append({'rok': y, 'vecere': v, 'kc': round(k, 1), 'min': round(mi, 3), 't_kc': cz(k) + '\u00a0Kč', 't_min': cz(mi) + '\u00a0minut'})
    log(y, {r['vecere']: (r['t_kc'], r['t_min']) for r in rada if r['rok'] == y})
g = lambda v, y: next(r for r in rada if r['rok'] == y and r['vecere'] == v)
for v in MASO:
    k = vecere(v, '2025-11'); a = k / (W3_25 / HOD) * 60
    log('srovnatelně mzda 3. čtvrtletí:', v, '11/2025', cz(k), 'Kč', cz(a, 1), 'min → 11/2026', g(v, 2026)['kc'], 'Kč', cz(g(v, 2026)['min'], 1), 'min; na osobu', cz(g(v, 2026)['kc'] / 4))
log('příloha 11/2025', cz(sum(q * P[(n, '2025-11')] for n, q in SALAT.items()), 1), '11/2026', cz(sum(q * P[(n, '2026-11')] for n, q in SALAT.items()), 1))
for n in list(SALAT) + [MASO[v][0] for v in MASO]:
    a, b = P.get((n, '2025-11')), P.get((n, '2026-11')); log('cena', n, a, '→', b, cz(100 * (b / a - 1), 1), '%')
# minimum wage
MIN = {2009: 8000, 2025: 20800, 2026: 22400}
T1311 = tab('1311')
log('min. mzda Tab. 13.11 (poslední řádky)', [r[:3] for r in T1311 if r[0] in (2009, 2025)] or T1311[-6:])
for y, n in ((2009, 8000 * .89), (2026, cista(22400))):
    for v in ('kapr', 'vepřový řízek'):
        log('minimální mzda', y, 'čistá', cz(n), 'za hodinu', cz(n / HOD, 1), v, cz(g(v, y)['kc'] / (n / HOD) * 60), 'minut')

# since 1989: meatless-era basket that ČSÚ has for the whole period (Tab. 03.04, December prices)
T = {}; R = tab('0304'); h = next(r for r in R if r[0] == 'Název')
for r in R:
    if r[0]:
        for y, v in zip(h[2:], r[2:]):
            if isinstance(y, int) and isinstance(v, (int, float)): T[(str(r[0]).strip(), y)] = v
Q = {'Konzumní brambory': 1.5, 'Vejce slepičí čerstvá': .8, 'Filé mražené': .8, 'Mléko polotučné pasterované': .25, 'Máslo čerstvé': .25, 'Cukr krystalový': .2}
od89 = []
for y in range(1989, 2026):
    c = sum(q * T[(k, y)] for k, q in Q.items()); mi = c / (W[y] / HOD) * 60
    od89.append({'rok': y, 'min': round(mi, 3), 't_min': cz(mi) + '\u00a0minut', 't_kc': cz(c) + ('\u00a0Kčs' if y < 1993 else '\u00a0Kč'), 'filé': round(T[('Filé mražené', y)], 2)})
    log('od 1989', y, od89[-1]['t_kc'], od89[-1]['t_min'], 'filé/kg', od89[-1]['filé'], 'čistá mzda', W[y])
log('1989 při 43 h týdně', cz(sum(q * T[(k, 1989)] for k, q in Q.items()) / (W[1989] / (365.2425 / 7 * 43 / 12)) * 60), 'minut')

SCH = 'https://vega.github.io/schema/vega-lite/v5.json'
CFG = {'view': {'stroke': None}}
dom, rng = ['kapr', 'vepřový řízek'], [TEAL, ORANGE]
d = [r for r in rada if r['vecere'] in dom]
def popisky(hod, f, prvni, posledni, dole, barva=None, fmt=None):
    # Vega-Lite nezna "align" v encoding (tise ho ignoruje) -> kazda skupina popisku ma vlastni vrstvu
    sk = {}
    for r in hod: sk.setdefault(('left' if r['rok'] == prvni else 'right' if r['rok'] == posledni else 'center', dole(r)), []).append(r)
    return [{'data': {'values': v}, 'mark': {'type': 'text', 'align': al, 'dx': 5 if al == 'left' and d else 0, 'dy': 17 if d else -14, 'fontWeight': 700, 'fontSize': 13, **({'color': barva} if barva else {})},
             'encoding': {'text': {'field': f, 'type': 'quantitative', 'format': fmt} if fmt else {'field': f}}} for (al, d), v in sk.items()]
konce = [r for r in d if r['rok'] in (2009, 2026)]
ch1 = {'$schema': SCH, 'title': {'text': f'Na večeři {{s kaprem|{TEAL}}} pracujeme {cz(g("kapr",2026)["min"])} minut, {{s řízkem|{ORANGE}}} {cz(g("vepřový řízek",2026)["min"])}',
       'subtitle': 'Kolik minut práce za průměrnou čistou mzdu stojí suroviny na večeři s bramborovým salátem pro čtyři, listopadové ceny'},
       'width': 'container', 'height': 300, 'config': CFG, 'data': {'values': d},
       'encoding': {'x': {'field': 'rok', 'type': 'quantitative', 'scale': {'domain': [2009, 2026]}, 'axis': {'title': None, 'format': 'd', 'grid': False, 'values': [2009, 2013, 2017, 2021, 2026], 'ticks': False, 'domain': False}},
                    'y': {'field': 'min', 'type': 'quantitative', 'scale': {'domain': [0, 120]}, 'axis': {'title': None, 'gridColor': '#e8e3d2', 'domain': False, 'ticks': False, 'values': [0, 30, 60, 90, 120], 'labelExpr': "datum.value + ' min'"}},
                    'color': {'field': 'vecere', 'type': 'nominal', 'legend': None, 'scale': {'domain': dom, 'range': rng}}},
       'layer': [{'mark': {'type': 'line', 'strokeWidth': 3}},
                 {'mark': {'type': 'point', 'filled': True, 'size': 45, 'opacity': 1}, 'encoding': {'tooltip': [{'field': 'vecere', 'title': 'Večeře'}, {'field': 'rok', 'title': 'Listopad'}, {'field': 't_min', 'title': 'Práce'}, {'field': 't_kc', 'title': 'Suroviny'}]}},
                 *popisky(konce, 'min', 2009, 2026, lambda r: r['vecere'] != 'kapr', fmt='.0f')],
       '_source': '[ČSÚ, průměrné ceny](https://data.csu.gov.cz/opendata/sady/CEN0101N/distribuce/csv) a [mzdy](https://csu.gov.cz/produkty/cesko-od-roku-1989-v-cislech-aktualizace-27-8-2026); výpočet DataTimes'}
v2 = sorted([r for r in rada if r['rok'] == 2026], key=lambda r: r['min'])
for r in v2: r['nazev'] = {'kapr': 'kapr', 'vepřový řízek': 'vepřový řízek', 'rybí filé': 'mražené rybí filé', 'losos': 'losos'}[r['vecere']]; r['popisek'] = f"{r['t_min']}, {r['t_kc']}"
ch2 = {'$schema': SCH, 'title': {'text': f'Losos stojí dvakrát víc práce než řízek', 'subtitle': 'Minuty práce za průměrnou čistou mzdu a cena surovin na večeři pro čtyři, listopad 2026'},
       'width': 'container', 'height': {'step': 44}, 'config': CFG, 'data': {'values': v2},
       'encoding': {'y': {'field': 'nazev', 'type': 'nominal', 'sort': [r['nazev'] for r in v2], 'axis': {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 13, 'labelLimit': 160}},
                    'x': {'field': 'min', 'type': 'quantitative', 'scale': {'domain': [0, 180]}, 'axis': None},
                    'tooltip': [{'field': 'nazev', 'title': 'Hlavní chod'}, {'field': 't_min', 'title': 'Práce'}, {'field': 't_kc', 'title': 'Suroviny'}]},
       'layer': [{'mark': {'type': 'bar', 'cornerRadiusEnd': 3, 'height': {'band': .66}, 'color': PURPLE}},
                 {'mark': {'type': 'text', 'align': 'left', 'dx': 6, 'fontWeight': 700, 'fontSize': 12, 'color': INK}, 'encoding': {'text': {'field': 'popisek'}}}],
       '_source': 'ČSÚ, průměrné ceny a mzdy; výpočet DataTimes'}
kl = [r for r in od89 if r['rok'] in (1989, 1991, 2009, 2025)]
ch3 = {'$schema': SCH, 'title': {'text': f'V roce 1991 stál stejný nákup {{{cz(next(r for r in od89 if r["rok"]==1991)["min"])} minut práce|{CRIMSON}}}, loni {cz(od89[-1]["min"])}',
       'subtitle': 'Minuty práce za průměrnou čistou mzdu na nákup potravin, které ČSÚ sleduje od roku 1989: brambory, vejce, mražené filé, mléko, máslo a cukr; prosincové ceny'},
       'width': 'container', 'height': 300, 'config': CFG, 'data': {'values': od89},
       'encoding': {'x': {'field': 'rok', 'type': 'quantitative', 'scale': {'domain': [1989, 2025]}, 'axis': {'title': None, 'format': 'd', 'grid': False, 'values': [1989, 2000, 2010, 2025], 'ticks': False, 'domain': False}},
                    'y': {'field': 'min', 'type': 'quantitative', 'scale': {'domain': [0, 450]}, 'axis': {'title': None, 'gridColor': '#e8e3d2', 'domain': False, 'ticks': False, 'values': [0, 150, 300, 450], 'labelExpr': "datum.value + ' min'"}}},
       'layer': [{'mark': {'type': 'line', 'strokeWidth': 3, 'color': PURPLE}},
                 {'mark': {'type': 'point', 'filled': True, 'size': 40, 'opacity': 1, 'color': PURPLE}, 'encoding': {'tooltip': [{'field': 'rok', 'title': 'Rok'}, {'field': 't_min', 'title': 'Práce'}, {'field': 't_kc', 'title': 'Nákup'}]}},
                 *popisky(kl, 'min', 1989, 2025, lambda r: r['rok'] in (1989, 2025), INK, '.0f')],
       '_source': '[ČSÚ, Česko od roku 1989 v číslech](https://csu.gov.cz/produkty/cesko-od-roku-1989-v-cislech-aktualizace-27-8-2026), Tab. 03.04 a 13.07; výpočet DataTimes'}
for n, c in (('minuty-kapr-rizek', ch1), ('minuty-hlavni-chod', ch2), ('minuty-od-1989', ch3)):
    (DATA / f'{n}.json').write_text(json.dumps(c, ensure_ascii=False, indent=1), encoding='utf-8')
(HERE / 'vystup.txt').write_text('\n'.join(out) + '\n', encoding='utf-8'); print('\n'.join(out))
