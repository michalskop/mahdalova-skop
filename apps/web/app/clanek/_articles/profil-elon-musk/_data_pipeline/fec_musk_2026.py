"""Muskovy příspěvky v cyklu 2025–2026 podle FEC (Schedule A), BEZ filtru na stát.

Zdroj: FEC OpenFEC API, /v1/schedules/schedule_a/
  contributor_name = "MUSK, ELON" (fulltext), two_year_transaction_period = 2026
Webová obdoba: https://www.fec.gov/data/receipts/individual-contributions/?contributor_name=musk%2C+elon&two_year_transaction_period=2026

Použití:  python fec_musk_2026.py --tsv       (spočítá z uloženého fec_musk_2026_web.tsv)
          python fec_musk_2026.py             (stáhne z API; DEMO_KEY, 40 dotazů/h)
          FEC_API_KEY=... python fec_musk_2026.py
Výstup:   fec_musk_2026.csv (při stahování z API) + souhrn na stdout.

fec_musk_2026_web.tsv: všech 115 řádků, které 29. 11. 2026 vrátil web FEC (stránka výše,
bez filtru na stát, 100 + 15 řádků), vypsaných z dat tabulky na stránce. API s DEMO_KEY
bylo ten den vyčerpané (HTTP 429). Kontrolní součty přímo na webu FEC: 115 řádků,
bez memo 324 332 200 + 8 222 100 = 332 554 300 USD, memo 36 274 246,92 + 163 636,58 USD,
jediný stát adresy dárce TX.

Pravidla součtu:
- sčítáme jen řádky, kde je dárce Elon Musk nebo jeho trust (jméno obsahuje MUSK a ELON),
- memo položky (memo_code = "X": atribuce, nepeněžní plnění rozepsaná jinde) nesčítáme,
  vypisujeme je zvlášť,
- vrácené dary (záporné částky) se započtou se znaménkem,
- jeden dar může FEC vést dvakrát (původní a opravné podání, amendment) – API vrací
  jen aktuální verzi podání (is_individual + amendment chain), duplicity kontrolujeme
  podle transaction_id + committee_id.
"""
import csv
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from collections import defaultdict

KEY = os.environ.get("FEC_API_KEY", "DEMO_KEY")
URL = "https://api.open.fec.gov/v1/schedules/schedule_a/"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fec_musk_2026.csv")


def stahni():
    params = {
        "api_key": KEY,
        "contributor_name": "MUSK, ELON",
        "two_year_transaction_period": 2026,
        "per_page": 100,
        "sort": "-contribution_receipt_date",
    }
    vse = []
    while True:
        url = URL + "?" + urllib.parse.urlencode(params)
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "datatimes-fec-check"})) as r:
            d = json.load(r)
        if "error" in d:
            sys.exit(f"FEC API: {d['error']}")
        res = d["results"]
        vse += res
        last = d["pagination"].get("last_indexes")
        if not res or not last:
            break
        params["last_index"] = last["last_index"]
        params["last_contribution_receipt_date"] = last["last_contribution_receipt_date"]
        time.sleep(1)
    return vse


def z_tsv():
    cesta = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fec_musk_2026_web.tsv")
    rows = []
    with open(cesta, encoding="utf-8") as f:
        for r in csv.DictReader(f, delimiter="	"):
            rows.append({
                "contribution_receipt_date": r["date"], "committee_id": r["committee_id"],
                "committee": {"name": r["committee"]}, "contributor_name": r["contributor_name"],
                "contributor_state": r["state"], "contribution_receipt_amount": float(r["amount"]),
                "memo_code": r["memo_code"] or None, "receipt_type": r["receipt_type"],
                "memo_text": r["memo_text"], "transaction_id": r["transaction_id"], "sub_id": r["sub_id"],
            })
    return rows


def main():
    if "--tsv" in sys.argv:
        rows = z_tsv()
        return souhrn(rows)
    rows = stahni()
    with open(OUT, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["date", "committee_id", "committee", "contributor_name", "state",
                    "amount", "memo_code", "receipt_type", "memo_text", "transaction_id", "sub_id"])
        for r in rows:
            w.writerow([r["contribution_receipt_date"], r["committee_id"], r["committee"]["name"],
                        r["contributor_name"], r["contributor_state"], r["contribution_receipt_amount"],
                        r.get("memo_code"), r.get("receipt_type_full") or r.get("receipt_type"),
                        r.get("memo_text"), r.get("transaction_id"), r.get("sub_id")])
    souhrn(rows)


def souhrn(rows):

    seen = set()
    po_vyborech = defaultdict(float)
    memo = defaultdict(float)
    staty = defaultdict(float)
    jmena = defaultdict(float)
    jine = []
    for r in rows:
        jm = (r["contributor_name"] or "").upper()
        if not ("MUSK" in jm and "ELON" in jm):
            jine.append(jm)
            continue
        k = (r["committee_id"], r.get("transaction_id"), r["contribution_receipt_date"], r["contribution_receipt_amount"])
        if k in seen:
            continue
        seen.add(k)
        a = r["contribution_receipt_amount"] or 0
        if r.get("memo_code") == "X":
            memo[r["committee"]["name"]] += a
            continue
        po_vyborech[r["committee"]["name"]] += a
        staty[r["contributor_state"]] += a
        jmena[jm] += a

    print(f"Řádků z API: {len(rows)}; jiní dárci vyřazeni: {sorted(set(jine))}")
    data = [r["contribution_receipt_date"] for r in rows if r["contribution_receipt_date"]]
    print("Období:", min(data), "–", max(data))
    print("\nPo výborech (bez memo):")
    for k, v in sorted(po_vyborech.items(), key=lambda x: -x[1]):
        print(f"  {v:>15,.0f}  {k}")
    print(f"  {sum(po_vyborech.values()):>15,.0f}  CELKEM")
    print("\nPodle státu adresy dárce:", {k: round(v) for k, v in staty.items()})
    print("Podle jména dárce:", {k: round(v) for k, v in jmena.items()})
    print("\nMemo položky (nesčítáno):")
    for k, v in sorted(memo.items(), key=lambda x: -x[1]):
        print(f"  {v:>15,.0f}  {k}")


if __name__ == "__main__":
    main()
