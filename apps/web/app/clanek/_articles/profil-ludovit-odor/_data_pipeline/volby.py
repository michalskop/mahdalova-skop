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

# --- profil Ľudovít Ódor ---
vysl = []
# EP 2024: https://volby.statistics.sk/ep/ep2024/files/xlsx/EP2024_SK_tab03a.xlsx (strany)
#          https://volby.statistics.sk/ep/ep2024/files/xlsx/EP2024_SK_tab07a.xlsx (preferenční hlasy)
strany = {r[0]: r for r in xlsx_rows(cesta("ep2024", "xlsx", "EP2024_SK_tab03a.xlsx")) if isinstance(r[0], int)}
ps = next(r for r in strany.values() if r[1] == "Progresívne Slovensko")
vysl += [kontrola("EP2024 PS podíl", cz(ps[3]), "27,81"), kontrola("EP2024 PS mandáty", ps[6], 6)]
kand = [r for r in xlsx_rows(cesta("ep2024", "xlsx", "EP2024_SK_tab07a.xlsx")) if isinstance(r[0], int)]
kand.sort(key=lambda r: -r[6])
for r in kand[:3]:
    print("  pořadí pref. hlasů:", r[4], r[5], "|", r[1], "|", r[6])
odor = next(r for r in kand if r[5] == "Ódor")
vysl += [kontrola("EP2024 Ódor pref. hlasy", odor[6], 294944), kontrola("Ódor první v celé SR", kand[0][5], "Ódor"),
         kontrola("druhý Blaha", (kand[1][5], kand[1][6]), ("Blaha", 187020))]
podil = odor[6] / ps[2] * 100
print(f"  Ódor / všechny platné hlasy PS = {cz(podil)} % (v textu „zhruba 72 %“); PS hlasů {ps[2]}")
vysl += [kontrola("zaokrouhleno", round(podil), 72)]
# NR SR 2023: https://volby.statistics.sk/nrsr/nrsr2023/files/xlsx/NRSR2023_SK_tab07a.xlsx (všichni kandidáti)
k23 = [r for r in xlsx_rows(cesta("nrsr2023", "xlsx", "NRSR2023_SK_tab07a.xlsx")) if isinstance(r[0], int)]
shoda = [r for r in k23 if r[5] in ("Ódor", "Odor")]
print("  NR SR 2023 kandidáti s příjmením Ódor/Odor:", [(r[4], r[5], r[1]) for r in shoda])
vysl += [kontrola("Ľudovít Ódor na kandidátce 2023", any(r[4] == "Ľudovít" for r in shoda), False)]
print("VŠE SEDÍ" if all(vysl) else "ROZDÍL – opravit text")
