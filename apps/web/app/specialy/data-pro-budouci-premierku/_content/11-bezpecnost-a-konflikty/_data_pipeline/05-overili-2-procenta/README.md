# Přepočet: dala ČR na obranu 2 % HDP? (článek 05-overili-2-procenta)

Archiv zdrojů: `Desktop\Mahdalova & Skop\Data pro budoucí premiérku\Zdrojová data\Revize-kap11_2026-12-19\`

| vstup | SHA-256 |
|---|---|
| mf-szu2025-H-Ukazatele-kapitol-statniho-rozpoctu.pdf | d2133d4e2c2c47622cce8aec11190a865fd5a9e1a8fe091240fed105a9afb1bd |
| nato-def-exp-2026-en.pdf (tabulky 1 a 3, hodnoty opsány do vstupy.csv; PDF je obrázkové) | efd05e4a7e715b361617390016356df04af83ea6febecb9475ce173bf2cffb75 |
| eurostat-nama_10_gdp-CZ-CP_MNAC.json (nominální HDP, stav 18. 12. 2026) | 9b198e39ac01a8bf14921b4f5809633b4d16a9c74237c452a438dc64820dadb1 |
| mf-statni-rozpocet-2026-v-kostce.pdf (rozpočet 2026) | cb5c5a706017cda85aa803c306a283ec8d4ccf93bd362bcf7fbefd17fb1e141a |

Spuštění z této složky (potřebuje knihovnu pymupdf):

    python -I -X utf8 soucet_kapitol.py "<archiv>\mf-szu2025-H-Ukazatele-kapitol-statniho-rozpoctu.pdf" vydaje-na-obranu-2025-po-kapitolach.csv
    python -I -X utf8 prepocet.py

Výsledek 2025: zákonný ukazatel 171,7 mld. Kč (2,00 % HDP), NATO 158,9 mld. Kč (1,86 % reálného, 1,85 % nominálního HDP), rozdíl 12,8 mld. Kč.
