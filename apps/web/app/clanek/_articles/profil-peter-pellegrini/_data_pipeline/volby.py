"""Přepočet volebních čísel v profilu Petera Pellegriniho z dat Štatistického úradu SR (ŠÚ SR).

Spuštění z této složky:  python -I volby.py   (potřebuje openpyxl)
Zdroje (staženo 29. 11. 2026, do dočasné složky systému, necommitují se):
  - NRSR 2020: https://volby.statistics.sk/nrsr/nrsr2020/files/NRSR_2020_SK_xlsx.zip
  - NRSR 2023: https://volby.statistics.sk/nrsr/nrsr2023/files/NRSR2023_SK_xlsx.zip
  - Prezident 2024, 1. a 2. kolo: https://volby.statistics.sk/prez/prez2024/files/kolo1/PREZ2024_kolo1_SK_xlsx.zip,
    https://volby.statistics.sk/prez/prez2024/files/kolo2/PREZ2024_kolo2_SK_xlsx.zip
Ověřuje: Smer 2020 18,29 %; 2023 Smer 22,94 %, PS 17,96 %, Hlas 14,70 %, Smer+Hlas+SNS 79 mandátů;
2024 Pellegrini 1 409 255 (53,12 %) × Korčok 1 243 709 (46,87 %), účast 61,14 %, Korčok vyhrál jen Bratislavský kraj.
"""
import io
import math
import sys
import tempfile
import urllib.request
import zipfile
from pathlib import Path

import openpyxl

sys.stdout.reconfigure(encoding="utf-8")
CACHE = Path(tempfile.gettempdir()) / "sk_volby_cache"


def tabulka(url_zip, clen):
    """Vrátí řádky listu `clen` ze zipu ŠÚ SR (stahuje do dočasné složky, necommituje se)."""
    soubor = CACHE / url_zip.split("/files/")[0].split("/")[-1] / url_zip.rsplit("/", 1)[-1]
    if not soubor.exists():
        soubor.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url_zip, headers={"User-Agent": "Mozilla/5.0"})
        soubor.write_bytes(urllib.request.urlopen(req, timeout=300).read())
    with zipfile.ZipFile(soubor) as z:
        wb = openpyxl.load_workbook(io.BytesIO(z.read(clen)), read_only=True)
        return [r for ws in wb for r in ws.iter_rows(values_only=True)]


def podil(cast, celek):
    """ŠÚ SR procenta na dvě místa ořezává (neodkrouhluje): 200 780 / 2 881 511 = 6,968… → 6,96 %."""
    return math.floor(10000 * cast / celek) / 100


def cislo(n):
    return f"{n:,}".replace(",", " ")


def kontrola(popis, spocteno, oficialni):
    stav = "OK" if abs(spocteno - oficialni) < 1e-9 else "NESEDÍ"
    print(f"  [{stav}] {popis}: přepočet {spocteno} / ŠÚ {oficialni}")

NRSR2020 = "https://volby.statistics.sk/nrsr/nrsr2020/files/NRSR_2020_SK_xlsx.zip"
NRSR2023 = "https://volby.statistics.sk/nrsr/nrsr2023/files/NRSR2023_SK_xlsx.zip"


def nrsr(url, predpona):
    """Celostátní výsledek: tab01 (platné hlasy), tab03a (hlasy, %, mandáty po stranách)."""
    t01 = [r for r in tabulka(url, f"{predpona}_tab01.xlsx") if r and isinstance(r[0], int)][0]
    platne = t01[-2]
    strany = {}
    for r in tabulka(url, f"{predpona}_tab03a.xlsx"):
        if r and isinstance(r[0], int):
            strany[r[1]] = {"hlasy": r[2], "pct": r[3], "mandaty": r[6] or 0}
    assert sum(s["hlasy"] for s in strany.values()) == platne, "součet stran ≠ platné hlasy"
    return platne, strany


def vypis(rok, platne, strany, klice):
    print(f"NRSR {rok}: platných hlasů {cislo(platne)}")
    for k in klice:
        nazev, s = next((n, s) for n, s in strany.items() if n.startswith(k))
        print(f"  {nazev[:70]:70} {cislo(s['hlasy']):>9}  {s['pct']:5.2f} %  mandáty {s['mandaty']}")
        kontrola("podíl", podil(s["hlasy"], platne), s["pct"])

platne, strany = nrsr(NRSR2020, "NRSR_2020_SK")
vypis(2020, platne, strany, ["SMER", "OBYČAJNÍ ĽUDIA"])
platne, strany = nrsr(NRSR2023, "NRSR2023_SK")
vypis(2023, platne, strany, ["SMER", "Progresívne Slovensko", "HLAS", "Slovenská národná strana"])
koalice = sum(s["mandaty"] for n, s in strany.items() if n.startswith(("SMER", "HLAS", "Slovenská národná strana")))
print(f"  Smer + Hlas + SNS: {koalice} ze 150 mandátů")

P24 = "https://volby.statistics.sk/prez/prez2024/files/kolo2/PREZ2024_kolo2_SK_xlsx.zip"
t01 = [r for r in tabulka(P24, "PREZ2024_kolo2_SK_tab01.xlsx") if r and isinstance(r[0], int)][0]
platne = t01[8]
print(f"Prezident 2024, 2. kolo: platné hlasy {cislo(platne)}, účast {t01[5]} %")
for r in tabulka(P24, "PREZ2024_kolo2_SK_tab03a.xlsx"):
    if r and isinstance(r[0], int):
        print(f"  {r[1]} {r[2]}: {cislo(r[3])} hlasů, {r[4]} %")
        kontrola("podíl", podil(r[3], platne), r[4])
kraje = {}
for r in tabulka(P24, "PREZ2024_kolo2_SK_tab03b.xlsx"):
    if r and isinstance(r[2], int):
        kraje.setdefault(r[1], {})[r[4]] = r[5]
print("  Kraje, kde vyhrál Korčok:", [k for k, v in kraje.items() if v["Korčok"] > v["Pellegrini"]])

P24K1 = "https://volby.statistics.sk/prez/prez2024/files/kolo1/PREZ2024_kolo1_SK_xlsx.zip"
k1 = sorted((r for r in tabulka(P24K1, "PREZ2024_kolo1_SK_tab03a.xlsx") if r and isinstance(r[0], int)), key=lambda r: -r[3])
print("Prezident 2024, 1. kolo – první tři:")
for r in k1[:3]:
    print(f"  {r[1]} {r[2]}: {cislo(r[3])} hlasů, {r[4]} %")
