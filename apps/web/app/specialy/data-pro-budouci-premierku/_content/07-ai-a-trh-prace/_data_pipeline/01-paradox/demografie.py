"""Kolik lidí ve věku 20–64 let ubude (kapitola 07, články 01-paradox a one-pager).

Použití:
    python demografie.py [tab1_stredni_varianta.xlsx] [tab4_stredni_varianta.xlsx]

Bez parametrů čte soubory ze složky vstupy/ (ČSÚ, Projekce obyvatelstva
ČR 2023–2100, střední varianta: tab. 1 obyvatelé podle věku, tab. 4 pohyb
obyvatel a předpoklady).
"""

import os
import sys

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT = os.path.join(
    HERE, "vstupy", "csu_projekce2023_tab1_obyvatelstvo_podle_veku_stredni.xlsx")
DEFAULT4 = os.path.join(
    HERE, "vstupy", "csu_projekce2023_tab4_ukazatele-pohyb-predpoklady_stredni.xlsx")


def migration(path):
    """Předpokládané saldo migrace po letech (tab. 4)."""
    sheet = openpyxl.load_workbook(path, data_only=True, read_only=True).worksheets[0]
    rows = list(sheet.iter_rows(values_only=True))
    header = next(r for r in rows if r and str(r[0]).startswith("Ukazatel"))
    saldo = next(r for r in rows if r and str(r[0]).startswith("Saldo migrace"))
    return {int(str(y).rstrip("*")): v for y, v in zip(header[1:14], saldo[1:14])}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT
    sheet = openpyxl.load_workbook(path, data_only=True, read_only=True).worksheets[0]
    rows = list(sheet.iter_rows(values_only=True))
    columns = [(i, int(str(y).rstrip("*"))) for i, y in enumerate(rows[2])
               if i > 0 and y is not None and str(y).rstrip("*").isdigit()]
    ages = {r[0]: {year: r[i] for i, year in columns}
            for r in rows[4:105] if isinstance(r[0], int)}

    def working(year):
        return sum(ages[a][year] for a in range(20, 65))

    print("rok | 20–64 let k 1. 1. | změna do dalšího roku | 20letí − 64letí")
    for year in range(2026, 2037):
        print(f"{year} | {working(year):,} | {working(year + 1) - working(year):+,} | "
              f"{ages[20][year] - ages[64][year]:+,}")
    saldo = migration(sys.argv[2] if len(sys.argv) > 2 else DEFAULT4)
    print("\nPředpokládané saldo migrace: "
          + ", ".join(f"{y}: {saldo[y]:+,.0f}" for y in range(2025, 2031)))
    print(f"\n2046: {working(2046):,} (proti 2026 {working(2046) - working(2026):+,})")


if __name__ == "__main__":
    main()
