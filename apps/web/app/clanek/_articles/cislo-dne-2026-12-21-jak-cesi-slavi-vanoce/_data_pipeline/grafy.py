"""Christmas customs and gift-bringers in Czech households – CVVM press releases, values transcribed from the PDFs.
2026: https://cvvm.soc.cas.cz/images/articles/files/6280/or211226.pdf (Graf 1–2, Tabulka 1–2, text)
2013 and 2016: https://cvvm.soc.cas.cz/media/com_form2content/documents/c2/a2137/f9/or161221b.pdf (Tabulka 1)
Archive: statisticka-data/cesko/pruzkumy/cvvm-vanocni-zvyky. Run: python -I -X utf8 grafy.py → ../data/*.json, vystup.txt
Computed here: 2026 shares recalculated to all households (× 0.97 celebrating Christmas), changes, sampling errors.
"""
import json, math, pathlib
HERE = pathlib.Path(__file__).resolve().parent; DATA = HERE.parent / 'data'
ZV = [('zdobení stromečku', 98), ('adventní věnec', 88), ('neodcházet od večeře', 82), ('rybí šupiny pod talířem', 56), ('zpívání koled', 56), ('rozkrajování jablek', 49),
      ('barborky', 42), ('stavění betlému', 39), ('půst celý Štědrý den', 27), ('lodičky z ořechů', 24), ('lití olova', 8), ('házení pantoflem', 6)]
STARSI = {'zdobení stromečku': (94, 94), 'adventní věnec': (77, 79), 'neodcházet od večeře': (66, 65), 'rozkrajování jablek': (49, 52), 'barborky': (47, 49), 'zpívání koled': (46, 49),
          'rybí šupiny pod talířem': (44, 48), 'stavění betlému': (38, 38), 'půst celý Štědrý den': (23, 20), 'lodičky z ořechů': (19, 20), 'lití olova': (7, 7), 'házení pantoflem': (6, 6)}  # 2013, 2016
SLAVI = 0.97
VEK = ['20–29', '30–39', '40–54', '55–64', '65+']
# Tabulka 2: barborky, betlém, půst, koledy, neodcházet od večeře
SL = ['Barborky', 'Betlém', 'Půst', 'Koledy', 'Večeře']
T2 = [('všichni', 42, 39, 27, 56, 82), ('muži', 40, 41, 29, 51, 80), ('ženy', 44, 36, 25, 60, 84),
      ('20–29 let', 16, 36, 20, 66, 76), ('30–39 let', 27, 33, 14, 66, 80), ('40–54 let', 43, 37, 25, 56, 89), ('55–64 let', 57, 45, 32, 55, 82), ('65 a více let', 55, 46, 36, 47, 79),
      ('ZŠ a vyučení', 47, 35, 31, 52, 88), ('s maturitou', 38, 40, 26, 51, 83), ('vysokoškoláci', 36, 43, 21, 70, 69),
      ('římští katolíci', 51, 62, 51, 68, 85), ('bez vyznání', 39, 32, 19, 52, 82), ('bez dětí', 43, 39, 28, 50, 81), ('s dětmi do 18', 39, 37, 25, 65, 84)]
DETI = [('zpívání koled', 65, 50), ('rozkrajování jablek', 55, 46), ('lodičky z ořechů', 29, 21), ('lití olova', 12, 6)]
DARCI = [('Ježíšek', 84, 6), ('Mikuláš', 82, 7), ('anděl', 79, 9), ('čert', 59, 28), ('Santa Klaus', 21, 56), ('Děda Mráz', 21, 56)]
DARCI_VEK = {'Ježíšek': (77, 85, 89, 85, 80), 'čert': (43, 64, 66, 67, 55), 'Santa Klaus': (39, 30, 20, 14, 8), 'Děda Mráz': (27, 22, 21, 19, 13)}
CR, OR, TEAL, INK, NAVY, SEDA, ZL = '#de1743', '#f76800', '#06677d', '#101432', '#6267a3', '#bcbcb0', '#a47d03'
PDF = 'https://cvvm.soc.cas.cz/images/articles/files/6280/or211226.pdf'
SRC = f'[CVVM, prosinec 2026]({PDF})'
SRC16 = f'CVVM, [2016](https://cvvm.soc.cas.cz/media/com_form2content/documents/c2/a2137/f9/or161221b.pdf) a [2026]({PDF}); výpočet DataTimes'
def uloz(n, spec): (DATA / f'{n}.json').write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding='utf-8')
def zaklad(titulek, pod, vyska, d, src=SRC, **kw):
    return {'$schema': 'https://vega.github.io/schema/vega-lite/v5.json', 'title': {'text': titulek, 'subtitle': pod}, 'width': 'container', 'height': vyska,
            'config': {'view': {'stroke': None}}, 'data': {'values': d}, '_source': src, **kw}
def osa_y(pole, poradi, limit=200): return {'field': pole, 'type': 'nominal', 'sort': poradi, 'axis': {'title': None, 'domain': False, 'ticks': False, 'labelFontSize': 13, 'labelLimit': limit, 'labelPadding': 8}}

# 1 all customs
d = [{'k': k, 'v': v, 't': f'{v} %', 'z': 'ano' if k == 'zpívání koled' else 'barb' if k == 'barborky' else 'ne'} for k, v in ZV]
s = zaklad(f'{{Koledy|{OR}}} zní ve víc než polovině domácností, {{barborky|{TEAL}}} má ve váze 42 %', 'Které vánoční zvyky domácnost udržuje, v % domácností, které slaví Vánoce', {'step': 30}, d)
s['encoding'] = {'y': osa_y('k', [k for k, _ in ZV]), 'x': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': [0, 122]}, 'axis': None}, 'tooltip': [{'field': 'k', 'title': 'Zvyk'}, {'field': 't', 'title': 'Podíl'}]}
s['layer'] = [{'mark': {'type': 'bar', 'cornerRadiusEnd': 3, 'height': {'band': .7}}, 'encoding': {'color': {'field': 'z', 'type': 'nominal', 'legend': None, 'scale': {'domain': ['ano', 'barb', 'ne'], 'range': [OR, TEAL, SEDA]}}}},
              {'mark': {'type': 'text', 'align': 'left', 'dx': 6, 'fontWeight': 700, 'fontSize': 12, 'color': INK}, 'encoding': {'text': {'field': 't'}}}]
uloz('zvyky', s)

# 2 + 7 lines by age, direct labels
def cary(rady, barvy, titulek, pod, strana, vyska, dom):
    d = [{'vek': a, 'rada': r, 'v': v, 't': f'{v} %', 'dy': strana[r][i]} for r, h in rady.items() for i, (a, v) in enumerate(zip(VEK, h))]
    s = zaklad(titulek, pod, vyska, d, _toggle_legend=True)
    s['encoding'] = {'x': {'field': 'vek', 'type': 'ordinal', 'sort': VEK, 'scale': {'type': 'point', 'padding': .35}, 'axis': {'title': None, 'domain': False, 'ticks': False, 'labelAngle': 0, 'labelFontSize': 13, 'labelPadding': 8}},
                     'y': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': dom, 'nice': False}, 'axis': None},
                     'color': {'field': 'rada', 'type': 'nominal', 'legend': None, 'scale': {'domain': list(rady), 'range': barvy}},
                     'tooltip': [{'field': 'rada', 'title': 'Řada'}, {'field': 'vek', 'title': 'Věk'}, {'field': 't', 'title': 'Podíl'}]}
    txt = lambda sm: {'transform': [{'filter': f"datum.dy == '{sm}'"}], 'mark': {'type': 'text', 'dy': -14 if sm == 'n' else 15, 'fontWeight': 700, 'fontSize': 12}, 'encoding': {'text': {'field': 't'}}}
    s['layer'] = [{'mark': {'type': 'line', 'strokeWidth': 3}}, {'mark': {'type': 'point', 'filled': True, 'size': 75, 'opacity': 1}}, txt('n'), txt('d')]
    return s
i = SL.index
sl = lambda n: tuple(r[i(n) + 1] for r in T2[3:8])
uloz('zvyky-podle-veku', cary({'koledy': sl('Koledy'), 'barborky': sl('Barborky'), 'celodenní půst': sl('Půst')}, [OR, TEAL, NAVY],
     f'{{Koledy|{OR}}} s věkem ubývají, {{barborek|{TEAL}}} přibývá', 'Kdo zvyk doma udržuje, v % podle věku dotázaného (roky)',
     {'koledy': 'nnndd', 'barborky': 'dddnn', 'celodenní půst': 'nddnd'}, 300, [5, 75]))
uloz('darkonosici-podle-veku', cary(DARCI_VEK, [ZL, INK, CR, '#0e839e'], f'{{Santa|{CR}}} má šanci u dvacátníků, {{Ježíšek|{ZL}}} vede ve všech generacích', 'Kdo dárkonosiči spíše důvěřuje, v % podle věku dotázaného (roky)',
     {'Ježíšek': 'nnnnn', 'čert': 'nnnnn', 'Santa Klaus': 'dnddd', 'Děda Mráz': 'ddnnn'}, 340, [0, 97]))

# 3 change 2016 → 2026, both as a share of ALL households
zm = sorted([(k, STARSI[k][1], round(v * SLAVI)) for k, v in ZV], key=lambda r: r[1] - r[2])
d = [{'k': k, 'a': a, 'b': b, 'ta': f'{a} %', 'tb': f'{b} %', 'zmena': f'{b - a:+d} p. b.'.replace('-', '−'), 'smer': 'ubylo' if b < a else 'přibylo nebo stejně'} for k, a, b in zm]
s = zaklad(f'{{Barborek|{TEAL}}} za deset let ubylo, u stolu do konce večeře vydrží víc domácností', 'Podíl všech domácností, které zvyk udržují, v %. Šedě rok 2016, barevně 2026', {'step': 32}, d, SRC16)
s['encoding'] = {'y': osa_y('k', [r[0] for r in zm]), 'tooltip': [{'field': 'k', 'title': 'Zvyk'}, {'field': 'ta', 'title': 'Rok 2016'}, {'field': 'tb', 'title': 'Rok 2026'}, {'field': 'zmena', 'title': 'Změna'}]}
X = lambda p: {'field': p, 'type': 'quantitative', 'scale': {'domain': [-20, 120], 'nice': False}, 'axis': None}
BARVA = {'field': 'smer', 'type': 'nominal', 'legend': None, 'scale': {'domain': ['ubylo', 'přibylo nebo stejně'], 'range': [TEAL, OR]}}
def popis(pole, vpravo, podm): return {'transform': [{'filter': podm}], 'mark': {'type': 'text', 'align': 'left' if vpravo else 'right', 'dx': 10 if vpravo else -10, 'fontSize': 12, 'fontWeight': 700 if pole == 'tb' else 400, 'color': INK}, 'encoding': {'x': X(pole[1]), 'text': {'field': pole}}}
s['layer'] = [{'mark': {'type': 'rule', 'strokeWidth': 4, 'opacity': .35}, 'encoding': {'x': X('a'), 'x2': {'field': 'b'}, 'color': BARVA}},
              {'mark': {'type': 'point', 'filled': True, 'size': 130, 'color': SEDA, 'opacity': 1}, 'encoding': {'x': X('a')}},
              {'mark': {'type': 'point', 'filled': True, 'size': 90, 'opacity': 1}, 'encoding': {'x': X('b'), 'color': BARVA}},
              popis('tb', True, 'datum.b >= datum.a'), popis('ta', False, 'datum.b >= datum.a'), popis('tb', False, 'datum.b < datum.a'), popis('ta', True, 'datum.b < datum.a')]
uloz('zvyky-2016-2026', s)

# 4 heat table: who keeps what, coloured by difference from all households
celk = T2[0][1:]
d = [{'kdo': r[0], 'zvyk': z, 'v': r[j + 1], 't': f'{r[j + 1]} %', 'r': r[j + 1] - celk[j], 'rt': '–' if r[0] == 'všichni' else f'{r[j + 1] - celk[j]:+d} p. b.'.replace('-', '−')} for r in T2 for j, z in enumerate(SL)]
s = zaklad('Koledy patří k rodinám s dětmi a vysokoškolákům, betlém a půst ke katolíkům', 'Podíl domácností v %. Oranžově o 5 a více bodů méně než všichni, tyrkysově o 5 a více bodů víc. Večeře = nikdo od ní neodchází', {'step': 27}, d)
s['encoding'] = {'x': {'field': 'zvyk', 'type': 'nominal', 'sort': SL, 'axis': {'orient': 'top', 'title': None, 'domain': False, 'ticks': False, 'labelAngle': 0, 'labelFontSize': 11, 'labelPadding': 6, 'labelLimit': 90}}, 'y': osa_y('kdo', [r[0] for r in T2], 120),
                 'tooltip': [{'field': 'kdo', 'title': 'Skupina'}, {'field': 'zvyk', 'title': 'Zvyk'}, {'field': 't', 'title': 'Podíl'}, {'field': 'rt', 'title': 'Rozdíl proti všem'}]}
s['layer'] = [{'mark': {'type': 'rect', 'cornerRadius': 3, 'width': {'band': .96}, 'height': {'band': .92}}, 'encoding': {'color': {'field': 'r', 'type': 'quantitative', 'legend': None, 'scale': {'type': 'threshold', 'domain': [-14.5, -4.5, 4.5, 14.5], 'range': ['#ff934d', '#ffe0c7', '#eeeae2', '#b8eff6', '#33b9d9']}}}},
              {'mark': {'type': 'text', 'fontSize': 12, 'fontWeight': 700, 'color': INK}, 'encoding': {'text': {'field': 'v'}}}]
uloz('kdo-drzi-co', s)

# 5 households with and without children
RD = ['s dětmi do 18 let', 'bez dětí']
d = [{'k': k, 'rada': r, 'v': v, 't': f'{v} %'} for k, a, b in DETI for r, v in zip(RD, (a, b))]
s = zaklad(f'{{S dětmi|{OR}}} se doma víc zpívá, krájí jablka i lije olovo', 'Které zvyky domácnost udržuje, v % domácností, které slaví Vánoce', {'step': 24}, d, _toggle_legend=True)
s['encoding'] = {'y': osa_y('k', [r[0] for r in DETI]), 'yOffset': {'field': 'rada', 'sort': RD}, 'x': {'field': 'v', 'type': 'quantitative', 'scale': {'domain': [0, 78], 'nice': False}, 'axis': None},
                 'color': {'field': 'rada', 'type': 'nominal', 'legend': None, 'scale': {'domain': RD, 'range': [OR, SEDA]}}, 'tooltip': [{'field': 'k', 'title': 'Zvyk'}, {'field': 'rada', 'title': 'Domácnost'}, {'field': 't', 'title': 'Podíl'}]}
s['layer'] = [{'mark': {'type': 'bar', 'cornerRadiusEnd': 3, 'height': {'band': .88}}}, {'mark': {'type': 'text', 'align': 'left', 'dx': 6, 'fontWeight': 700, 'fontSize': 12}, 'encoding': {'text': {'field': 't'}, 'color': {'value': INK}}}]
uloz('zvyky-s-detmi', s)

# 6 trust in gift-bringers, stacked
OD = ['spíše důvěřuje', 'spíše nedůvěřuje', 'nezná nebo neví']
d = []
for k, a, b in DARCI:
    x = 0
    for n, (o_, v) in enumerate(zip(OD, (a, b, 100 - a - b))): d.append({'k': k, 'o': o_, 'v': v, 't': f'{v} %', 'x0': x, 'x1': x + v, 'st': x + v / 2}); x += v
s = zaklad(f'{{Ježíškovi|{ZL}}} věří čtyřikrát víc lidí než Santovi', 'Důvěřujete této postavě spjaté s Vánocemi? V % dotázaných starších 15 let', {'step': 36}, d, _toggle_legend=True)
XS = {'type': 'quantitative', 'scale': {'domain': [0, 100], 'nice': False}, 'axis': None}
s['encoding'] = {'y': osa_y('k', [r[0] for r in DARCI]), 'color': {'field': 'o', 'type': 'nominal', 'legend': None, 'scale': {'domain': OD, 'range': [ZL, NAVY, '#d4d4c8']}}, 'tooltip': [{'field': 'k', 'title': 'Postava'}, {'field': 'o', 'title': 'Odpověď'}, {'field': 't', 'title': 'Podíl'}]}
s['layer'] = [{'mark': {'type': 'bar', 'height': {'band': .76}}, 'encoding': {'x': {'field': 'x0', **XS}, 'x2': {'field': 'x1'}}},
              {'mark': {'type': 'text', 'fontWeight': 700, 'fontSize': 12}, 'encoding': {'x': {'field': 'st', **XS}, 'text': {'field': 'v'}, 'color': {'condition': {'test': "datum.o == 'nezná nebo neví'", 'value': INK}, 'value': '#ffffff'}}}]
uloz('darkonosici', s)

o = ['Zvyky 2026 (domácnosti, které slaví Vánoce):'] + [f'  {k}: {v} %' for k, v in ZV]
o += ['Tabulka 2 (' + ', '.join(SL) + '):'] + ['  ' + r[0] + ': ' + ', '.join(map(str, r[1:])) for r in T2]
o += ['Všechny domácnosti, 2013 / 2016 / 2026 (2026 × 0,97):'] + [f'  {k}: {STARSI[k][0]} / {a} / {b} ({b - a:+d})' for k, a, b in zm]
o += ['S dětmi / bez dětí:'] + [f'  {k}: {a} / {b}' for k, a, b in DETI]
o += ['Důvěra (spíše ano / spíše ne / zbytek):'] + [f'  {k}: {a} / {b} / {100 - a - b}' for k, a, b in DARCI] + [f'  {k} podle věku: {h}' for k, h in DARCI_VEK.items()]
o.append(f'průměrný počet zvyků (součet podílů): {sum(v for _, v in ZV) / 100:.2f}'.replace('.', ','))
for p in (56, 8): o.append(f'výběrová chyba 95 % při {p} % a n = 963: ±{1.96 * math.sqrt(p * (100 - p) / 963):.1f} p. b.'.replace('.', ',', 1))
bz = math.sqrt(49 * 51 / 1028 + 41 * 59 / 1003); o.append(f'barborky 2016 → 2026: −8 p. b., výběrová chyba rozdílu 95 %: ±{1.96 * bz:.1f} p. b. (bez vlivu změny metody)')
(HERE / 'vystup.txt').write_text('\n'.join(o) + '\n', encoding='utf-8'); print('\n'.join(o))
