"""Přepočet volebních čísel v profilu Miloše Zemana (3. kolo ověření, 29. 11. 2026).

Zdroje (volby.gov.cz, provozuje ČSÚ):
- PS 1998: https://volby.gov.cz/pls/ps1998/u4
- PS 2010: https://volby.gov.cz/pls/ps2010/ps2?xjazyk=CZ
- Prezident 2013, 2018 (2. kolo): https://volby.gov.cz/pls/prez2013/pe2?xjazyk=CZ ,
  https://volby.gov.cz/pls/prez2018/pe2?xjazyk=CZ
- Volba prezidenta 2003 (parlament): https://www.psp.cz/eknih/2002ps/psse/stenprot/002schuz/s002012.htm (ručně: 78 + 5)
- Hlasování o důvěře Rusnokově vládě: https://www.psp.cz/sqw/hlasy.sqw?g=58140&l=cz (93 ano, 100 ne)

Spuštění: python volby.py
"""
import html
import re
import urllib.request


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


def candidate(url, surname):
    for r in rows(url):
        if len(r) >= 8 and surname in r[1]:
            return {"kolo1": (int(num(r[4])), num(r[5])), "kolo2": r[6:8]}
    raise KeyError(surname)


u = "https://volby.gov.cz/pls/ps1998/u4"
print("PS 1998 ČSSD", party(u, "Česká str.sociálně demokrat."), "ODS", party(u, "Občanská demokratická strana"))
print("PS 2010 SPOZ", party("https://volby.gov.cz/pls/ps2010/ps2?xjazyk=CZ", "Strana Práv Občanů ZEMANOVCI"))
for rok, soupeř in ((2013, "Schwarzenberg"), (2018, "Drahoš")):
    u = f"https://volby.gov.cz/pls/prez{rok}/pe2?xjazyk=CZ"
    print(f"Prezident {rok}: Zeman", candidate(u, "Zeman"), "|", soupeř, candidate(u, soupeř))
print("Volba 2003, 1. kolo: Zeman", 78 + 5, "hlasů (78 poslanců + 5 senátorů)")
print("Narozen 28. 9. 1944 → k 29. 11. 2026 je mu", 2026 - 1944, "let")
