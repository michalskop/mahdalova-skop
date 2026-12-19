"""Přepočet výsledku 2. kola prezidentské volby 2019 v profilu Zuzany Čaputové z dat ŠÚ SR.

Spuštění z této složky:  python -I volby.py   (potřebuje openpyxl)
Zdroj (staženo 29. 11. 2026, do dočasné složky systému, necommituje se):
  https://volby.statistics.sk/prez/prez2019/files/PRE_2019_KOLO2_xlsx.zip (tab01, tab03a)
Ověřuje: Čaputová 1 056 582 hlasů, 58,40 %; Šefčovič 752 403, 41,59 %; účast 41,79 %.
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

URL = "https://volby.statistics.sk/prez/prez2019/files/PRE_2019_KOLO2_xlsx.zip"
t01 = [r for r in tabulka(URL, "PRE_2019_KOLO2_tab01.xlsx") if r and isinstance(r[0], int)][0]
platne, ucast = t01[8], t01[5]
print(f"Prezident 2019, 2. kolo (30. 3. 2019): platné hlasy {cislo(platne)}, účast {ucast} %")
kandidati = [r for r in tabulka(URL, "PRE_2019_KOLO2_tab03a.xlsx") if r and isinstance(r[0], int)]
assert sum(r[3] for r in kandidati) == platne
for r in kandidati:
    print(f"  {r[1]} {r[2]}: {cislo(r[3])} hlasů, {r[4]} % {r[9] or ''}")
    kontrola("podíl", podil(r[3], platne), r[4])
