# -*- coding: utf-8 -*-
"""Ověření tvrzení "Česko se otepluje dvakrát rychleji než svět".

Použití:  python -I analyza.py "<složka se zdrojovými soubory>"
Výstupy:  rocni_rady.csv (roční řady všech sad) a vysledky.csv (srovnání)
Stejné období pro Česko i svět u každého řádku.
"""
import csv, os, sys, re
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")
src = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
p = lambda f: os.path.join(src, f)


def chmi():
    with open(p("chmi_Annual_areal_temperature_mean.csv"), encoding="utf-8", errors="replace") as f:
        rows = list(csv.reader(f))
    i = 2  # sloupec "Cesko" (hned za Year, Element)
    return {int(r[0]): float(r[i]) for r in rows[1:] if r and r[1] == "T"}


def hadley(name):
    out = {}
    with open(p(name)) as f:
        for r in list(csv.reader(f))[1:]:
            if len(r) > 1 and r[1]:
                out[int(r[0])] = float(r[1])
    return out


def noaa(name):
    out = {}
    with open(p(name)) as f:
        for r in csv.reader(f):
            if r and re.fullmatch(r"\d{4}", r[0]):
                out[int(r[0])] = float(r[1])
    return out


def era5():
    days = defaultdict(list)
    with open(p("ERA5_global_daily_2t.csv")) as f:
        for line in f:
            if re.match(r"\d{4}-", line):
                d, t = line.split(",")[:2]
                days[int(d[:4])].append(float(t))
    return {y: sum(v) / len(v) for y, v in days.items() if len(v) >= 365}


def be_land_ocean():
    # první blok souboru, sloupec "Annual Anomaly" (vzduch nad mořským ledem)
    out = {}
    with open(p("BerkeleyEarth_global_land_ocean.txt"), encoding="latin-1") as f:
        for line in f:
            q = line.split()
            if len(q) >= 5 and re.fullmatch(r"\d{4}", q[0]) and int(q[0]) not in out:
                out[int(q[0])] = float(q[1])
    return out


def be_land():
    out = {}
    with open(p("BerkeleyEarth_global_land.txt"), encoding="latin-1") as f:
        for line in f:
            q = line.split()
            if not line.startswith("%") and len(q) >= 3 and re.fullmatch(r"\d{4}", q[0]) and q[1] != "NaN":
                out[int(q[0])] = float(q[1])
    return out


def be_czech():
    months = defaultdict(list)
    with open(p("BerkeleyEarth_czech.txt"), encoding="latin-1") as f:
        for line in f:
            q = line.split()
            if not line.startswith("%") and len(q) >= 4 and q[2] != "NaN":
                months[int(q[0])].append(float(q[2]))
    return {y: sum(v) / 12 for y, v in months.items() if len(v) == 12}


S = {
    "cz_chmi": chmi(),
    "svet_hadcrut5": hadley("HadCRUT.5.0.2.0_global_annual.csv"),
    "svet_noaa": noaa("NOAA_global_landocean_annual.csv"),
    "svet_era5": era5(),
    "svet_berkeley": be_land_ocean(),
    "pevnina_crutem5": hadley("CRUTEM.5.0.2.0_global_annual.csv"),
    "pevnina_noaa": noaa("NOAA_global_land_annual.csv"),
    "pevnina_berkeley": be_land(),
    "cz_berkeley": be_czech(),
}


def mean(s, a, b):
    v = [s[y] for y in range(a, b + 1) if y in s]
    assert len(v) >= 0.95 * (b - a + 1), (a, b, len(v))
    return sum(v) / len(v)


def slope(s, a, b):
    x = [y for y in range(a, b + 1) if y in s]
    assert len(x) == b - a + 1, (a, b, len(x))
    mx, my = sum(x) / len(x), sum(s[y] for y in x) / len(x)
    return sum((y - mx) * (s[y] - my) for y in x) / sum((y - mx) ** 2 for y in x)


res = []  # (test, sada, hodnota, poměr Česko / sada)
def add(test, czkey, keys, fn):
    cz = fn(S[czkey])
    res.append((test, czkey, round(cz, 3), ""))
    for k in keys:
        v = fn(S[k])
        res.append((test, k, round(v, 3), round(cz / v, 2)))


G = ["svet_hadcrut5", "svet_noaa", "svet_era5", "svet_berkeley",
     "pevnina_crutem5", "pevnina_noaa", "pevnina_berkeley"]
def upto(k):  # Berkeley v archivu končí rokem 2024
    return max(S[k])

full = [k for k in G if upto(k) >= 2025]
add("trend 1961-2025 (°C za 10 let)", "cz_chmi", full, lambda s: 10 * slope(s, 1961, 2025))
add("trend 1991-2025 (°C za 10 let)", "cz_chmi", full, lambda s: 10 * slope(s, 1991, 2025))
add("průměr 2016-2025 minus 1961-1990 (°C)", "cz_chmi", full,
    lambda s: mean(s, 2016, 2025) - mean(s, 1961, 1990))
add("trend 1961-2024 (°C za 10 let)", "cz_chmi", G, lambda s: 10 * slope(s, 1961, 2024))
add("průměr 2006-2015 minus 1850-1900 (°C), jen Berkeley", "cz_berkeley",
    ["svet_berkeley", "pevnina_berkeley"], lambda s: mean(s, 2006, 2015) - mean(s, 1850, 1900))
add("průměr 2006-2015 minus 1961-1990 (°C), jen Berkeley", "cz_berkeley",
    ["svet_berkeley", "pevnina_berkeley"], lambda s: mean(s, 2006, 2015) - mean(s, 1961, 1990))

with open(os.path.join(here, "rocni_rady.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["rok"] + list(S))
    for y in range(1850, 2026):
        w.writerow([y] + [round(S[k][y], 3) if y in S[k] else "" for k in S])
with open(os.path.join(here, "vysledky.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["test", "sada", "hodnota", "pomer_cesko_ku_sade"])
    w.writerows(res)
for r in res:
    print(*r, sep=" | ")
print("Změna lineárního trendu ČR 1961-2025 celkem:", round(slope(S["cz_chmi"], 1961, 2025) * 64, 2))
for k in ["svet_hadcrut5", "svet_noaa", "svet_era5", "pevnina_crutem5", "pevnina_noaa"]:
    print("  ", k, round(slope(S[k], 1961, 2025) * 64, 2))
for y in (2023, 2024, 2025):
    print("ČR", y, S["cz_chmi"][y], "odchylka od 1961-1990:", round(S["cz_chmi"][y] - mean(S["cz_chmi"], 1961, 1990), 2))
print("normál 1961-1990:", round(mean(S["cz_chmi"], 1961, 1990), 2), " normál 1991-2020:", round(mean(S["cz_chmi"], 1991, 2020), 2))
