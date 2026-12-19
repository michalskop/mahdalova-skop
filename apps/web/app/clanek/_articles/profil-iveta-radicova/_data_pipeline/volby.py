# -*- coding: utf-8 -*-
"""Přepočet volebních čísel z primárních dat Štatistického úradu SR (volby.statistics.sk).

Data leží v lokálním archivu (originály beze změny):
  Desktop/datatimes/statisticka-data/slovensko/volby/<volby>/20261129/
Staženo 29. 11. 2026 z https://volby.statistics.sk/ (zdrojové URL u každé funkce níže).
Spuštění:  python -I volby.py   (z libovolné složky)
"""
import html, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
ARCH = os.path.join(os.path.expanduser("~"), "Desktop", "datatimes", "statisticka-data", "slovensko", "volby")
STAV = "20261129"

def cesta(volby, *parts):
    return os.path.join(ARCH, volby, STAV, *parts)

def html_text(path):
    b = open(path, "rb").read()
    for enc in ("utf-8", "cp1250"):
        try:
            s = b.decode(enc); break
        except UnicodeDecodeError:
            continue
    s = re.sub(r"<script.*?</script>", "", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", " | ", s)
    s = html.unescape(s).replace("\xa0", " ")
    return [c.strip() for c in re.split(r"\s*\|\s*", s) if c.strip()]

def cislo(t):
    return float(t.replace(" ", "").replace(",", "."))

def za_nazvem(cells, nazev, n=2):
    """Vrátí n buněk za první buňkou, která se přesně rovná názvu."""
    i = cells.index(nazev)
    return cells[i + 1:i + 1 + n]

def xlsx_rows(path):
    import openpyxl
    ws = openpyxl.load_workbook(path, read_only=True).active
    return [r for r in ws.iter_rows(values_only=True)]

def mandaty(cells, nazev):
    """Mandáty celkem z tabulky „Pridelenie mandátov“ (tab4). Sloupce za názvem strany:
    kandidáti, hlasy, mandáty podle RVČ, zůstatek, [mandáty ze zůstatku – jen když nějaké jsou], celkem."""
    i = cells.index(nazev); seg = cells[i + 1:i + 7]
    rvc = int(seg[2])
    if int(seg[4]) == rvc:
        return rvc
    celkem = int(seg[5]); assert celkem == rvc + int(seg[4]), seg
    return celkem

def cz(x, d=2):
    s = f"{x:,.{d}f}".replace(",", " ").replace(".", ",")
    return s

def kontrola(popis, hodnota, v_textu):
    ok = "OK " if hodnota == v_textu else "!! "
    print(f"{ok}{popis}: data {hodnota} | text {v_textu}")
    return hodnota == v_textu

# --- profil Iveta Radičová ---
vysl = []
# Prezident 2009, 2. kolo: https://volby.statistics.sk/prez/prez2009/jsp/obvod/tab8.jsp.htm (řádek Spolu za SR)
c = html_text(cesta("prez2009", "html", "tab8.jsp.htm"))
i = c.index("Spolu za SR"); r = c[i + 1:i + 10]
gas_hl, gas_pct, rad_hl, rad_pct = r[5], r[6], r[7], r[8]
print("2009 2. kolo: Gašparovič", gas_hl, gas_pct, "% | Radičová", rad_hl, rad_pct, "%")
vysl += [kontrola("2009 Gašparovič", gas_pct, "55,53"), kontrola("2009 Radičová", rad_pct, "44,46")]
# NR SR 2010: https://volby.statistics.sk/nrsr/nrsr2010/sr/tab3.jsp@lang=sk.htm, tab4
c = html_text(cesta("nrsr2010", "html", "tab3.jsp_lang=sk.htm"))
vysl += [kontrola("2010 Smer podíl (vítěz)", za_nazvem(c, "SMER - sociálna demokracia")[1], "34,79")]
c4 = html_text(cesta("nrsr2010", "html", "tab4.jsp_lang=sk.htm"))
KOALICE = ("Slovenská demokratická a kresťanská únia - Demokratická strana", "Sloboda a Solidarita",
           "Kresťanskodemokratické hnutie", "MOST - HÍD")
m_koal = {n: mandaty(c4, n) for n in KOALICE}
print("2010 mandáty koalice Radičové:", m_koal, "celkem", sum(m_koal.values()), "ze 150")
vysl += [kontrola("2010 koalice SDKÚ+SaS+KDH+Most-Híd mandáty (těsná většina)", sum(m_koal.values()), 79),
         kontrola("2010 Smer mandáty", mandaty(c4, "SMER - sociálna demokracia"), 62)]
# NR SR 2012: Smer 83 mandátů, SDKÚ-DS 6,09 %
SDKU = "Slovenská demokratická a kresťanská únia - Demokratická strana"
c = html_text(cesta("nrsr2012", "html", "tab3.jsp_lang=sk.htm"))
vysl += [kontrola("2012 SDKÚ-DS podíl", za_nazvem(c, SDKU)[1], "6,09")]
c4 = html_text(cesta("nrsr2012", "html", "tab4.jsp_lang=sk.htm"))
vysl += [kontrola("2012 Smer mandáty", mandaty(c4, "SMER - sociálna demokracia"), 83)]
print("VŠE SEDÍ" if all(vysl) else "ROZDÍL – opravit text")
