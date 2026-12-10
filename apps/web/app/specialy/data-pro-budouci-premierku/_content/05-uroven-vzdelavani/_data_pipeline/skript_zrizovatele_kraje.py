# -*- coding: utf-8 -*-
"""Podíl obecních zřizovatelů základních škol, kteří zřizují jedinou školu, po krajích (2022/23).
Podklad pro článek 03-zrizovatele a pro zvažovaný cover (mapa Česka po krajích).

Vstup (parametr --html): Zdrojová data/Vzdelavani_2026-12-07/
  paq-datapaq_zrizovatele-s-jednou-skolou-kraje_2022-23_stazeno-2026-12-07.html
  (uložená stránka DataPAQ, indikátor podil_obecnich_zrizovatelu_zs__pocet_skol_1_2021-2022, vrstva kraj)
  SHA-256 viz _radky-ZDROJE_B.md
Výstup: kraj; podíl zřizovatelů s jedinou školou v %.
Spuštění: python skript_zrizovatele_kraje.py --html "<cesta>"
"""
import argparse, hashlib, re, sys

KEY = 'podil_obecnich_zrizovatelu_zs__pocet_skol_1_2021-2022'

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--html', required=True)
    a = ap.parse_args()
    raw = open(a.html, 'rb').read()
    print('SHA-256 vstupu:', hashlib.sha256(raw).hexdigest(), file=sys.stderr)
    t = raw.decode('utf-8', 'ignore').replace('\\"', '"')
    pat = r'"name":"([^"]+)","orp_code":null.*?"values":\{"%s":\{"value":([0-9.]+)' % KEY
    for m in re.finditer(pat, t):
        print('%s;%.1f' % (m.group(1), float(m.group(2))))

if __name__ == '__main__':
    main()
