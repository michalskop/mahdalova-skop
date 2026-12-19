"""Pocty lidi v exekuci a podil s vice exekucemi (kapitola 6, clanek 02-dluhy).

Spusteni: python -I skript_exekuce-pocty.py "<cesta do archivu>/Zdrojova data/Regiony"

Vstupy (archiv Zdrojova data/Regiony, viz CSU/ZDROJE.md):
  ekcr_exekuce-obce_stav-2026-10-01.csv    SHA-256 9c738b0c80482c5a3366bebe8903b5f23d6fbe4018dd7aab85878d22c1be8c24
  ekcr_exekuce-povinni_stav-2026-10-01.csv SHA-256 b12dfacbea3de2ecabcc7e30a37641845b800e7f907e23ebb1a16708133ef6d2
Vystup: pocet fyzickych osob v exekuci, podil s 2+, 3+, 5+ exekucemi, celkovy pocet exekuci, soucet vymahane
castky, podil mediane castky; pocty z obci (soucet pocet_osob, pocet_exekuci).
"""
import csv, os, statistics, sys
sys.stdout.reconfigure(encoding='utf-8')
D = sys.argv[1]
P = list(csv.DictReader(open(os.path.join(D, 'ekcr_exekuce-povinni_stav-2026-10-01.csv'), encoding='utf-8-sig')))
O = list(csv.DictReader(open(os.path.join(D, 'ekcr_exekuce-obce_stav-2026-10-01.csv'), encoding='utf-8-sig')))
n = len(P)
ex = [int(r['exekuci']) for r in P]
cast = [int(r['celkova_vymahana_castka']) for r in P]
print(f"Povinni (osoby): {n}")
for k in (2, 3, 4, 5, 10):
    m = sum(e >= k for e in ex)
    print(f"  {k}+ exekuci: {m} osob = {m/n*100:.1f} %")
print(f"  soucet exekuci: {sum(ex)}; median exekuci na osobu: {statistics.median(ex)}")
print(f"  soucet vymahane castky: {sum(cast)/1e9:.1f} mld. Kc; median na osobu: {statistics.median(cast):.0f} Kc")
print(f"Obce: osob {sum(int(r['pocet_osob']) for r in O)}, exekuci {sum(int(r['pocet_exekuci']) for r in O)}")
