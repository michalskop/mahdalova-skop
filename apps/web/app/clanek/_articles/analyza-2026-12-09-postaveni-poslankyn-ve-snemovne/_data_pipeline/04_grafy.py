"""Krok 4: grafy (Vega-Lite pro <VegaChart dataFile="data/…" />). Čísla bere jen z vysledky.json (03_analyza.py).
Na konec vystup.txt připíše kontrolní výpis hodnot v grafech.
"""
import json, sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "data"
ZENY, MUZI, MUTED, INK = "#f76800", "#06677d", "#d4d4c8", "#101432"  # ženy brandOrange.6, muži brandTeal.7
V = json.loads((HERE / "vysledky.json").read_text(encoding="utf-8"))
NB = "\u00a0"  # pevná mezera
log = []
SRC = ("Stenozáznamy schůzí Poslanecké sněmovny 2017–2026 a otevřená data "
       "[psp.cz](https://www.psp.cz/sqw/hp.sqw?k=1300), výpočet DataTimes.cz")


def cz(x, d=2):
    return f"{x:.{d}f}".replace(".", ",")


def spec(title, subtitle, values, layers, **kw):
    s = {"$schema": "https://vega.github.io/schema/vega-lite/v5.json",
         "title": {"text": title, "subtitle": subtitle}, "width": "container",
         "config": {"view": {"stroke": None}}, "data": {"values": values}, "layer": layers, "_source": SRC}
    s.update(kw)
    return s


def save(name, s):
    (DATA / name).write_text(json.dumps(s, ensure_ascii=False, indent=2), encoding="utf-8")


# ---------------------------------------------------------------- Graf 1: jak sál reaguje (všechna období)
POPIS = [("hluk", "Hluk v sále"), ("zasah", "Předsedající žádá o klid"), ("ruseni", "Rušení celkem"),
         ("potlesk", "Potlesk"), ("vykrik", "Výkřiky a poznámky z lavic"), ("smich", "Smích v sále")]
v1 = []
for k, lab in POPIS:
    x = V["std"][f"klub_delka|vse|{k}"]
    v1.append(dict(kat=lab, pomer=x["pomer"], lo=x["lo"], hi=x["hi"],
                   t=f"{cz(x['pomer'])}×", ci=f"{cz(x['lo'])}–{cz(x['hi'])}",
                   vyznam="častěji než u poslanců" if x["lo"] > 1 else "méně často než u poslanců" if x["hi"] < 1 else "rozdíl není průkazný"))
    log.append(f"G1 {lab}: {x['pomer']} [{x['lo']}–{x['hi']}]")
y = {"field": "kat", "type": "nominal", "sort": None, "axis": {"title": None, "domain": False, "ticks": False, "labelFontSize": 12, "labelLimit": 220}}
xs = {"type": "quantitative", "scale": {"type": "log", "domain": [0.3, 3.5]},
      "axis": {"title": "poměr k poslancům (1 = stejně často, logaritmická osa)", "grid": False, "domain": False, "ticks": False,
               "values": [0.33, 0.5, 1, 2, 3], "labelExpr": "replace(format(datum.value, '.2~f'), '.', ',') + '×'"}}
tt = [{"field": "kat", "title": "Reakce"}, {"field": "t", "title": "Poslankyně oproti poslancům"},
      {"field": "ci", "title": "95% interval"}, {"field": "vyznam", "title": "Závěr"}]
barva = {"field": "vyznam", "type": "nominal", "legend": None,
         "scale": {"domain": ["častěji než u poslanců", "rozdíl není průkazný", "méně často než u poslanců"], "range": [ZENY, "#8a8a80", MUZI]}}
g1 = spec(f"Při projevech poslankyň je hluk v sále {{téměř o polovinu častěji|{ZENY}}} než u poslanců",
          "Sněmovna 2017–2026: kolikrát častěji stenografka zapsala reakci sálu do projevu poslankyně než do srovnatelného "
          "projevu poslance (stejné období, klub a délka projevu). Čára = 95% interval, šedě rozdíl není průkazný. Projevy od 100 slov",
          v1, [
              {"mark": {"type": "rule", "color": INK, "strokeDash": [3, 3]}, "encoding": {"x": {"datum": 1, **{k: v for k, v in xs.items() if k != 'type'}, "type": "quantitative"}}},
              {"mark": {"type": "rule", "strokeWidth": 2}, "encoding": {"y": y, "x": {"field": "lo", **xs}, "x2": {"field": "hi"}, "color": barva, "tooltip": tt}},
              {"mark": {"type": "circle", "size": 140, "opacity": 1}, "encoding": {"y": y, "x": {"field": "pomer", **xs}, "color": barva, "tooltip": tt}},
              {"mark": {"type": "text", "dy": -13, "fontSize": 12, "fontWeight": 700, "color": INK},
               "encoding": {"y": y, "x": {"field": "pomer", **xs}, "text": {"field": "t"}, "tooltip": tt}},
          ], height={"step": 46})
save("reakce-salu.json", g1)

# ---------------------------------------------------------------- Graf 2: hluk a zásahy podle období
OBD = [("2017ps", "2017–2021"), ("2021ps", "2021–2025"), ("2025ps", "od 2025")]
v2 = []
for k, kl in (("hluk", "Hluk v sále"), ("zasah", "Předsedající žádá o klid")):
    for o, lab in OBD:
        x = V["std"][f"klub_delka|{o}|{k}"]
        v2.append(dict(obd=lab, kat=kl, pomer=x["pomer"], lo=x["lo"], hi=x["hi"], t=f"{cz(x['pomer'])}×",
                       ci=f"{cz(x['lo'])}–{cz(x['hi'])}", pruk="průkazně častěji" if x["lo"] > 1 else "rozdíl není průkazný"))
        log.append(f"G2 {lab} {kl}: {x['pomer']} [{x['lo']}–{x['hi']}]")
tt2 = [{"field": "obd", "title": "Volební období"}, {"field": "kat", "title": "Reakce"}, {"field": "t", "title": "Poslankyně oproti poslancům"},
       {"field": "ci", "title": "95% interval"}, {"field": "pruk", "title": "Závěr"}]
b2 = {"field": "pruk", "type": "nominal", "legend": None, "scale": {"domain": ["průkazně častěji", "rozdíl není průkazný"], "range": [ZENY, "#8a8a80"]}}
for x in v2: x["rad"] = f"{x['kat']}, {x['obd']}"
y2 = {"field": "rad", "type": "nominal", "sort": None, "axis": {"title": None, "domain": False, "ticks": False, "labelFontSize": 12, "labelLimit": 260}}
g2 = spec("Hluk v sále a výzvy ke klidu podle volebních období",
          "Poslankyně oproti poslancům ve stejném klubu a s podobně dlouhým projevem (1 = stejně často). Čára = 95% interval, šedě rozdíl není průkazný",
          v2, [
              {"mark": {"type": "rule", "color": INK, "strokeDash": [3, 3]}, "encoding": {"x": {"datum": 1, **{k: v for k, v in xs.items() if k != 'type'}, "type": "quantitative"}}},
              {"mark": {"type": "rule", "strokeWidth": 2}, "encoding": {"y": y2, "x": {"field": "lo", **xs}, "x2": {"field": "hi"}, "color": b2, "tooltip": tt2}},
              {"mark": {"type": "circle", "size": 130, "opacity": 1}, "encoding": {"y": y2, "x": {"field": "pomer", **xs}, "color": b2, "tooltip": tt2}},
              {"mark": {"type": "text", "dy": -12, "fontSize": 12, "fontWeight": 700, "color": INK},
               "encoding": {"y": y2, "x": {"field": "pomer", **xs}, "text": {"field": "t"}, "tooltip": tt2}},
          ], height={"step": 44})
save("hluk-podle-obdobi.json", g2)

# ---------------------------------------------------------------- Graf 3: mandáty vs. slova podle klubu (od 2025)
NAZVY = {"ANO2011": "ANO", "MS": "Motoristé", "TOP09": "TOP 09"}
v3 = []
for k, x in sorted(V["kluby_2025"].items(), key=lambda kv: -kv[1]["mandaty_pct"]):
    n = NAZVY.get(k, k)
    for co, val in (("podíl žen na mandátech", x["mandaty_pct"]), ("podíl poslankyň na slovech u pultu", x["slova_pct"])):
        v3.append(dict(klub=n, co=co, pct=val, t=f"{cz(val, 0)}{NB}%", detail=f"{x['zen']} žen z {x['poslancu']}"))
    log.append(f"G3 {n}: mandáty {x['mandaty_pct']} %, slova {x['slova_pct']} % ({x['zen']} z {x['poslancu']})")
m = V["mluvi"]["2025ps"]
v3.append(dict(klub="Celá Sněmovna", co="podíl žen na mandátech", pct=m["mandaty_pct"], t=f"{cz(m['mandaty_pct'], 0)}{NB}%", detail="průměr za jednací dny"))
v3.append(dict(klub="Celá Sněmovna", co="podíl poslankyň na slovech u pultu", pct=m["slova_pct"], t=f"{cz(m['slova_pct'], 0)}{NB}%", detail="průměr za jednací dny"))
log.append(f"G3 celá Sněmovna: mandáty {m['mandaty_pct']} %, slova {m['slova_pct']} %")
for kl in {r["klub"] for r in v3}:
    dv = [r for r in v3 if r["klub"] == kl]
    lo = min(dv, key=lambda r: r["pct"])
    for r in dv: r["kraj"] = "min" if r is lo else "max"
y3 = {"field": "klub", "type": "nominal", "sort": None, "axis": {"title": None, "domain": False, "ticks": False, "labelFontSize": 12, "labelFontWeight": 600}}
x3 = {"field": "pct", "type": "quantitative", "scale": {"domain": [0, 100]},
      "axis": {"title": None, "grid": False, "domain": False, "ticks": False, "values": [0, 25, 50, 75, 100], "labelExpr": "datum.value + ' %'"}}
c3 = {"field": "co", "type": "nominal", "scale": {"domain": ["podíl žen na mandátech", "podíl poslankyň na slovech u pultu"], "range": [MUTED, ZENY]},
      "legend": {"title": None, "orient": "top", "direction": "horizontal", "labelFontSize": 12, "labelLimit": 320, "symbolType": "circle"}}
tt3 = [{"field": "klub", "title": "Klub"}, {"field": "co", "title": "Ukazatel"}, {"field": "t", "title": "Hodnota"}, {"field": "detail", "title": "Mandáty"}]
g3 = spec(f"V šesti z osmi klubů mluví poslankyně {{méně, než kolik mají křesel|{ZENY}}}",
          "Klub podle stavu k 1. 6. 2026; slova = co řekli poslanci a poslankyně u pultu jako poslanci (ne jako ministři "
          "ani předsedající), listopad 2025 – 4. 12. 2026",
          v3, [
              {"mark": {"type": "rule", "color": MUTED, "strokeWidth": 2}, "encoding": {"y": y3, "x": {"aggregate": "min", "field": "pct", "type": "quantitative"}, "x2": {"aggregate": "max", "field": "pct"}}},
              {"mark": {"type": "circle", "size": 150, "opacity": 1}, "encoding": {"y": y3, "x": x3, "color": c3, "tooltip": tt3}},
              # obě hodnoty vždy nad puntíkem (Kateřina 10. 12. 2026); menší zarovnaná doprava, větší doleva, ať se nepřekrývají
          ] + [
              {"transform": [{"filter": f"datum.kraj == '{kraj}' && datum.co == '{co}'"}],
               "mark": {"type": "text", "dy": -13, "dx": dx, "align": al, "fontSize": 11, "fontWeight": 700, "color": barva_t},
               "encoding": {"y": y3, "x": x3, "text": {"field": "t"}, "tooltip": tt3}}
              for kraj, dx, al in (("min", 6, "right"), ("max", -6, "left"))
              for co, barva_t in (("podíl žen na mandátech", "#6b6b63"), ("podíl poslankyň na slovech u pultu", ZENY))
          ], height={"step": 44})
save("mandaty-a-slova.json", g3)

# ---------------------------------------------------------------- Graf 4: hluk po letech
RK = V["roky"]
lab_r = lambda y: "2017/18" if y == "2018" else ("2026*" if y == "2026" else y)
v4 = []
for y, x in RK.items():
    v4.append(dict(rok=lab_r(y), pomer=x["hluk_pomer"], lo=x["lo"], hi=x["hi"], t=f"{cz(x['hluk_pomer'])}×", ci=f"{cz(x['lo'])}–{cz(x['hi'])}",
                   pruk="průkazně častěji" if x["lo"] > 1 else "rozdíl není průkazný",
                   zeny=f"{cz(x['hluk_z_pct'], 1)} %", muzi=f"{cz(x['hluk_m_pct'], 1)} %"))
    log.append(f"G4 {y}: {x['hluk_pomer']} [{x['lo']}–{x['hi']}] ženy {x['hluk_z_pct']} % muži {x['hluk_m_pct']} %")
xr = {"field": "rok", "type": "ordinal", "sort": None, "axis": {"title": None, "labelAngle": 0, "domain": False, "ticks": False, "labelFontSize": 12}}
yr = {"type": "quantitative", "scale": {"type": "log", "domain": [0.4, 6]},
      "axis": {"title": "poměr k poslancům (1 = stejně často)", "grid": False, "domain": False, "ticks": False,
               "values": [0.5, 1, 2, 4], "labelExpr": "replace(format(datum.value, '.2~f'), '.', ',') + '×'"}}
tt4 = [{"field": "rok", "title": "Rok"}, {"field": "t", "title": "Poslankyně oproti poslancům"}, {"field": "ci", "title": "95% interval"},
       {"field": "zeny", "title": "Projevy poslankyň s hlukem"}, {"field": "muzi", "title": "Projevy poslanců s hlukem"}, {"field": "pruk", "title": "Závěr"}]
g4 = spec(f"Hluk při projevech poslankyň byl nejčastější {{v letech 2020 a 2021|{ZENY}}}",
          "Kolikrát častěji stenografka zapsala hluk v sále do projevu poslankyně než do srovnatelného projevu poslance (1 = stejně často). "
          "Poměr je počítaný na projev, nezávisí na počtu poslankyň. Čára = 95% interval, šedě rozdíl není průkazný. "
          "2017/18 = listopad 2017 až prosinec 2018, *2026 do 4. 12.",
          v4, [
              {"mark": {"type": "rule", "color": INK, "strokeDash": [3, 3]}, "encoding": {"y": {"datum": 1, **{k: v for k, v in yr.items() if k != 'type'}, "type": "quantitative"}}},
              {"mark": {"type": "rule", "strokeWidth": 2}, "encoding": {"x": xr, "y": {"field": "lo", **yr}, "y2": {"field": "hi"}, "color": b2, "tooltip": tt4}},
              {"mark": {"type": "circle", "size": 130, "opacity": 1}, "encoding": {"x": xr, "y": {"field": "pomer", **yr}, "color": b2, "tooltip": tt4}},
              {"mark": {"type": "text", "dx": 22, "fontSize": 11, "fontWeight": 700, "color": INK},
               "encoding": {"x": xr, "y": {"field": "pomer", **yr}, "text": {"field": "t"}, "tooltip": tt4}},
          ], height=300)
save("hluk-po-letech.json", g4)

# ---------------------------------------------------------------- Graf 5: podíl na křeslech vs. na slovech po letech
v5 = []
for y, x in RK.items():
    for co, val in (("podíl žen na křeslech", x["mandaty_pct"]), ("podíl poslankyň na slovech u pultu", x["slova_pct"])):
        v5.append(dict(rok=lab_r(y), co=co, pct=val, t=f"{cz(val, 0)}{NB}%", pomer=f"{cz(x['slova_na_mandat'])}"))
    log.append(f"G5 {y}: křesla {x['mandaty_pct']} % slova {x['slova_pct']} % poměr {x['slova_na_mandat']}")
c5 = {"field": "co", "type": "nominal", "scale": {"domain": ["podíl žen na křeslech", "podíl poslankyň na slovech u pultu"], "range": ["#8a8a80", ZENY]},
      "legend": {"title": None, "orient": "top", "direction": "horizontal", "labelFontSize": 12, "labelLimit": 320, "symbolType": "circle"}}
y5 = {"field": "pct", "type": "quantitative", "scale": {"domain": [0, 40]},
      "axis": {"title": None, "grid": False, "domain": False, "ticks": False, "values": [0, 10, 20, 30, 40], "labelExpr": "datum.value + ' %'"}}
tt5 = [{"field": "rok", "title": "Rok"}, {"field": "co", "title": "Ukazatel"}, {"field": "t", "title": "Hodnota"},
       {"field": "pomer", "title": "Slova na křeslo (1 = úměrně)"}]
g5 = spec(f"Poslankyně mluví u pultu {{méně, než jaké mají zastoupení|{ZENY}}} ve{NB}Sněmovně",
          "Podíl žen na mandátech (průměr za jednací dny roku) a na slovech, která poslanci a poslankyně řekli u pultu jako poslanci "
          "(ne jako ministři ani předsedající). 2017/18 = listopad 2017 až prosinec 2018, *2026 do 4. 12.",
          v5, [
              {"mark": {"type": "line", "strokeWidth": 3, "point": {"size": 70, "filled": True}}, "encoding": {"x": xr, "y": y5, "color": c5, "tooltip": tt5}},
              {"transform": [{"filter": "datum.co == 'podíl poslankyň na slovech u pultu'"}],
               "mark": {"type": "text", "dy": 16, "fontSize": 11, "fontWeight": 700, "color": ZENY}, "encoding": {"x": xr, "y": y5, "text": {"field": "t"}, "tooltip": tt5}},
              {"transform": [{"filter": "datum.co == 'podíl žen na křeslech'"}],
               "mark": {"type": "text", "dy": -12, "fontSize": 11, "fontWeight": 700, "color": "#6b6b63"}, "encoding": {"x": xr, "y": y5, "text": {"field": "t"}, "tooltip": tt5}},
          ], height=280)
save("kresla-a-slova-po-letech.json", g5)

with open(HERE / "vystup.txt", "a", encoding="utf-8") as f:
    f.write("\n--- kontrola grafů ---\n" + "\n".join(log) + "\n")
print("\n".join(log))
