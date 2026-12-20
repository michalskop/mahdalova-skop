# Přepočty ke kapitole 13

Zdrojové soubory jsou v archivu `Zdrojová data\Revize-kap13_2026-12-19\` (mimo repozitář).

| Skript | Co počítá | Spuštění |
|---|---|---|
| `skript_agrofert-dotace.py` | provozní a investiční dotace skupiny Agrofert 2014–2021 a 2025; ověří, že čísla v PDF jsou (potřebuje `pdftotext`) | `python skript_agrofert-dotace.py "<archiv>"` |
| `skript_vdem-eu.py` | změna indexu liberální demokracie V-Dem v 27 zemích EU | `python skript_vdem-eu.py "<archiv>\owid_liberal-democracy-index.csv"` |

Výsledky (20. 12. 2026): Agrofert 2014–2021 celkem 14 066 526 tis. Kč, z toho investiční 3 510 786 tis. Kč (celá konsolidovaná skupina, všechny druhy dotací, bez dorovnání výkupních cen elektřiny z bioplynu). V-Dem 2022–2025: Slovensko −0,187, nejvíc v EU.

## Vstupy a SHA-256

| Soubor | SHA-256 |
|---|---|
| agrofert_vz2015.pdf | 9b73204d1fd982feead519392296018c49cd50a153c2a15e933d8a275a8247be |
| agrofert_vz2016.pdf | e2d78d18658e9d9055b4f80ee5e6881bd83909a24bc8b8b56296055c9c5e4ce2 |
| agrofert_vz2017.pdf | c58f80c4584e8d60f4dbea9b3d16a5c4f3d654a1fc8695c6c7da8acb10e7da6e |
| agrofert_vz2018.pdf | 0e673c49ffddc692ca48006c2cedd8b2729288fda94b5d494eecc8623d1cb096 |
| agrofert_vz2019.pdf | faacd43871af273ee84ca422c1d6c4810b929175ae27899303a5bdbe50dc1025 |
| agrofert_vz2020.pdf | e2e80664cc6053aec52fd0b8ba7eca9c012e6a93031a7f5eda61d38d0d680ea2 |
| agrofert_vz2021.pdf | 84cb611c9debdfaf8be478bb6f3d0e4f71f39227fa2043c7a0adbc6c39937a48 |
| agrofert_agrofert_vyrocni-zprava-2025-konsolidovana.pdf | 36fe1bf8359a22a37931fab4e3808c4ea003181db3fc405649dede0b296d0fac |
| owid_liberal-democracy-index.csv | bfa75e1df5e147b529cb1e150ebe6369eb4ced9957d4d611ce642b54bbc9bc27 |
