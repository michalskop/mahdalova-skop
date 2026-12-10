"""Přepočet volebních čísel v profilu Bohuslava Sobotky (3. kolo ověření, 29. 11. 2026).

Zdroje:
- volby.gov.cz: https://volby.gov.cz/pls/ps2013/ps2?xjazyk=CZ , https://volby.gov.cz/pls/ps2017nss/ps2?xjazyk=CZ ,
  https://volby.gov.cz/pls/ps2021/ps2?xjazyk=CZ
- ČSÚ, Časové řady – volby do ČNR a PS 1990–2025 (https://csu.gov.cz/produkty/volby-do-cnr-a-ps-pcr),
  lokálně statisticka-data/cesko/volby/csu-casove-rady-cnr-ps/20261114/ (podíly hlasů, mandáty)

Spuštění: python volby.py
"""
import html
import os
import re
import urllib.request
from pathlib import Path

import openpyxl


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
    raise SystemExit("Archiv ČSÚ nenalezen – nastav CSU_DATA")


CSSD = "Česká str.sociálně demokrat."
c13 = party("https://volby.gov.cz/pls/ps2013/ps2?xjazyk=CZ", CSSD)
u17 = "https://volby.gov.cz/pls/ps2017nss/ps2?xjazyk=CZ"
a17 = party(u17, "ANO 2011"); c17 = party(u17, CSSD)
c21 = party("https://volby.gov.cz/pls/ps2021/ps2?xjazyk=CZ", CSSD)
print("PS 2013 ČSSD", c13)
print("PS 2017 ANO", a17, "ČSSD", c17, "poměr hlasů ANO/ČSSD = %.2f" % (a17[0] / c17[0]))
print("PS 2021 ČSSD", c21)

d = find_archive() / "volby" / "csu-casove-rady-cnr-ps" / "20261114"


def table(fname):
    ws = openpyxl.load_workbook(d / fname, data_only=True).active
    data = [r for r in ws.iter_rows(values_only=True)]
    head = next(r for r in data if r[0] in ("Volební strana", "Navrhující strana"))
    body = []
    for r in data[data.index(head) + 1:]:
        if r[0] is None or not any(isinstance(x, (int, float)) for x in r[1:]):
            break
        body.append(r)
    return head, body


head, body = table("vpscr121925_platne_hlasy_pro_vybrane_volebni_strany_v__.xlsx")
print("\nVítěz každých voleb (podíl platných hlasů, ČSÚ, 1 des. místo bez zaokrouhlení):")
for j, volby in enumerate(head[1:], start=1):
    vals = [(r[j], r[0]) for r in body if isinstance(r[j], (int, float))]
    v, s = max(vals)
    print(f"  {volby}: {s} {v}")

head, body = table("vpscr121925_mandaty_pro_vybrane_navrhujici_strany_abs_.xlsx")
cssd = next(r for r in body if r[0].startswith("SOCDEM"))
print("\nMandáty ČSSD:", dict(zip(head[1:], cssd[1:])))
