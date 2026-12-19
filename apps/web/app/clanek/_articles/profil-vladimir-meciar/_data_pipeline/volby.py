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

# --- profil Vladimír Mečiar ---
vysl = []
# NR SR 1998: https://volby.statistics.sk/nrsr/nrsr1998/results/tab2.jsp.htm a tab4.jsp.htm
c = html_text(cesta("nrsr1998", "html", "tab2.jsp.htm"))
hzds_hl, hzds_pct = za_nazvem(c, "Hnutie za demokratické Slovensko")
sdk_hl, sdk_pct = za_nazvem(c, "Slovenská demokratická koalícia")
c4 = html_text(cesta("nrsr1998", "html", "tab4.jsp.htm"))
i = c4.index("1 HZDS"); hzds_mand = c4[i + 6]
vysl += [kontrola("1998 HZDS podíl", hzds_pct, "27,00"), kontrola("1998 HZDS mandáty", hzds_mand, "43"),
         kontrola("1998 SDK podíl", sdk_pct, "26,33")]
# Prezident 2004, 2. kolo: https://volby.statistics.sk/prez/prez2004/prezident/prezident_obv/results/tab10.jsp.htm
c = html_text(cesta("prez2004", "html", "tab10.jsp.htm"))
vysl += [kontrola("2004 2. kolo Mečiar", za_nazvem(c, "Vladimír Mečiar")[1], "40,08")]
# NR SR 2010 a 2012: https://volby.statistics.sk/nrsr/nrsr2010/sr/tab3.jsp@lang=sk.htm (2012 obdobně)
for rok, text in (("2010", "4,32"), ("2012", "0,93")):
    c = html_text(cesta("nrsr" + rok, "html", "tab3.jsp_lang=sk.htm"))
    vysl += [kontrola(f"{rok} ĽS-HZDS podíl", za_nazvem(c, "Ľudová strana - Hnutie za demokratické Slovensko")[1], text)]
# NR SR 2020: https://volby.statistics.sk/nrsr/nrsr2020/files/xlsx/NRSR_2020_SK_tab03a.xlsx
for r in xlsx_rows(cesta("nrsr2020", "xlsx", "NRSR_2020_SK_tab03a.xlsx")):
    if r[1] == "Slovenská liga":
        vysl += [kontrola("2020 Slovenská liga hlasy", r[2], 809)]
# 1992 a 1994: ŠÚ SR tabulky nezveřejňuje strojově (1992 404, 1994 403) – v textu se sekundárním zdrojem.
print("VŠE SEDÍ" if all(vysl) else "ROZDÍL – opravit text")
