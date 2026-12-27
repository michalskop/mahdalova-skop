"""Christmas customs in Czech households – CVVM press release or211226 (21. 12. 2026), Graf 2, Tabulka 1 and text.
https://cvvm.soc.cas.cz/images/articles/files/6280/or211226.pdf (archive: pruzkumy/cvvm-vanocni-zvyky/20261221)
Values are transcribed from the PDF; nothing is computed except the sampling error. Run: python -I -X utf8 grafy.py
"""
import json, math, pathlib
HERE = pathlib.Path(__file__).resolve().parent; DATA = HERE.parent / 'data'
ZV = [('zdobení stromečku', 98), ('adventní věnec', 88), ('neodcházet od večeře', 82), ('rybí šupiny pod talířem', 56), ('zpívání koled', 56), ('rozkrajování jablek', 49),
      ('barborky', 42), ('stavění betlému', 39), ('půst celý Štědrý den', 27), ('lodičky z ořechů', 24), ('lití olova', 8), ('házení pantoflem', 6)]
VEK = [('20–29 let', 39), ('30–39 let', 30), ('40–54 let', 20), ('55–64 let', 14), ('65 a více let', 8)]
CR, TEAL, INK = '#de1743', '#06677d', '#101432'
SRC = '[CVVM, prosinec 2026](https://cvvm.soc.cas.cz/images/articles/files/6280/or211226.pdf)'
def pruhy(vals, titulek, pod, barva, zv, osa):
    d = [{'k': k, 'v': v, 't': f'{v} %', 'z': 'ano' if k in zv else 'ne'} for k, v in vals]
    return {'$schema': 'https://vega.github.io/schema/vega-lite/v5.json', 'title': {'text': titulek, 'subtitle': pod}, 'width': 'container', 'height': {'step': 30},
            'config': {'view': {'stroke': None}}, 'data': {'values': d},
            'encoding': {'y': {'field': 'k', 'type': 'nominal', 'sort': [k for k, _ in vals], 'axis': {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 13, 'labelLimit': 200}},
                         'x': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': [0, 122]}, 'axis': None},
                         'tooltip': [{'field': 'k', 'title': osa}, {'field': 't', 'title': 'Podíl'}]},
            'layer': [{'mark': {'type': 'bar', 'cornerRadiusEnd': 3, 'height': {'band': .7}}, 'encoding': {'color': {'field': 'z', 'type': 'nominal', 'legend': None, 'scale': {'domain': ['ano', 'ne'], 'range': [barva, '#6267a3']}}}},
                      {'mark': {'type': 'text', 'align': 'left', 'dx': 6, 'fontWeight': 700, 'fontSize': 12, 'color': INK}, 'encoding': {'text': {'field': 't'}}}], '_source': SRC}
c1 = pruhy(ZV, f'{{Šupiny pod talíř|{CR}}} dává víc než polovina domácností, olovo lije 8 %', 'Které vánoční zvyky domácnost udržuje, v % domácností, které slaví Vánoce', CR, ['rybí šupiny pod talířem'], 'Zvyk')
(DATA / 'zvyky.json').write_text(json.dumps(c1, ensure_ascii=False, indent=1), encoding='utf-8')
o = [f'{k}: {v} %' for k, v in ZV] + [f'Santa, důvěra {k}: {v} %' for k, v in VEK]
o.append(f'průměrný počet zvyků (součet podílů): {sum(v for _, v in ZV) / 100:.2f}'.replace('.', ','))

for p in (56, 8): o.append(f'výběrová chyba 95 % při {p} % a n = 963: ±{1.96 * math.sqrt(p * (100 - p) / 963):.1f} '.replace('.', ',') + 'p. b.')
(HERE / 'vystup.txt').write_text('\n'.join(o) + '\n', encoding='utf-8'); print('\n'.join(o))
