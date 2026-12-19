"""Mezigeneracni prenos chudoby a vzdelani (kapitola 6, clanek 03-mobilita).

Spusteni: python -I skript_mobilita.py "<Zdrojova data>/Ekonomicka-nerovnost_2026-12-07/B_majetek-mobilita-dane"

Vstupy (Eurostat, EU-SILC ad hoc modul o mezigeneracnim prenosu nevyhod, roky sberu 2019 a 2023):
  eurostat_ilc_igtp03_vsechny-zeme_2019-2023_2026-12-07.json  riziko chudoby dospelych 25-59 let podle vzdelani rodicu
      SHA-256 d4225cbde9dfc8be046f27b825c0da93b02726e73c700d8e8a893b7b14287103
  eurostat_ilc_igtp04_vsechny-zeme_2019-2023_2026-12-07.json  riziko chudoby podle financni situace rodiny ve 14 letech
      SHA-256 68936cc5ff88b46dac03983f7868789097144dc7fa5936b9c11e0a7f4327f83b
  (soubor ilc_igtp01, prechody vzdelani rodice-deti, SHA-256 fc6f3ca1...6ac, je v archivu, ale clanek ho nepouziva: ukazuje rozdeleni puvodu
   podle vzdelani deti, ne pravdepodobnost chudoby)
Pozor: Eurostat u Ceska oznacuje hodnoty za rok 2023 priznakem "u" (nizka spolehlivost, maly vzorek).
"""
import json, sys, os, itertools
sys.stdout.reconfigure(encoding='utf-8')
slozka = sys.argv[1] if len(sys.argv) > 1 else '.'

def nacti(soubor):
    d = json.load(open(os.path.join(slozka, soubor), encoding='utf-8'))
    dims = d['id']
    idx = {k: (list(v['category']['index']) if isinstance(v['category']['index'], dict) else v['category']['index'])
           for k, v in d['dimension'].items()}
    status = d.get('status', {})
    out = {}
    for i, c in enumerate(itertools.product(*[idx[k] for k in dims])):
        v = d['value'].get(str(i)) if isinstance(d['value'], dict) else d['value'][i]
        if v is not None:
            out[tuple(zip(dims, c))] = (v, status.get(str(i), ''))
    return out

def hodnota(t, **kw):
    for k, v in t.items():
        dd = dict(k)
        if all(dd.get(a) == b for a, b in kw.items()):
            return v
    return None

t3 = nacti('eurostat_ilc_igtp03_vsechny-zeme_2019-2023_2026-12-07.json')
t4 = nacti('eurostat_ilc_igtp04_vsechny-zeme_2019-2023_2026-12-07.json')
print('Ohrozeni prijmovou chudobou (%), dospeli 25-59 let podle vzdelani rodicu')
for rok in ('2019', '2023'):
    for geo in ('CZ', 'EU27_2020', 'SK', 'PL', 'AT'):
        n = hodnota(t3, geo=geo, time=rok, isced11='ED0-2')
        s = hodnota(t3, geo=geo, time=rok, isced11='ED3_4')
        v = hodnota(t3, geo=geo, time=rok, isced11='ED5-8')
        if n and v:
            print(f'  {rok} {geo}: rodice zakladni {n[0]}{n[1]}, stredni {s[0] if s else None}, vysoka {v[0]}{v[1]} -> nasobek {n[0]/v[0]:.1f}')
print('\nOhrozeni prijmovou chudobou (%), podle financni situace rodiny kolem 14. roku veku')
for rok in ('2019', '2023'):
    for geo in ('CZ', 'EU27_2020', 'SK', 'PL', 'AT'):
        b = hodnota(t4, geo=geo, time=rok, lev_fins='BAD')
        g = hodnota(t4, geo=geo, time=rok, lev_fins='GOOD')
        if b and g:
            print(f'  {rok} {geo}: spatna {b[0]}{b[1]}, dobra {g[0]}{g[1]} -> nasobek {b[0]/g[0]:.1f}')
