"""Sečte souhlasné odpovědi z grafu CEDMO Trends, 28. vlna (září 2025, N = 2 796)."""
import csv
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

with open(Path(__file__).with_name("cedmo_w28_duvera.csv"), encoding="utf-8") as f:
    for row in csv.DictReader(f, delimiter=";"):
        souhlas = float(row["urcite_souhlasim"]) + float(row["spise_souhlasim"])
        print(f"{souhlas:5.1f} %  {row['vyrok']}")
