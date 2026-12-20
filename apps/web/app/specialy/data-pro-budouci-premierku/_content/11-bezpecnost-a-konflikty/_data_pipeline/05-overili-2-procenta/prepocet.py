"""Přepočet pro článek 05 „Dává Česko na obranu 2 % HDP?“.

Vstupy: vydaje-na-obranu-2025-po-kapitolach.csv (vytvoří soucet_kapitol.py) a vstupy.csv.
Spuštění ze složky skriptu: python -I -X utf8 prepocet.py
"""
import csv
import pathlib

zde = pathlib.Path(__file__).parent
with open(zde / "vstupy.csv", encoding="utf-8") as f:
    v = {(int(r["rok"]), r["polozka"]): float(r["hodnota"]) for r in csv.DictReader(f)}
with open(zde / "vydaje-na-obranu-2025-po-kapitolach.csv", encoding="utf-8") as f:
    kap = list(csv.DictReader(f))


def soucet(sloupec, filtr=lambda k: True):
    return sum(float(r[sloupec] or 0) for r in kap if filtr(r["kapitola"])) / 1000  # tis. -> mil. Kč


zakon = {2024: soucet("skutecnost_2024"), 2025: soucet("skutecnost_2025")}
mo = soucet("skutecnost_2025", lambda k: k.startswith("307"))
doprava = soucet("skutecnost_2025", lambda k: k.startswith("327"))

for rok in (2024, 2025):
    hdp = v[rok, "hdp_nominalni"]
    nato = v[rok, "nato_zakladni_obranne_vydaje"]
    print(f"{rok}: zákonný ukazatel {zakon[rok] / 1000:.1f} mld. Kč = {zakon[rok] / hdp:.2%} HDP; "
          f"NATO {nato / 1000:.1f} mld. Kč = {nato / hdp:.2%} nominálního HDP "
          f"(NATO samo uvádí {v[rok, 'nato_podil_hdp']} % reálného); rozdíl {(zakon[rok] - nato) / 1000:.1f} mld. Kč")

hdp = v[2025, "hdp_nominalni"]
print(f"2025: jen kapitola MO {mo / 1000:.1f} mld. Kč = {mo / hdp:.2%} HDP")
print(f"2025: doprava {doprava / 1000:.1f} mld. Kč; zákonný ukazatel bez dopravy = {(zakon[2025] - doprava) / hdp:.2%} HDP")
print(f"2025: 2 % HDP = {0.02 * hdp / 1000:.1f} mld. Kč; do 2 % chybělo NATO {(0.02 * hdp - v[2025, 'nato_zakladni_obranne_vydaje']) / 1000:.1f} mld. Kč")
r26 = v[2026, "zakonne_vydaje_rozpocet"]
print(f"2026: rozpočet {r26 / 1000:.1f} mld. Kč, NATO (červenec) {v[2026, 'nato_zakladni_obranne_vydaje'] / 1000:.1f} mld. Kč, "
      f"rozdíl {(r26 - v[2026, 'nato_zakladni_obranne_vydaje']) / 1000:.1f} mld. Kč")
