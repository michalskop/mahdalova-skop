# -*- coding: utf-8 -*-
"""Kapitola 14: přepočet daňového klínu pro ověřovací článek 05-overili-nejvyssi-klin.

Použití (cesty k souborům z archivu jako parametry):
    python skript_danovy-klin.py OECD_TW_COMP.csv EUROSTAT_earn_nt_taxwedge.json

1) Sám dopočítá klín bezdětného zaměstnance na průměrné mzdě 2025 ze zákonných sazeb.
2) Z dat OECD určí pořadí Česka pro všechny modelové domácnosti
   (38 zemí OECD, 27 evropských zemí v OECD, 22 zemí EU v OECD).
3) Z dat Eurostatu určí pořadí Česka mezi 27 zeměmi EU (67 % průměrné mzdy).
Zapíše vstupy/oecd_danovy-klin_2024-2025.csv (výřez, z něhož se pořadí počítá).
"""
import csv
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

EU22 = "AUT BEL CZE DEU DNK ESP EST FIN FRA GRC HUN IRL ITA LTU LUX LVA NLD POL PRT SVK SVN SWE".split()
EVROPA = EU22 + "CHE GBR ISL NOR TUR".split()
EU27 = "BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE".split()
PRUMERY = ("OECD_REP", "EU22OECD")

# Parametry 2025: průměrná mzda podle OECD, sazby pojistného a daně podle zákona
PRUMERNA_MZDA = 584_743.637889
POJISTNE_ZAMESTNAVATEL = 0.338   # sociální 24,8 % + zdravotní 9 %
POJISTNE_ZAMESTNANEC = 0.116     # sociální 6,5 % + nemocenské 0,6 % + zdravotní 4,5 %
SAZBA_DANE = 0.15
SLEVA_NA_POPLATNIKA = 30_840


def vlastni_vypocet():
    hruba = PRUMERNA_MZDA
    naklady = hruba * (1 + POJISTNE_ZAMESTNAVATEL)
    dan = hruba * SAZBA_DANE - SLEVA_NA_POPLATNIKA
    cista = hruba * (1 - POJISTNE_ZAMESTNANEC) - dan
    klin = 100 * (naklady - cista) / naklady
    print("Vlastní výpočet 2025 (bezdětný zaměstnanec, průměrná mzda)")
    print(f"  hrubá mzda {hruba:,.0f} Kč, náklady práce {naklady:,.0f} Kč")
    print(f"  daň {dan:,.0f} Kč, čistá mzda {cista:,.0f} Kč")
    print(f"  daňový klín {klin:.2f} %, z hrubé mzdy odchází {100 * (1 - cista / hruba):.2f} %")


def nacti_oecd(cesta):
    with open(cesta, encoding="utf-8-sig") as f:
        return [r for r in csv.DictReader(f) if r["MEASURE"] == "AV_TW"]


def poradi(hodnoty, zeme):
    vyber = [hodnoty[z] for z in zeme if z in hodnoty]
    return sum(1 for v in vyber if v > hodnoty["CZE"]) + 1, len(vyber)


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    radky = nacti_oecd(sys.argv[1])
    vlastni_vypocet()

    tabulky = {}
    for r in radky:
        klic = (r["TIME_PERIOD"], r["HOUSEHOLD_TYPE"], r["INCOME_PRINCIPAL"], r["INCOME_SPOUSE"])
        tabulky.setdefault(klic, {})[r["REF_AREA"]] = float(r["OBS_VALUE"])

    print("\nOECD Taxing Wages: daňový klín a pořadí Česka (1 = nejvyšší)")
    print("rok domácnost příjem partner | ČR | OECD | EU22 | pořadí OECD / Evropa / EU22")
    for klic in sorted(tabulky):
        h = tabulky[klic]
        oecd = [z for z in h if z not in PRUMERY]
        a, b, c = poradi(h, oecd), poradi(h, EVROPA), poradi(h, EU22)
        print(f"{' '.join(klic)} | {h['CZE']:.1f} | {h['OECD_REP']:.1f} | {h['EU22OECD']:.1f} | "
              f"{a[0]}/{a[1]}, {b[0]}/{b[1]}, {c[0]}/{c[1]}")

    with open(sys.argv[2], encoding="utf-8") as f:
        d = json.load(f)
    geo = d["dimension"]["geo"]["category"]["index"]
    cas = d["dimension"]["time"]["category"]["index"]
    print("\nEurostat earn_nt_taxwedge (bezdětný, 67 % průměrné mzdy), 27 zemí EU")
    for rok in ("2024", "2025"):
        h = {z: d["value"].get(str(i * len(cas) + cas[rok])) for z, i in geo.items()}
        eu = sorted(((h[z], z) for z in EU27 if h.get(z) is not None), reverse=True)
        print(f"{rok}: ČR {h['CZ']} %, EU27 {h['EU27_2020']} %, pořadí "
              f"{[z for _, z in eu].index('CZ') + 1}/{len(eu)}")

    vystup = os.path.join(os.path.dirname(os.path.abspath(__file__)), "vstupy", "oecd_danovy-klin_2024-2025.csv")
    sloupce = ["REF_AREA", "Reference area", "MEASURE", "HOUSEHOLD_TYPE", "INCOME_PRINCIPAL",
               "INCOME_SPOUSE", "TIME_PERIOD", "OBS_VALUE"]
    with open(vystup, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=sloupce, extrasaction="ignore", lineterminator="\n")
        w.writeheader()
        w.writerows(sorted(radky, key=lambda r: tuple(r[s] for s in sloupce[:-1])))


if __name__ == "__main__":
    main()
