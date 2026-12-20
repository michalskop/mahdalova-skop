"""Přepočty čísel pro kapitolu 9 (energie). Jen standardní knihovna.

Spuštění: python -I -X utf8 prepocty.py "<složka Zdrojová data/Revize-kap09_2026-12-19>"
"""
import csv
import datetime
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def xlsx_sheets(path):
    z = zipfile.ZipFile(path)
    strings = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS):
            strings.append("".join(t.text or "" for t in si.iter("{%s}t" % NS["m"])))
    for name in z.namelist():
        if not re.match(r"xl/worksheets/sheet\d+\.xml$", name):
            continue
        rows = []
        for r in ET.fromstring(z.read(name)).iter("{%s}row" % NS["m"]):
            row = {}
            for c in r.findall("m:c", NS):
                col = re.match(r"[A-Z]+", c.get("r")).group()
                v = c.find("m:v", NS)
                if v is None:
                    continue
                row[col] = strings[int(v.text)] if c.get("t") == "s" else v.text
            rows.append(row)
        yield Path(name).stem, rows


def num(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def eua_prumer(archiv, rok):
    """Prostý průměr clearingových cen primárních aukcí EEX (EUR/t)."""
    for _, rows in xlsx_sheets(archiv / f"eex_eua_auction_report_{rok}.xlsx"):
        ceny = []
        for r in rows:
            d, p = num(r.get("B")), num(r.get("G"))
            if d is not None and p is not None and d > 40000:
                ceny.append(p)
        return sum(ceny) / len(ceny)


def kurzy_cnb(archiv):
    """Roční průměry kurzu CZK/EUR z textového souboru ČNB (první blok = měsíce)."""
    text = (archiv / "cnb_kurz_EUR_prumery.txt").read_text(encoding="utf-8")
    kurzy = {}
    for line in text.splitlines():
        parts = line.strip().split("|")
        if not parts[0].isdigit():
            if kurzy:
                break
            continue
        mesice = [float(x.replace(",", ".")) for x in parts[2:] if x.strip()]  # parts[1] je množství
        kurzy[int(parts[0])] = sum(mesice) / len(mesice)
    return kurzy


def denni_trh(archiv):
    """Průměr měsíčních cen denního trhu v ČR (Ember), jen uzavřené měsíce do listopadu 2026."""
    roky = {}
    with open(archiv / "ember_wholesale_electricity_price_monthly.csv", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            if r["Country"] == "Czechia" and r["Date"][:7] <= "2026-11":
                roky.setdefault(int(r["Date"][:4]), []).append(float(r["Price (EUR/MWhe)"]))
    return {rok: sum(v) / len(v) for rok, v in roky.items()}


def eru(archiv):
    listy = dict(xlsx_sheets(archiv / "eru_rocni-zprava-es_2025.xlsx"))
    # vývoj podílu paliv 2016-2025 (tabulka 3.6): sloupce B..K
    vyroba = {}
    for r in listy["sheet11"]:
        if "A" in r and "B" in r and num(r.get("B")) is not None:
            vyroba[r["A"]] = {2016 + i: num(r.get(c)) / 1000 for i, c in enumerate("BCDEFGHIJK")}
    # tuzemská brutto spotřeba 2008-2025 (TWh)
    for r in listy["sheet14"]:
        hodnoty = [num(v) for k, v in r.items() if num(v) is not None]
        if len(hodnoty) == 18 and "brutto spot" in str(r.get("A", "")).lower():
            tbs = dict(zip(range(2008, 2026), hodnoty))
    # měsíční výroba 2025 (tabulka 3.5): sloupce B..M
    mesice = {}
    for r in listy["sheet10"]:
        if "A" in r and num(r.get("B")) is not None:
            mesice.setdefault(r["A"], [num(r.get(c)) for c in "BCDEFGHIJKLM"])
    return vyroba, tbs, mesice


def main(archiv):
    archiv = Path(archiv)
    out = {}

    # 1) Povolenka v uhelné kWh proti ceně na denním trhu
    kurzy = kurzy_cnb(archiv)
    trh = denni_trh(archiv)
    ef_t_na_mwh_tepla = 101.0 * 3.6 / 1000  # hnědé uhlí 101 t CO2/TJ (nař. 2018/2066, příloha VI)
    out["povolenka"] = {}
    for rok in (2024, 2025, 2026):
        cena = eua_prumer(archiv, rok)
        kc_za_t = cena * kurzy[rok]
        out["povolenka"][rok] = {
            "eur_za_t": round(cena, 2),
            "kurz": round(kurzy[rok], 3),
            # účinnost elektrárny 38 %, 35,5 %, 33 % (předpoklad)
            "kc_za_kwh_min_stred_max": [round(ef_t_na_mwh_tepla / u * kc_za_t / 1000, 2) for u in (0.38, 0.355, 0.33)],
            "denni_trh_eur": round(trh[rok], 1),
            "denni_trh_kc_za_kwh": round(trh[rok] * kurzy[rok] / 1000, 2),
        }

    # 2) Výroba a spotřeba (ERÚ, TWh)
    vyroba, tbs, mesice = eru(archiv)
    out["bilance"] = {}
    for rok in range(2016, 2026):
        celkem = vyroba["Výroba elektřiny brutto"][rok]
        uhli = vyroba["Hnědé uhlí"][rok] + vyroba["Černé uhlí"][rok]
        jadro = vyroba["Jaderné palivo"][rok]
        fve = vyroba.get("Fotovoltaika", {}).get(rok)
        out["bilance"][rok] = {
            "vyroba": round(celkem, 1),
            "jadro": round(jadro, 1),
            "uhli": round(uhli, 1),
            "fve": None if fve is None else round(fve, 2),
            "podil_uhli_proc": round(100 * uhli / celkem, 1),
            "spotreba": round(tbs[rok], 1),
        }

    # 3) Leden a červenec 2025 (GWh)
    out["mesice_2025"] = {}
    for nazev, i in (("leden", 0), ("cervenec", 6)):
        celkem = mesice["Výroba elektřiny brutto"][i]
        uhli = mesice["Hnědé uhlí"][i] + mesice["Černé uhlí"][i]
        jadro = mesice["Jaderné palivo"][i]
        fve = mesice["Fotovoltaika"][i]
        out["mesice_2025"][nazev] = {
            "celkem": celkem, "uhli": round(uhli, 1), "jadro": jadro, "fve": fve,
            "ostatni": round(celkem - uhli - jadro - fve, 1),
            "podil_fve_proc": round(100 * fve / celkem, 1),
        }

    # 4) Plocha solárů potřebná na roční výrobu z uhlí
    uhli_2025 = out["bilance"][2025]["uhli"]
    pvgis = json.loads((archiv / "pvgis_v5_3_CZ-stred_1kWp.json").read_text(encoding="utf-8"))
    vynos_novy = pvgis["outputs"]["totals"]["fixed"]["E_y"]  # kWh/kWp za rok
    vynos_skutecny = 985  # výroba 2024 / průměr výkonu 2023 a 2024 (Eurostat)
    out["plocha"] = {"uhli_twh": uhli_2025, "vynos_novy": vynos_novy, "vynos_skutecny": vynos_skutecny}
    for nazev, vynos in (("novy_park", vynos_novy), ("dnesni_flotila", vynos_skutecny)):
        gwp = uhli_2025 * 1000 / vynos
        # 1 GWp x 1 ha/MWp = 10 km2
        out["plocha"][nazev] = {"gwp": round(gwp, 1), "km2_pri_1ha": round(gwp * 10), "km2_pri_2ha": round(gwp * 20)}

    print(json.dumps(out, ensure_ascii=False, indent=1))
    (Path(__file__).parent / "vysledky.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1])
