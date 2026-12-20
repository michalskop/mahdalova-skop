"""Ověření čísla „35 %“ (kapitola 07, článek 05-overili-35-procent).

Použití:
    python overeni.py [oecd_fig3-5.xlsx] [eurostat_lfsa_egai2d.json]

Bez parametrů čte soubory ze složky vstupy/ vedle skriptu (kopie z archivu
„Zdrojová data/Revize-kap07_2026-12-19/“, viz README.md).

Co skript dělá:
1. vypíše podíl zaměstnanosti v profesích s nejvyšším rizikem automatizace
   z dat k obrázku 3.5 OECD Employment Outlook 2023 (rok 2019),
2. spočítá z Eurostatu (LFS, 15–64 let) podíl zaměstnaných v hlavních třídách
   ISCO 7 (řemeslníci a opraváři) a 8 (obsluha strojů a zařízení, montéři)
   v letech 2019 a 2025,
3. spočítá korelaci mezi oběma ukazateli napříč zeměmi (2019).

Není to replikace výpočtu OECD: bodové hodnocení jednotlivých profesí
z expertního šetření tento skript nemá.
"""

import itertools
import json
import os
import sys

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
OECD_XLSX = os.path.join(HERE, "vstupy", "oecd_EO2023_fig3-5_xkr98z_automation-risk.xlsx")
LFS_JSON = os.path.join(HERE, "vstupy", "eurostat_lfsa_egai2d_2019-2025.json")

EU27 = ("BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT "
        "RO SI SK FI SE").split()

# ISO3 (OECD) -> kód Eurostatu
ISO = {
    "GBR": "UK", "GRC": "EL", "CZE": "CZ", "SVK": "SK", "HUN": "HU", "POL": "PL",
    "LTU": "LT", "SVN": "SI", "LVA": "LV", "PRT": "PT", "ITA": "IT", "EST": "EE",
    "DEU": "DE", "AUT": "AT", "ESP": "ES", "FRA": "FR", "FIN": "FI", "BEL": "BE",
    "IRL": "IE", "DNK": "DK", "CHE": "CH", "ISL": "IS", "NOR": "NO", "NLD": "NL",
    "SWE": "SE", "LUX": "LU",
}


def load_jsonstat(path):
    with open(path, encoding="utf-8") as handle:
        data = json.load(handle)
    ids = data["id"]
    cats = []
    for dim in ids:
        index = data["dimension"][dim]["category"]["index"]
        cats.append(sorted(index, key=index.get))
    values = {}
    for position, combo in enumerate(itertools.product(*cats)):
        value = data["value"].get(str(position))
        if value is not None:
            key = dict(zip(ids, combo))
            values[(key["geo"], key["time"], key["isco08"])] = value
    codes = cats[ids.index("isco08")]
    return values, codes


def share(values, codes, geo, year, majors=("7", "8")):
    total = values.get((geo, year, "TOTAL"))
    if not total:
        return None
    total -= values.get((geo, year, "NRP"), 0)  # bez neuvedeného povolání
    part = sum(values.get((geo, year, code), 0)
               for code in codes if len(code) == 4 and code[2] in majors)
    return 100 * part / total


def pearson(x, y):
    n = len(x)
    mean_x, mean_y = sum(x) / n, sum(y) / n
    cov = sum((a - mean_x) * (b - mean_y) for a, b in zip(x, y))
    var_x = sum((a - mean_x) ** 2 for a in x)
    var_y = sum((b - mean_y) ** 2 for b in y)
    return cov / (var_x * var_y) ** 0.5


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    oecd_path = sys.argv[1] if len(sys.argv) > 1 else OECD_XLSX
    lfs_path = sys.argv[2] if len(sys.argv) > 2 else LFS_JSON

    sheet = openpyxl.load_workbook(oecd_path, data_only=True, read_only=True)["g3-5"]
    risk = {}
    for row in sheet.iter_rows(values_only=True):
        if row and row[0] and isinstance(row[2], float):
            risk[row[0]] = 100 * row[2]

    countries = {k: v for k, v in risk.items() if k != "OECD"}
    ranking = sorted(countries, key=countries.get, reverse=True)
    print("OECD EO 2023, obr. 3.5 (2019)")
    print(f"  zemí v grafu: {len(countries)}")
    print(f"  Česko {risk['CZE']:.1f} %, průměr OECD {risk['OECD']:.1f} %, "
          f"pořadí Česka {ranking.index('CZE') + 1}.")
    for code in ranking[:4]:
        print(f"    {code} {risk[code]:.1f}")

    values, codes = load_jsonstat(lfs_path)
    print("\nEurostat lfsa_egai2d, 15–64 let, ISCO 7+8 (% zaměstnaných)")
    for year in ("2019", "2025"):
        eu = {g: share(values, codes, g, year) for g in EU27}
        order = sorted((g for g in eu if eu[g]), key=eu.get, reverse=True)
        print(f"  {year}: Česko {eu['CZ']:.1f}, EU27 "
              f"{share(values, codes, 'EU27_2020', year):.1f}, "
              f"pořadí Česka v EU {order.index('CZ') + 1}.")
        print("    " + ", ".join(f"{g} {eu[g]:.1f}" for g in order[:4]))

    pairs = []
    for iso3, geo in ISO.items():
        lfs = share(values, codes, geo, "2019")
        if iso3 in risk and lfs:
            pairs.append((risk[iso3], lfs))
    r = pearson([p[0] for p in pairs], [p[1] for p in pairs])
    print(f"\nKorelace OECD × ISCO 7+8 (2019): r = {r:.2f}, n = {len(pairs)} zemí")


if __name__ == "__main__":
    main()
