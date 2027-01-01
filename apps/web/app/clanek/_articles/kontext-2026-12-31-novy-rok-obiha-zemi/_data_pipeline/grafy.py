"""Vega grafy z data/lide.json a z měst GeoNames. python grafy.py <složka s cities15000.txt>"""
import json, sys, pathlib, csv
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from lide import posun
D = pathlib.Path(__file__).parent.parent / 'data'; L = json.load(open(D.parent/'lide.json'))
S = "https://vega.github.io/schema/vega-lite/v5.json"; V = {"view": {"stroke": None}}
cz = lambda x, d=0: f"{x:.{d}f}".replace('.', ',')
def hod(h): h %= 24; return f"{int(h)}.{round(h % 1 * 60):02d}"
b = [dict(h=11, p=0, cas="11.00", t="několik tisíc lidí")] + [dict(h=25-r['posun'], p=r['podil'], cas=hod(25-r['posun']), t=cz(r['podil'], 0 if 10 < r['podil'] < 99.5 else 1)+' %', kolik=cz(r['lidi']/1e6, 0 if r['lidi'] > 1e7 else 1)+' milionu' if r['lidi'] <= 1e7 else cz(r['lidi']/1e6)+' milionů') for r in L]
b[0]['kolik'] = 'několik tisíc'
P = {r['posun']: r['podil'] for r in L}
kotvy = [(17, P[8], 'Čína'), (19.5, P[5.5], 'Indie'), (24, P[1], 'Česko'), (30, P[-5], 'New York')]
k = [dict(h=h, p=p, l=f"{m} {cz(p)} %") for h, p, m in kotvy]
json.dump({"$schema": S, "title": {"text": "Polovina lidstva vstupuje do roku 2027 {před osmou večer|#f76800} našeho času", "subtitle": "Podíl lidí, kteří už mají nový rok, podle středoevropského času, v %"},
 "width": "container", "height": 330, "config": V, "_source": "IANA 2026f, Světová banka 2025, GeoNames, vlastní výpočet",
 "encoding": {"x": {"field": "h", "type": "quantitative", "scale": {"domain": [11, 36], "nice": False}, "axis": {"title": None, "grid": False, "domain": False, "ticks": False, "values": [12, 18, 24, 30, 36], "labelExpr": "datum.value == 12 ? '12.00' : datum.value == 18 ? '18.00' : datum.value == 24 ? 'půlnoc' : datum.value == 30 ? '6.00' : '12.00'"}},
  "y": {"field": "p", "type": "quantitative", "scale": {"domain": [0, 108]}, "axis": None}},
 "layer": [
  {"data": {"values": b}, "mark": {"type": "area", "interpolate": "step-after", "color": "#ffcf02", "opacity": 1, "line": {"color": "#f76800", "strokeWidth": 2}}},
  {"data": {"values": b}, "mark": {"type": "point", "size": 260, "opacity": 0, "filled": True}, "encoding": {"tooltip": [{"field": "cas", "title": "Čas v Česku"}, {"field": "kolik", "title": "Nový rok právě začal pro"}, {"field": "t", "title": "Celkem už slaví"}]}},
  {"data": {"values": k}, "mark": {"type": "point", "filled": True, "size": 70, "color": "#101432", "opacity": 1}},
  {"data": {"values": k}, "mark": {"type": "text", "align": "right", "dx": -9, "dy": -9, "fontSize": 14, "fontWeight": "bold", "color": "#333333"}, "encoding": {"text": {"field": "l"}}}]},
 open(D/'podil.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
csv.field_size_limit(10**9); M = {}
for m in csv.reader(open(pathlib.Path(sys.argv[1])/'cities15000.txt', encoding='utf8'), delimiter='\t', quoting=csv.QUOTE_NONE):
    M[(m[1], m[8])] = max(M.get((m[1], m[8]), (0,)), (int(m[14]), float(m[5]), m[17]))
W = [('Kashgar','CN','Kašgar'),('Ürümqi','CN','Urumči'),('Santiago','CL','Santiago'),('Vigo','ES','Vigo'),('Reykjavík','IS','Reykjavík'),('Madrid','ES','Madrid'),('Paris','FR','Paříž'),('Beijing','CN','Peking'),('Prague','CZ','Praha'),('Warsaw','PL','Varšava'),('Recife','BR','Recife')]
v = []
for a, c, n in W:
    _, lon, tz = M[(a, c)]; d = round(60*(posun(tz)-lon/15)); h = (24*60 + d) % 1440
    v.append(dict(m=n, d=d, t=('+' if d > 0 else '−')+f"{abs(d)}", s='dřív' if d > 0 else 'později', co=f"{abs(d)} {'minuty' if abs(d) in (2,3,4) else 'minut'} {'před astronomickou půlnocí' if d > 0 else 'po astronomické půlnoci'}"))
print(v)
o = [x['m'] for x in v]
json.dump({"$schema": S, "title": {"text": "V Kašgaru bouchne šampaňské {skoro tři hodiny před|#f76800} astronomickou půlnocí", "subtitle": "O kolik minut přijde úřední půlnoc dřív (+) nebo později (−) než astronomická, 31. prosince 2026"},
 "width": "container", "height": {"step": 32}, "config": V, "_source": "IANA 2026f, GeoNames, vlastní výpočet", "data": {"values": v},
 "encoding": {"y": {"field": "m", "type": "nominal", "sort": o, "axis": {"title": None, "domain": False, "ticks": False, "labelLimit": 180, "labelPadding": 8, "labelFontSize": 14}}, "x": {"field": "d", "type": "quantitative", "scale": {"domain": [-95, 225]}, "axis": None}, "tooltip": [{"field": "m", "title": "Město"}, {"field": "co", "title": "Úřední půlnoc"}]},
 "layer": [{"mark": {"type": "bar", "height": 20}, "encoding": {"color": {"field": "s", "type": "nominal", "scale": {"domain": ["dřív", "později"], "range": ["#f76800", "#06677d"]}, "legend": None}}},
  {"transform": [{"filter": "datum.d > 0"}], "mark": {"type": "text", "align": "left", "dx": 6, "fontSize": 14, "fontWeight": "bold", "color": "#333333"}, "encoding": {"text": {"field": "t"}}},
  {"transform": [{"filter": "datum.d <= 0"}], "mark": {"type": "text", "align": "right", "dx": -6, "fontSize": 14, "fontWeight": "bold", "color": "#333333"}, "encoding": {"text": {"field": "t"}}}]},
 open(D/'slunce.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
