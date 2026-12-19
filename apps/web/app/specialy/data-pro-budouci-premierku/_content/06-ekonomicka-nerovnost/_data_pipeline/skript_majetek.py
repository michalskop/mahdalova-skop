"""Koncentrace majetku v Cesku (kapitola 6, clanek 04-majetkova-koncentrace).

Spusteni: python -I skript_majetek.py "<Zdrojova data>/Ekonomicka-nerovnost_2026-12-07/B_majetek-mobilita-dane"

Vstupy (slozka B_majetek-mobilita-dane; SHA-256 viz _radky-ZDROJE_B.md):
  owid_wid_wealth-share-top1_CZ-svet_1980-2024_2026-12-07.csv    SHA-256 e1cd549e66f723a23ee4e296f45c8b4492898e425c6eaa9f0073ee48b2160940
  owid_wid_wealth-share-top10_CZ-svet_1980-2024_2026-12-07.csv   SHA-256 80e4aa288f7dfeb8149cf46718ebadd7b446a779d11fdd1a32015601aee81400
    (World Inequality Database pres Our World in Data)
Hodnoty prepsane rucne z dokumentu (stranka v dokumentu):
  ecb_hfcs-statistical-tables_wave-2021_2026-06.pdf  SHA-256 8d0bdd29fd9015004d3864029bbb2711c47dc3d1c557e1392172c5c5350b3860
    (ECB, HFCS Statistical Tables, vlna 2021, vydani cerven 2026, tabulka J4 "Net wealth inequality indicators", sloupec CZ)
  ecb_hfcs-statistical-tables_wave-2023_2026-10.pdf  SHA-256 816c0aaf380b015a2e8909b3dc2196e44d4187dad2fc876a3d42146e4d759605
    (tytez, vlna 2023, rijen 2026, tabulka J4)
  csu_fsd_financni-situace-domacnosti_2023-2025.pdf  SHA-256 3b666afe51f097816396eaf6a29aada0a5432ee328eef283037fd3d7fa7d3caf
    (CSU, Financni situace domacnosti za roky 2023 az 2025, 30. 11. 2026, kod 160077-26, Tab. 2, 8, 9, 12, 13)
Vystup: tabulka, ze ktere cerpa clanek. Nic se tu nenasazuje do dat; je to kontrola cisel v textu.
"""
import csv, sys, os
sys.stdout.reconfigure(encoding='utf-8')
slozka = sys.argv[1] if len(sys.argv) > 1 else '.'

def wid(soubor):
    out = {}
    with open(os.path.join(slozka, soubor), encoding='utf-8') as f:
        for r in csv.DictReader(f):
            if r['entity'] == 'Czechia':
                out[int(r['year'])] = float(list(r.values())[3])
    return out

t1 = wid('owid_wid_wealth-share-top1_CZ-svet_1980-2024_2026-12-07.csv')
t10 = wid('owid_wid_wealth-share-top10_CZ-svet_1980-2024_2026-12-07.csv')
print('WID, Cesko, podil na cistem majetku (%), odhad vcetne dopoctu')
for rok in (2000, 2010, 2020, 2024):
    print(f'  {rok}: nejbohatsi 1 % {t1[rok]:.2f}, nejbohatsi 10 % {t10[rok]:.2f}')
print(f'  zmena 2000-2024: 1 % o {t1[2024]-t1[2000]:.1f} p. b., 10 % o {t10[2024]-t10[2000]:.1f} p. b.')

# ECB HFCS, tabulka J4 (prusarske pruzkumy domacnosti; nejbohatsi domacnosti jsou v nich podzastoupeny)
hfcs = {
    'HFCS 2021 (cesky sber 02/2020-02/2022)': {'top5': 25.8, 'top10': 38.0, 'gini': 0.543, 'eurozona_top10': 52.6, 'DE_top10': 55.5, 'SK_top10': 32.6},
    'HFCS 2023 (cesky sber 02/2022-02/2024)': {'top5': 23.5, 'top10': 35.7, 'gini': 0.529, 'eurozona_top10': 51.8, 'DE_top10': 53.7},
}
print('\nECB HFCS, tabulka J4 (podil nejbohatsi desetiny domacnosti na cistem majetku, %)')
for k, v in hfcs.items():
    print(' ', k, v)

# CSU FSD 2025, Tab. 12: prumer cisteho jmeni podle kvintilu cisteho jmeni (tis. Kc)
prumery = [130.5, 1852.6, 3872.2, 5849.3, 12796.0]
celkem = sum(prumery) / 5
print('\nCSU FSD 2025, Tab. 12: podil kvintilu na souctu cisteho jmeni v pruzkumu (%)')
print('  prumer vsech domacnosti (soucet/5):', round(celkem, 1), 'tis. Kc; CSU uvadi 4 895,3')
for n, p in zip(('nejchudsi pětina', '2.', '3.', '4.', 'nejbohatsi pětina'), prumery):
    print(f'  {n}: {100*p/sum(prumery):.1f} %')
print('  median 3 854 tis. Kc, prumer 4 895,3 tis. Kc (Tab. 8/9), pomer', round(4895.3/3854.0, 2))
print('  Giniho koeficient cisteho jmeni (Tab. 13): 2023 52,9; 2024 53,0; 2025 51,6')
print('  FSD zachyti 69 % cisteho jmeni z narodnich uctu (Tab. 2, 2025), asi petinu financnich aktiv')
print('  Median cisteho jmeni 2025 (Tab. 9): vlastnictvi bez hypoteky 5 073,8; s hypotekou 4 708,3; najem a ostatni 180,0 tis. Kc')
print('  Slovensko v HFCS 2021: nejbohatsi desetina 32,6 %, Cesko 38,0 % = druhe nejnizsi z 22 zemi v tabulce J4')
