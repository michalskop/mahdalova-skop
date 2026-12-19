"""Přepočet volebních čísel v profilu Jiřího Paroubka (3. kolo ověření, 29. 11. 2026).

Zdroje (volby.gov.cz, provozuje ČSÚ):
- PS 2006, 2010, 2013: https://volby.gov.cz/pls/ps<rok>/ps2?xjazyk=CZ
- EP 2024: https://volby.gov.cz/pls/ep2024/ep11?xjazyk=CZ
- PS 2025 (konečné výsledky, 100 % okrsků): https://volby.gov.cz/appdata/ps2025/odata/vysledky.xml
  lokálně: statisticka-data/cesko/volby/ps2025/20251005/vysledky.xml (nebo proměnná CSU_DATA)

Spuštění: python volby.py   (stáhne stránky, PS 2025 vezme z archivu, když existuje)
"""
import html
import os
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path


def rows(url):
    t = urllib.request.urlopen(url, timeout=60).read().decode("utf-8", "replace")
    out = []
    for r in re.findall(r"<tr[^>]*>(.*?)</tr>", t, re.S):
        c = [html.unescape(re.sub(r"<[^>]+>", "", x)).replace("\xa0", " ").strip()
             for x in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", r, re.S)]
        if c:
            out.append(c)
    return out


def num(s):
    return float(s.replace(" ", "").replace(",", "."))


def party(url, name):
    """Vrátí (hlasy, procento) strany podle přesného názvu (i v tabulkách se dvěma sloupci stran)."""
    for r in rows(url):
        for i in range(len(r) - 2):
            if r[i] == name and re.fullmatch(r"[\d ]+", r[i + 1]):
                return int(num(r[i + 1])), num(r[i + 2])
    raise KeyError(name)


def find_archive():
    if os.environ.get("CSU_DATA"):
        return Path(os.environ["CSU_DATA"])
    for p in Path(__file__).resolve().parents:
        for cand in (p / "csu-data", p / "statisticka-data" / "cesko"):
            if cand.exists():
                return cand
    return None


CSSD = "Česká str.sociálně demokrat."

# PS 2006
u = "https://volby.gov.cz/pls/ps2006/ps2?xjazyk=CZ"
c06 = party(u, CSSD); o06 = party(u, "Občanská demokratická strana")
print("PS 2006 ČSSD", c06, "ODS", o06)

# PS 2010
u = "https://volby.gov.cz/pls/ps2010/ps2?xjazyk=CZ"
c10 = party(u, CSSD)
for n in ("Občanská demokratická strana", "TOP 09", "Věci veřejné"):
    print("PS 2010", n, party(u, n))
print("PS 2010 ČSSD", c10, "| úbytek 2006→2010:", c06[0] - c10[0])

# PS 2013
u = "https://volby.gov.cz/pls/ps2013/ps2?xjazyk=CZ"
print("PS 2013 ČSSD", party(u, CSSD))
lev = [r for r in rows(u) if any("LEV 21" in x for x in r)]
print("PS 2013 LEV 21", lev)

# EP 2024 – strana č. 13 „ČSSD“ (Česká suverenita sociální demokracie)
print("EP 2024 ČSSD (Česká suverenita)", party("https://volby.gov.cz/pls/ep2024/ep11?xjazyk=CZ", "ČSSD"))

# PS 2025 – konečné výsledky
arch = find_archive()
src = arch / "volby" / "ps2025" / "20251005" / "vysledky.xml" if arch else None
if src and src.exists():
    root = ET.parse(src).getroot()
else:
    root = ET.fromstring(urllib.request.urlopen("https://volby.gov.cz/appdata/ps2025/odata/vysledky.xml", timeout=60).read())
ns = {"v": "http://www.volby.cz/ps/"}
cr = root.find("v:CR", ns)
uc = cr.find("v:UCAST", ns)
print("PS 2025 zpracováno okrsků %:", uc.get("OKRSKY_ZPRAC_PROC"), "platné hlasy:", uc.get("PLATNE_HLASY"))
for s in cr.findall("v:STRANA", ns):
    if s.get("NAZ_STR").startswith("ČSSD"):
        h = s.find("v:HODNOTY_STRANA", ns)
        print("PS 2025", s.get("NAZ_STR"), h.get("HLASY"), h.get("PROC_HLASU"))
