"""Sečte závazný ukazatel „Výdaje na obranu státu“ ze všech kapitol ve Sešitu H
návrhu státního závěrečného účtu za rok 2025 (MF ČR).

Vstup: mf-szu2025-H-Ukazatele-kapitol-statniho-rozpoctu.pdf (viz README.md)
Spuštění: python -I -X utf8 soucet_kapitol.py <cesta k PDF> <výstup.csv>
"""
import csv
import re
import sys

import pymupdf

# Pravý okraj sloupců v bodech PDF (stránka na šířku, všechny kapitoly mají stejnou mřížku).
SLOUPCE = {"skutecnost_2024": 394, "schvaleny_2025": 454, "po_zmenach_2025": 514,
           "konecny_2025": 574, "skutecnost_2025": 634}
CISLO = re.compile(r"\d{1,3}(?: \d{3})*,\d{2}")


def main(pdf, vystup):
    radky, kapitola = [], None
    for strana, page in enumerate(pymupdf.open(pdf), start=1):
        casti = []
        for blok in page.get_text("dict")["blocks"]:
            for line in blok.get("lines", []):
                text = "".join(s["text"] for s in line["spans"])
                casti.append((line["bbox"], text))
        for _, text in casti:
            if text.startswith("kapitola:"):
                kapitola = text.replace("kapitola:", "").strip()
        for bbox, text in casti:
            if "Výdaje na obranu státu" not in text:
                continue
            y = bbox[1]
            hodnoty = {}
            for b2, t2 in casti:
                if abs(b2[1] - y) > 3 or t2 == text:
                    continue
                nalezy = list(CISLO.finditer(t2))
                sirka = (b2[2] - b2[0]) / max(len(t2), 1)
                for m in nalezy:
                    pravy = b2[2] - (len(t2) - m.end()) * sirka
                    sloupec, rozdil = min(((k, abs(v - pravy)) for k, v in SLOUPCE.items()),
                                          key=lambda kv: kv[1])
                    if rozdil <= 25:
                        hodnoty[sloupec] = float(m.group().replace(" ", "").replace(",", "."))
            if hodnoty:
                radky.append({"kapitola": kapitola, "strana_pdf": strana, **hodnoty})

    pole = ["kapitola", "strana_pdf", *SLOUPCE]
    with open(vystup, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=pole)
        w.writeheader()
        w.writerows(radky)

    for r in radky:
        print(f"{r['kapitola'][:55]:55s} {r.get('skutecnost_2025', 0) / 1e6:10.3f} mld. Kč")
    for k in SLOUPCE:
        print(f"SOUČET {k}: {sum(r.get(k, 0) for r in radky) / 1e6:.3f} mld. Kč")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
