"""Data and charts for analyza-2026-12-27-zeny-ve-vede-granty (women in GAČR EXPRO grants).

Every number used in the article text, charts and map is computed or checked here and printed to vystup.txt.

Sources (downloaded by this script into zdroje/, which is not committed):
- GA ČR, Oznámení výsledků EXPRO 2027 / 2025 / 2023 (PDF) – lists of funded projects
- GA ČR, Zpráva o činnosti za rok 2020 (s. 33–34) and 2024 (s. 29–30) – gender of applicants
- Poncarová & Linková, Postavení žen v české vědě. Monitorovací zpráva za rok 2024, SOÚ AV ČR (Zenodo, 8. 12. 2026), s. 50
- Eurostat rd_p_femres (share of female researchers, head count, all sectors)
- Eurostat ilc_caindformal (children under 3 in formal childcare, 100 % minus "zero hours")
- expro_resitele.csv – funded EXPRO projects 2019–2027 with PI gender, compiled from gacr.cz/seznam-expro
  and the results PDFs (gender from first name, checked on institutional pages; see column jistota_urceni_pohlavi)

Run:  python -I -X utf8 grafy.py   (needs pymupdf)
"""
import csv
import json
import pathlib
import urllib.request

import pymupdf

HERE = pathlib.Path(__file__).resolve().parent
DATA = HERE.parent / 'data'
SRC = HERE / 'zdroje'
SRC.mkdir(exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

ORANGE, TEAL, CRIMSON, INK, GREY, GRID, LIGHT = '#f76800', '#06677d', '#de1743', '#101432', '#bcbcb0', '#d4d4c8', '#f3f1e9'

out = []


def log(*a):
    out.append(' '.join(str(x) for x in a))


def cz(x, d=1):
    return f'{x:.{d}f}'.replace('.', ',')


def get(url, name=None):
    path = SRC / name if name else None
    if path and path.exists():
        return path.read_bytes()
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as r:
        b = r.read()
    if path:
        path.write_bytes(b)
    return b


def pdf_text(url, name, pages=None):
    get(url, name)
    doc = pymupdf.open(SRC / name)
    rng = pages if pages else range(len(doc))
    return '\n'.join(doc[i].get_text() for i in rng)


def must(text, phrase, label):
    flat = ' '.join(text.split())
    assert phrase in flat, f'{label}: "{phrase}" not found in source'
    log(f'  OK v originálu [{label}]: „{phrase}“')


# ---------------------------------------------------------------- 1. GA ČR: applicants and funded by gender
log('== 1. GA ČR – pohlaví navrhovatelů (ověřeno v originálních PDF) ==')
z2020 = pdf_text('https://gacr.cz/download-attachment/49366', 'zprava2020.pdf')
must(z2020, 'celkem 121 návrhů projektů. Určit, zda se jedná o muže či ženu, bylo možné u 118 návrhů projektů. Ženami bylo podáno celkem 15 návrhů projektů (tj. 12,7 %), z nichž byly financovány 2 projekty (tj. 12,5 %)', 'EXPRO 2021')
z2024 = pdf_text('https://gacr.cz/download-attachment/55291', 'zprava2024.pdf')
must(z2024, '2 291 návrhů projektů. Ženami v roli navrhovatele bylo podáno celkem 621 návrhů projektů (tj. 27,1 %), z nichž 92 projektům byla přidělena podpora (tj. 21,6 %)', 'standardní 2025')
must(z2024, 'hodnoceno celkem 159 návrhů projektů. Ženami bylo podáno celkem 52 návrhů projektů (tj. 32,7 %)', 'JUNIOR STAR 2025 – návrhy')
must(z2024, 'byl financován 1 projekt (tj. 5,3 %)', 'JUNIOR STAR 2025 – podpořené')
sou = get('https://zenodo.org/api/records/24978677/files/Postaveni-zen-v-ceske-vede-2024-CZ%20(002)-2026.pdf/content', 'sou2024.pdf')
sou_t = '\n'.join(p.get_text() for p in pymupdf.open(SRC / 'sou2024.pdf'))
must(sou_t, 'U bilaterálních projektů a EXPRO nezískaly ženy žádný grant, přičemž podaly dva bilaterální projekty a 14 projektů EXPRO (muži uspěli v 15 z 97 podaných grantů)', 'EXPRO 2025 (SOÚ: soutěž 2024)')
must(sou_t, 'V případě JUNIOR STAR je úspěšnost žen 1,8 % oproti 16,5 % u mužů', 'JUNIOR STAR (SOÚ)')

# success rates (own calculation)
ex21_w, ex21_wf, ex21_n, ex21_f = 15, 2, 118, 16
log(f'EXPRO 2021: úspěšnost žen {ex21_wf}/{ex21_w} = {cz(100*ex21_wf/ex21_w)} %, mužů {ex21_f-ex21_wf}/{ex21_n-ex21_w} = {cz(100*(ex21_f-ex21_wf)/(ex21_n-ex21_w))} %')
ex25_w, ex25_m, ex25_mf = 14, 97, 15
log(f'EXPRO 2025: ženy 0/{ex25_w}, muži {ex25_mf}/{ex25_m} = {cz(100*ex25_mf/ex25_m)} %; podíl žen mezi návrhy {ex25_w}/{ex25_w+ex25_m} = {cz(100*ex25_w/(ex25_w+ex25_m))} %')
js_w, js_n, js_f = 52, 159, 19
log(f'JUNIOR STAR 2025: ženy 1/{js_w} = {cz(100/js_w)} %, muži {js_f-1}/{js_n-js_w} = {cz(100*(js_f-1)/(js_n-js_w))} %')
st_w, st_n, st_wf_share = 621, 2291, 21.6
log(f'Standardní 2025: podíl žen mezi návrhy {cz(100*st_w/st_n)} %, mezi podpořenými {cz(st_wf_share)} %')

# ---------------------------------------------------------------- 2. EXPRO funded PIs by year
log('\n== 2. Řešitelé EXPRO 2019–2027 (expro_resitele.csv) ==')
rows = list(csv.DictReader(open(HERE / 'expro_resitele.csv', encoding='utf-8-sig')))
years = sorted({r['rok_zahajeni'] for r in rows})
by = {y: {'žena': 0, 'muž': 0} for y in years}
for r in rows:
    by[r['rok_zahajeni']][r['pohlavi']] += 1
for y in years:
    log(f'{y}: ženy {by[y]["žena"]}, muži {by[y]["muž"]}')
tw = sum(v['žena'] for v in by.values())
tn = len(rows)
log(f'Celkem: ženy {tw} z {tn} = {cz(100*tw/tn)} %')
log('Pozn.: Zpráva o činnosti 2020 uvádí pro rok 2021 16 podpořených projektů (z toho 2 ženy), seznam na webu má 15 jmen.')
# check the two latest calls against the official PDFs
t27 = pdf_text('https://gacr.cz/vysledky-expro-js-2027/vysledky-EXPRO-2027.pdf', 'expro2027.pdf')
t25 = pdf_text('https://gacr.cz/download-attachment/54036.pdf', 'expro2025.pdf')
for y, t in (('2027', t27), ('2025', t25)):
    flat = ' '.join(t.split())
    names = [r['resitel'] for r in rows if r['rok_zahajeni'] == y]
    missing = [n for n in names if n.split()[-1] not in flat]
    log(f'{y}: {len(names)} řešitelů v tabulce, příjmení nenalezené v oficiálním PDF: {missing or "žádné"}')
    assert not missing

# chance: all-male outcome if women apply at 2025 share and succeed equally (binomial approximation)
p = ex25_w / (ex25_w + ex25_m)
for k in (16, 31):
    log(f'Pravděpodobnost, že z {k} grantů nezíská žádná žena, při {cz(100*p)} % žadatelek a stejné šanci: {cz(100*(1-p)**k)} %')

expro_vals = []
for y in years:
    expro_vals.append({'rok': y, 'pohlavi': 'ženy', 'n': by[y]['žena']})
    expro_vals.append({'rok': y, 'pohlavi': 'muži', 'n': by[y]['muž']})
expro_chart = {
    '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
    'title': {'text': f'Z {tn} projektů EXPRO od roku 2019 vedou {{ženy|{ORANGE}}} {tw}, {{muži|{TEAL}}} {tn-tw}',
              'subtitle': 'Řešitelé podpořených projektů podle roku zahájení; nad sloupcem počet žen z celku. Od roku 2021 se soutěž vypisuje jednou za dva roky'},
    'width': 'container', 'height': 260, '_toggle_legend': True,
    'data': {'values': expro_vals},
    'layer': [{
    'mark': {'type': 'bar', 'width': {'band': 0.7}},
    'encoding': {
        'x': {'field': 'rok', 'type': 'ordinal', 'axis': {'title': None, 'labelAngle': 0, 'domain': False, 'ticks': False, 'labelFontSize': 12.5}},
        'y': {'field': 'n', 'type': 'quantitative', 'stack': True,
              'axis': {'title': None, 'grid': True, 'gridColor': GRID, 'domain': False, 'ticks': False, 'values': [0, 10, 20, 30]}},
        'color': {'field': 'pohlavi', 'type': 'nominal', 'legend': None,
                  'scale': {'domain': ['ženy', 'muži'], 'range': [ORANGE, TEAL]}},
        'order': {'field': 'pohlavi', 'sort': 'descending'},
        'tooltip': [{'field': 'rok', 'title': 'Rok zahájení'}, {'field': 'pohlavi', 'title': 'Řešitelé'}, {'field': 'n', 'title': 'Počet'}],
    }}, {
    'data': {'values': [{'rok': y, 'celkem': by[y]['žena'] + by[y]['muž'], 't': f"{by[y]['žena']} z {by[y]['žena'] + by[y]['muž']}"} for y in years]},
    'mark': {'type': 'text', 'dy': -9, 'fontSize': 12.5, 'fontWeight': 700, 'color': ORANGE},
    'encoding': {'x': {'field': 'rok', 'type': 'ordinal'}, 'y': {'field': 'celkem', 'type': 'quantitative'}, 'text': {'field': 't'}}}],
    'config': {'view': {'stroke': None}},
}
(DATA / 'expro-resitele.json').write_text(json.dumps(expro_chart, ensure_ascii=False, indent=1), encoding='utf-8')

# ---------------------------------------------------------------- 3. where women drop out: applicants vs funded
cats = [
    ('Standardní projekty 2025', 100 * st_w / st_n, st_wf_share, f'{st_w} z {st_n:,} návrhů'.replace(',', ' '), '92 projektů'),
    ('JUNIOR STAR 2025', 100 * js_w / js_n, 100 * 1 / js_f, f'{js_w} ze {js_n} návrhů', f'1 z {js_f}'),
    ('EXPRO 2021', 100 * ex21_w / ex21_n, 100 * ex21_wf / ex21_f, f'{ex21_w} ze {ex21_n} návrhů', f'{ex21_wf} z {ex21_f}'),
    ('EXPRO 2025', 100 * ex25_w / (ex25_w + ex25_m), 0.0, f'{ex25_w} ze {ex25_w+ex25_m} návrhů', f'0 z {ex25_mf}'),
]
vals = []
for c, a, f, ta, tf in cats:
    log(f'{c}: ženy mezi navrhovateli {cz(a)} %, mezi podpořenými {cz(f)} %')
    vals.append({'soutez': c, 'rada': 'podané návrhy', 'v': round(a, 1), 't': f'{cz(a)} %', 'pocet': ta})
    vals.append({'soutez': c, 'rada': 'podpořené projekty', 'v': round(f, 1), 't': f'{cz(f)} %', 'pocet': tf})
order = [c[0] for c in cats]
RADY = ['podané návrhy', 'podpořené projekty']
funnel = {
    '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
    'title': {'text': f'Do EXPRO podávají ženy jen osminu {{návrhů|{GREY}}}. V JUNIOR STAR ubývají až mezi {{podpořenými|{ORANGE}}}',
              'subtitle': 'Podíl žen mezi navrhovateli a mezi řešiteli podpořených projektů (%). Rok = zahájení projektů'},
    'width': 'container', 'height': {'step': 26}, '_toggle_legend': True,
    'data': {'values': vals},
    'encoding': {
        'y': {'field': 'soutez', 'type': 'nominal', 'sort': order,
              'axis': {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 12.5, 'labelPadding': 8, 'labelLimit': 220}},
        'yOffset': {'field': 'rada', 'sort': RADY},
        'x': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': [0, 40], 'nice': False},
              'axis': {'title': None, 'grid': True, 'gridColor': GRID, 'domain': False, 'ticks': False,
                       'values': [0, 10, 20, 30, 40], 'labelExpr': "datum.value + ' %'"}},
    },
    'layer': [
        {'mark': {'type': 'bar', 'height': {'band': 0.85}},
         'encoding': {'color': {'field': 'rada', 'type': 'nominal', 'legend': None, 'scale': {'domain': RADY, 'range': [GREY, ORANGE]}},
                      'tooltip': [{'field': 'soutez', 'title': 'Soutěž'}, {'field': 'rada', 'title': 'Ženy mezi'},
                                  {'field': 't', 'title': 'Podíl'}, {'field': 'pocet', 'title': 'Počet'}]}},
        {'mark': {'type': 'text', 'align': 'left', 'dx': 5, 'fontSize': 12, 'fontWeight': 700, 'color': INK},
         'encoding': {'text': {'field': 't'}}},
    ],
    'config': {'view': {'stroke': None}},
}
(DATA / 'zeny-navrhy-vs-podpora.json').write_text(json.dumps(funnel, ensure_ascii=False, indent=1), encoding='utf-8')

# ---------------------------------------------------------------- 4. Europe: women researchers + childcare under 3
log('\n== 4. Evropa (Eurostat) ==')
COUNTRIES = {  # ISO2 (Eurostat) : (ISO numeric for world-atlas, Czech name, post-communist)
    'AT': ('040', 'Rakousko', 0), 'BE': ('056', 'Belgie', 0), 'BG': ('100', 'Bulharsko', 1), 'HR': ('191', 'Chorvatsko', 1),
    'CY': ('196', 'Kypr', 0), 'CZ': ('203', 'Česko', 1), 'DK': ('208', 'Dánsko', 0), 'EE': ('233', 'Estonsko', 1),
    'FI': ('246', 'Finsko', 0), 'FR': ('250', 'Francie', 0), 'DE': ('276', 'Německo', 0), 'EL': ('300', 'Řecko', 0),
    'HU': ('348', 'Maďarsko', 1), 'IE': ('372', 'Irsko', 0), 'IT': ('380', 'Itálie', 0), 'LV': ('428', 'Lotyšsko', 1),
    'LT': ('440', 'Litva', 1), 'LU': ('442', 'Lucembursko', 0), 'MT': ('470', 'Malta', 0), 'NL': ('528', 'Nizozemsko', 0),
    'PL': ('616', 'Polsko', 1), 'PT': ('620', 'Portugalsko', 0), 'RO': ('642', 'Rumunsko', 1), 'SK': ('703', 'Slovensko', 1),
    'SI': ('705', 'Slovinsko', 1), 'ES': ('724', 'Španělsko', 0), 'SE': ('752', 'Švédsko', 0),
    'NO': ('578', 'Norsko', 0), 'IS': ('352', 'Island', 0), 'CH': ('756', 'Švýcarsko', 0), 'UK': ('826', 'Spojené království', 0),
    'RS': ('688', 'Srbsko', 1), 'ME': ('499', 'Černá Hora', 1), 'MK': ('807', 'Severní Makedonie', 1), 'AL': ('008', 'Albánie', 1),
    'BA': ('070', 'Bosna a Hercegovina', 1), 'TR': ('792', 'Turecko', 0),
}
EU27 = [k for k in COUNTRIES if k not in ('NO', 'IS', 'CH', 'UK', 'RS', 'ME', 'MK', 'AL', 'BA', 'TR')]


def eurostat(ds, params):
    geo = ''.join(f'&geo={g}' for g in list(COUNTRIES) + ['EU27_2020'])
    url = f'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{ds}?format=JSON&lang=EN&sinceTimePeriod=2018{params}{geo}'
    d = json.loads(get(url))
    dims = d['id']
    sizes = d['size']
    cats = {k: {v: i for v, i in d['dimension'][k]['category']['index'].items()} for k in dims}
    res = {}
    for flat, val in d['value'].items():
        idx = int(flat)
        coord = {}
        for k, s in zip(reversed(dims), reversed(sizes)):
            coord[k] = idx % s
            idx //= s
        key = {k: [c for c, i in cats[k].items() if i == coord[k]][0] for k in dims}
        res[tuple(key[k] for k in dims)] = val
    return dims, res


def latest(dims, res, fixed):
    out_ = {}
    for key, val in res.items():
        kd = dict(zip(dims, key))
        if all(kd[k] == v for k, v in fixed.items()):
            g, t = kd['geo'], int(kd['time'])
            if g not in out_ or t > out_[g][1]:
                out_[g] = (val, t)
    return out_


dims, res = eurostat('rd_p_femres', '&sectperf=TOTAL&unit=PC_HC')
fem = latest(dims, res, {'sectperf': 'TOTAL', 'unit': 'PC_HC'})
dims, res = eurostat('ilc_caindformal', '&age=Y_LT3&duration=H0&unit=PC')
h0 = latest(dims, res, {'age': 'Y_LT3', 'duration': 'H0', 'unit': 'PC'})
care = {g: (round(100 - v, 1), t) for g, (v, t) in h0.items()}

for name, dct in (('Ženy mezi výzkumníky (HC, všechny sektory)', fem), ('Děti do 3 let ve formální péči', care)):
    eu = [(g, v, t) for g, (v, t) in dct.items() if g in EU27]
    eu.sort(key=lambda x: x[1])
    log(f'-- {name}: EU27 průměr {dct.get("EU27_2020")}')
    log('   pořadí EU27 od nejnižší: ' + ', '.join(f'{COUNTRIES[g][1]} {cz(v)} ({t})' for g, v, t in eu))
    pc = [v for g, v, t in eu if COUNTRIES[g][2]]
    ot = [v for g, v, t in eu if not COUNTRIES[g][2]]
    log(f'   nevážený průměr: postkomunistické EU {cz(sum(pc)/len(pc))} (n={len(pc)}), ostatní EU {cz(sum(ot)/len(ot))} (n={len(ot)})')
    log(f'   Česko: {cz(dct["CZ"][0])} ({dct["CZ"][1]}), pořadí {[g for g, _, _ in eu].index("CZ")+1}. nejnižší z {len(eu)}')

# --- Mapy: podíl žen mezi výzkumníky zvlášť na vysokých školách (HES) a ve firmách (BES) ---
# Celkový podíl (fem, TOTAL) míchá oba světy: kde velkou část výzkumníků zaměstnávají firmy, vychází nízko
# (rozklad a korelace ve skriptu sektory.py). Obě mapy mají stejnou barevnou škálu, aby šly porovnat.
dims, res = eurostat('rd_p_femres', '&unit=PC_HC')
fem_s = {sct: latest(dims, res, {'sectperf': sct, 'unit': 'PC_HC'}) for sct in ('HES', 'BES')}
for sct, jm in (('HES', 'vysoké školy'), ('BES', 'firmy')):
    eu = sorted(((g, v) for g, (v, t) in fem_s[sct].items() if g in EU27), key=lambda x: x[1])
    log(f'Mapa {jm}: EU27 {cz(fem_s[sct]["EU27_2020"][0])} ({fem_s[sct]["EU27_2020"][1]}), Česko {cz(fem_s[sct]["CZ"][0])} ({fem_s[sct]["CZ"][1]}), '
        f'pořadí Česka {[g for g, _ in eu].index("CZ") + 1}. nejnižší z {len(eu)}; nejvýš {COUNTRIES[eu[-1][0]][1]} {cz(eu[-1][1])}')
celkem_vals = [{'zeme': COUNTRIES[g][1], 'v': round(v, 1), 'rok': str(t)} for g, (v, t) in fem.items() if g in EU27]
(DATA / 'vyzkumnice-celkem.json').write_text(json.dumps({'data': {'values': celkem_vals}}, ensure_ascii=False, indent=1), encoding='utf-8')

# výřez: EU bez Kypru (leží mimo, uvedeno v popisku), Ukrajina a Turecko jen naznačené na okraji
europe_box = {'type': 'Feature', 'geometry': {'type': 'Polygon', 'coordinates': [[[-9, 36], [-9, 70], [30, 70], [30, 36], [-9, 36]]]}}
TOPO = {'url': '/specialy/dpbp/data/world-countries-110m.json', 'format': {'type': 'topojson', 'feature': 'countries'}}
SKALA = {'domain': [15, 25, 35, 45, 55], 'range': ['#522a7a', '#9f319e', '#de1743', '#f76800', '#ffcf02'], 'clamp': True}


def mapa_sektor(sct, titulek, podtitulek, soubor):
    vals = []
    for g, (num, nm, pc) in COUNTRIES.items():
        if g in fem_s[sct]:
            v, t = fem_s[sct][g]
            vals.append({'id': num, 'zeme': nm, 'v': round(v, 1), 't': f'{cz(v)} %', 'rok': str(t)})
    spec = {
        '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
        'title': {'text': titulek, 'subtitle': podtitulek},
        'width': 'container', 'height': 520,
        'projection': {'type': 'azimuthalEqualArea', 'rotate': [-11, -53], 'fit': europe_box},
        'layer': [
            {'data': TOPO, 'mark': {'type': 'geoshape', 'stroke': '#f8f6f0', 'strokeWidth': 0.5, 'clip': True},
             'encoding': {'color': {'value': LIGHT}}},
            {'data': TOPO,
             'transform': [{'lookup': 'id', 'from': {'data': {'values': vals}, 'key': 'id', 'fields': ['zeme', 'v', 't', 'rok']}},
                           {'filter': 'isValid(datum.v)'}],
             'mark': {'type': 'geoshape', 'stroke': '#f8f6f0', 'strokeWidth': 0.6, 'clip': True},
             'encoding': {
                 'color': {'field': 'v', 'type': 'quantitative', 'title': None, 'scale': SKALA,
                           'legend': {'orient': 'bottom', 'direction': 'horizontal', 'gradientLength': 240, 'title': None,
                                      'values': [15, 35, 55], 'labelExpr': "datum.value + ' %'"}},
                 'tooltip': [{'field': 'zeme', 'title': 'Země'}, {'field': 't', 'title': 'Ženy mezi výzkumníky'}, {'field': 'rok', 'title': 'Rok'}]}},
            {'data': TOPO, 'transform': [{'filter': "datum.id == '203'"}],
             'mark': {'type': 'geoshape', 'fill': None, 'stroke': '#f8f6f0', 'strokeWidth': 2.6, 'clip': True}},
        ],
        'config': {'view': {'stroke': None}},
    }
    (DATA / soubor).write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding='utf-8')


cz_h, eu_h = fem_s['HES']['CZ'][0], fem_s['HES']['EU27_2020'][0]
cz_b, eu_b = fem_s['BES']['CZ'][0], fem_s['BES']['EU27_2020'][0]
mapa_sektor('HES', 'Na vysokých školách je výzkumnic v\u00a0Evropě skoro polovina. Česko je poslední',
            f'Ženy mezi výzkumníky na vysokých školách (%, počet osob, poslední dostupný rok). Průměr EU {cz(eu_h)} %, Česko {cz(cz_h)} %, bíle ohraničené',
            'mapa-vyzkumnice-vs.json')
mapa_sektor('BES', 'Ve firemním výzkumu tvoří ženy menšinu všude. V\u00a0Česku jen šestinu',
            f'Ženy mezi výzkumníky ve firmách (%, počet osob, poslední dostupný rok). Průměr EU {cz(eu_b)} %, Česko {cz(cz_b)} %, bíle ohraničené',
            'mapa-vyzkumnice-firmy.json')

care_vals = []
for g in EU27:
    if g in care:
        v, t = care[g]
        care_vals.append({'zeme': COUNTRIES[g][1], 'v': v, 't': f'{cz(v)} %', 'skupina': 'postkomunistická země' if COUNTRIES[g][2] else 'ostatní EU', 'rok': str(t)})
care_vals.append({'zeme': 'Průměr EU', 'v': care['EU27_2020'][0], 't': f'{cz(care["EU27_2020"][0])} %', 'skupina': 'průměr', 'rok': str(care['EU27_2020'][1])})
care_vals.sort(key=lambda r: r['v'])
care_order = [r['zeme'] for r in care_vals]
n_pc = sum(1 for r in care_vals if r['skupina'] == 'postkomunistická země')
below_pc = sum(1 for r in care_vals if r['skupina'] == 'postkomunistická země' and r['v'] < care['EU27_2020'][0])
log(f'Jesle: pod průměrem EU je {below_pc} z {n_pc} postkomunistických zemí')
care_chart = {
    '$schema': 'https://vega.github.io/schema/vega-lite/v5.json',
    'title': {'text': f'Česko a Slovensko mají nejméně malých dětí v jeslích a školkách v EU. Pod průměrem je {below_pc} z {n_pc} {{postkomunistických zemí|#272a59}}',
              'subtitle': f'Děti do 3 let ve formální péči, aspoň hodinu týdně (%, {care["CZ"][1]}). Šedě ostatní země EU'},
    'width': 'container', 'height': {'step': 17},
    'data': {'values': care_vals},
    'layer': [
        {'mark': {'type': 'bar', 'height': {'band': 0.75}},
         'encoding': {
             'y': {'field': 'zeme', 'type': 'nominal', 'sort': care_order,
                   'axis': {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 11.5, 'labelPadding': 6,
                            'labelColor': {'expr': f"datum.value == 'Česko' ? '{CRIMSON}' : '{INK}'"},
                            'labelFontWeight': {'expr': "datum.value == 'Česko' || datum.value == 'Průměr EU' ? 700 : 400"}}},
             'x': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': [0, 80]},
                   'axis': {'title': None, 'grid': True, 'gridColor': GRID, 'domain': False, 'ticks': False,
                            'values': [0, 20, 40, 60, 80], 'labelExpr': "datum.value + ' %'"}},
             'color': {'field': 'skupina', 'type': 'nominal', 'legend': None,
                       'scale': {'domain': ['postkomunistická země', 'ostatní EU', 'průměr'], 'range': ['#272a59', GREY, CRIMSON]}},
             'tooltip': [{'field': 'zeme', 'title': 'Země'}, {'field': 't', 'title': 'Děti do 3 let ve formální péči'}, {'field': 'rok', 'title': 'Rok'}]}},
        {'mark': {'type': 'text', 'align': 'left', 'dx': 4, 'fontSize': 11, 'color': INK},
         'encoding': {'y': {'field': 'zeme', 'type': 'nominal', 'sort': care_order}, 'x': {'field': 'v', 'type': 'quantitative'}, 'text': {'field': 't'}}},
    ],
    'config': {'view': {'stroke': None}},
}
(DATA / 'jesle-do-3-let.json').write_text(json.dumps(care_chart, ensure_ascii=False, indent=1), encoding='utf-8')

(HERE / 'vystup.txt').write_text('\n'.join(out) + '\n', encoding='utf-8')
print('\n'.join(out))
