"""Ženy a muži: kandidáti a zvolení – obce celkem, statutární města s Prahou, kraje.

Data: registry kandidátů ČSÚ z archivu csu-data (stahni_volby.py kv2022 | kv2026 | kz2024):
  https://volby.gov.cz/opendata/kv2022/  https://volby.gov.cz/opendata/kv2026/  https://volby.gov.cz/opendata/kz2024/
Pohlaví ČSÚ neuvádí, odvozuje se stejně jako v článku volby-cr-2026-10-26-zeny-preferencni-hlasy (příjmení + jméno).
Jen řádné volby (u kv2022 DATUMVOLEB 20220923). Spuštění: python -X utf8 zeny_a_muzi.py > vystup.txt
"""
import csv, os, re, sys
from collections import Counter, defaultdict
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')

def archiv():
    if os.environ.get('CSU_DATA'): return Path(os.environ['CSU_DATA'])
    for p in Path(__file__).resolve().parents:
        if (p / 'csu-data' / 'volby').exists(): return p / 'csu-data'
    sys.exit('Nenašla jsem archiv csu-data.')
V = archiv() / 'volby'
cti = lambda p: list(csv.DictReader(open(V / p, encoding='utf-8')))

STATUTARNI = """Praha Brno Ostrava Plzeň Liberec Olomouc Zlín Pardubice Havířov Kladno Most Opava Frýdek-Místek Jihlava Karviná Teplice
Chomutov Děčín Přerov Prostějov Třinec""".split() + ['České Budějovice', 'Hradec Králové', 'Ústí nad Labem', 'Karlovy Vary', 'Jablonec nad Nisou', 'Mladá Boleslav']

def z_prijmeni(p):
    p = p.strip().lower()
    if re.search(r'(ová|á)$', p): return 'Z'
    if re.search(r'ý$', p): return 'M'

def jmeno(r): return (r['JMENO'].strip().split() or [''])[0].lower()

kv22 = [r for r in cti('kv2022/20260328/reg/kvrk.csv') if r['DATUMVOLEB'] == '20220923']
kv26 = cti('kv2026/20261011/reg/kvrk.csv')
kz24 = cti('kz2024/20240922/reg/kzrk.csv')

c = defaultdict(Counter)
for r in kv22 + kv26 + kz24:
    p = r['PRIJMENI'].strip().lower()
    g = z_prijmeni(p) or ('M' if re.search(r'(ek|ák|ík|ec|ský|cký)$', p) else None)
    if g: c[jmeno(r)][g] += 1
JM = {j: ('Z' if cc['Z'] / sum(cc.values()) >= .97 else 'M' if cc['M'] / sum(cc.values()) >= .97 else None) for j, cc in c.items() if sum(cc.values()) >= 20}

def pohlavi(r):
    a, b = z_prijmeni(r['PRIJMENI']), JM.get(jmeno(r))
    return None if a and b and a != b else a or b

def souhrn(nazev, rows):
    rows = [r for r in rows if r['PLATNOST'] == 'A']
    zv = [r for r in rows if r['MANDAT'] == 'A']
    print(f'\n{nazev}')
    n = {}
    for lab, rr in (('kandidáti', rows), ('zvolení', zv)):
        g = Counter(pohlavi(r) for r in rr); s = g['Z'] + g['M']; n[lab] = g
        print(f'  {lab}: celkem {len(rr)}, ženy {g["Z"]} ({100*g["Z"]/s:.1f} %), muži {g["M"]} ({100*g["M"]/s:.1f} %), neurčeno {g[None]}')
    print('  zvolen z kandidujících: ženy {:.1f} %, muži {:.1f} %'.format(*(100 * n['zvolení'][x] / n['kandidáti'][x] for x in 'ZM')))

for rok, rows, zc in ((2022, kv22, [r for r in cti('kv2022/20260328/reg/kvrzcoco.csv') if r['DATUMVOLEB'] == '20220923']), (2026, kv26, cti('kv2026/20261011/reg/kvrzcoco.csv'))):
    kody = {}
    for z in zc:
        z['NAZEVZAST'] = z['NAZEVZAST'].replace('Praha hl.m.', 'Praha')
        if z['NAZEVZAST'] in STATUTARNI and int(z['POCOBYV'] or 0) > 20000: kody[z['KODZASTUP']] = z['NAZEVZAST']
    assert len(set(kody.values())) == len(kody) == 27, (rok, len(kody), Counter(kody.values()).most_common(3), set(STATUTARNI) - set(kody.values()))
    souhrn(f'OBCE CELKEM {rok}', rows)
    souhrn(f'STATUTÁRNÍ MĚSTA A PRAHA {rok}', [r for r in rows if r['KODZASTUP'] in kody])
    souhrn(f'  z toho bez Prahy {rok}', [r for r in rows if kody.get(r['KODZASTUP'], 'Praha') != 'Praha'])
souhrn('KRAJE 2024', kz24)
