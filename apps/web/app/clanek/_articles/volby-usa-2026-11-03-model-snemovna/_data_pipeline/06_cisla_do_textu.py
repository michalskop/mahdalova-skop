"""Čísla, která cituje text článku. Vše z out/ (výstupy 01–03) a z celostátního výsledku na Wikipedii."""
import json
import re
from pathlib import Path
import numpy as np

HERE = Path(__file__).parent
m = json.loads((HERE / "out" / "model.json").read_text(encoding="utf-8"))
ds = json.loads((HERE / "out" / "districts.json").read_text(encoding="utf-8"))
wiki = (HERE / "raw" / "house.wiki").read_text(encoding="utf-8")

# celostátní výsledek hlasování (tabulka Nationwide)
nat = wiki[wiki.index("=== Nationwide ==="):wiki.index("=== Per state ===")]
pcts = re.findall(r"\|\s*([\d,]{8,})\s*\n\|[^\n]*\|\s*([\d.]+)\s*\n", nat)
d_votes, d_pct = pcts[0]; r_votes, r_pct = pcts[1]
d_pct, r_pct = float(d_pct), float(r_pct)
two = 100 * d_pct / (d_pct + r_pct)
print(f"celostátně: D {d_pct} %, R {r_pct} %, náskok {d_pct - r_pct:.1f} b.; ze dvou stran D {two:.1f} % (náskok {2*two-100:.1f})")
print(f"průměr průzkumů v den voleb: D+{m['params']['poll_final']:.1f}; podcenění o {2*two-100 - m['params']['poll_final']:.1f} b.")

h = m["hist"]
print(f"model: P(D většina) {h['p_dmaj']:.3f}, medián {h['median_d']}, 80 % {h['p10']}–{h['p90']}")
dec = [x for x in ds if x["win"] in ("D", "R")]
hit = [x for x in dec if (x["p"] >= .5) == (x["win"] == "D")]
print(f"trefené obvody {len(hit)} z {len(dec)}; chyba D místo R: {sum(1 for x in dec if x['p']<.5 and x['win']=='D')}, R místo D: {sum(1 for x in dec if x['p']>=.5 and x['win']=='R')}")
share_ge = sum(1 for b in h["bins"] if (435 + b[0]) / 2 >= h["actual_d"]) 
n_ge = sum(b[1] for b in h["bins"] if (435 + b[0]) / 2 >= h["actual_d"])
print(f"simulací s ≥{h['actual_d']} křesly D: {n_ge} z {h['n_sim']} ({100*n_ge/h['n_sim']:.1f} %)")
flips_rd = sum(1 for x in ds if x["inc"] == "Republican" and x["win"] == "D")
flips_dr = sum(1 for x in ds if x["inc"] == "Democratic" and x["win"] == "R")
print(f"zisky D z republikánských křesel {flips_rd}, zisky R {flips_dr}; před volbami D {h['before_d']} (bez prázdných/nových)")
close = [x for x in ds if 0.35 <= x["p"] < 0.65 and not x["fx"]]
print("nejisté obvody:", len(close), "z nich D vyhráli", sum(1 for x in close if x["win"] == "D"))
print("kategorie:", [(c["party"], c["name"], c["n"], c["won_d"], c["won_r"]) for c in m["cats"]])
s0, s1 = m["series"][0], m["series"][-1]
print(f"vývoj: {s0['date']} průzkumy D+{s0['poll']}, medián {s0['median']}, P {s0['p_dmaj']}; {s1['date']} D+{s1['poll']}, medián {s1['median']}, P {s1['p_dmaj']}")
low = min(m["series"], key=lambda s: s["p_dmaj"])
print("nejnižší šance:", low["date"], low["p_dmaj"], low["median"])

# co by model řekl, kdyby znal skutečnou celostátní náladu (jen posun středu, nejistota obvodů 8 b.)
rng = np.random.default_rng(1)
b = np.array([x["b"] for x in ds]); fx = np.array([x["fx"] for x in ds])
g = 2 * two - 100
marg = b[None, :] + g + rng.normal(0, 8, (20000, len(ds)))
win = np.where(fx == "D", True, np.where(fx == "R", False, marg > 0))
seats = win.sum(axis=1)
print(f"se skutečnou náladou D+{g:.1f}: medián {int(np.median(seats))}, 80 % {int(np.percentile(seats,10))}–{int(np.percentile(seats,90))}")
r = m["race"]
print("detail souboje:", r["id"], r["dn"], r["rn"], "faktory", r["factors"], "celkem", r["total"], "skutečnost", r["actual_share"])

from collections import Counter
miss_d = [x for x in ds if x["win"] == "D" and x["p"] < .5]
c = Counter(x["st"] for x in miss_d)
print(f"D vyhráli proti očekávání: {len(miss_d)} obvodů v {len(c)} státech, nejvíc {c.most_common(3)}")
# podíl simulací s celostátní chybou ≥ skutečné podcenění (σ = 4 b. v den voleb)
from math import erf, sqrt
err = 2 * two - 100 - m["params"]["poll_final"]
print(f"P(chyba průzkumů ≥ {err:.1f} b. ve prospěch D) = {0.5 * (1 - erf(err / (4 * sqrt(2)))):.3f}")
