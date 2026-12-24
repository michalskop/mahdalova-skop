"""Grafy a obrázky scrollytellingu k profilu Nicolase Sarkozyho.

Spuštění z kořene repa:
    python apps/web/app/clanek/_articles/profil-nicolas-sarkozy/_data_pipeline/grafy.py

Výstupy:
- data/volby.json        – druhá kola prezidentských voleb 2007 a 2012 (Vega-Lite)
- images/spisy-1..5.svg  – snímky scrollytellingu „Čtyři spisy jednoho prezidenta“
                          (SVG je binární média → před commitem nahrát na CDN, viz CLAUDE.md)

Zdroje:
- Volby: Conseil constitutionnel, prohlášení výsledků
  2007: rozhodnutí o 2. kole (číslo a odkaz OVĚŘIT; 1. kolo = 2007139PDR)
  2012: https://www.conseil-constitutionnel.fr/decision/2012/2012154PDR.htm (2. kolo)
  Podíly počítáme z počtu hlasů pro kandidáty (platné hlasy).
- Kauzy: data rozhodnutí podle Club des juristes, franceinfo, AFP (odkazy v textu článku).
  STAV k 28. 11. 2026, odvolací verdikt v libyjské kauze 30. 11. 2026 doplnit (KAUZY → Libye).
"""
import json
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA, IMG = ROOT / "data", ROOT / "images"

# ---------------------------------------------------------------- paleta (ThemeProvider.tsx)
NAVY, NAVY8, INK = "#101432", "#2f325c", "#101432"
CRIMSON, DEEPRED8, DEEPRED2 = "#de1743", "#621d30", "#f5c4c9"
ROYAL6, ROYAL1 = "#4a51ab", "#c9d0f5"
YELLOW, NAVY3 = "#ffcf02", "#a6b0d4"
TEAL7, GRID = "#06677d", "#d4d4c8"

# ---------------------------------------------------------------- 1. volby
VOLBY = [  # rok, kandidát, hlasy ve 2. kole
    (2007, "Nicolas Sarkozy", 18_983_138),
    (2007, "Ségolène Royal", 16_790_440),
    (2012, "François Hollande", 18_000_668),
    (2012, "Nicolas Sarkozy", 16_860_685),
]
rows = []
for rok in (2007, 2012):
    celkem = sum(h for r, _, h in VOLBY if r == rok)
    for r, kand, h in VOLBY:
        if r == rok:
            podil = round(100 * h / celkem, 2)
            rows.append({"rok": str(rok), "kandidat": kand, "hlasy": h, "podil": podil,
                         "sarkozy": kand == "Nicolas Sarkozy",
                         "lab": f"{kand.split()[-1]} {str(podil).replace('.', ',')} %"})
            print(rok, kand, h, podil)

volby = {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "title": {"text": "Za pět let ztratil Sarkozy přes dva miliony hlasů",
              "subtitle": "Druhé kolo prezidentských voleb, podíl platných hlasů"},
    "width": 600, "height": 120,
    "data": {"values": rows},
    "encoding": {
        "y": {"field": "rok", "type": "nominal", "axis": {"title": None, "domain": False, "ticks": False, "labelFontSize": 13}},
        "x": {"field": "podil", "type": "quantitative", "stack": "zero", "scale": {"domain": [0, 100]}, "axis": None},
        "color": {"field": "sarkozy", "type": "nominal", "scale": {"domain": [True, False], "range": [CRIMSON, NAVY3]}, "legend": None},
        "order": {"field": "sarkozy", "sort": "descending"},
    },
    "layer": [
        {"mark": {"type": "bar", "height": 34},
         "encoding": {"tooltip": [
             {"field": "kandidat", "title": "Kandidát"},
             {"field": "hlasy", "type": "quantitative", "title": "Hlasy", "format": ",d"},
             {"field": "podil", "type": "quantitative", "title": "Podíl (%)", "format": ".2f"}]}},
        {"mark": {"type": "text", "align": "left", "dx": 8, "color": "#ffffff", "fontWeight": "bold", "fontSize": 13},
         "encoding": {"text": {"field": "lab"}, "x": {"field": "podil", "type": "quantitative", "stack": "zero", "bandPosition": 0}}},
    ],
    "_source": "Conseil constitutionnel, prohlášení výsledků 2007 a 2012",
}
DATA.mkdir(exist_ok=True)
(DATA / "volby.json").write_text(json.dumps(volby, ensure_ascii=False, indent=1), encoding="utf-8")

# ---------------------------------------------------------------- 2. scrollytelling: spisy
OD, DO = date(2004, 1, 1), date(2028, 1, 1)
PREZIDENT = (date(2007, 5, 16), date(2012, 5, 15))
KAUZY = [
    # název, skutky od, skutky do, poslední rozhodnutí/termín, stav, popisek stavu
    ("Libye", date(2005, 10, 1), date(2007, 5, 6), date(2026, 11, 30), "otevřeno", "odvolací verdikt 30. 11. 2026"),
    ("Bygmalion", date(2012, 2, 15), date(2012, 5, 6), date(2025, 11, 26), "pravomocně", "pravomocně 26. 11. 2025"),
    ("Bismuth", date(2014, 1, 1), date(2014, 3, 1), date(2024, 12, 18), "pravomocně", "pravomocně 18. 12. 2024"),
    ("Odvolané svědectví", date(2020, 11, 1), date(2020, 11, 30), date(2027, 11, 3), "soud", "soud listopad 2027"),
]
W, H = 1200, 760
X0, X1 = 70, 1150


def x(d):
    return X0 + (X1 - X0) * (d - OD).days / (DO - OD).days


def frame(zvyrazni):
    """zvyrazni: None (přehled) nebo název kauzy."""
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="IBM Plex Sans, Arial, sans-serif">',
         f'<rect width="{W}" height="{H}" fill="{NAVY}"/>']
    # roky
    for rok in range(2005, 2028, 5):
        xx = x(date(rok, 1, 1))
        s.append(f'<line x1="{xx:.1f}" y1="120" x2="{xx:.1f}" y2="680" stroke="{NAVY8}" stroke-width="1"/>')
        s.append(f'<text x="{xx:.1f}" y="715" fill="{NAVY3}" font-size="22" text-anchor="middle">{rok}</text>')
    # prezidentství
    a, b = x(PREZIDENT[0]), x(PREZIDENT[1])
    s.append(f'<rect x="{a:.1f}" y="70" width="{b - a:.1f}" height="40" rx="6" fill="{ROYAL6}"/>')
    s.append(f'<text x="{a + 12:.1f}" y="98" fill="#ffffff" font-size="22" font-weight="600">prezident</text>')
    s.append(f'<rect x="{a:.1f}" y="120" width="{b - a:.1f}" height="560" fill="{ROYAL6}" opacity="0.12"/>')
    # vězení 21. 10.–10. 11. 2025
    v = x(date(2025, 10, 21))
    s.append(f'<line x1="{v:.1f}" y1="70" x2="{v:.1f}" y2="680" stroke="{YELLOW}" stroke-width="2" stroke-dasharray="6 6"/>')
    s.append(f'<text x="{v - 10:.1f}" y="98" fill="{YELLOW}" font-size="20" text-anchor="end">20 dní ve vězení</text>')
    # kauzy
    for i, (nazev, sk_od, sk_do, posledni, stav, popis) in enumerate(KAUZY):
        y = 170 + i * 128
        on = zvyrazni is None or zvyrazni == nazev
        sk_fill = CRIMSON if on else DEEPRED8
        line_col = DEEPRED2 if on else DEEPRED8
        op = 1 if on else 0.55
        a, b, c = x(sk_od), x(sk_do), x(posledni)
        s.append(f'<g opacity="{op}">')
        s.append(f'<text x="{X0}" y="{y - 14}" fill="#ffffff" font-size="26" font-weight="700">{nazev}</text>')
        # skutky (plný pruh) → řízení (čára) → rozhodnutí (kolečko)
        s.append(f'<rect x="{a:.1f}" y="{y}" width="{max(b - a, 10):.1f}" height="26" rx="5" fill="{sk_fill}"/>')
        s.append(f'<line x1="{max(b, a + 10):.1f}" y1="{y + 13}" x2="{c:.1f}" y2="{y + 13}" stroke="{line_col}" stroke-width="3" stroke-dasharray="{"0" if stav == "pravomocně" else "8 6"}"/>')
        kol = INK if stav != "pravomocně" else "#ffffff"
        s.append(f'<circle cx="{c:.1f}" cy="{y + 13}" r="13" fill="{kol}" stroke="{YELLOW if stav != "pravomocně" else "#ffffff"}" stroke-width="4"/>')
        anchor, dx = ("end", -22) if c > 900 else ("start", 22)
        s.append(f'<text x="{c + dx:.1f}" y="{y + 56}" fill="{DEEPRED2 if on else NAVY3}" font-size="21" text-anchor="{anchor}">{popis}</text>')
        s.append('</g>')
    # legenda
    s.append(f'<rect x="{X0}" y="735" width="26" height="14" rx="3" fill="{CRIMSON}"/><text x="{X0 + 34}" y="748" fill="{NAVY3}" font-size="18">skutky</text>')
    s.append(f'<line x1="{X0 + 120}" y1="742" x2="{X0 + 170}" y2="742" stroke="{DEEPRED2}" stroke-width="3"/><text x="{X0 + 178}" y="748" fill="{NAVY3}" font-size="18">vyšetřování a soudy</text>')
    s.append(f'<circle cx="{X0 + 400}" cy="742" r="8" fill="#ffffff"/><text x="{X0 + 416}" y="748" fill="{NAVY3}" font-size="18">pravomocně</text>')
    s.append(f'<circle cx="{X0 + 560}" cy="742" r="8" fill="{INK}" stroke="{YELLOW}" stroke-width="3"/><text x="{X0 + 576}" y="748" fill="{NAVY3}" font-size="18">dosud otevřené</text>')
    s.append("</svg>")
    return "\n".join(s)


IMG.mkdir(exist_ok=True)
for n, z in enumerate([None, "Bismuth", "Bygmalion", "Libye", "Odvolané svědectví"], start=1):
    (IMG / f"spisy-{n}.svg").write_text(frame(z), encoding="utf-8")
print("zapsáno: data/volby.json, images/spisy-1..5.svg")

# ---------------------------------------------------------------- 3. scrollytelling: Kaddáfí 2005–2011
# Události (data podle rozsudku z 25. 9. 2025 a dobových zpráv AFP; odkazy v textu článku).
KADDAFI = [
    (date(2005, 10, 1), "Guéant v Tripolisu", "říjen 2005"),
    (date(2005, 12, 21), "Hortefeux a Senussí", "prosinec 2005"),
    (date(2006, 1, 15), "převody na účty Takieddineho", "2006"),
    (date(2007, 5, 6), "Sarkozy zvolen", "6. 5. 2007"),
    (date(2007, 7, 24), "propuštění bulharských sester", "24. 7. 2007"),
    (date(2007, 12, 10), "Kaddáfího stan v Paříži", "10. 12. 2007"),
    (date(2011, 3, 19), "francouzské nálety", "19. 3. 2011"),
]
KOD, KDO = date(2005, 6, 1), date(2011, 12, 31)
K0, K1 = 90, 1110


def kx(d):
    return K0 + (K1 - K0) * (d - KOD).days / (KDO - KOD).days


def kframe(n):
    """n = kolik událostí je už rozsvícených (poslední je zvýrazněná)."""
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="IBM Plex Sans, Arial, sans-serif">',
         f'<rect width="{W}" height="{H}" fill="{NAVY}"/>']
    for rok in range(2006, 2012):
        xx = kx(date(rok, 1, 1))
        s.append(f'<text x="{xx:.1f}" y="700" fill="{NAVY3}" font-size="28" text-anchor="middle">{rok}</text>')
    s.append(f'<line x1="{K0}" y1="650" x2="{K1}" y2="650" stroke="{NAVY8}" stroke-width="3"/>')
    a, b = x(PREZIDENT[0]), x(PREZIDENT[1])
    a, b = kx(PREZIDENT[0]), kx(min(PREZIDENT[1], KDO))
    s.append(f'<rect x="{a:.1f}" y="635" width="{b - a:.1f}" height="30" rx="5" fill="{ROYAL6}" opacity="0.6"/>')
    s.append(f'<text x="{a + 10:.1f}" y="657" fill="#ffffff" font-size="18">prezident</text>')
    for i, (d, popis, kdy) in enumerate(KADDAFI):
        xx = kx(d)
        y = 70 + i * 78
        aktivni = i < n
        posledni = i == n - 1
        col = CRIMSON if posledni else (DEEPRED2 if aktivni else DEEPRED8)
        op = 1 if aktivni else 0.35
        s.append(f'<g opacity="{op}">')
        s.append(f'<line x1="{xx:.1f}" y1="{y + 20}" x2="{xx:.1f}" y2="635" stroke="{col}" stroke-width="2"/>')
        s.append(f'<circle cx="{xx:.1f}" cy="650" r="{12 if posledni else 8}" fill="{col}"/>')
        anchor = "end" if xx > 800 else "start"
        dx = -10 if anchor == "end" else 10
        s.append(f'<text x="{xx + dx:.1f}" y="{y}" fill="{"#ffffff" if aktivni else NAVY3}" font-size="{38 if posledni else 30}" font-weight="{700 if posledni else 400}" text-anchor="{anchor}">{popis}</text>')
        s.append(f'<text x="{xx + dx:.1f}" y="{y + 32}" fill="{YELLOW if posledni else NAVY3}" font-size="26" text-anchor="{anchor}">{kdy}</text>')
        s.append('</g>')
    s.append("</svg>")
    return "\n".join(s)


for n in range(1, len(KADDAFI) + 1):
    (IMG / f"kaddafi-{n}.svg").write_text(kframe(n), encoding="utf-8")
print("zapsáno: images/kaddafi-1..%d.svg" % len(KADDAFI))
