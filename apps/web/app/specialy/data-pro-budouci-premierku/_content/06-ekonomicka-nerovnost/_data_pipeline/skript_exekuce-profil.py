"""Profil lidi v exekuci pro clanek 02-dluhy (kapitola 6): pocet exekuci, vek, vymahane castky.

Spusteni: python -I skript_exekuce-profil.py "<cesta do archivu>/Zdrojova data/Regiony"

Vstup (archiv Zdrojova data/Regiony, viz CSU/ZDROJE.md):
  ekcr_exekuce-povinni_stav-2026-10-01.csv  SHA-256 b12dfacbea3de2ecabcc7e30a37641845b800e7f907e23ebb1a16708133ef6d2
  (Exekutorska komora, otevrena data, stav k 1. 10. 2026; jeden radek = jedna fyzicka osoba)
Vystup: tabulky na stdout a data pro grafy G06_02_POCET_EXEKUCI, G06_02_VEK, G06_02_CASTKY.
"""
import csv, os, statistics, sys, json
from collections import Counter, defaultdict
sys.stdout.reconfigure(encoding='utf-8')
P = list(csv.DictReader(open(os.path.join(sys.argv[1], 'ekcr_exekuce-povinni_stav-2026-10-01.csv'), encoding='utf-8-sig')))
n = len(P)
print('osob', n)

def bucket_ex(e):
    if e == 1: return '1'
    if e <= 3: return '2–3'
    if e <= 9: return '4–9'
    if e <= 19: return '10–19'
    return '20 a víc'
b = Counter(bucket_ex(int(r['exekuci'])) for r in P)
print('\nPocet exekuci na cloveka')
for k in ['1', '2–3', '4–9', '10–19', '20 a víc']:
    print(f'  {k:8} {b[k]:7d}  {b[k]/n*100:5.1f} %')

def bucket_c(c):
    for lim, lab in [(10000, 'do 10 tisíc'), (50000, '10–50 tisíc'), (100000, '50–100 tisíc'), (300000, '100–300 tisíc'), (1000000, '300 tisíc – 1 milion')]:
        if c < lim: return lab
    return 'přes 1 milion'
C = [int(r['celkova_vymahana_castka']) for r in P]
bc = Counter(bucket_c(c) for c in C)
print('\nCelkova vymahana castka na cloveka; median', statistics.median(C))
for k in ['do 10 tisíc', '10–50 tisíc', '50–100 tisíc', '100–300 tisíc', '300 tisíc – 1 milion', 'přes 1 milion']:
    print(f'  {k:22} {bc[k]:7d}  {bc[k]/n*100:5.1f} %')
M = [int(r['medianova_vyse']) for r in P if r['medianova_vyse']]
print('median z medianove vyse jedne exekuce na cloveka', statistics.median(M))

age = defaultdict(lambda: [0, 0, 0])
for r in P:
    a = age[r['vekovy_interval']]; a[0] += 1; a[1] += int(r['exekuci']) >= 4; a[2] += int(r['exekuci']) >= 2
print('\nVek: osob, podil 4+ a 2+')
def key(s):
    try: return int(s.split('-')[0].replace('+', ''))
    except ValueError: return 999
for k in sorted(age, key=key):
    a = age[k]; print(f'  {k:8} {a[0]:7d}  4+: {a[1]/a[0]*100:5.1f} %  2+: {a[2]/a[0]*100:5.1f} %')
