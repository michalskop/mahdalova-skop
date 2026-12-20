"""Charts for the article (series on mothers, part 2): builds data/*.json (Vega-Lite) from primary data.

Sources (downloaded by this script, nothing is copied from the draft):
- OECD Family Database, LMF1.2 Maternal employment (sheets Chart LMF1.2.C and Chart LMF1.2.F, data 2021),
  https://webfs.oecd.org/els-com/Family_Database/LMF_1_2_Maternal_Employment.xlsx
- Eurostat lfst_hheredch (2025, women 25-49, all ISCED levels), dissemination API.

Run:  python -I -X utf8 grafy.py   (needs openpyxl)
Writes ../data/*.json and prints every number used in the text to vystup.txt.
"""
import io
import json
import pathlib
import urllib.request

import openpyxl

HERE = pathlib.Path(__file__).resolve().parent
DATA = HERE.parent / 'data'
OECD_URL = 'https://webfs.oecd.org/els-com/Family_Database/LMF_1_2_Maternal_Employment.xlsx'
ES_URL = ('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hheredch?format=JSON&lang=EN'
          '&time=2025&sex=F&age=Y25-49&isced11=TOTAL' + ''.join(f'&geo={g}' for g in ['CZ', 'SK', 'HU', 'PL', 'AT', 'DE', 'EU27_2020']))

CZ_NAME = {'Czech Republic': 'Česko', 'Czechia': 'Česko', 'Slovak Republic': 'Slovensko', 'Hungary': 'Maďarsko', 'Poland': 'Polsko',
           'Austria': 'Rakousko', 'Germany': 'Německo', 'EU average': 'Průměr EU'}
GEO = {'CZ': 'Česko', 'SK': 'Slovensko', 'HU': 'Maďarsko', 'PL': 'Polsko', 'AT': 'Rakousko', 'DE': 'Německo', 'EU27_2020': 'Průměr EU'}

CRIMSON, EU, GREY, NAVY, INK = '#de1743', '#6267a3', '#bcbcb0', '#272a59', '#101432'
OECD_SRC = '[OECD Family Database, ukazatel LMF1.2 Maternal employment](https://www.oecd.org/en/data/datasets/oecd-family-database.html), data 2021, ženy 15–64 let'
ES_SRC = '[Eurostat, míra zaměstnanosti podle počtu a věku dětí (lfst_hheredch)](https://ec.europa.eu/eurostat/databrowser/view/lfst_hheredch/default/table?lang=en), 2025, ženy 25–49 let; výpočet DataTimes'
# footer '• data:' must fit on one line (DESIGN.md §10/3) – details go into the subtitle
OECD_SHORT = '[OECD Family Database, LMF1.2](https://www.oecd.org/en/data/datasets/oecd-family-database.html)'
ES_SHORT = '[Eurostat, lfst_hheredch](https://ec.europa.eu/eurostat/databrowser/view/lfst_hheredch/default/table?lang=en); výpočet DataTimes'

out = []
def log(*a):
    out.append(' '.join(str(x) for x in a))

def cz(x, d=1):
    return f'{x:.{d}f}'.replace('.', ',')

def get(url):
    with urllib.request.urlopen(url, timeout=120) as r:
        return r.read()

def sheet_rows(wb, name):
    rows = {}
    for row in wb[name].iter_rows(values_only=True):
        cells = [c for c in row if c is not None]
        for i, c in enumerate(cells):
            if isinstance(c, str) and c.strip() in CZ_NAME:
                vals = [v for v in cells[i + 1:] if isinstance(v, (int, float))]
                rows.setdefault(CZ_NAME[c.strip()], vals)
    return rows

wb = openpyxl.load_workbook(io.BytesIO(get(OECD_URL)), data_only=True, read_only=True)
lmf_c = sheet_rows(wb, 'Chart LMF1.2.C')  # [0-14, 0-2, 3-5, 6-14]
lmf_f = sheet_rows(wb, 'Chart LMF1.2.F')  # [total 0-2, working, maternity, parental, ...]

# ---- Shared chart helpers (docs/design/DESIGN.md §10: no frame, labelled gridlines #d4d4c8, direct labels inside the bar
# when they fit on the rendered width, otherwise right after it; one tooltip per category; legend via ChartLegend)
import re
NBSP = ' '
GRID = '#d4d4c8'
WHITE = '#ffffff'
LBL = 12.5  # px, bold – in-chart data labels


def lblpx(t):
    return len(t) * 7.2 + 18  # estimated label width in px (Roboto Condensed 12.5 bold)


def x_axis(values, fmt="datum.value + ' %'"):
    return {'title': None, 'grid': True, 'gridColor': GRID, 'domain': False, 'ticks': False,
            'values': values, 'labelExpr': fmt}


def y_axis(highlight=None):
    ax = {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 12.5, 'labelPadding': 8, 'labelLimit': 220}
    if highlight:
        ax['labelColor'] = {'expr': f"datum.value == '{highlight}' ? '{CRIMSON}' : '{INK}'"}
        ax['labelFontWeight'] = {'expr': f"datum.value == '{highlight}' ? 700 : 400"}
    return ax


def band(field, rows, xmin, xmax, title_field, sort):
    """Invisible full-row band above the marks: one tooltip per category (first field = header strip)."""
    keys = [k for k in rows[0] if k != field]
    return {
        'data': {'values': rows},
        'params': [{'name': 'hov', 'select': {'type': 'point', 'fields': [field], 'on': 'mouseover', 'clear': 'mouseout'}}],
        'mark': {'type': 'bar', 'cursor': 'default'},
        'encoding': {
            'y': {'field': field, 'type': 'nominal', 'sort': sort},
            'x': {'datum': xmin}, 'x2': {'datum': xmax},
            'color': {'value': INK},
            'fillOpacity': {'condition': {'param': 'hov', 'empty': False, 'value': 0.06}, 'value': 0},
            'tooltip': [{'field': field, 'title': title_field}] + [{'field': k, 'title': k} for k in keys],
        },
    }


def typo(spec):
    """Non-breaking spaces in title/subtitle: number + unit, one-letter prepositions/conjunctions."""
    for k in ('text', 'subtitle'):
        t = spec['title'][k]
        t = re.sub(r'(?<=\d) (?=[^\s\d–-])', NBSP, t)
        t = t.replace('(%, ', '(%,' + NBSP)
        spec['title'][k] = re.sub(r'(?<=[\s{])([vkszouaiVKSZOUAI]) ', lambda m: m[1] + NBSP, t)
    spec.setdefault('config', {})['view'] = {'stroke': None}
    return spec


# ---- Chart 1: Czechia vs EU by age of youngest child (OECD LMF1.2.C) – grouped bars
vek = ['0–2 roky', '3–5 let', '6–14 let']  # age of the youngest child
oblasti = ['Česko', 'Průměr EU']
barvy1 = {'Česko': CRIMSON, 'Průměr EU': EU}
v1, b1 = [], []
for i, s in enumerate(vek):
    row = {'skupina': s}
    for oblast in oblasti:
        val = round(lmf_c[oblast][i + 1], 1)
        t = f'{cz(val)} %'
        v1.append({'skupina': s, 'oblast': oblast, 'n': val, 't': t, 'minpx': lblpx(t)})
        row[oblast] = t
        log('LMF1.2.C', oblast, s, cz(val))
    b1.append(row)
X1 = 100
fits1 = f"datum.n / {X1} * width > datum.minpx"
y1 = {'field': 'skupina', 'type': 'nominal', 'sort': vek, 'axis': y_axis(), 'scale': {'paddingInner': 0.25}}
x1 = {'field': 'n', 'type': 'quantitative', 'scale': {'domain': [0, X1], 'nice': False}, 'axis': x_axis([0, 25, 50, 75, 100])}
yoff1 = {'field': 'oblast', 'sort': oblasti, 'scale': {'paddingInner': 0.1}}
chart1 = typo({
    '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
    'title': {
        'text': 'S batoletem pracuje v {Česku|' + CRIMSON + '} pětina matek, ve školkovém věku dítěte jsou Češky na {průměru EU|' + EU + '}',
        'subtitle': 'Zaměstnané matky podle věku nejmladšího dítěte (roky), ženy 15–64 let (%, 2021)',
    },
    'width': 'container', 'height': 230,
    '_toggle_legend': True,
    'data': {'values': v1},
    'encoding': {'color': {'field': 'oblast', 'type': 'nominal', 'legend': None, 'scale': {'domain': oblasti, 'range': [barvy1[o] for o in oblasti]}}},
    'layer': [
        {'mark': {'type': 'bar', 'cornerRadiusEnd': 3}, 'encoding': {'y': y1, 'yOffset': yoff1, 'x': x1}},
        {'mark': {'type': 'text', 'align': 'right', 'dx': -7, 'fontSize': LBL, 'fontWeight': 700},
         'encoding': {'y': y1, 'yOffset': yoff1, 'x': {'field': 'n', 'type': 'quantitative'}, 'color': {'value': WHITE},
                      'text': {'value': {'expr': f"{fits1} ? datum.t : ''"}}}},
        {'mark': {'type': 'text', 'align': 'left', 'dx': 6, 'fontSize': LBL, 'fontWeight': 700},
         'encoding': {'y': y1, 'yOffset': yoff1, 'x': {'field': 'n', 'type': 'quantitative'}, 'color': {'value': INK},
                      'text': {'value': {'expr': f"{fits1} ? '' : datum.t"}}}},
        band('skupina', b1, 0, X1, 'Nejmladší dítě', vek),
    ],
    '_source': OECD_SHORT,
})

# ---- Chart 2: mothers of children 0-2 by reason they count as employed (OECD LMF1.2.F) – stacked bars
kat = ['skutečně pracuje', 'na mateřské', 'na rodičovské']
zeme2 = ['Česko', 'Slovensko', 'Maďarsko', 'Polsko', 'Rakousko', 'Německo', 'Průměr EU']
v2, lab2, b2 = [], [], []
for z in zeme2:
    tot, prac, mat, rod = [round(x, 1) for x in lmf_f[z][:4]]
    log('LMF1.2.F', z, 'celkem', cz(tot), 'pracuje', cz(prac), 'mateřská', cz(mat), 'rodičovská', cz(rod))
    x0 = 0
    for k, val in zip(kat, [prac, mat, rod]):
        v2.append({'zeme': z, 'kategorie': k, 'x0': round(x0, 1), 'x1': round(x0 + val, 1)})
        x0 += val
    tp, tt = f'{cz(prac)} %', f'celkem {cz(tot)} %'
    lab2.append({'zeme': z, 'n': prac, 'tot': tot, 'tp': tp, 'tt': tt, 'ts': f'{cz(tot)} %', 'minpx': lblpx(tp)})
    b2.append({'zeme': z, 'skutečně pracuje': tp, 'na mateřské': f'{cz(mat)} %', 'na rodičovské': f'{cz(rod)} %',
               'statistika vede jako zaměstnané': f'{cz(tot)} %'})
# countries sorted from the data: share actually working, ascending (the finding is the low ones)
order2 = sorted(zeme2, key=lambda z: lmf_f[z][1])
X2 = 90
X2N = 150  # narrow screens (< 500 px plot): headroom so the label after the longest bar is not clipped
DMAX2 = f'(width < 500 ? {X2N} : {X2})'
fits2 = f"datum.n / {DMAX2} * width > datum.minpx"
y2 = {'field': 'zeme', 'type': 'nominal', 'sort': order2, 'axis': y_axis('Česko'), 'scale': {'paddingInner': 0.3}}
chart2 = typo({
    '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
    'title': {
        'text': 'S batoletem {skutečně pracuje|' + CRIMSON + '} na Slovensku a v Maďarsku podobně málo matek jako v Česku',
        'subtitle': 'Matky dětí do 3 let, které statistika vede jako zaměstnané, podle důvodu, ženy 15–64 let (%, 2021); za pruhem celkem',
    },
    'width': 'container', 'height': {'step': 34},
    '_toggle_legend': True,
    'data': {'values': v2},
    'encoding': {'color': {'field': 'kategorie', 'type': 'nominal', 'legend': None,
                           'scale': {'domain': kat, 'range': [CRIMSON, '#8f9dc9', '#d2d8e9']}}},
    'layer': [
        {'mark': {'type': 'bar'},
         'encoding': {'y': y2,
                      'x': {'field': 'x0', 'type': 'quantitative', 'scale': {'domainMin': 0, 'domainMax': {'expr': DMAX2}, 'nice': False}, 'axis': x_axis([0, 20, 40, 60, 80])},
                      'x2': {'field': 'x1'}}},
        {'data': {'values': lab2}, 'mark': {'type': 'text', 'align': 'right', 'dx': -7, 'fontSize': LBL, 'fontWeight': 700},
         'encoding': {'y': y2, 'x': {'field': 'n', 'type': 'quantitative'}, 'color': {'value': WHITE},
                      'text': {'value': {'expr': f"{fits2} ? datum.tp : ''"}}}},
        # one shared label after the row (DESIGN.md §10/2): the working share when it did not fit inside, then the total
        {'data': {'values': lab2}, 'mark': {'type': 'text', 'align': 'left', 'dx': 6, 'fontSize': LBL, 'fontWeight': 700},
         'encoding': {'y': y2, 'x': {'field': 'tot', 'type': 'quantitative'}, 'color': {'value': INK},
                      'text': {'value': {'expr': f"({fits2} ? '' : datum.tp + ' · ') + (width < 500 ? datum.ts : datum.tt)"}}}},
        band('zeme', b2, 0, {'expr': DMAX2}, 'Země', order2),
    ],
    '_source': OECD_SHORT,
})


# ---- Chart 3: dumbbell – employment of mothers of children under 6 vs childless women (Eurostat lfst_hheredch)
es = json.loads(get(ES_URL))
ids, size, dims, val = es['id'], es['size'], es['dimension'], es['value']
idx = {k: dims[k]['category']['index'] for k in ids}
def esv(**kw):
    pos = 0
    for k, s in zip(ids, size):
        pos = pos * s + idx[k][kw.get(k, next(iter(idx[k])))]
    return val[str(pos)]
v3, pts3, b3 = [], [], []
SER = ['ženy bez dětí', 'matky dítěte do 6 let']
for g, z in GEO.items():
    m, b = esv(n_child='TOTAL', agechild='Y_LT6', geo=g), esv(n_child='0', agechild='NAP', geo=g)
    s611 = esv(n_child='TOTAL', agechild='Y6-11', geo=g)
    pomer = round(100 * m / b, 1)
    rozdil = round(b - m, 1)
    log('lfst_hheredch', z, 'matky <6', cz(m), 'bez dětí', cz(b), 'matky 6-11', cz(s611), 'poměr', cz(pomer), 'rozdíl p. b.', cz(rozdil))
    v3.append({'zeme': z, 'matky': m, 'bezdetne': b, 'rozdil': rozdil, 'l_roz': f'o{NBSP}{round(rozdil):d}{NBSP}b.'})
    pts3 += [{'zeme': z, 'rada': SER[0], 'n': b}, {'zeme': z, 'rada': SER[1], 'n': m}]
    b3.append({'zeme': z, SER[0]: f'{cz(b)} %', SER[1]: f'{cz(m)} %', 'rozdíl': f'{cz(rozdil)} p.{NBSP}b.'})
order3 = [d['zeme'] for d in sorted(v3, key=lambda d: -d['rozdil'])]  # sorted from the data: biggest gap first
ORANGE, TEAL, RULE = '#f76800', '#06677d', '#bcbcb0'
X3 = (40, 100)
DMAX3 = '(width < 500 ? 109 : 100)'  # narrow screens: room for the gap label after the last dot
y3 = {'field': 'zeme', 'type': 'nominal', 'sort': order3, 'axis': y_axis('Česko')}
chart3 = typo({
    '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
    'title': {
        'text': 'Česko má mezi {matkami malých dětí|' + ORANGE + '} a {ženami bez dětí|' + TEAL + '} největší rozdíl v zaměstnanosti ve střední Evropě',
        'subtitle': 'Zaměstnané ženy ve věku 25–49 let (%, 2025); matky = nejmladší dítě do 6 let. Vpravo rozdíl v procentních bodech',
    },
    'width': 'container', 'height': {'step': 34},
    '_toggle_legend': True,
    'data': {'values': pts3},
    'encoding': {'color': {'field': 'rada', 'type': 'nominal', 'legend': None, 'scale': {'domain': SER, 'range': [TEAL, ORANGE]}}},
    'layer': [
        {'data': {'values': v3}, 'mark': {'type': 'rule', 'strokeWidth': 3},
         'encoding': {'y': y3, 'color': {'value': RULE},
                      'x': {'field': 'matky', 'type': 'quantitative', 'scale': {'domainMin': X3[0], 'domainMax': {'expr': DMAX3}, 'nice': False}, 'axis': x_axis([40, 60, 80, 100])},
                      'x2': {'field': 'bezdetne'}}},
        {'mark': {'type': 'circle', 'size': 150, 'opacity': 1},
         'encoding': {'y': y3, 'x': {'field': 'n', 'type': 'quantitative'}}},
        {'data': {'values': v3}, 'mark': {'type': 'text', 'align': 'left', 'dx': 11, 'fontSize': LBL, 'fontWeight': 700},
         'encoding': {'y': y3, 'x': {'field': 'bezdetne', 'type': 'quantitative'}, 'color': {'value': INK}, 'text': {'field': 'l_roz'}}},
        band('zeme', b3, X3[0], {'expr': DMAX3}, 'Země', order3),
    ],
    '_source': ES_SHORT,
})


# ---- Context for the text (no chart): why the two groups differ – family policy
# Paid leave available to mothers (OECD Family Database PF2.1, Table PF2.1.A, column 7, entitlements as of April 2026)
PF21_URL = 'https://webfs.oecd.org/els-com/Family_Database/PF2_1_Parental_leave_systems.xlsx'
pf = sheet_rows(openpyxl.load_workbook(io.BytesIO(get(PF21_URL)), data_only=True, read_only=True), 'Table PF2.1.A')
for z in ['Česko', 'Slovensko', 'Maďarsko', 'Polsko', 'Rakousko', 'Německo', 'Průměr EU']:
    vals = pf[z]
    tydny = vals[6] if len(vals) > 6 else vals[2]  # EU average row has only the three lengths
    log('PF2.1.A', z, 'placená mateřská + rodičovská pro matku (týdny)', round(tydny))
# Children under 3 in formal childcare, any hours (Eurostat ilc_caindformal, 2025): 100 - share with 0 hours
CC_URL = ('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_caindformal?format=JSON&lang=EN'
          '&time=2025&age=Y_LT3&duration=H0' + ''.join(f'&geo={g}' for g in GEO))
cc = json.loads(get(CC_URL))
cc_geo = cc['dimension']['geo']['category']['index']
for g, z in GEO.items():
    log('ilc_caindformal', z, 'děti do 3 let v jeslích/školce (%)', cz(100 - cc['value'][str(cc_geo[g])]))

# Two groups for the headline: average share actually working, CZ+SK+HU vs PL+DE+AT
g1 = [lmf_f[z][1] for z in ['Česko', 'Slovensko', 'Maďarsko']]
g2 = [lmf_f[z][1] for z in ['Polsko', 'Německo', 'Rakousko']]
log('LMF1.2.F skupiny', 'CZ+SK+HU průměr', cz(sum(g1) / 3), 'PL+DE+AT průměr', cz(sum(g2) / 3),
    'poměr', cz(sum(g2) / sum(g1), 2), 'nejmenší poměr mezi skupinami', cz(min(g2) / max(g1), 2), 'největší', cz(max(g2) / min(g1), 2))

DATA.mkdir(exist_ok=True)
for name, spec in [('matky-podle-veku-ditete', chart1), ('matky-batolat-pracuje-vs-rodicovska', chart2), ('matky-vs-bezdetne', chart3)]:
    (DATA / f'{name}.json').write_text(json.dumps(spec, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(HERE / 'vystup.txt').write_text('\n'.join(out) + '\n', encoding='utf-8')
print('\n'.join(out))
