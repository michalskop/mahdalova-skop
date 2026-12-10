"""Přepočet volebních čísel v profilu Vladimíra Špidly (3. kolo ověření, 29. 11. 2026).

Zdroje (volby.gov.cz, provozuje ČSÚ):
- PS 2002: https://volby.gov.cz/pls/ps2002/ps2?xjazyk=CZ
- Referendum o vstupu do EU 2003: https://volby.gov.cz/pls/ref2003/re13?xjazyk=CZ
- EP 2004: https://volby.gov.cz/pls/ep2004/ep11?xjazyk=CZ
- EP 2024: https://volby.gov.cz/pls/ep2024/ep11?xjazyk=CZ
- Senát 2022, obvod 19 Praha 11: https://volby.gov.cz/pls/senat/vysledky?datum_voleb=20220923
  lokálně statisticka-data/cesko/volby/se2022/20260914/vysledky_20220923.xml (nebo CSU_DATA)
- Volba prezidenta 28. 2. 2003, 3. kolo: Klaus 109 hlasů poslanců
  (https://www.psp.cz/eknih/2002ps/psse/stenprot/003schuz/s003013.htm), kluby ODS 58 a KSČM 41
  podle hlasování o důvěře 7. 8. 2002 (https://www.psp.cz/sqw/hlasy.sqw?g=29821&l=cz) – zadáno ručně.

Spuštění: python volby.py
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
print("PS 2002 ČSSD", party("https://volby.gov.cz/pls/ps2002/ps2?xjazyk=CZ", CSSD))

r = rows("https://volby.gov.cz/pls/ref2003/re13?xjazyk=CZ")[2]
ucast, platne, ano = num(r[5]), int(num(r[7])), int(num(r[8]))
print(f"Referendum 2003: účast {ucast} %, ANO {ano} z {platne} platných = {100 * ano / platne:.2f} %")

u = "https://volby.gov.cz/pls/ep2004/ep11?xjazyk=CZ"
ep = []
for row in rows(u):
    if len(row) == 5 and re.fullmatch(r"\d+", row[0]):
        ep.append((num(row[3]), row[1], int(num(row[2]))))
ep.sort(reverse=True)
print("EP 2004 účast", rows(u)[2][5], "| pořadí:")
for i, (p, n, h) in enumerate(ep[:6], 1):
    print(f"  {i}. {n} {h} hlasů {p} %")
ods = next(h for p, n, h in ep if n.startswith("Občanská demokratická"))
cssd = next(h for p, n, h in ep if n == CSSD)
print(f"  ČSSD/ODS = {cssd / ods:.3f} (necelá třetina)")

print("EP 2024 SOCDEM", party("https://volby.gov.cz/pls/ep2024/ep11?xjazyk=CZ", "Sociální demokracie"))

arch = find_archive()
src = arch / "volby" / "se2022" / "20260914" / "vysledky_20220923.xml" if arch else None
root = ET.parse(src).getroot() if src and src.exists() else ET.fromstring(
    urllib.request.urlopen("https://volby.gov.cz/pls/senat/vysledky?datum_voleb=20220923", timeout=60).read())
for ob in root.iter():
    if ob.tag.endswith("OBVOD") and ob.get("NAZEV") == "Praha 11":
        kand = sorted(((float(k.get("HLASY_PROC_1KOLO")), k.get("PRIJMENI"), int(k.get("HLASY_1KOLO")))
                       for k in ob if k.tag.endswith("KANDIDAT")), reverse=True)
        print("Senát 2022 Praha 11, 1. kolo:")
        for i, (p, n, h) in enumerate(kand, 1):
            print(f"  {i}. {n} {h} hlasů {p} %")

print("Volba prezidenta 2003, 3. kolo: Klaus 109 poslanců − (ODS 58 + KSČM 41) =", 109 - (58 + 41), "hlasů odjinud")
print("Věk k 29. 11. 2026 (nar. 22. 4. 1951):", 2026 - 1951)
