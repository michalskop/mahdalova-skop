"""Změna indexu liberální demokracie V-Dem v zemích EU.

Použití: python skript_vdem-eu.py <owid_liberal-democracy-index.csv>
CSV: Our World in Data, graf liberal-democracy-index (data V-Dem 2026).
"""
import csv
import sys

EU = ["AUT", "BEL", "BGR", "HRV", "CYP", "CZE", "DNK", "EST", "FIN", "FRA", "DEU", "GRC",
      "HUN", "IRL", "ITA", "LVA", "LTU", "LUX", "MLT", "NLD", "POL", "PRT", "ROU", "SVK",
      "SVN", "ESP", "SWE"]


def main() -> None:
    with open(sys.argv[1], encoding="utf-8-sig", newline="") as fh:
        reader = csv.DictReader(fh)
        col = next(c for c in reader.fieldnames
                   if c not in ("Entity", "Code", "Year") and "region" not in c.lower())
        values = {(r["Code"], int(r["Year"])): float(r[col]) for r in reader if r[col]}

    end = 2025
    for start in (2020, 2022, 2023):
        changes = sorted((values[c, end] - values[c, start], c) for c in EU)
        print(f"{start}–{end}, největší poklesy:",
              ", ".join(f"{c} {d:+.3f}" for d, c in changes[:4]))
    for c in ("SVK", "CZE", "HUN"):
        print(c, {y: round(values[c, y], 3) for y in (2022, 2025)})


if __name__ == "__main__":
    main()
