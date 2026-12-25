"""Grafy pro clanek 02-dluhy (kapitola 6): pocet exekuci, vek, kolik zustane ze mzdy, priklad PAQ s davkou.

Spusteni: python -I skript_exekuce-grafy.py "<archiv>/Zdrojova data/Regiony" "<repo>/apps/web/public/specialy/dpbp/charts"

Vstupy:
  Regiony/ekcr_exekuce-povinni_stav-2026-10-01.csv  SHA-256 b12dfacbea3de2ecabcc7e30a37641845b800e7f907e23ebb1a16708133ef6d2
  Pravidla srazek 2026 (exekuce.justice.cz, NV 548/2025 Sb.): nezabavitelna castka 14 101,50 Kc pro cloveka bez
  vyzivovanych osob, zbytek do 31 521 Kc se deli na tretiny, nad 31 521 Kc se srazi cely. Zaokrouhleni tretin
  na cele koruny zanedbavame.
  Priklad s davkou: PAQ Research, Reforma davek miri do finise (11. 3. 2025), archiv
  Ekonomicka-nerovnost_2026-12-07/A_dluhy-davky-chudoba/paq_reforma-davek-mire-do-finise_2025-03-11.html:
  +10 000 Kc cisteho, insolvencni srazka 6 670 Kc, davka klesne o 4 500 Kc, celkovy prijem klesne az o 1 200 Kc.
Vystup: G06_02_POCET_EXEKUCI.json, G06_02_VEK.json, G06_02_SCHODY.json, G06_02_DAVKA.json
"""
import csv, json, os, sys
from collections import Counter, defaultdict
sys.stdout.reconfigure(encoding='utf-8')
SRC, OUT = sys.argv[1], sys.argv[2]
P = list(csv.DictReader(open(os.path.join(SRC, 'ekcr_exekuce-povinni_stav-2026-10-01.csv'), encoding='utf-8-sig')))
N = len(P)
SCHEMA = "https://vega.github.io/schema/vega-lite/v5.json"
RED, PINK, GREY, INK = "#de1743", "#e9788e", "#d4d4c8", "#1a1a1a"
EKCR = "[Exekutorská komora ČR, otevřená data](https://statistiky.ekcr.info/otevrena-data), stav k 1. 10. 2026; výpočet DataTimes"

def tis(x):
    return f"{round(x / 1000):,}".replace(",", " ") + " tisíc"

def save(name, spec):
    with open(os.path.join(OUT, name + '.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(spec, f, ensure_ascii=False, indent=1)
    print('zapsano', name)

# 1) pocet exekuci
def bex(e):
    return '1' if e == 1 else '2–3' if e <= 3 else '4–9' if e <= 9 else '10–19' if e <= 19 else '20 a víc'
order = ['1', '2–3', '4–9', '10–19', '20 a víc']
b = Counter(bex(int(r['exekuci'])) for r in P)
vals = [{"skupina": k, "osob": b[k], "label": f"{tis(b[k])} ({round(b[k] / N * 100)} %)",
         "pas": "4 a víc exekucí" if order.index(k) >= 2 else "1 až 3 exekuce", "poradi": i} for i, k in enumerate(order)]
four = sum(b[k] for k in order[2:])
print('4+ podil', round(four / N * 100, 1))
save('G06_02_POCET_EXEKUCI', {
 "_source": EKCR, "$schema": SCHEMA,
 "description": "Lidé v exekuci podle počtu exekucí",
 "width": 450, "height": 210,
 "title": {"text": "Víc než polovina lidí v exekuci jich má čtyři a víc",
           "subtitle": f"Lidé v exekuci podle počtu exekucí, celkem {tis(N)}. Od čtyř exekucí se z výplaty sráží víc"},
 "data": {"values": vals},
 "layer": [
  {"mark": {"type": "bar", "cornerRadiusEnd": 3, "height": 30},
   "encoding": {
    "x": {"field": "osob", "type": "quantitative", "title": None, "axis": {"grid": False, "domain": False, "ticks": False, "labels": False}, "scale": {"domain": [0, 260000]}},
    "y": {"field": "skupina", "type": "nominal", "title": "Počet exekucí", "sort": order, "axis": {"domain": False, "ticks": False, "labelPadding": 8}},
    "color": {"field": "pas", "type": "nominal", "title": None, "scale": {"domain": ["1 až 3 exekuce", "4 a víc exekucí"], "range": [GREY, RED]}, "legend": {"orient": "bottom"}},
    "tooltip": [{"field": "skupina", "title": "Počet exekucí"}, {"field": "label", "title": "Lidí"}]}},
  {"mark": {"type": "text", "align": "left", "baseline": "middle", "dx": 6, "fontSize": 12},
   "encoding": {"x": {"field": "osob", "type": "quantitative"}, "y": {"field": "skupina", "type": "nominal", "sort": order},
                "text": {"field": "label"}, "color": {"value": INK}}}],
 "config": {"view": {"stroke": "transparent"}}})

# 2) vek
def bage(s):
    if s in ('neuvedeno',): return None
    lo = int(s.split('-')[0].split(' ')[0])
    if lo < 20: return None
    if lo >= 80: return '80+'
    return s.replace('-', '–')
age = defaultdict(lambda: [0, 0])
skip = 0
for r in P:
    k = bage(r['vekovy_interval'])
    if k is None: skip += 1; continue
    age[k][int(r['exekuci']) >= 4] += 1
print('vek mimo graf (pod 20 let, neuvedeno):', skip)
keys = sorted(age, key=lambda s: int(s.split('–')[0].replace('+', '')))
vals = []
for i, k in enumerate(keys):
    tot = sum(age[k])
    vals += [{"vek": k, "poradi": i, "pas": "1 až 3 exekuce", "osob": age[k][0], "podil4": round(age[k][1] / tot * 100)},
             {"vek": k, "poradi": i, "pas": "4 a víc exekucí", "osob": age[k][1], "podil4": round(age[k][1] / tot * 100)}]
save('G06_02_VEK', {
 "_source": EKCR + ". Bez lidí mladších 20 let a bez uvedeného věku (" + f"{skip:,}".replace(",", " ") + " osob)",
 "$schema": SCHEMA, "description": "Lidé v exekuci podle věku a počtu exekucí",
 "width": 460, "height": 260,
 "title": {"text": "Nejvíc dlužníků je v nejlepších letech, kdy by mohli nejvíc vydělat",
           "subtitle": "Lidé v exekuci podle věku; u lidí mezi 25 a 55 lety má víc než polovina čtyři a víc exekucí"},
 "data": {"values": vals},
 "mark": {"type": "bar", "cornerRadiusEnd": 2},
 "encoding": {
  "x": {"field": "vek", "type": "ordinal", "title": "Věk", "sort": {"field": "poradi"}, "axis": {"labelAngle": 0, "domain": False, "ticks": False}},
  "y": {"field": "osob", "type": "quantitative", "stack": True, "title": "Lidí v exekuci", "axis": {"format": ",.0f", "domain": False, "ticks": False}},
  "color": {"field": "pas", "type": "nominal", "title": None, "scale": {"domain": ["4 a víc exekucí", "1 až 3 exekuce"], "range": [RED, GREY]}, "legend": {"orient": "bottom"}},
  "order": {"field": "pas", "sort": "descending"},
  "tooltip": [{"field": "vek", "title": "Věk"}, {"field": "pas", "title": "Skupina"}, {"field": "osob", "title": "Lidí", "format": ","}, {"field": "podil4", "title": "Podíl se 4+ exekucemi (%)"}]},
 "config": {"view": {"stroke": "transparent"}, "locale": {"number": {"decimal": ",", "thousands": " ", "grouping": [3], "currency": ["", " Kč"]}}}})

# 3) kolik zustane z cisté mzdy
NEZ, HR = 14101.5, 31521
def kept(w, share):
    rem = w - NEZ
    if rem <= 0: return w
    return NEZ + share * min(rem, HR)
vals = []
for w in range(12000, 60001, 1000):
    for lab, share in [("Bez exekuce", 1), ("Běžná exekuce", 2 / 3), ("4 a víc exekucí nebo oddlužení", 1 / 3)]:
        v = w if share == 1 else kept(w, share)
        vals.append({"mzda": w, "situace": lab, "zustane": round(v)})
for w in (22000, 32000):
    print(w, [round(kept(w, s)) for s in (2 / 3, 1 / 3)])
save('G06_02_SCHODY', {
 "_source": "Výpočet DataTimes podle pravidel pro srážky ze mzdy 2026 ([Ministerstvo spravedlnosti](https://exekuce.justice.cz/vypocet-srazek-ze-mzdy/), nařízení vlády č. 548/2025 Sb.), člověk bez vyživovaných osob. Nezapočítává ztrátu dávek.",
 "$schema": SCHEMA, "description": "Kolik člověku zůstane z čisté mzdy s exekucí a bez ní",
 "width": 460, "height": 280,
 "title": {"text": "Z čisté výplaty 32 tisíc mu zůstane 26 tisíc, nebo jen 20",
           "subtitle": "Kolik člověku bez vyživovaných osob zůstane z čisté měsíční mzdy, pravidla 2026; nad 45 600 Kč se sráží všechno"},
 "data": {"values": vals},
 "mark": {"type": "line", "strokeWidth": 3, "interpolate": "linear"},
 "encoding": {
  "x": {"field": "mzda", "type": "quantitative", "title": "Čistá měsíční mzda (Kč)", "scale": {"domain": [12000, 60000]}, "axis": {"format": ",.0f", "grid": False, "tickCount": 6}},
  "y": {"field": "zustane", "type": "quantitative", "title": "Zůstane mu (Kč)", "scale": {"domain": [0, 60000]}, "axis": {"format": ",.0f", "tickCount": 6}},
  "color": {"field": "situace", "type": "nominal", "title": None, "scale": {"domain": ["Bez exekuce", "Běžná exekuce", "4 a víc exekucí nebo oddlužení"], "range": [GREY, PINK, RED]}, "legend": {"orient": "bottom", "symbolType": "stroke", "symbolStrokeWidth": 3, "symbolSize": 300, "labelLimit": 320}},
  "tooltip": [{"field": "situace", "title": "Situace"}, {"field": "mzda", "title": "Čistá mzda", "format": ","}, {"field": "zustane", "title": "Zůstane", "format": ","}]},
 "config": {"view": {"stroke": "transparent"}, "locale": {"number": {"decimal": ",", "thousands": " ", "grouping": [3], "currency": ["", " Kč"]}}}})

# 4) priklad PAQ: pridana mzda, srazka, davka
steps = [("Přidaná čistá mzda", 10000), ("Insolvenční srážka", -6670), ("Nižší dávka", -4500)]
vals, run = [], 0
for i, (lab, v) in enumerate(steps):
    vals.append({"krok": lab, "poradi": i, "od": run, "do": run + v, "label": f"{'+' if v > 0 else '−'}{abs(v):,} Kč".replace(",", " "), "typ": "plus" if v > 0 else "minus"})
    run += v
vals.append({"krok": "Výsledek", "poradi": 3, "od": 0, "do": run, "label": "asi −1 200 Kč", "typ": "vysledek"})
save('G06_02_DAVKA', {
 "_source": "[PAQ Research, Reforma dávek míří do finiše](https://www.paqresearch.cz/post/reforma-davek-mire-do-finise-ukazujeme-dva-klicove-problemy-ktere-mohou-poslanci-jeste-opravit/), 11. 3. 2025: výpočet pro jednotlivce v oddlužení podle tehdejšího návrhu superdávky. Schválená superdávka insolvenční srážku při výpočtu dávky také nezohledňuje",
 "$schema": SCHEMA, "description": "Jak se člověku v oddlužení změní příjem, když mu přidají 10 000 Kč",
 "width": 460, "height": 260,
 "title": {"text": "Přidali mu 10 tisíc. Nakonec má o víc než tisícovku méně",
           "subtitle": "Jednotlivec v oddlužení s dávkou: co se stane, když si vydělá o 10 000 Kč čistého víc (výpočet PAQ Research)"},
 "data": {"values": vals},
 "layer": [
  {"mark": {"type": "rule", "color": "#999"}, "encoding": {"y": {"datum": 0}}},
  {"mark": {"type": "bar", "size": 64, "cornerRadius": 2},
   "encoding": {
    "x": {"field": "krok", "type": "nominal", "title": None, "sort": {"field": "poradi"}, "axis": {"labelAngle": 0, "domain": False, "ticks": False, "labelLimit": 140}},
    "y": {"field": "od", "type": "quantitative", "title": "Kč měsíčně", "scale": {"domain": [-2000, 11000]}, "axis": {"format": ",.0f", "tickCount": 6}},
    "y2": {"field": "do"},
    "color": {"field": "typ", "type": "nominal", "legend": None, "scale": {"domain": ["plus", "minus", "vysledek"], "range": [GREY, PINK, RED]}},
    "tooltip": [{"field": "krok", "title": "Krok"}, {"field": "label", "title": "Změna"}]}},
  {"mark": {"type": "text", "dy": -8, "fontSize": 12, "fontWeight": "bold", "baseline": "bottom"},
   "transform": [{"calculate": "max(datum.od, datum.do)", "as": "top"}],
   "encoding": {"x": {"field": "krok", "type": "nominal", "sort": {"field": "poradi"}}, "y": {"field": "top", "type": "quantitative"}, "text": {"field": "label"}, "color": {"value": INK}}}],
 "config": {"view": {"stroke": "transparent"}, "locale": {"number": {"decimal": ",", "thousands": " ", "grouping": [3], "currency": ["", " Kč"]}}}})
