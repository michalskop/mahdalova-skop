"""Přepočet volebních čísel v profilu Igora Matoviče z dat Štatistického úradu SR (ŠÚ SR).

Spuštění z této složky:  python -I volby.py   (potřebuje openpyxl)
Zdroje (staženo 29. 11. 2026, do dočasné složky systému, necommitují se):
  - NRSR 2020: https://volby.statistics.sk/nrsr/nrsr2020/files/NRSR_2020_SK_xlsx.zip (tab01, tab03a)
  - NRSR 2023: https://volby.statistics.sk/nrsr/nrsr2023/files/NRSR2023_SK_xlsx.zip (tab01, tab03a, tab07a)
Ověřuje: OĽaNO 2020 25,02 % a 53 mandátů, Smer 18,29 %; OĽaNO a priatelia 2023 8,89 % (16 mandátů);
Matovič 2023 zvolen z 150. místa kandidátky.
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
vypis(2020, platne, strany, ["OBYČAJNÍ ĽUDIA", "SMER"])
platne, strany = nrsr(NRSR2023, "NRSR2023_SK")
vypis(2023, platne, strany, ["OĽANO A PRIATELIA"])
for r in tabulka(NRSR2023, "NRSR2023_SK_tab07a.xlsx"):
    if r and r[4] == "Igor" and r[5] == "Matovič":
        print(f"  Matovič 2023: místo na lístku {r[3]}, po přednostních hlasech {r[2]}., {cislo(r[6])} přednostních hlasů, {r[8]}")
