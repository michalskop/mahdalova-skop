"""Průzkumy obecné volební otázky (generic ballot) 2025–2026 z wikitextu Wikipedie.

Zdroj: en.wikipedia.org/wiki/2026_United_States_elections_polling (raw/pol.wiki, staženo 9. 12. 2026).
Od každého průzkumu bereme první uvedenou variantu (obvykle pravděpodobní voliči, LV).
Výstup: out/polls.csv (end_date, pollster, dem, rep, margin = dem - rep)
"""
import csv
import re
from datetime import date
from pathlib import Path

HERE = Path(__file__).parent
wiki = (HERE / "raw" / "pol.wiki").read_text(encoding="utf-8")
wiki = wiki[: wiki.index("== Notes ==")]

MONTHS = {m: i + 1 for i, m in enumerate(
    ["January", "February", "March", "April", "May", "June", "July", "August",
     "September", "October", "November", "December"])}
MONTHS.update({m[:3]: v for m, v in list(MONTHS.items())})

def clean(c):
    c = re.sub(r"<ref[^>]*/>", "", c)
    c = re.sub(r"<ref.*?</ref>", "", c, flags=re.S)
    c = re.sub(r"\{\{[Ee]fn.*?\}\}", "", c)
    c = re.sub(r'^\s*(rowspan|colspan|style)="?[^|]*\|', "", c)
    c = re.sub(r"\{\{[^}]*\}\}\s*\|", "", c)
    c = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", c)
    return c.replace("'''", "").replace("&nbsp;", " ").strip()

def end_date(s):
    m = re.findall(r"([A-Z][a-z]+)\.? (\d{1,2})(?:\s*[–-]\s*(\d{1,2}))?,?\s*(\d{4})?", s)
    if not m:
        return None
    years = re.findall(r"\d{4}", s)
    mon, d1, d2, _ = m[-1]
    if mon not in MONTHS:
        return None
    day = int(d2 or d1)
    return date(int(years[-1]), MONTHS[mon], day)

out = []
pollster = None
for block in re.split(r"\n\|-[^\n]*\n", wiki):
    lines = [l for l in block.split("\n") if l.startswith("|") and not l.startswith("|}")]
    cells = [clean(l[1:]) for l in lines]
    if len(cells) < 6:
        continue
    di = next((i for i, c in enumerate(cells[:3]) if re.search(r"(January|February|March|April|May|June|July|August|September|October|November|December).*\d{4}", c)), None)
    if di is None:
        continue
    if di == 1:
        pollster = cells[0]
    ed = end_date(cells[di])
    pcts = [c for c in cells[di + 1:] if re.fullmatch(r"\d+(\.\d+)?%", c)]
    if ed is None or len(pcts) < 2:
        continue
    dem, rep = float(pcts[0][:-1]), float(pcts[1][:-1])
    out.append(dict(end_date=ed.isoformat(), pollster=pollster, dem=dem, rep=rep, margin=round(dem - rep, 1)))

out.sort(key=lambda r: r["end_date"])
with open(HERE / "out" / "polls.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(out[0].keys()))
    w.writeheader()
    w.writerows(out)
print(len(out), "průzkumů", out[0]["end_date"], "–", out[-1]["end_date"])
print(out[-5:])
