# Přepočty kapitoly 07 (revize z 19.–20. 12. 2026)

Vstupy ve složkách `vstupy/` jsou kopie z archivu
`Data pro budoucí premiérku\Zdrojová data\Revize-kap07_2026-12-19\`
(URL a popis v tamním `_radky-ZDROJE.md`). Skripty potřebují `openpyxl`.

| skript | co počítá | vstup | SHA-256 |
|---|---|---|---|
| `05-overili-35-procent/overeni.py` | údaj OECD 35 %, podíl ISCO 7+8 z Eurostatu, korelace | `oecd_EO2023_fig3-5_xkr98z_automation-risk.xlsx` | `ee0e67b72c375324dff2d8bcccac681184245b4d5cd438108144c405bc910b60` |
| | | `eurostat_lfsa_egai2d_2019-2025.json` | `7947b879b80169a9a557525cb0799115698f4590b8d01355429c71fb7f439f8b` |
| `01-paradox/demografie.py` | obyvatelé 20–64 let a předpokládaná migrace | `csu_projekce2023_tab1_obyvatelstvo_podle_veku_stredni.xlsx` | `18e570b115ca960cb6e967775372470b79dbdf89dd4271deab5ab392eeb3e9ac` |
| | | `csu_projekce2023_tab4_ukazatele-pohyb-predpoklady_stredni.xlsx` | `25408967f628f846615f357c684f0d38e64995b375d43ef6c623c286b339f458` |

Výsledky 20. 12. 2026:

- OECD: Česko 35,2 %, průměr OECD 26,8 %, 3. místo z 27 zemí.
- ISCO 7+8: Česko 30,1 % v roce 2019 (1. v EU, EU27 19,8 %), 27,8 % v roce 2025 (2. v EU, EU27 18,4 %).
- Korelace OECD × ISCO 7+8 (2019): r = 0,94, 26 zemí.
- 20–64 let: 6,31 mil. (2026), 5,90 mil. (2046).
