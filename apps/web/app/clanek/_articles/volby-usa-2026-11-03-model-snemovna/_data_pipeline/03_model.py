"""Jednoduchý ukázkový model voleb do Sněmovny reprezentantů 2026 (DataTimes, pro výuku).

Myšlenka stejná jako u velkých modelů, jen bez kandidátních dat (peníze, skandály, místní průzkumy):

  očekávaný náskok demokrata v obvodu (body) =
        2 × PVI obvodu                     (o kolik je obvod demokratičtější/republikánštější než USA)
      + celostátní náskok demokratů        (průměr průzkumů obecné otázky ke dni výpočtu)
      + 3 body pro stranu poslance, který obhajuje

Nejistota: 20 000 simulací. V každé se losuje (1) celostátní chyba průzkumů, společná pro všechny
obvody (σ = 4 body, čím dál od voleb, tím víc), a (2) vlastní chyba každého obvodu (σ = 8 bodů).
Obvod, kde proti sobě nestojí demokrat a republikán, je jistý.

Výstupy (out/*.json) čtou HTML grafiky v článku.
"""
import json
from datetime import date, timedelta
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).parent
OUT = HERE / "out"
ELECTION = date(2026, 11, 3)
N_SIM = 20_000
SIGMA_NAT = 4.0       # celostátní chyba průzkumů v den voleb (body náskoku)
DRIFT = 0.06          # přírůstek rozptylu za každý den do voleb
SIGMA_DIST = 8.0      # chyba v jednotlivém obvodu
INCUMBENCY = 3.0      # bonus strany obhajujícího poslance
HALF_LIFE = 14        # poločas vah průzkumů ve dnech

rng = np.random.default_rng(20261103)

d = pd.read_csv(OUT / "districts.csv")
polls = pd.read_csv(OUT / "polls.csv", parse_dates=["end_date"])

# --- kdo proti komu ---------------------------------------------------------
has_d = d.dem_name.notna() & (d.dem_name != "")
has_r = d.rep_name.notna() & (d.rep_name != "")
# Aljaška: nezávislý Bill Hill v posledním kole proti republikánovi – bereme ho jako „nerepublikánskou“ stranu
contested = has_r & (has_d | (d.n_cands >= 2))
fixed_d = ~has_r & has_d          # jen demokraté (např. kalifornský souboj D × D)
fixed_r = has_r & ~contested      # jen republikáni

inc = np.where((d.incumbent_running == 1) & (d.incumbent_party == "Democratic"), INCUMBENCY,
      np.where((d.incumbent_running == 1) & (d.incumbent_party == "Republican"), -INCUMBENCY, 0.0))
base = 2 * d.pvi.values + inc


def poll_avg(day: date) -> float:
    """Vážený průměr: poslední průzkum každé agentury za 45 dní, váha podle stáří."""
    t = pd.Timestamp(day)
    w = polls[(polls.end_date <= t) & (polls.end_date > t - pd.Timedelta(days=45))]
    w = w.sort_values("end_date").groupby("pollster").tail(1)
    age = (t - w.end_date).dt.days.values
    wt = 0.5 ** (age / HALF_LIFE)
    return float(np.sum(wt * w.margin.values) / np.sum(wt))


def simulate(day: date, keep=False):
    g = poll_avg(day)
    days = (ELECTION - day).days
    s_nat = np.sqrt(SIGMA_NAT**2 + DRIFT * days)
    nat = rng.normal(0, s_nat, N_SIM)[:, None]
    noise = rng.normal(0, SIGMA_DIST, (N_SIM, len(d)))
    margin = base[None, :] + g + nat + noise
    dwin = (margin > 0) & contested.values[None, :] | fixed_d.values[None, :]
    seats = dwin.sum(axis=1)
    res = dict(date=day.isoformat(), poll=round(g, 2), sigma_nat=round(float(s_nat), 2),
               median=int(np.median(seats)), p10=int(np.percentile(seats, 10)),
               p90=int(np.percentile(seats, 90)), p_dmaj=round(float((seats >= 218).mean()), 4))
    if keep:
        res["_seats"] = seats
        res["_p"] = dwin.mean(axis=0)
        res["_exp"] = base + g
        res["_sd"] = float(np.sqrt(s_nat**2 + SIGMA_DIST**2))
    return res


# --- vývoj v čase: každý týden od března ---------------------------------
days = []
cur = date(2026, 3, 3)
while cur < ELECTION:
    days.append(cur)
    cur += timedelta(days=7)
days.append(ELECTION)
series = [simulate(x) for x in days]
final = simulate(ELECTION, keep=True)
series[-1] = {k: v for k, v in final.items() if not k.startswith("_")}

seats = final["_seats"]
p = final["_p"]

# --- 1) tečkový histogram: rozdíl křesel D − R, 1 tečka = 20 simulací ----
margin_seats = seats - (435 - seats)
vals, counts = np.unique(margin_seats, return_counts=True)
hist = dict(n_sim=N_SIM, per_dot=20,
            bins=[[int(v), int(c)] for v, c in zip(vals, counts)],
            p_dmaj=final["p_dmaj"], median_d=final["median"],
            p10=final["p10"], p90=final["p90"],
            actual_d=int((d.winner_party == "D").sum()),
            actual_r=int((d.winner_party == "R").sum()),
            tbd=int((d.winner_party == "TBD").sum()),
            before_d=int((d.incumbent_party == "Democratic").sum()))

# --- 2) kategorie jistoty -------------------------------------------------
cats = [("D", "Jisté", 0.99, 1.01), ("D", "Velmi pravděpodobné", 0.85, 0.99), ("D", "Pravděpodobné", 0.65, 0.85),
        ("D", "Nejisté", 0.5, 0.65), ("R", "Nejisté", 0.35, 0.5), ("R", "Pravděpodobné", 0.15, 0.35),
        ("R", "Velmi pravděpodobné", 0.01, 0.15), ("R", "Jisté", -0.01, 0.01)]
cat_rows = []
for party, name, lo, hi in cats:
    m = (p >= lo) & (p < hi)
    won_d = int(((d.winner_party == "D") & m).sum())
    won_r = int(((d.winner_party == "R") & m).sum())
    cat_rows.append(dict(party=party, name=name, n=int(m.sum()), won_d=won_d, won_r=won_r))

# --- 3) obvody pro mapu ---------------------------------------------------
gaz = pd.read_csv(HERE / "raw" / "2024_Gaz_119CDs_national.txt", sep="\t", dtype={"GEOID": str})
gaz.columns = [c.strip() for c in gaz.columns]
gaz = gaz[~gaz.GEOID.str.endswith("ZZ")].copy()
gaz["state"] = gaz.USPS
gaz["district"] = gaz.GEOID.str[-2:].astype(int)
d2 = d.merge(gaz[["state", "district", "INTPTLAT", "INTPTLONG"]], on=["state", "district"], how="left")
miss = d2[d2.INTPTLAT.isna()]
if len(miss):
    print("bez souřadnic:", list(zip(miss.state, miss.district)))


def two_party(row):
    if pd.notna(row.dem_pct) and pd.notna(row.rep_pct):
        return round(float(row.dem_pct) - float(row.rep_pct), 1)
    return None


districts = []
for i, row in d2.iterrows():
    districts.append(dict(
        id=f"{row.state}-{row.district}", st=row.state, n=int(row.district),
        lat=round(float(row.INTPTLAT), 4), lon=round(float(row.INTPTLONG), 4),
        pvi=row.pvi, p=round(float(p[i]), 3), exp=round(float(final["_exp"][i]), 1),
        b=round(float(base[i]), 1), incb=float(inc[i]),
        fx="D" if fixed_d.iloc[i] else ("R" if fixed_r.iloc[i] else ""),
        inc=row.incumbent_party if isinstance(row.incumbent_party, str) else "",
        win=row.winner_party, act=two_party(row),
        dp=float(row.dem_pct) if pd.notna(row.dem_pct) else None,
        rp=float(row.rep_pct) if pd.notna(row.rep_pct) else None,
        dn=row.dem_name if isinstance(row.dem_name, str) else "",
        rn=row.rep_name if isinstance(row.rep_name, str) else ""))

# --- 4) detail jednoho souboje + rozklad faktorů -------------------------
# nejvyrovnanější obvod s výsledkem v procentech, kde podle modelu vedl jiný, než kdo vyhrál, nebo těsně
cand = [x for x in districts if x["act"] is not None and 0.35 < x["p"] < 0.65]
cand.sort(key=lambda x: abs(x["p"] - 0.5))
race = cand[0]
ri = next(i for i, x in enumerate(districts) if x["id"] == race["id"])
row = d2.iloc[ri]
race_series = []
for day in days:
    g = poll_avg(day)
    s_nat = np.sqrt(SIGMA_NAT**2 + DRIFT * (ELECTION - day).days)
    sd = np.sqrt(s_nat**2 + SIGMA_DIST**2)
    mu = base[ri] + g
    from math import erf, sqrt
    pd_win = 0.5 * (1 + erf(mu / (sd * sqrt(2))))
    # náskok → podíl demokrata ze dvou stran (%)
    race_series.append(dict(date=day.isoformat(), share=round(50 + mu / 2, 2),
                            lo=round(50 + (mu - 1.2816 * sd) / 2, 2), hi=round(50 + (mu + 1.2816 * sd) / 2, 2),
                            p=round(pd_win, 3)))
act_share = None
if race["act"] is not None:
    dp, rp = float(row.dem_pct), float(row.rep_pct)
    act_share = round(100 * dp / (dp + rp), 2)
g_final = poll_avg(ELECTION)
factors = [
    dict(name="Celostátní nálada (průzkumy)", v=round(g_final / 2, 2)),
    dict(name="Historie obvodu (PVI)", v=round(float(row.pvi), 2)),
    dict(name="Obhajující poslanec", v=round(float(inc[ri]) / 2, 2)),
]
race_out = dict(id=race["id"], dn=race["dn"], rn=race["rn"], inc=race["inc"], pvi=race["pvi"],
                series=race_series, actual_share=act_share, factors=factors,
                total=round(sum(f["v"] for f in factors), 2))

# --- uložit -------------------------------------------------------------
json.dump(dict(hist=hist, series=series, polls_t=[[s["date"], s["poll"], s["sigma_nat"]] for s in series], cats=cat_rows, race=race_out,
               params=dict(n_sim=N_SIM, sigma_nat=SIGMA_NAT, sigma_dist=SIGMA_DIST, incumbency=INCUMBENCY,
                           poll_final=round(g_final, 2))),
          open(OUT / "model.json", "w", encoding="utf-8"), ensure_ascii=False)
json.dump(districts, open(OUT / "districts.json", "w", encoding="utf-8"), ensure_ascii=False)

# --- kontrola: jak model dopadl -----------------------------------------
decided = [x for x in districts if x["win"] in ("D", "R")]
hits = sum((x["p"] >= 0.5) == (x["win"] == "D") for x in decided)
print(f"průměr průzkumů v den voleb: D+{g_final:.1f}")
print(f"model: medián D {final['median']} (10–90 %: {final['p10']}–{final['p90']}), P(většina D) {final['p_dmaj']:.1%}")
print(f"skutečnost: D {hist['actual_d']}, R {hist['actual_r']}, nerozhodnuto {hist['tbd']}")
print(f"trefené obvody: {hits}/{len(decided)}")
miss = [x for x in decided if (x["p"] >= 0.5) != (x["win"] == "D")]
print("netrefené:", [(x["id"], x["p"], x["win"]) for x in miss])
print("kategorie:", cat_rows)
print("detail souboje:", race["id"], race["dn"], "×", race["rn"], race["p"], "skutečnost", act_share)
print("série:", [(s["date"], s["poll"], s["median"], s["p_dmaj"]) for s in series[::4]])
