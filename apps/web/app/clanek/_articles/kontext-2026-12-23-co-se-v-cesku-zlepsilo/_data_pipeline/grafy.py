"""What has improved in Czechia – ČSÚ „Česko od roku 1989 v číslech“ (27. 8. 2026), Tab. 01.01, 02.03, 02.07.
https://csu.gov.cz/produkty/cesko-od-roku-1989-v-cislech-aktualizace-27-8-2026
Archive: statisticka-data/cesko/souhrn/cesko-od-1989/20260827 (or env CSU_DATA). Run: python -I -X utf8 grafy.py
"""
import json, os, pathlib, openpyxl, warnings
warnings.filterwarnings('ignore')
HERE = pathlib.Path(__file__).resolve().parent; DATA = HERE.parent / 'data'
def archiv():
    if os.environ.get('CSU_DATA'): return pathlib.Path(os.environ['CSU_DATA'])
    for p in HERE.parents:
        for q in (p / 'csu-data', p / 'statisticka-data' / 'cesko'):
            if q.exists(): return q
    raise SystemExit('archiv nenalezen, nastav CSU_DATA')
S = archiv() / 'souhrn/cesko-od-1989/20260827/data'
def rada(tab, zacatek, kolikata=0):
    R = list(openpyxl.load_workbook(S / f'32018126_{tab}.xlsx', data_only=True).active.iter_rows(values_only=True)); h = None; k = -1
    for r in R:
        cisla = [x for x in r if isinstance(x, (int, float))]
        if len(cisla) >= 2 and all(isinstance(x, int) and 1985 < x < 2030 for x in cisla): h = r
        l = ' '.join(' '.join(str(x) for x in r[:2] if isinstance(x, str)).split())
        if h and l.startswith(zacatek):
            v = {y: float(x) for y, x in zip(h, r) if isinstance(y, int) and isinstance(x, (int, float))}
            k += bool(v)  # heading rows without numbers do not count
            if v and k == kolikata: return v
    raise KeyError(zacatek)
out = []
def log(*a): out.append(' '.join(str(x) for x in a))
def cz(x, d=0): return f'{x:,.{d}f}'.replace(',', '\u00a0').replace('.', ',')
inf, dop = rada('0101', 'Akutní infarkt myokardu (I21'), rada('0101', 'Dopravní nehody (V01')
koj, pot, zen = rada('0101', 'Kojenecká úmrtnost'), rada('0101', 'Potraty'), rada('0101', 'Živě narození')
upot = rada('0101', 'Úhrnná potratovost'); vod = rada('0207', 'Podíl čištěných odpadních vod'); vod2 = rada('0207', 'Podíl čištěných odpadních vod', 1)
chko = rada('0203', 'chráněné krajinné oblasti', 1); np = rada('0203', 'národní parky', 1); dom = rada('0207', 'z toho pro domácnosti')
sebe = rada('0101', 'Úmyslné sebepoškození')
for n, r, d in (('infarkt', inf, 0), ('doprava', dop, 0), ('kojenecká úmrtnost', koj, 2), ('potraty', pot, 0), ('úhrnná potratovost', upot, 3), ('živě narození', zen, 0), ('čištěné odpadní vody', vod, 1), ('nový zdroj', vod2, 1), ('CHKO tis. ha', chko, 0), ('NP tis. ha', np, 0), ('voda domácnosti mil. m3', dom, 0), ('sebevraždy', sebe, 0)):
    a, b = min(r), max(r); log(n, a, cz(r[a], d), '→', b, cz(r[b], d), 'změna', cz(100 * (r[b] / r[a] - 1), 1), '%', 'podíl', cz(r[a] / r[b], 2), 'minimum', min(r, key=r.get), cz(min(r.values()), d))
log('děti zemřelé do roku: 1989', cz(koj[1989] * zen[1989] / 1000), '2025', cz(koj[2025] * zen[2025] / 1000), 'při úmrtnosti 1989 by v 2025 bylo', cz(koj[1989] * zen[2025] / 1000))
log('potraty na 100 živě narozených 1989', cz(100 * pot[1989] / zen[1989]), '2023', cz(100 * pot[2023] / zen[2023]))
SCH = 'https://vega.github.io/schema/vega-lite/v5.json'
SRC = '[ČSÚ, Česko od roku 1989 v číslech](https://csu.gov.cz/produkty/cesko-od-roku-1989-v-cislech-aktualizace-27-8-2026)'
def popisky(hod, f, prvni, posledni, dole, barva=None, fmt=None):
    # Vega-Lite nezna "align" v encoding (tise ho ignoruje) -> kazda skupina popisku ma vlastni vrstvu
    sk = {}
    for r in hod: sk.setdefault(('left' if r['rok'] == prvni else 'right' if r['rok'] == posledni else 'center', dole(r)), []).append(r)
    return [{'data': {'values': v}, 'mark': {'type': 'text', 'align': al, 'dx': 5 if al == 'left' and d else 0, 'dy': 17 if d else -14, 'fontWeight': 700, 'fontSize': 13, **({'color': barva} if barva else {})},
             'encoding': {'text': {'field': f, 'type': 'quantitative', 'format': fmt} if fmt else {'field': f}}} for (al, d), v in sk.items()]
def cara(r, titulek, pod, barva, ymax, vals, d, osa, body):
    v = [{'rok': y, 'v': x, 't': cz(x, d)} for y, x in r.items()]; a, b = min(r), max(r)
    return {'$schema': SCH, 'title': {'text': titulek, 'subtitle': pod}, 'width': 'container', 'height': 260, 'config': {'view': {'stroke': None}}, 'data': {'values': v},
            'encoding': {'x': {'field': 'rok', 'type': 'quantitative', 'scale': {'domain': [a, b]}, 'axis': {'title': None, 'format': 'd', 'grid': False, 'ticks': False, 'domain': False, 'values': [a, 2000, 2010, b]}},
                         'y': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': [0, ymax]}, 'axis': {'title': None, 'gridColor': '#e8e3d2', 'ticks': False, 'domain': False, 'values': vals}}},
            'layer': [{'mark': {'type': 'line', 'strokeWidth': 3, 'color': barva}},
                      {'mark': {'type': 'point', 'filled': True, 'size': 40, 'opacity': 1, 'color': barva}, 'encoding': {'tooltip': [{'field': 'rok', 'title': 'Rok'}, {'field': 't', 'title': osa}]}},
                      *popisky([x for x in v if x['rok'] in body], 't', a, b, lambda q: q['rok'] == b or (q['rok'] == a and r[a + 1] > r[a]), '#101432')], '_source': SRC}
CR, TEAL, OR = '#de1743', '#06677d', '#f76800'
G = {'infarkt': cara(inf, f'Na {{infarkt|{CR}}} umírá skoro šestkrát méně lidí než v roce 1994', 'Zemřelí na akutní infarkt myokardu (diagnózy I21–I22) za rok', CR, 17000, [0, 5000, 10000, 15000], 0, 'Zemřelí', (1994, 2024)),
     'kojenecka-umrtnost': cara(koj, 'Kojenecká úmrtnost je čtvrtinová', 'Děti zemřelé do jednoho roku na 1 000 živě narozených', OR, 12, [0, 3, 6, 9, 12], 1, 'Na 1 000 narozených', (1989, 2025)),
     'potraty': cara(pot, 'Potratů je pětkrát méně', 'Všechny potraty za rok včetně samovolných', TEAL, 140000, [0, 50000, 100000], 0, 'Potraty', (1989, 2023))}
for g in ('infarkt', 'potraty'): G[g]['encoding']['y']['axis']['labelExpr'] = "replace(format(datum.value, ',.0f'), /[,\u00a0 ]/g, '\u00a0')"
for n, c in G.items(): (DATA / f'{n}.json').write_text(json.dumps(c, ensure_ascii=False, indent=1), encoding='utf-8')
(HERE / 'vystup.txt').write_text('\n'.join(out) + '\n', encoding='utf-8'); print('\n'.join(out))
