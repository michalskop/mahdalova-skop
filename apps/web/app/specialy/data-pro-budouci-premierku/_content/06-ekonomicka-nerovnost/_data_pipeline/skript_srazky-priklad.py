"""Kolik z vyssiho vydelku zustane cloveku v exekuci nebo v oddluzeni (kapitola 6, clanek 02-dluhy).

Spusteni: python -I skript_srazky-priklad.py
Nema vstupni soubory, parametry jsou z archivu (Zdrojova data/Ekonomicka-nerovnost_2026-12-07/A_dluhy-davky-chudoba/):
  justice_exekuce-vypocet-srazek-ze-mzdy_2026.html  SHA-256 ae1d0012a0635959178800c21fd2319241bab02d299d1114be832cc1ce182b8a
  zakonyprolidi_nv-548-2025.html                    SHA-256 e79cccc2e062f8902fb6d393931adcce266eb1ee22898273b65910bf5d463f6e
Pravidla 2026 (Ministerstvo spravedlnosti, nar. vlady c. 548/2025 Sb.):
  nezabavitelna castka dluznika bez vyzivovanych osob 14 101,50 Kc (85 % z 4 860 + 9 430 + 2 300 Kc), zaokrouhleno nahoru;
  zbytek cisté mzdy = cista mzda - nezabavitelna castka;
  zbytek nad 31 521 Kc se sraží celý; zbytek do 31 521 Kc se deli na tretiny:
    bezny dluh: dluznik prijde o 1 tretinu zbytku;
    prednostni dluh (vyzivne apod.), 4 a vice exekuci najednou nebo oddluzeni (insolvence): dluznik prijde o 2 tretiny zbytku.
Jde jen o srazku ze mzdy; nezapocitava ztratu davek (superdavka), kterou pro oddluzeni popisuje PAQ Research.
"""
import math, sys
sys.stdout.reconfigure(encoding='utf-8')
NEZAB = math.ceil(14101.50)   # 14 102
LIMIT = 31521

def srazka(cista_mzda, podil):
    zbytek = max(0, cista_mzda - NEZAB)
    do_limitu = min(zbytek, LIMIT)
    nad = max(0, zbytek - LIMIT)
    return do_limitu * podil + nad

print(f"nezabavitelna castka {NEZAB} Kc, hranice plne zabavitelneho zbytku {LIMIT} Kc")
for base in (18000, 22000, 26000, 30000):
    for add in (5000, 10000):
        row = [f"cista mzda {base} -> {base + add} Kc (+{add})"]
        for nazev, podil in (("bezna exekuce 1/3", 1 / 3), ("2/3 (4+ exekuce, insolvence)", 2 / 3)):
            extra_srazka = srazka(base + add, podil) - srazka(base, podil)
            row.append(f"{nazev}: sebere {extra_srazka:.0f} Kc, zbyde {add - extra_srazka:.0f} Kc ({(add - extra_srazka) / add * 100:.0f} %)")
        print(' | '.join(row))

# Kontrola grafu G09_02_EXECUTION_TRAP (public/specialy/dpbp/charts): "o 20 tisic vyssi hruba mzda prinese dluznikovi jen 1 600 Kc".
# Sazby 2026 (zamestnanec: socialni 7,1 %, zdravotni 4,5 %, dan 15 %, sleva na poplatnika 2 570 Kc/mesic) jsou z pameti
# autora skriptu a v teto reviz nebyly overeny proti zakonu; slouzi jen k hrubemu ujasneni radu, ne jako zdroj cisel pro text.
def cista(hruba):
    pojistne = round(hruba * 0.116)
    dan = max(0, round(hruba * 0.15) - 2570)
    return hruba - pojistne - dan
print("\nKontrola grafu (hruba -> cista -> zbyde po srazce 1/3 a 2/3; single, bez vyzivovanych osob):")
for h in (25000, 35000, 45000):
    c = cista(h)
    print(f"hruba {h}: cista {c}; po srazce 1/3 zbyde {c - srazka(c, 1/3):.0f}; po srazce 2/3 zbyde {c - srazka(c, 2/3):.0f}")
