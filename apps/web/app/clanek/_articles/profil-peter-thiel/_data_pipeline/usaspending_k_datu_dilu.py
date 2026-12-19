"""Závazky federálních úřadů vůči Palantiru k datu dílu (19. 8. 2026).

Zakonzervování profilu: fiskální rok 2026 končí 30. 9. 2026, tedy po datu dílu.
Skript sčítá závazky (obligations) podle data transakce od 1. 10. do 18. 8.
pro FY 2026 a pro stejné období FY 2023 a FY 2025, plus celé FY 2023 a FY 2025.
Pozor: USAspending se zpětně doplňuje (ministerstvo obrany hlásí se zpožděním),
čísla tedy odpovídají dnešnímu stavu databáze za dané období.

Spuštění: python usaspending_k_datu_dilu.py
"""
import json
import urllib.request

API = "https://api.usaspending.gov/api/v2/search/spending_by_category/{cat}/"


def query(cat, start, end):
    body = {
        "filters": {
            "time_period": [{"start_date": start, "end_date": end}],
            "recipient_search_text": ["Palantir Technologies"],
        },
        "limit": 100,
    }
    req = urllib.request.Request(
        API.format(cat=cat),
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)["results"]


OBDOBI = {
    "FY2023 celý": ("2022-10-01", "2023-09-30"),
    "FY2023 do 18. 8.": ("2022-10-01", "2023-08-18"),
    "FY2025 celý": ("2024-10-01", "2025-09-30"),
    "FY2025 do 18. 8.": ("2024-10-01", "2025-08-18"),
    "FY2026 do 18. 8.": ("2025-10-01", "2026-08-18"),
}

for nazev, (start, end) in OBDOBI.items():
    agencies = query("awarding_agency", start, end)
    sub = query("awarding_subagency", start, end)
    total = sum(a["amount"] for a in agencies)
    dod = sum(a["amount"] for a in agencies if a["code"] == "DOD")
    ice = sum(s["amount"] for s in sub if "Immigration and Customs" in s["name"])
    print(f"{nazev:18} celkem {total/1e6:9.1f} mil.  DOD {dod/1e6:8.1f}  ICE {ice/1e6:6.1f}")
