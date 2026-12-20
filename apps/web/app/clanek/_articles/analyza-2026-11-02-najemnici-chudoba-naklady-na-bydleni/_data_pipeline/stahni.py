"""Stáhne tabulky EU-SILC z Eurostatu (JSON-stat API) do raw/.
Spuštění: python stahni.py  → raw/<tabulka>.json
ilc_li08    míra ohrožení příjmovou chudobou podle druhu bydlení (vlastník / nájemník)
ilc_lvho07c nadměrná zátěž náklady na bydlení (> 40 % příjmu) podle druhu bydlení
ilc_lvho02  rozdělení obyvatel (všech / ohrožených chudobou) podle druhu bydlení
"""
import json
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = HERE / "raw"
RAW.mkdir(exist_ok=True)
API = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{t}?format=JSON&lang=en&sinceTimePeriod=2015{f}"
TABULKY = {
    "ilc_li08": "&statinfo=MED_EI&rskpovth=B_60&unit=PC&age=TOTAL&sex=T",
    "ilc_lvho07c": "&unit=PC",
    "ilc_lvho02": "&hhcomp=TOTAL&unit=PC",
}

for t, f in TABULKY.items():
    with urllib.request.urlopen(API.format(t=t, f=f), timeout=120) as r:
        d = json.load(r)
    (RAW / f"{t}.json").write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
    dims = {k: list(d["dimension"][k]["category"]["index"].keys())[:12] for k in d["id"]}
    print(t, d.get("updated"), dims)
