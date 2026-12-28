"""Krok 3: Jak sál reaguje na poslankyně a na poslance. Všechna čísla do textu a podklady grafů.

Spuštění: python 02_parse.py && python 03_analyza.py && python 04_grafy.py
Vstup: odvozene/vystoupeni.csv a poznamky.csv (02_parse.py), steno.unl (datum stránky),
  parlament/psp-poslanci-opendata/20261206/raw (osoby, zařazení, orgány; https://www.psp.cz/eknih/cdrom/opendata/poslanci.zip)
Výstup: vysledky.json, vystup.txt

Metoda (laicky):
- Bereme vystoupení poslanců a poslankyň, kteří mluví jako poslanci (popisek „Poslanec“ / „Poslankyně“,
  ne jako ministr či předsedající) a mají aspoň 100 slov (vyřadí procedurální věty).
- U každého vystoupení zjistíme, zda do něj stenografka zapsala hluk, výkřiky, bouchání do lavic, smích, potlesk,
  a zda předsedající uprostřed projevu zjednával klid (řečník pak pokračoval).
- Ženy porovnáváme s muži ze stejného volebního období, stejného klubu a s podobně dlouhým projevem
  (nepřímá standardizace): kolik vystoupení s reakcí by poslankyně měly, kdyby na ně sál reagoval jako na muže.
  Poměr 1 = stejně, 1,4 = o 40 % častěji. Interval spolehlivosti: bootstrap přes osoby (1000 opakování).
- Kontrola: stejný výpočet, ale ženy porovnáváme s muži ze stejného jednacího dne (stejná atmosféra, stejné body).
"""
import collections, csv, json, os, random, re, sys
from datetime import date
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from klasifikace import kategorie  # noqa: E402

OUTL = []
def say(*a):
    s = " ".join(str(x) for x in a); OUTL.append(s); print(s)

def najdi_archiv() -> Path:
    if os.environ.get("CSU_DATA"):
        return Path(os.environ["CSU_DATA"])
    for p in Path(__file__).resolve().parents:
        for k in (p / "csu-data", p / "statisticka-data" / "cesko"):
            if k.exists():
                return k
    raise SystemExit("Archiv csu-data nenalezen – nastav CSU_DATA")

ARCH = najdi_archiv()
ST = ARCH / "parlament/psp-stenoprotokoly/20261210"
POS = ARCH / "parlament/psp-poslanci-opendata/20261206/raw"
ORG = {"2017ps": "172", "2021ps": "173", "2025ps": "174"}
NAZEV = {"2017ps": "2017–2021", "2021ps": "2021–2025", "2025ps": "od 2025"}
KAT = ["ruseni", "hluk", "vykrik", "bouchani", "smich", "potlesk", "zasah"]
MIN_SLOV = 100
random.seed(20261209)

def d(s):
    s = s.strip()[:10]
    if not s: return None
    if "." in s:
        dd, mm, yy = s.split("."); return date(int(yy), int(mm), int(dd))
    return date(int(s[:4]), int(s[5:7]), int(s[8:10]))

rd = lambda f: [l.rstrip("\n").split("|") for l in open(POS / f, encoding="cp1250")]
osoby = {r[0]: {"jmeno": f"{r[3]} {r[2]}", "prijmeni": r[2], "nar": d(r[5]), "zena": r[6] in ("Ž", "Z")} for r in rd("osoby.unl")}
organy = {r[0]: r for r in rd("organy.unl")}
kluby = {k: v[3] for k, v in organy.items() if v[2] == "1" and v[1] in ORG.values()}
zar_klub = collections.defaultdict(list)
mandat = collections.defaultdict(list)  # členství ve Sněmovně (orgán volebního období)
for r in rd("zarazeni.unl"):
    if r[2] != "0": continue
    od, do = d(r[3]), d(r[4]) or date(2100, 1, 1)
    if r[1] in kluby: zar_klub[r[0]].append((od, do, kluby[r[1]]))
    if r[1] in ORG.values(): mandat[r[1]].append((od, do, r[0]))

def klub(ido, dt):
    for od, do, k in zar_klub.get(ido, []):
        if od <= dt <= do: return k
    return "?"

# ---------------------------------------------------------------- data
V = list(csv.DictReader(open(ST / "odvozene/vystoupeni.csv", encoding="utf-8")))
nk = collections.defaultdict(collections.Counter)
for p in csv.DictReader(open(ST / "odvozene/poznamky.csv", encoding="utf-8")):
    for k in kategorie(p["text"]): nk[int(p["vys_idx"])][k] += 1

# předsedající uprostřed projevu zjednává klid a řečník pak pokračuje
KLID = re.compile(r"klid|ticho|zklidn|prosím sněmovnu|nechte (pana|paní|řečn|ho |ji )|neskák|nepokřik|nevykřik|nebavte|nepřerušuj|do řeči|ztiš", re.I)
CHAIR = ("Předseda", "Předsedkyně", "Místopředseda", "Místopředsedkyně", "Předsedající")
zasah = set()
for i in range(len(V) - 2):
    a, b, c = V[i], V[i + 1], V[i + 2]
    if b["label"].split()[0] in CHAIR and c["label"] == a["label"] and int(b["slov"]) < 80 and KLID.search(b["zacatek"]):
        zasah.add(i)

rows, vyrazeno = [], collections.Counter()
for i, v in enumerate(V):
    role = v["label"].split()[0]
    if role not in ("Poslanec", "Poslankyně"): continue
    o = osoby.get(v["id_osoba"])
    if not o or o["prijmeni"].split()[-1] not in v["label"]:
        vyrazeno["nespárovaný řečník"] += 1; continue
    dt = d(v["datum"])
    c = nk[i]
    r = {"obd": v["obdobi"], "zena": role == "Poslankyně", "id": v["id_osoba"], "slov": int(v["slov"]),
         "datum": dt, "klub": klub(v["id_osoba"], dt), "vek": (dt - o["nar"]).days / 365.25,
         "hluk": c["hluk"], "vykrik": c["vykrik"], "bouchani": c["bouchani"], "smich": c["smich"],
         "potlesk": c["potlesk"], "zasah": int(i in zasah)}
    r["ruseni"] = r["hluk"] + r["vykrik"] + r["bouchani"]
    assert o["zena"] == r["zena"], v
    rows.append(r)
R = [r for r in rows if r["slov"] >= MIN_SLOV]
say(f"vystoupení poslanců a poslankyň: {len(rows)}, z toho s aspoň {MIN_SLOV} slovy: {len(R)}; vyřazeno: {dict(vyrazeno)}")
say("období od–do:", {o: (str(min(r['datum'] for r in R if r['obd'] == o)), str(max(r['datum'] for r in R if r['obd'] == o))) for o in ORG})

# ---------------------------------------------------------------- 1) prostý popis
def podil(sel, k): return 100 * sum(r[k] > 0 for r in sel) / len(sel) if sel else None
popis = {}
say("\n1) Podíl vystoupení s reakcí sálu (%), bez očištění")
for o in ORG:
    for z in (True, False):
        s = [r for r in R if r["obd"] == o and r["zena"] == z]
        popis[f"{o}_{'z' if z else 'm'}"] = {"n": len(s), "osob": len({r['id'] for r in s}), "slov": sum(r["slov"] for r in s),
                                           "medián_slov": sorted(r["slov"] for r in s)[len(s) // 2],
                                           **{k: round(podil(s, k), 2) for k in KAT}}
        say(o, "ženy" if z else "muži", popis[f"{o}_{'z' if z else 'm'}"])

# ---------------------------------------------------------------- 2) nepřímá standardizace
def binlen(s): return 0 if s < 300 else 1 if s < 700 else 2 if s < 1500 else 3
def pomer(sel, k, vrstva):
    st = collections.defaultdict(lambda: [0, 0])
    for r in sel:
        if not r["zena"]:
            a = st[vrstva(r)]; a[0] += r[k] > 0; a[1] += 1
    obs = exp = 0.0
    for r in sel:
        if r["zena"]:
            a = st.get(vrstva(r))
            if a and a[1] >= 10: obs += r[k] > 0; exp += a[0] / a[1]
    return (obs / exp if exp else float("nan")), obs, exp
VRSTVY = {"klub_delka": lambda r: (r["obd"], r["klub"], binlen(r["slov"])),
          "den_delka": lambda r: (r["datum"], binlen(r["slov"]))}
import numpy as np
RNG = np.random.default_rng(20261209)
def boot(sel, k, vrstva, n=1000):
    """95% interval: osoby (poslanci i poslankyně zvlášť) se losují s opakováním, celé se všemi vystoupeními."""
    strata = {v: j for j, v in enumerate(sorted({vrstva(r) for r in sel}, key=str))}
    pid = {}
    for r in sel: pid.setdefault((r["zena"], r["id"]), len([1 for x in pid if x[0] == r["zena"]]))
    nm = sum(1 for x in pid if not x[0]); nz = len(pid) - nm
    Em, Nm = np.zeros((nm, len(strata))), np.zeros((nm, len(strata)))
    Ez, Nz = np.zeros((nz, len(strata))), np.zeros((nz, len(strata)))
    for r in sel:
        j, i = strata[vrstva(r)], pid[(r["zena"], r["id"])]
        (Ez if r["zena"] else Em)[i, j] += r[k] > 0; (Nz if r["zena"] else Nm)[i, j] += 1
    Wm = RNG.multinomial(nm, np.full(nm, 1 / nm), size=n); Wz = RNG.multinomial(nz, np.full(nz, 1 / nz), size=n)
    se, sn = Wm @ Em, Wm @ Nm
    ze, zn = Wz @ Ez, Wz @ Nz
    ok = sn >= 10
    rate = np.where(ok, se / np.maximum(sn, 1), 0)
    obs = (ze * ok).sum(1); exp = (zn * rate).sum(1)
    bs = np.sort((obs / exp)[exp > 0])
    return round(float(np.quantile(bs, .025)), 2), round(float(np.quantile(bs, .975)), 2)

std = {}
say("\n2) Poměr pozorovaných a očekávaných vystoupení s reakcí u poslankyň (1 = jako u mužů)")
for vr in VRSTVY:
    for o in list(ORG) + ["vse"]:
        sel = [r for r in R if o == "vse" or r["obd"] == o]
        for k in KAT:
            p, obs, exp = pomer(sel, k, VRSTVY[vr])
            lo, hi = boot(sel, k, VRSTVY[vr], 1000)
            std[f"{vr}|{o}|{k}"] = {"pomer": round(p, 2), "lo": lo, "hi": hi, "pozorovano": int(obs), "ocekavano": round(exp, 1)}
            say(vr, o, k, std[f"{vr}|{o}|{k}"])

# ---------------------------------------------------------------- 3) věk poslankyň (mladší?)
say("\n3) Hluk a rušení podle věku a pohlaví, všechna období (podíl vystoupení v %)")
vek = {}
for lo, hi in ((0, 40), (40, 50), (50, 60), (60, 120)):
    for z in (True, False):
        s = [r for r in R if r["zena"] == z and lo <= r["vek"] < hi]
        vek[f"{lo}-{hi}_{'z' if z else 'm'}"] = {"n": len(s), "ruseni": round(podil(s, "ruseni"), 1), "hluk": round(podil(s, "hluk"), 1), "vykrik": round(podil(s, "vykrik"), 1)}
        say(f"{lo}-{hi}", "ženy" if z else "muži", vek[f"{lo}-{hi}_{'z' if z else 'm'}"])
p_mlade = {}
for lo, hi, lab in ((0, 40, "do40"), (40, 120, "od40")):
    sel = [r for r in R if lo <= r["vek"] < hi]
    for k in ("ruseni", "hluk", "vykrik"):
        p, _, _ = pomer(sel, k, VRSTVY["klub_delka"]); p_mlade[f"{lab}|{k}"] = {"pomer": round(p, 2), "ci": boot(sel, k, VRSTVY["klub_delka"], 300)}
        say("věk", lab, k, p_mlade[f"{lab}|{k}"])

# ---------------------------------------------------------------- 4) kdo mluví: podíl žen na slovech vs. na mandátech
say("\n4) Podíl poslankyň na mandátech a na řeči u pultu (vystoupení jako poslanec/poslankyně, všechna délka)")
dny = collections.Counter((r["obd"], r["datum"]) for r in rows)
mluvi = {}
for o in ORG:
    sed = []
    for (oo, den), _ in dny.items():
        if oo != o: continue
        ids = [i for od, do, i in mandat[ORG[o]] if od <= den < do]
        sed.append(sum(osoby[i]["zena"] for i in ids) / len(ids))
    s = [r for r in rows if r["obd"] == o]
    mluvi[o] = {"mandaty_pct": round(100 * sum(sed) / len(sed), 1),
                "slova_pct": round(100 * sum(r["slov"] for r in s if r["zena"]) / sum(r["slov"] for r in s), 1),
                "vystoupeni_pct": round(100 * sum(r["zena"] for r in s) / len(s), 1)}
    say(NAZEV[o], mluvi[o])

# ---------------------------------------------------------------- 5) ženy ve Sněmovně na začátku období a dnes
zeny = {}
for oid, nazev in ((k, v[3]) for k, v in organy.items() if v[2] == "11" and v[3].startswith("PSP")):
    zac = d(organy[oid][6])
    from datetime import timedelta
    den = zac + timedelta(days=30)
    ids = [i for od, do, i in mandat.get(oid, []) if od <= den < do] or \
          [r[0] for r in rd("zarazeni.unl") if r[1] == oid and r[2] == "0" and d(r[3]) <= den < (d(r[4]) or date(2100, 1, 1))]
    if ids: zeny[nazev] = {"rok": zac.year, "zen": sum(osoby[i]["zena"] for i in ids), "poslancu": len(ids)}
ids_dnes = [r[0] for r in rd("zarazeni.unl") if r[1] == "174" and r[2] == "0" and d(r[3]) <= date(2026, 12, 9) < (d(r[4]) or date(2100, 1, 1))]
zeny["dnes_2026_12_09"] = {"zen": sum(osoby[i]["zena"] for i in ids_dnes), "poslancu": len(ids_dnes)}
say("\n5) Ženy ve Sněmovně měsíc po začátku období:", zeny)

# ---------------------------------------------------------------- 6) osoby s nejvíc rušenými vystoupeními (od 2025)
say("\n6) Od 2025: osoby s aspoň 15 vystoupeními, podíl vystoupení s rušením (%)")
byp = collections.defaultdict(list)
for r in R:
    if r["obd"] == "2025ps": byp[r["id"]].append(r)
top = sorted(((podil(v, "ruseni"), len(v), osoby[i]["jmeno"], v[-1]["klub"], v[0]["zena"]) for i, v in byp.items() if len(v) >= 15), reverse=True)
for t in top[:12]: say(round(t[0], 1), t[1:])
osoby_z = sorted(podil(v, "ruseni") for v in byp.values() if len(v) >= 15 and v[0]["zena"])
osoby_m = sorted(podil(v, "ruseni") for v in byp.values() if len(v) >= 15 and not v[0]["zena"])
say("medián osob: ženy", round(osoby_z[len(osoby_z) // 2], 1), len(osoby_z), "muži", round(osoby_m[len(osoby_m) // 2], 1), len(osoby_m))

# ---------------------------------------------------------------- 7) od 2025 podle klubu: mandáty vs. slova; medián slov na osobu
say("\n7) Od 2025 podle klubu (mandáty k 1. 6. 2026): podíl žen na mandátech a na slovech u pultu")
den = date(2026, 6, 1)
ids = [i for od, do, i in mandat["174"] if od <= den < do]
kc = collections.defaultdict(lambda: [0, 0]); wc = collections.defaultdict(lambda: [0, 0])
for i in ids: kc[klub(i, den)][osoby[i]["zena"]] += 1
s25 = [r for r in rows if r["obd"] == "2025ps"]
for r in s25: wc[r["klub"]][r["zena"]] += r["slov"]
kluby_2025 = {}
for k in sorted(kc):
    m, z = kc[k]; wm, wz = wc[k]
    kluby_2025[k] = {"poslancu": m + z, "zen": z, "mandaty_pct": round(100 * z / (m + z), 1),
                     "slova_pct": round(100 * wz / (wm + wz), 1) if wm + wz else None, "slov": wm + wz}
    say(k, kluby_2025[k])
per = collections.Counter()
for r in s25: per[(r["id"], r["zena"])] += r["slov"]
median_slov = {}
for z in (True, False):
    v = sorted(c for (i, zz), c in per.items() if zz == z)
    median_slov["z" if z else "m"] = {"osob": len(v), "median": v[len(v) // 2]}
top_mluvci = sorted(((c, osoby[i]["jmeno"], z) for (i, z), c in per.items()), reverse=True)[:10]
say("medián slov na osobu od 2025:", median_slov)
say("nejvíc slov od 2025:", top_mluvci)

# ---------------------------------------------------------------- 8) vývoj po kalendářních letech (Kateřina 10. 12. 2026)
# Listopad–prosinec 2017 (začátek období) přičítáme k roku 2018, samotný by byl příliš malý; rok 2026 do 4. 12.
# Hluk: poměr poslankyně/poslanci je počítaný na projev, takže nezávisí na tom, kolik poslankyň ve Sněmovně sedí.
# Řeč u pultu: podíl žen na slovech a na mandátech (průměr za jednací dny roku) a jejich poměr (1 = mluví úměrně křeslům).
rok = lambda dt: max(dt.year, 2018)
roky = {}
say("\n8) Vývoj po letech (2017 přičten k 2018)")
for y in range(2018, 2027):
    sel = [r for r in R if rok(r["datum"]) == y]
    p, obs, exp = pomer(sel, "hluk", VRSTVY["klub_delka"])
    lo, hi = boot(sel, "hluk", VRSTVY["klub_delka"], 1000)
    sed = []
    for (oo, den), _ in dny.items():
        if rok(den) != y: continue
        ids = [i for od, do, i in mandat[ORG[oo]] if od <= den < do]
        sed.append(sum(osoby[i]["zena"] for i in ids) / len(ids))
    s = [r for r in rows if rok(r["datum"]) == y]
    mp = 100 * sum(sed) / len(sed); sp = 100 * sum(r["slov"] for r in s if r["zena"]) / sum(r["slov"] for r in s)
    roky[y] = {"hluk_pomer": round(p, 2), "lo": lo, "hi": hi, "pozorovano": obs, "ocekavano": round(exp, 1),
               "vystoupeni_zen": sum(r["zena"] for r in sel), "hluk_z_pct": round(podil([r for r in sel if r["zena"]], "hluk"), 2),
               "hluk_m_pct": round(podil([r for r in sel if not r["zena"]], "hluk"), 2),
               "mandaty_pct": round(mp, 1), "slova_pct": round(sp, 1), "slova_na_mandat": round(sp / mp, 2), "jednacich_dnu": len(sed)}
    say(y, roky[y])

# ---------------------------------------------------------------- 9) proč mluví méně: nováčci a nejvýřečnější (Kateřina 10. 12. 2026)
# Nováček = osoba, která v žádném dřívějším volebním období Sněmovny (od 1993) nebyla poslancem/poslankyní.
psp = sorted(((d(v[6]), k) for k, v in organy.items() if v[2] == "11" and v[3].startswith("PSP")))
clen = collections.defaultdict(set)
for r in rd("zarazeni.unl"):
    if r[2] == "0" and r[1] in {k for _, k in psp}: clen[r[0]].add(r[1])
poradi = {k: i for i, (_, k) in enumerate(psp)}
proc = {}
say("\n9) Proč mluví méně: nováčci a nejvýřečnější")
for o in ORG:
    s = [r for r in rows if r["obd"] == o]
    ido = {i for od, do, i in mandat[ORG[o]]}
    nov = {i for i in ido if not any(poradi[k] < poradi[ORG[o]] for k in clen[i])}
    slova = collections.Counter()
    for r in s: slova[r["id"]] += r["slov"]
    celk = sum(slova.values())
    vysl = {}
    for z, zn in ((True, "z"), (False, "m")):
        lid = [i for i in ido if osoby[i]["zena"] == z]
        n_nov = sum(i in nov for i in lid)
        med = lambda xs: sorted(xs)[len(xs) // 2] if xs else None
        vysl[zn] = {"osob": len(lid), "novacku": n_nov, "novacku_pct": round(100 * n_nov / len(lid), 1),
                    "median_slov_novacek": med([slova[i] for i in lid if i in nov]),
                    "median_slov_zkuseni": med([slova[i] for i in lid if i not in nov])}
    t10 = [i for i, _ in slova.most_common(10)]
    bez = sum(c for i, c in slova.items() if i not in t10)
    vysl["top10_zen"] = sum(osoby[i]["zena"] for i in t10)
    vysl["top10_podil_slov_pct"] = round(100 * sum(slova[i] for i in t10) / celk, 1)
    vysl["zeny_slova_bez_top10_pct"] = round(100 * sum(c for i, c in slova.items() if i not in t10 and osoby[i]["zena"]) / bez, 1)
    proc[o] = vysl
    say(NAZEV[o], vysl)

json.dump({"min_slov": MIN_SLOV, "pocet_vystoupeni": len(R), "pocet_vsech": len(rows), "popis": popis, "std": std,
           "vek": vek, "vek_pomer": p_mlade, "mluvi": mluvi, "zeny_snemovna": zeny, "kluby_2025": kluby_2025, "roky": roky, "proc": proc, "median_slov": median_slov,
           "top_mluvci": [{"slov": c, "jmeno": j, "zena": z} for c, j, z in top_mluvci],
           "top_2025": [{"pct": round(a, 1), "n": n, "jmeno": j, "klub": k, "zena": z} for a, n, j, k, z in top[:12]]},
          open(HERE / "vysledky.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=str)
(HERE / "vystup.txt").write_text("\n".join(OUTL) + "\n", encoding="utf-8")
