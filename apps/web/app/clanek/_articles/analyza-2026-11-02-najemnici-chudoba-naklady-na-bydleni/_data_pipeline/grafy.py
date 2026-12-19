"""Grafy článku „Polovina lidí ohrožených chudobou v Česku bydlí v nájmu“.
Data: Eurostat EU-SILC (raw/*.json stáhne stahni.py).
Spuštění: python stahni.py && python grafy.py  → ../data/*.json (Vega-Lite), vystup.txt (kontrolní čísla pro text)
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = HERE / "raw"
DATA = HERE.parent / "data"
DATA.mkdir(exist_ok=True)
CRIMSON, BLUE, GREY, INK = "#de1743", "#6267a3", "#d4d4c8", "#101432"
NB = " "
ROK = "2025"
EU = "EU27_2020"
ZEME = {
    "BE": "Belgie", "BG": "Bulharsko", "CZ": "Česko", "DK": "Dánsko", "DE": "Německo", "EE": "Estonsko",
    "IE": "Irsko", "EL": "Řecko", "ES": "Španělsko", "FR": "Francie", "HR": "Chorvatsko", "IT": "Itálie",
    "CY": "Kypr", "LV": "Lotyšsko", "LT": "Litva", "LU": "Lucembursko", "HU": "Maďarsko", "MT": "Malta",
    "NL": "Nizozemsko", "AT": "Rakousko", "PL": "Polsko", "PT": "Portugalsko", "RO": "Rumunsko",
    "SI": "Slovinsko", "SK": "Slovensko", "FI": "Finsko", "SE": "Švédsko",
}
JMENO = {**ZEME, EU: "Průměr EU"}
out = []


def log(*a):
    out.append(" ".join(str(x) for x in a))


def cz(x, d=1):
    return f"{x:,.{d}f}".replace(",", NB).replace(".", ",")


def nacti(t):
    """JSON-stat → slovník {(dim1, dim2, ...): (hodnota, příznak)} přes dimenze s víc než jednou hodnotou."""
    d = json.loads((RAW / f"{t}.json").read_text(encoding="utf-8"))
    ids, size = d["id"], d["size"]
    idx = {k: {v: i for v, i in d["dimension"][k]["category"]["index"].items()} for k in ids}
    rev = {k: {i: v for v, i in idx[k].items()} for k in ids}
    status = d.get("status", {})
    res = {}
    for flat, val in d["value"].items():
        n = int(flat)
        coords = []
        for k, s in zip(reversed(ids), reversed(size)):
            coords.append(rev[k][n % s])
            n //= s
        coords = dict(zip(reversed(ids), coords))
        res[tuple(coords[k] for k in ids if len(idx[k]) > 1)] = (val, status.get(flat, ""))
    return res


def spec(title, subtitle, values, layers, source, step=None, height=None):
    s = {"$schema": "https://vega.github.io/schema/vega-lite/v5.json",
         "title": {"text": title, "subtitle": subtitle},
         "width": "container", "config": {"view": {"stroke": None}},
         "data": {"values": values}, "layer": layers, "_source": source}
    if step:
        s["height"] = {"step": step}
    if height:
        s["height"] = height
    return s


def priznak(p):
    return {"p": " (předběžný údaj)", "b": " (zlom v časové řadě)", "bp": " (zlom v řadě, předběžný)", "e": " (odhad)"}.get(p, "")


# ---------- Data ----------
LI = nacti("ilc_li08")        # klíč (tenure, geo, time)
LV = nacti("ilc_lvho07c")     # klíč (tenure, geo, time)


def li(ten, geo, rok=ROK):
    return LI.get((ten, geo, rok), (None, ""))


def lv(ten, geo, rok=ROK):
    return LV.get((ten, geo, rok), (None, ""))


# ---------- Kontrolní čísla pro text ----------
for g in ("CZ", EU):
    log("chudoba", ROK, g, "celkem", li("TOTAL", g)[0], "vlastníci", li("OWN", g)[0], "nájemníci", li("RENT", g)[0],
        "poměr", round(li("RENT", g)[0] / li("OWN", g)[0], 2))
pomer = sorted(((li("RENT", z)[0] / li("OWN", z)[0], z) for z in ZEME if li("RENT", z)[0] and li("OWN", z)[0]), reverse=True)
log("poměr nájemník/vlastník – pořadí od největšího:", ", ".join(f"{z} {round(p, 2)}" for p, z in pomer))
log("pořadí CZ v poměru:", [z for _, z in pomer].index("CZ") + 1, "z", len(pomer))
najem = sorted(((li("RENT", z)[0], z) for z in ZEME if li("RENT", z)[0] is not None))
log("nájemníci od nejnižší:", ", ".join(f"{z} {v}{li('RENT', z)[1]}" for v, z in najem))
vlast = sorted(((li("OWN", z)[0], z) for z in ZEME if li("OWN", z)[0] is not None))
log("vlastníci od nejnižší:", ", ".join(f"{z} {v}" for v, z in vlast))
log("Řecko vlastníci/nájemníci:", li("OWN", "EL")[0], li("RENT", "EL")[0])

HO = nacti("ilc_lvho02")      # klíč (rskpovth, tenure, geo, time)
for g in ("CZ", EU):
    for t in ("OWN", "RENT", "RENT_MKT", "RENT_FR"):
        log("rozdělení podle bydlení", ROK, g, t, "všichni", HO.get(("TOTAL", t, g, ROK), (None,))[0],
            "ohrožení chudobou", HO.get(("B_60", t, g, ROK), (None,))[0])
# klíče pro motiv coveru (_cover_pipeline/motiv.cjs): podíl nájemníků mezi všemi a mezi ohroženými chudobou, Česko
log(f"najemnici_vsichni = {HO[('TOTAL', 'RENT', 'CZ', ROK)][0]}")
log(f"najemnici_chudi = {HO[('B_60', 'RENT', 'CZ', ROK)][0]}")

for t in ("TOTAL", "OWN_L", "OWN_NL", "RENT_MKT", "RENT_FR"):
    log("zátěž >40 %", ROK, t, "CZ", lv(t, "CZ")[0], "EU", lv(t, EU)[0])
zat = sorted(((lv("RENT_MKT", z)[0], z) for z in ZEME if lv("RENT_MKT", z)[0] is not None), reverse=True)
log("zátěž tržní nájem od nejvyšší:", ", ".join(f"{z} {v}{lv('RENT_MKT', z)[1]}" for v, z in zat))
log("pořadí CZ v zátěži:", [z for _, z in zat].index("CZ") + 1, "z", len(zat))
for g in ("CZ", EU, "ES"):
    log("zátěž tržní nájem řada", g, ", ".join(f"{r}: {lv('RENT_MKT', g, r)[0]}{lv('RENT_MKT', g, r)[1]}" for r in map(str, range(2015, 2026))))

# ---------- Graf 1: chudoba vlastníků a nájemníků podle zemí ----------
v1 = []
for z in list(ZEME) + [EU]:
    o, r = li("OWN", z), li("RENT", z)
    if o[0] is None or r[0] is None:
        continue
    v1.append({"zeme": JMENO[z], "kod": z, "vlastnici": o[0], "najemnici": r[0],
               "t_v": f"{cz(o[0])} %", "t_n": f"{cz(r[0])} %{priznak(r[1])}",
               "zvyraznit": z in ("CZ", EU)})
v1.sort(key=lambda d: -d["najemnici"])
y1 = {"field": "zeme", "type": "nominal", "sort": None,
      "axis": {"title": None, "domain": False, "ticks": False, "labelFontSize": 11, "labelPadding": 6,
               "labelFontWeight": {"condition": {"test": "datum.value == 'Česko' || datum.value == 'Průměr EU'", "value": 700}, "value": 400}}}
x1 = {"type": "quantitative", "scale": {"domain": [0, 40]},
      "axis": {"title": None, "grid": True, "gridColor": GREY, "domain": False, "ticks": False, "values": [0, 10, 20, 30, 40],
               "labelExpr": "datum.value + ' %'", "orient": "top"}}
tt1 = [{"field": "zeme", "title": "Země"}, {"field": "t_v", "title": "Vlastníci"}, {"field": "t_n", "title": "Nájemníci"}]
cz_o, cz_r = li("OWN", "CZ")[0], li("RENT", "CZ")[0]
g1 = spec(
    f"{{Nájemníci|{CRIMSON}}} jsou v Česku ohroženi chudobou {cz(cz_r / cz_o)}krát častěji než {{vlastníci|{BLUE}}}",
    f"Podíl lidí ohrožených příjmovou chudobou v %, EU-SILC {ROK}; vlastníci bytu či domu a nájemníci. "
    "Hranice chudoby je 60 % mediánu příjmu v každé zemi zvlášť",
    v1, [
        {"mark": {"type": "rule", "strokeWidth": 2.5, "color": GREY},
         "encoding": {"y": y1, "x": {**x1, "field": "vlastnici"}, "x2": {"field": "najemnici"}, "tooltip": tt1}},
        {"mark": {"type": "circle", "size": 90, "opacity": 1, "color": BLUE},
         "encoding": {"y": y1, "x": {**x1, "field": "vlastnici"}, "tooltip": tt1}},
        {"mark": {"type": "circle", "size": 90, "opacity": 1, "color": CRIMSON},
         "encoding": {"y": y1, "x": {**x1, "field": "najemnici"}, "tooltip": tt1}},
        {"transform": [{"filter": "datum.zvyraznit"}],
         "mark": {"type": "text", "align": "left", "dx": 9, "fontSize": 11, "fontWeight": 700, "color": CRIMSON},
         "encoding": {"y": y1, "x": {**x1, "field": "najemnici"}, "text": {"field": "najemnici", "format": ".1f"}}},
        {"transform": [{"filter": "datum.zvyraznit"}],
         "mark": {"type": "text", "align": "right", "dx": -9, "fontSize": 11, "fontWeight": 700, "color": BLUE},
         "encoding": {"y": y1, "x": {**x1, "field": "vlastnici"}, "text": {"field": "vlastnici", "format": ".1f"}}},
    ], step=19,
    source="[Eurostat ilc_li08](https://ec.europa.eu/eurostat/databrowser/view/ilc_li08/default/table?lang=en)")

# ---------- Graf 2: zátěž nájemníků v tržním nájmu podle zemí ----------
v2 = []
for z in list(ZEME) + [EU]:
    v, p = lv("RENT_MKT", z)
    if v is None:
        continue
    v2.append({"zeme": JMENO[z], "podil": v, "t": f"{cz(v)} %{priznak(p)}",
               "barva": "cz" if z == "CZ" else ("eu" if z == EU else "x")})
v2.sort(key=lambda d: -d["podil"])
y2 = {"field": "zeme", "type": "nominal", "sort": None,
      "axis": {"title": None, "domain": False, "ticks": False, "labelFontSize": 11, "labelPadding": 6,
               "labelFontWeight": {"condition": {"test": "datum.value == 'Česko' || datum.value == 'Průměr EU'", "value": 700}, "value": 400}}}
x2 = {"field": "podil", "type": "quantitative", "scale": {"domain": [0, 60]},
      "axis": {"title": None, "grid": True, "gridColor": GREY, "domain": False, "ticks": False, "values": [0, 20, 40, 60],
               "labelExpr": "datum.value + ' %'", "orient": "top"}}
col2 = {"field": "barva", "type": "nominal", "legend": None, "scale": {"domain": ["cz", "eu", "x"], "range": [CRIMSON, INK, GREY]}}
cz_z, eu_z = lv("RENT_MKT", "CZ")[0], lv("RENT_MKT", EU)[0]
g2 = spec(
    f"Za bydlení dává přes 40 % příjmu {{{cz(cz_z, 0) if cz_z == int(cz_z) else cz(cz_z)} % lidí|{CRIMSON}}} v tržním nájmu, v {{průměru EU|{INK}}} {cz(eu_z)} %",
    f"Podíl lidí v tržním nájmu, kteří žijí v domácnosti s náklady na bydlení nad 40 % disponibilního příjmu, EU-SILC {ROK}. "
    "V Rumunsku, Maďarsku a Nizozemsku bydlí v tržním nájmu jen malá část lidí, údaje stojí na malém vzorku",
    v2, [
        {"mark": {"type": "bar", "cornerRadiusEnd": 2},
         "encoding": {"y": y2, "x": x2, "color": col2,
                      "tooltip": [{"field": "zeme", "title": "Země"}, {"field": "t", "title": "Nad 40 % příjmu"}]}},
        {"transform": [{"filter": "datum.barva != 'x'"}],
         "mark": {"type": "text", "align": "left", "dx": 4, "fontSize": 11, "fontWeight": 700},
         "encoding": {"y": y2, "x": x2, "color": col2, "text": {"field": "podil", "format": ".1f"}}},
    ], step=19,
    source="[Eurostat ilc_lvho07c](https://ec.europa.eu/eurostat/databrowser/view/ilc_lvho07c/default/table?lang=en)")

# ---------- Graf 3: vývoj zátěže nájemníků 2015–2025 ----------
v3 = []
for g, jm in (("CZ", "Česko"), (EU, "Průměr EU"), ("ES", "Španělsko")):
    for r in range(2015, 2026):
        v, p = lv("RENT_MKT", g, str(r))
        if v is None:
            continue
        v3.append({"rok": r, "kde": jm, "podil": v, "t": f"{cz(v)} %{priznak(p)}"})
x3 = {"field": "rok", "type": "quantitative", "scale": {"domain": [2014.6, 2025.6]},
      "axis": {"title": None, "format": "d", "grid": False, "domain": False, "ticks": False, "values": [2015, 2019, 2022, 2025]}}
y3 = {"field": "podil", "type": "quantitative", "scale": {"domain": [0, 50]},
      "axis": {"title": None, "grid": True, "gridColor": GREY, "domain": False, "ticks": False, "values": [0, 10, 20, 30, 40, 50],
               "labelExpr": "datum.value + ' %'"}}
col3 = {"field": "kde", "type": "nominal", "legend": None,
        "scale": {"domain": ["Česko", "Průměr EU", "Španělsko"], "range": [CRIMSON, INK, BLUE]}}
konce = "datum.rok == 2015 || datum.rok == 2025"
POD = "datum.kde == 'Průměr EU' || (datum.kde == 'Česko' && datum.rok == 2025)"
g3 = spec(
    f"V {{Česku|{CRIMSON}}} zátěž nájemníků po roce 2019 znovu stoupla, v {{průměru EU|{INK}}} a ve {{Španělsku|{BLUE}}} klesá",
    "Podíl lidí v tržním nájmu, kteří za bydlení dávají přes 40 % disponibilního příjmu, v %, EU-SILC 2015–2025. "
    "Ročník šetření zachycuje příjmy z předchozího roku",
    v3, [
        {"mark": {"type": "line", "strokeWidth": 2.5},
         "encoding": {"x": x3, "y": y3, "color": col3,
                      "tooltip": [{"field": "kde", "title": "Kde"}, {"field": "rok", "title": "Rok"}, {"field": "t", "title": "Nad 40 % příjmu"}]}},
        {"mark": {"type": "circle", "size": 55, "opacity": 1}, "transform": [{"filter": konce}],
         "encoding": {"x": x3, "y": y3, "color": col3}},
        # popisky nad čarou, jen unie a poslední bod Česka pod čarou, ať se čísla na konci nepřekrývají
        *[{"mark": {"type": "text", "dy": dy, "fontSize": 11, "fontWeight": 700},
           "transform": [{"filter": konce}, {"filter": f}],
           "encoding": {"x": x3, "y": y3, "color": col3, "text": {"field": "podil", "format": ".1f"}}}
          for dy, f in ((-12, "!(" + POD + ")"), (14, POD))],
    ], height=260,
    source="[Eurostat ilc_lvho07c](https://ec.europa.eu/eurostat/databrowser/view/ilc_lvho07c/default/table?lang=en)")

for nazev, g in (("chudoba-vlastnici-najemnici", g1), ("zatez-trzni-najem-zeme", g2), ("zatez-trzni-najem-vyvoj", g3)):
    (DATA / f"{nazev}.json").write_text(json.dumps(g, ensure_ascii=False, indent=1), encoding="utf-8")
(HERE / "vystup.txt").write_text("# grafy.py\n" + "\n".join(out) + "\n", encoding="utf-8")
print("\n".join(out))
