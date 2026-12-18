"""Realne mzdy 2021-2026 a danova zatez (kapitola 6, clanek 07-realne-prijmy-a-dane).

Spusteni: python -I skript_realne-prijmy-dane.py
Vstupy jsou cisla prepsana z rychlych informaci CSU "Prumerne mzdy" (kopie stranek v
Ekonomicka-nerovnost_2026-12-07/B_majetek-mobilita-dane/csu_prumerne-mzdy-*.html a A_dluhy-davky-chudoba/):
  rok 2022: inflace 15,1 %, nominalni mzda +6,5 %   (prumerne-mzdy-4-ctvrtleti-2022)
  rok 2023: inflace 10,7 %, nominalni mzda +7,5 %   (prumerne-mzdy-4-ctvrtleti-2023; CSU: realne -2,9 %)
  rok 2024: inflace 2,4 %,  nominalni mzda +7,1 %   (prumerne-mzdy-4-ctvrtleti-2024; CSU: realne +4,6 %)
  rok 2025: inflace 2,5 %,  nominalni mzda +7,2 %   (prumerne-mzdy-4-ctvrtleti-2025; CSU: realne +4,6 %)
SHA-256 kopii stranek: viz _radky-ZDROJE_B.md (soubory csu_prumerne-mzdy-4-ctvrtleti-2022/2023/2024.html v B_majetek-mobilita-dane,
2025 v A_dluhy-davky-chudoba/csu_prumerne-mzdy-4q2025_rychla-informace.html).
Udaje CSU jsou predbezne (rychla informace), pozdeji se zpresnuji; vysledek je orientacni.
"""
import sys
sys.stdout.reconfigure(encoding='utf-8')
rok = {2022: (15.1, 6.5), 2023: (10.7, 7.5), 2024: (2.4, 7.1), 2025: (2.5, 7.2)}
index = 1.0
print('Realna prumerna hruba mzda, 2021 = 100 (z predbeznych rocnich udaju CSU)')
for r, (infl, nom) in rok.items():
    zmena = (1 + nom / 100) / (1 + infl / 100)
    index *= zmena
    print(f'  {r}: zmena {100*(zmena-1):+.1f} %, uroven {100*index:.1f}')
print('  PAQ (18. 6. 2026): v 1. ctvrtleti 2026 byla realna mzda o 1,7 % nad rokem 2021 (nepreveřeno; CSU 1Q2026: realne +6,4 % mezirocne)')

print('\nDanova zatez (PAQ, 19. 5. 2025; simulace z dotazniku 1 310 lidi, danovy rok 2024)')
pasma = {'spodni petina (prijem kolem 22 tis. Kc/mesic)': 40.3, 'horni petina (median prijmu 94 tis. Kc/mesic)': 38.9,
         'spodni decil': 42.5, 'horni decil': 37.5}
for k, v in pasma.items():
    print(f'  {k}: {v} % prijmu')
print('  rozdil spodni - horni petina:', round(40.3 - 38.9, 1), 'procentniho bodu; spotrebni dane: 10,6 % vs 3,9 % prijmu')
