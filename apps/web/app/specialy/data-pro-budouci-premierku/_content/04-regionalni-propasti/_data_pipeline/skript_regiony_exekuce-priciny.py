"""Profil lidi v exekuci podle kraje (clanek 02-exekuce-mapa, oddil o datech z Komory).

Spusteni: python -I skript_regiony_exekuce-priciny.py "<cesta do archivu>/Zdrojova data/Regiony"

Vstupy (archiv Zdrojova data/Regiony, viz CSU/ZDROJE.md):
  ekcr_exekuce-obce_stav-2026-10-01.csv    SHA-256 9c738b0c80482c5a3366bebe8903b5f23d6fbe4018dd7aab85878d22c1be8c24
  ekcr_exekuce-povinni_stav-2026-10-01.csv SHA-256 b12dfacbea3de2ecabcc7e30a37641845b800e7f907e23ebb1a16708133ef6d2
Kraj dlužníka se bere z kódu obce (kod_obce_zuj) podle souboru obcí; dlužníci bez přiřazeného kraje
jsou ve výpisu jako 'bez kraje' a v celostátním řádku 'CR'.
Výstup: počet osob, medián exekucí, podíl s 2+, 5+, 10+ exekucemi, mediánová vymáhaná částka na osobu.
"""
import csv, os, statistics, sys, collections
sys.stdout.reconfigure(encoding='utf-8')
D = sys.argv[1]
o = list(csv.DictReader(open(os.path.join(D, 'ekcr_exekuce-obce_stav-2026-10-01.csv'), encoding='utf-8-sig')))
kraj = {x['kod_obce_zuj']: x['kraj'] for x in o}
P = list(csv.DictReader(open(os.path.join(D, 'ekcr_exekuce-povinni_stav-2026-10-01.csv'), encoding='utf-8-sig')))

def prof(rows, name):
    n = len(rows)
    ex = [int(r['exekuci']) for r in rows]
    c = [int(r['celkova_vymahana_castka']) for r in rows]
    print(f"{name:22s} n={n:6d} median_exekuci={statistics.median(ex)} 2+={sum(e >= 2 for e in ex)/n*100:.1f} %"
          f" 5+={sum(e >= 5 for e in ex)/n*100:.1f} % 10+={sum(e >= 10 for e in ex)/n*100:.1f} %"
          f" median_castka={statistics.median(c):.0f} Kc")

prof(P, 'CR')
by = collections.defaultdict(list)
for r in P:
    by[kraj.get(r['kod_obce_zuj'], 'bez kraje')].append(r)
for k in sorted(by):
    prof(by[k], k)
