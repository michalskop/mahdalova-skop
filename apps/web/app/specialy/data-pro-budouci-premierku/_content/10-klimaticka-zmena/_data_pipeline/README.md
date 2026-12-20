# Výpočty ke kapitole 10 (klimatická změna)

Zdrojové soubory leží v archivu `Zdrojová data\Revize-kap10_2026-12-19\`
(projekt „Data pro budoucí premiérku“), kde jsou v `_radky-ZDROJE.md` URL,
datum stažení a SHA-256. Skripty běží s `-I` a cestou do archivu jako parametrem.

| Skript | Co dělá | Výstup |
|---|---|---|
| `05-overili-2x-rychleji/analyza.py` | porovná oteplování Česka (ČHMÚ, Berkeley Earth) se světem a pevninou za stejná období | `rocni_rady.csv`, `vysledky.csv` |
| `grafy.py` | vygeneruje pět grafů kapitoly | `public/specialy/dpbp/charts/CHART_*.json` |

```
python -I 05-overili-2x-rychleji/analyza.py "<archiv>"
python -I grafy.py "<archiv>"
```

Potřebuje Python 3 a `openpyxl`.
