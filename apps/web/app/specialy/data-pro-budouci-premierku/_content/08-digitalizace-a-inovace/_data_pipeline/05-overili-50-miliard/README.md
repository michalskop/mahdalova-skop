# Přepočet k článku 05 a ke grafům kapitoly 08

`overeni.py` čte soubory z archivu a vypíše počty služeb z katalogu služeb veřejné správy, poměry z čísel NKÚ a DIA a hodnoty grafů z Eurostatu. Uložený výstup je ve `vysledky.json`.

    python -I -X utf8 overeni.py "<Desktop>/Mahdalova & Skop/Data pro budoucí premiérku/Zdrojová data/Revize-kap08_2026-12-19"

Vstupy:

| Soubor | SHA-256 |
|---|---|
| rpp_katalog-sluzeb_2026-12-19.json (82 MB, do repozitáře nepatří) | cc13ac7ee6d49b729375822ab3a41500cc65812c4563957f2dc7921129e3e676 |

Kontrolní součty ostatních vstupů (Eurostat) jsou v `_radky-ZDROJE.md` v téže archivní složce.

Omezení: NKÚ nezveřejnil přesný postup a stav katalogu z 3. února 2025 nemáme, takže jeho podíl 18 % skript nereprodukuje. Počítá jen dnešní stav podle vlastní definice popsané v článku.
