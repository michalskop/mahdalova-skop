# Přepočty ke kapitole 9 (energie)

`prepocty.py` počítá čísla pro karty, články 01, 02, 03 a 05 a pro grafy `CHART_COAL_PRICE`, `CHART_ENERGY_BALANCE`, `CHART_SEASONAL_COMPARISON`, `CHART_ENERGY_GAP` a `CHART_LAND_USE`. Výsledek ukládá do `vysledky.json`. Grafy se do JSON přepsaly ručně podle tohoto výstupu.

Spuštění (jen standardní knihovna):

    python -I -X utf8 prepocty.py "<Zdrojová data/Revize-kap09_2026-12-19>"

Archiv: `Desktop\Mahdalova & Skop\Data pro budoucí premiérku\Zdrojová data\Revize-kap09_2026-12-19\` (staženo 19. 12. 2026).

| soubor | SHA-256 |
|---|---|
| eex_eua_auction_report_2024.xlsx | eeb636efcc64d6a7f3aaa9877cb6060b3601754a7476ca94419a2da611796fcd |
| eex_eua_auction_report_2025.xlsx | 37baf2b0175624e3c420f0d6ca265b14da0d6e48f4b3d459a18fcacaf0a2a6d8 |
| eex_eua_auction_report_2026.xlsx | 2a01a66d81f53b452bc901f99985e8859e813ad97a26effa5a8fb16eab8445b1 |
| cnb_kurz_EUR_prumery.txt | 821da4a6c2c8752daa34822d19321aa85c0e024b410aad1d5ac1b70540a7d5c5 |
| ember_wholesale_electricity_price_monthly.csv | 284398569218aa965ff331a97566aba127173e81739d30b5469590048ecb8c3c |
| eru_rocni-zprava-es_2025.xlsx | e8d2ff9d930c995e1b9ab285891b3a640c2ebb3ed97ad2a88bd97715c17754da |
| pvgis_v5_3_CZ-stred_1kWp.json | c41591d9c98b46e5211f5590dff0375fe9c1e227a235b7703840a9df0d520a9d |

## Předpoklady, které nejsou ze zdroje

- Účinnost hnědouhelné elektrárny 33 až 38 % (střed 35,5 %).
- Plocha solární elektrárny 1 až 2 ha na MWp.
- Skutečný výnos dnešních elektráren 985 kWh/kWp: výroba 2024 dělená průměrem výkonu na konci let 2023 a 2024 (Eurostat `nrg_inf_epcrw`), ve skriptu jako konstanta.
- Zpoždění jaderných bloků: rozdíl mezi rokem skutečným a plánovaným (WNA, EIA), ve skriptu se nepočítá.

Emisní faktor hnědého uhlí 101 t CO2/TJ: nařízení (EU) 2018/2066, příloha VI.
