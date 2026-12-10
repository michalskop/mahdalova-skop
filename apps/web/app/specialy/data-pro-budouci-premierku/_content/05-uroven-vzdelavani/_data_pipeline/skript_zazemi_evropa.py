# -*- coding: utf-8 -*-
"""Rozdíl ve výsledcích mezi čtvrtinou žáků s nejsilnějším a nejslabším zázemím (ESCS),
PISA 2025, přírodní vědy, země EU. Podklad pro články 04-estonsko-rovnost a svet-polsko-vs-finsko
a pro cover s mapou Evropy.

Vstup (parametr --xlsx): Zdrojová data/Vzdelavani/csi-PISA2025_priloha_data_3.xlsx
  SHA-256 6. 12. 2026: viz Zdrojová data/CSU/ZDROJE.md (řádek csi-PISA2025_priloha_data_3.xlsx)
  list SCI_ESCS_kvartily (tabulka I.B1.2b.22), sloupce PISA 2025: 32 spodní čtvrtina, 38 horní čtvrtina, 40 rozdíl
Výstup: tabulka na obrazovku, případně CSV (--out).
Spuštění: python skript_zazemi_evropa.py --xlsx "<cesta>" [--out zazemi_evropa.csv]
"""
import argparse, csv, hashlib, sys
import openpyxl

EU = {'Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France',
      'Germany','Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Netherlands*',
      'Poland','Portugal','Romania','Slovak Republic','Slovenia','Spain','Sweden'}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--xlsx', required=True)
    ap.add_argument('--out')
    a = ap.parse_args()
    sha = hashlib.sha256(open(a.xlsx, 'rb').read()).hexdigest()
    print('SHA-256 vstupu:', sha, file=sys.stderr)
    ws = openpyxl.load_workbook(a.xlsx, data_only=True)['SCI_ESCS_kvartily']
    rows = []
    for r in list(ws.iter_rows(values_only=True))[9:]:
        if not r[0] or r[31] in (None, 'm'):
            continue
        if r[0] in EU or str(r[0]).startswith('OECD average'):
            rows.append((r[0], round(r[31]), round(r[37]), round(r[39], 1)))
    rows.sort(key=lambda x: x[3])
    print('zeme;spodni_ctvrtina;horni_ctvrtina;rozdil')
    for x in rows:
        print(';'.join(str(c) for c in x))
    if a.out:
        with open(a.out, 'w', newline='', encoding='utf-8') as f:
            w = csv.writer(f, delimiter=';'); w.writerow(['zeme','spodni_ctvrtina','horni_ctvrtina','rozdil']); w.writerows(rows)

if __name__ == '__main__':
    main()
