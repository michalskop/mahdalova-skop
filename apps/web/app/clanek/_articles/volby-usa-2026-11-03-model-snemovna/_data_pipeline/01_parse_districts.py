"""Výsledky voleb do Sněmovny reprezentantů 2026 po obvodech z wikitextu Wikipedie.

Zdroj: en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections
(wikitext stažený 9. 12. 2026 do raw/house.wiki; výsledky druhého kola
v LA-5 a LA-6 z 12. 12. doplněné ze stejné stránky 20. 12. 2026). Výstup: out/districts.csv

PVI = Cook Partisan Voting Index 2026 (Cook Political Report, 29. 7. 2026),
přepočtený na znaménko: kladné = demokratičtější než celostátní průměr.
"""
import csv
import re
from pathlib import Path

HERE = Path(__file__).parent
wiki = (HERE / "raw" / "house.wiki").read_text(encoding="utf-8")

start = wiki.index("\n==Alabama==")
body = wiki[start:]

rows = []
state_name = None
for block in re.split(r"\n\|-\n", body):
    m_state = list(re.finditer(r"\n==([A-Z][A-Za-z ]+)==\n", "\n" + block))
    m = re.search(r"^!\s*(?:rowspan=\d+\s*\|)?\s*\{\{ushr\|([A-Z]{2})\|([^|}]+)\|", block, re.M)
    if not m:
        continue
    st, num = m.group(1), m.group(2)
    num = 0 if num.upper() in ("AL", "AT-LARGE") else int(num)

    pvi = None
    mp = re.search(r"\{\{shading PVI\|([DR]|EVEN)\|?([\d.]*)", block)
    if mp:
        if mp.group(1) == "EVEN":
            pvi = 0.0
        else:
            v = float(mp.group(2))
            pvi = v if mp.group(1) == "D" else -v

    # strana dosavadního poslance: první buňka s názvem strany
    inc = None
    mi = re.search(r"\n\|(?:style=\"[^\"]*\"\s*\|)?\s*(Republican|Democratic|Independent|Vacant|None|New seat)", block)
    if mi:
        inc = mi.group(1)

    cands = []
    in_first_round = False
    for line in block.splitlines():
        ls = line.strip()
        # řádky prvního kola v rozbalovacím seznamu (Aljaška, Maine) přeskočit – bereme finální kolo
        if ls.startswith("{{collapsible list"):
            in_first_round = True
        if in_first_round:
            if ls.endswith("}}") and "%" in ls and ls.count("}}") > ls.count("{{"):
                in_first_round = False
            continue
        if not (ls.startswith("*") and "party stripe" in ls.lower()):
            continue
        won = "{{aye}}" in ls.lower()
        ms = re.search(r"[Pp]arty stripe\|([^}]*)\}\}", ls)
        stripe = ms.group(1) if ms else ""
        if "Democratic" in stripe:
            party = "D"
        elif "Republican" in stripe:
            party = "R"
        else:
            party = "O"
        mpct = re.search(r"([\d.]+)%", ls)
        pct = float(mpct.group(1)) if mpct else None
        name = re.sub(r"\{\{[^}]*\}\}", "", ls)
        name = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", lambda m: m.group(1), name)
        name = name.replace("'''", "").lstrip("* ").strip()
        name = re.sub(r"\s*\(.*$", "", name).strip()
        cands.append(dict(name=name, party=party, pct=pct, won=won))

    # výsledek z textu stavu („Democratic gain.“, „Republican hold.“, „Incumbent re-elected.“)
    status_party = None
    mst = re.search(r"(Democratic|Republican|Independent) (gain|hold)", block)
    if mst:
        status_party = mst.group(1)[0]
    elif "Incumbent re-elected" in block and inc in ("Democratic", "Republican"):
        status_party = inc[0]

    def top(p):
        cs = [c for c in cands if c["party"] == p]
        cs.sort(key=lambda c: -(c["pct"] or 0))
        return cs[0] if cs else None

    d, r = top("D"), top("R")
    winner = next((c for c in cands if c["won"]), None)
    wparty = winner["party"] if winner else (status_party or "TBD")
    rows.append(dict(
        state=st, district=num, pvi=pvi, incumbent_party=inc,
        dem_name=d["name"] if d else "", dem_pct=d["pct"] if d else "",
        rep_name=r["name"] if r else "", rep_pct=r["pct"] if r else "",
        winner=winner["name"] if winner else "", winner_party=wparty,
        n_cands=len(cands),
        incumbent_running=int(bool(re.search(r"Incumbent (re-elected|lost)", block))),
    ))

# Jen hlavní obecné volby (ne mimořádné): poslední výskyt kódu obvodu vyhrává
seen = {}
for r in rows:
    seen[(r["state"], r["district"])] = r
TERRITORIES = {"AS", "DC", "GU", "MP", "PR", "VI"}
rows = sorted((r for r in seen.values() if r["state"] not in TERRITORIES), key=lambda r: (r["state"], r["district"]))

with open(HERE / "out" / "districts.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)

from collections import Counter
print("obvodů:", len(rows))
print("vítězové:", Counter(r["winner_party"] for r in rows))
print("bez PVI:", [(r["state"], r["district"]) for r in rows if r["pvi"] is None])
print("dosavadní:", Counter(r["incumbent_party"] for r in rows))
