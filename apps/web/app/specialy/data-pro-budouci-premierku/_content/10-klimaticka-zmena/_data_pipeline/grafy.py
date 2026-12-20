# -*- coding: utf-8 -*-
"""Vygeneruje grafy kapitoly 10 ze zdrojových souborů.

Použití:  python -I grafy.py "<Zdrojová data/Revize-kap10_2026-12-19>"
Zapisuje JSON (Vega-Lite) do apps/web/public/specialy/dpbp/charts/.
Úmrtí z horka 2022–2024 jsou opsána z tiskové zprávy MU (studie v Nature Medicine):
https://www.muni.cz/pro-media/tiskove-zpravy/v-ceske-republice-byl-rok-2024-z-hlediska-poctu-umrti-souvisejicich-s-horkem-nejhorsi-za-posledni-tri-roky
"""
import csv, json, os, sys
import openpyxl

sys.stdout.reconfigure(encoding="utf-8")
src = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
out = os.path.abspath(os.path.join(here, "../../../../../../public/specialy/dpbp/charts"))


def chmi(name, element):
    with open(os.path.join(src, name), encoding="latin-1") as f:
        text = f.read().splitlines()
    # roční soubory ČHMÚ používají u teplot čárku, u srážek středník
    rows = list(csv.reader(text, delimiter=";" if ";" in text[0] else ","))
    return {int(r[0]): float(r[2]) for r in rows[1:] if r and r[1] == element}


BASE = {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "autosize": {"type": "fit-x", "contains": "padding"},
}
CFG = {"view": {"stroke": "transparent"}, "axis": {"domain": False, "ticks": False, "gridColor": "#e8e8dc"}}


def write(name, source, title, subtitle, body, height):
    spec = {"_source": source, **BASE, "height": height,
            "title": {"text": title, "subtitle": subtitle, "anchor": "start"}, **body, "config": CFG}
    with open(os.path.join(out, name + ".json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(spec, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("zapsáno", name)


CHMI_SRC = "[ČHMÚ, územní průměry za ČR](https://opendata.chmi.cz/meteorology/products/regional_averages/)"
EDGAR_SRC = "[EDGAR 2026, Společné výzkumné středisko EK](https://edgar.jrc.ec.europa.eu/report_2026)"

# 1) klimatické pruhy
t = chmi("chmi_Annual_areal_temperature_mean.csv", "T")
norm = sum(t[y] for y in range(1961, 1991)) / 30
vals = [{"rok": y, "odchylka": round(t[y] - norm, 2), "teplota": t[y]} for y in range(1961, 2026)]
last_below = max(v["rok"] for v in vals if v["odchylka"] < 0)
assert last_below == 2010
write("CHART_STRIPES_CZ", CHMI_SRC + ", vlastní výpočet odchylek",
      "Pod dlouhodobým průměrem byl v Česku naposledy rok 2010",
      f"Odchylka roční teploty od průměru let 1961–1990 ({norm:.1f} °C), 1961–2025".replace(".", ",", 1),
      {"data": {"values": vals}, "mark": {"type": "rect"},
       "encoding": {
           "x": {"field": "rok", "type": "ordinal", "title": None,
                 "axis": {"values": [1961, 1970, 1980, 1990, 2000, 2010, 2025], "labelAngle": 0}},
           "color": {"field": "odchylka", "type": "quantitative",
                     "scale": {"domain": [-1.5, 0, 3], "range": ["#272a59", "#f7f7f2", "#de1743"]},
                     "legend": {"title": "°C", "orient": "top", "direction": "horizontal"}},
           "tooltip": [{"field": "rok", "title": "Rok"},
                       {"field": "teplota", "title": "Průměrná teplota (°C)"},
                       {"field": "odchylka", "title": "Odchylka (°C)", "format": "+.1f"}]}}, 200)

# 2) srážky
p = chmi("chmi_Annual_areal_pecipitation.csv", "SRA")
m1 = sum(p[y] for y in range(1961, 1991)) / 30
m2 = sum(p[y] for y in range(1991, 2021)) / 30
write("CHART_SUCHO_GAP", CHMI_SRC,
      "Srážky se dlouhodobě skoro nemění, rok od roku ale hodně kolísají",
      f"Roční úhrn srážek v Česku v mm; čárkovaně průměr 1961–1990 ({m1:.0f} mm), v letech 1991–2020 to bylo {m2:.0f} mm",
      {"layer": [
          {"data": {"values": [{"rok": y, "mm": p[y]} for y in range(1961, 2026)]},
           "mark": {"type": "bar", "color": "#6267a3"},
           "encoding": {"x": {"field": "rok", "type": "ordinal", "title": None,
                              "axis": {"values": [1961, 1970, 1980, 1990, 2000, 2010, 2025], "labelAngle": 0}},
                        "y": {"field": "mm", "type": "quantitative", "title": "mm za rok"},
                        "tooltip": [{"field": "rok", "title": "Rok"}, {"field": "mm", "title": "Srážky (mm)"}]}},
          {"data": {"values": [{"m": round(m1)}]},
           "mark": {"type": "rule", "strokeDash": [6, 4], "color": "#de1743", "strokeWidth": 2},
           "encoding": {"y": {"field": "m", "type": "quantitative"}}}]}, 260)

# 3) a 4) emise na obyvatele
wb = openpyxl.load_workbook(os.path.join(src, "EDGAR_2026_GHG_booklet_2026.xlsx"), read_only=True, data_only=True)
rows = list(wb["GHG_per_capita_by_country"].iter_rows(values_only=True))
D = {r[0]: dict(zip(rows[0][2:], r[2:])) for r in rows[1:] if r[0]}
names = [("CHN", "Čína"), ("CZE", "Česko"), ("EU27", "EU"), ("GLOBAL TOTAL", "Svět"),
         ("FRA", "Francie"), ("SWE", "Švédsko"), ("IND", "Indie")]
bars = [{"zeme": n, "t": round(D[c][2025], 1)} for c, n in names]
colors = {"field": "zeme", "type": "nominal", "legend": None,
          "scale": {"domain": [n for _, n in names],
                    "range": ["#272a59", "#de1743", "#6267a3", "#bcbcb0", "#bcbcb0", "#bcbcb0", "#bcbcb0"]}}
y_enc = {"field": "zeme", "type": "nominal", "title": None, "sort": [b["zeme"] for b in sorted(bars, key=lambda b: -b["t"])]}
write("CHART_EMISSIONS_PER_CAPITA", EDGAR_SRC,
      "Průměrný Číňan vypouští víc než průměrný Čech",
      "Emise skleníkových plynů na obyvatele v roce 2025, tuny CO₂ekv (bez lesů a využití půdy)",
      {"data": {"values": bars},
       "encoding": {"y": y_enc, "x": {"field": "t", "type": "quantitative", "title": None, "axis": None}},
       "layer": [{"mark": {"type": "bar"}, "encoding": {"color": colors,
                  "tooltip": [{"field": "zeme", "title": "Země"}, {"field": "t", "title": "t CO₂ekv na obyvatele"}]}},
                 {"mark": {"type": "text", "align": "left", "dx": 4},
                  "encoding": {"text": {"field": "t", "type": "quantitative", "format": ".1f"}}}]}, 220)

lines = [{"rok": y, "zeme": n, "t": round(D[c][y], 2)}
         for c, n in [("CZE", "Česko"), ("CHN", "Čína")] for y in range(1990, 2026)]
assert min(y for y in range(1990, 2026) if D["CHN"][y] > D["CZE"][y]) == 2023
write("CHART_MERITKO_CINA", EDGAR_SRC,
      "Od roku 2023 je Čína v emisích na hlavu nad Českem",
      "Emise skleníkových plynů na obyvatele, tuny CO₂ekv, 1990–2025",
      {"data": {"values": lines}, "mark": {"type": "line", "strokeWidth": 3},
       "encoding": {"x": {"field": "rok", "type": "quantitative", "title": None, "scale": {"domain": [1990, 2025]},
                          "axis": {"format": "d"}},
                    "y": {"field": "t", "type": "quantitative", "title": "t CO₂ekv na obyvatele"},
                    "color": {"field": "zeme", "type": "nominal", "title": None,
                              "scale": {"domain": ["Česko", "Čína"], "range": ["#de1743", "#272a59"]},
                              "legend": {"orient": "top"}},
                    "tooltip": [{"field": "zeme", "title": "Země"}, {"field": "rok", "title": "Rok"},
                                {"field": "t", "title": "t CO₂ekv"}]}}, 240)

# 5) úmrtí spojená s horkem
heat = [{"rok": "2022", "umrti": 373}, {"rok": "2023", "umrti": 388}, {"rok": "2024", "umrti": 544}]
write("CHART_EKONOMIKA_ADAPTACE",
      "[Masarykova univerzita o studii v Nature Medicine](https://www.muni.cz/pro-media/tiskove-zpravy/v-ceske-republice-byl-rok-2024-z-hlediska-poctu-umrti-souvisejicich-s-horkem-nejhorsi-za-posledni-tri-roky)",
      "Léto 2024 mělo v Česku podle odhadu nejvíc úmrtí z horka za tři roky",
      "Modelový odhad počtu úmrtí spojených s horkem v létě",
      {"data": {"values": heat},
       "encoding": {"x": {"field": "rok", "type": "ordinal", "title": None, "axis": {"labelAngle": 0}},
                    "y": {"field": "umrti", "type": "quantitative", "title": None, "axis": None}},
       "layer": [{"mark": {"type": "bar", "color": "#de1743"},
                  "encoding": {"tooltip": [{"field": "rok", "title": "Rok"}, {"field": "umrti", "title": "Odhad úmrtí"}]}},
                 {"mark": {"type": "text", "dy": -8}, "encoding": {"text": {"field": "umrti"}}}]}, 220)
