# Přepočet daňového klínu (článek 05-overili-nejvyssi-klin)

`skript_danovy-klin.py` spočítá český daňový klín roku 2025 ze zákonných sazeb, seřadí Česko mezi zeměmi OECD, evropskými členy OECD a unijními zeměmi OECD podle typu domácnosti a ověří pořadí v Eurostatu. Výstup ukládá do `vstupy/oecd_danovy-klin_2024-2025.csv`.

```
python skript_danovy-klin.py <archiv>/oecd_tw_comp_2024-2025.csv <archiv>/eurostat_earn_nt_taxwedge.json
```

Archiv: `Data pro budoucí premiérku/Zdrojová data/Revize-kap14_2026-12-19/`

| soubor | SHA-256 |
|---|---|
| oecd_tw_comp_2024-2025.csv | 5cea2e9a393e8d634883b712de0e08635102afe4d8875357ab5635da4e07fe46 |
| eurostat_earn_nt_taxwedge.json | 33a83cffd6596aec6271047b8203044c7969a8219f54799e9f7e30c364d5a4f9 |

Parametry výpočtu (průměrná mzda, sazby, sleva na poplatníka) jsou zapsané přímo ve skriptu.
