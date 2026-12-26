"""Dva grafy článku: data přesně podle zdrojů, výstup HTML pro <HtmlEmbed>.

Zdroje (staženo 25. 12. 2026):
- J.L. Partners, Sitting Out the Surf (16. 11. 2026), zpráva PDF, graf
  „2026 House vote of Trump 2024 voters, by group (row %)“, n = 486 Trumpových voličů.
  Popisky menší než ~3 % graf nevypisuje; „jiná strana / bez hlasu“ je proto
  dopočtená do 100 % (stejně jako u 65+ a 30–49).
- Prolific, Oriol Bosch Jover (24. 11. 2026): zůstali doma 24 % (jak lidé uvedli)
  až 34 % (s korekcí na nadsazování účasti), demokraty volilo 4–5 %.
- Lenny Bronner, model z výsledků okrsků v 11 státech: 63 % R, 4 % D, 33 % doma
  nebo třetí strany.

Spuštění: python _data_pipeline/grafy.py (z adresáře článku)
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

R, D, DOMA, JINE = "#a03250", "#4a51ab", "#bcbcb0", "#e8e8dc"

# --- Graf 1: ze 100 Trumpových voličů -------------------------------------
ANALYZY = [
    {"nazev": "J.L. Partners", "pozn": "průzkum ve volební den", "d": (8, 8), "doma": (35, 35)},
    {"nazev": "Prolific", "pozn": "stejní lidé před volbami i po nich", "d": (4, 5), "doma": (24, 34)},
    {"nazev": "Lenny Bronner", "pozn": "model z výsledků okrsků", "d": (4, 4), "doma": (33, 33)},
]

# --- Graf 2: J.L. Partners podle skupin (R, D, doma) -----------------------
SKUPINY = [
    ("Všichni Trumpovi voliči", 52, 8, 35),
    ("18–29 let", 42, 16, 34),
    ("30–49 let", 55, 8, 33),
    ("50–64 let", 56, 5, 29),
    ("65 a více let", 48, 6, 44),
    ("s vysokoškolským diplomem", 72, 9, 12),
    ("bez diplomu", 42, 7, 46),
    ("města", 47, 14, 33),
    ("předměstí", 56, 6, 34),
    ("venkov", 49, 5, 39),
]


def pct(a, b=None):
    return f"{a}\u00a0%" if b is None or a == b else f"{a}–{b}\u00a0%"


CSS = """<style>
.g-tv { font-family: 'IBM Plex Sans', system-ui, sans-serif; color: #101432; margin: 4px 0; }
.g-tv .g-radek { display: grid; grid-template-columns: 190px 1fr; align-items: center; gap: 12px; margin-bottom: 10px; }
.g-tv .g-lab { font-size: 0.86rem; line-height: 1.25; }
.g-tv .g-lab small { display: block; color: #5b5f73; font-size: 0.76rem; }
.g-tv .g-bar { position: relative; display: flex; height: 28px; border-radius: 3px; overflow: hidden; background: #f3f1e9; }
.g-tv .g-bar i { display: flex; align-items: center; justify-content: center; font-style: normal; font-weight: 700; font-size: 0.82rem; white-space: nowrap; overflow: hidden; letter-spacing: -.02em; }
@media (max-width: 560px) { .g-tv .g-bar i { font-size: 0.7rem; } }
.g-tv .g-sk { margin-top: 14px; font-size: 0.76rem; letter-spacing: .04em; text-transform: uppercase; color: #5b5f73; }
.g-tv .g-leg { display: flex; gap: 14px; font-size: 0.8rem; color: #5b5f73; flex-wrap: wrap; margin-top: 8px; }
.g-tv .g-leg b { display: inline-block; width: 11px; height: 11px; border-radius: 2px; margin-right: 5px; vertical-align: -1px; }
.g-tv .g-dvoj { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.g-tv .g-mini { font-size: 0.74rem; color: #5b5f73; margin-bottom: 2px; }
.g-tv .g-trk { position: relative; height: 22px; background: #f3f1e9; border-radius: 3px; width: calc(100% - 66px); }
.g-tv .g-trk span { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 3px; }
.g-tv .g-trk em { position: absolute; top: 0; bottom: 0; display: flex; align-items: center; font-style: normal; font-weight: 700; font-size: 0.82rem; padding-left: 6px; white-space: nowrap; }
@media (max-width: 560px) { .g-tv .g-radek { grid-template-columns: 1fr; gap: 4px; } .g-tv .g-dvoj { grid-template-columns: 1fr; gap: 6px; } }
</style>"""


def graf1():
    MAX = 40  # stupnice 0–40 %, ať je rozdíl čitelný
    rows = []
    for a in ANALYZY:
        def trk(lo, hi, barva):
            w_lo, w_hi = lo / MAX * 100, hi / MAX * 100
            rozsah = ""
            if hi != lo:  # rozpětí: plná část do dolní meze, šrafa do horní
                rozsah = (f'<span style="width:{w_hi:.2f}%;background:repeating-linear-gradient(135deg,{barva} 0 3px,transparent 3px 7px);opacity:.55"></span>')
            return (f'<div class="g-trk">{rozsah}<span style="width:{w_lo:.2f}%;background:{barva}"></span>'
                    f'<em style="left:{w_hi:.2f}%">{pct(lo, hi)}</em></div>')
        rows.append(
            f'<div class="g-radek"><span class="g-lab">{a["nazev"]}<small>{a["pozn"]}</small></span>'
            f'<div class="g-dvoj"><div><div class="g-mini">volili demokraty</div>{trk(*a["d"], D)}</div>'
            f'<div><div class="g-mini">zůstali doma</div>{trk(*a["doma"], DOMA)}</div></div></div>'
        )
    leg = ('<div class="g-leg"><span>Šrafovaně: rozpětí odhadu Prolific (od toho, co lidé uvedli, po korekci na nadsazování účasti)</span>'
           '<span>U Bronnera zahrnuje „doma“ i voliče třetích stran</span></div>')
    return CSS + '<div class="g-tv">' + "".join(rows) + leg + "</div>\n"


def graf2():
    rows = []
    for i, (nazev, r, d, doma) in enumerate(SKUPINY):
        jine = 100 - r - d - doma
        if i in (1, 5, 7):
            rows.append(f'<div class="g-sk">{["", "věk", "", "", "", "vzdělání", "", "bydliště"][i]}</div>')
        seg = "".join(
            f'<i style="width:{v}%;background:{c};color:{t}" title="{n}">{pct(v) if v >= 5 else ""}</i>'
            for v, c, t, n in [(r, R, "#fff", "volili republikány"), (d, D, "#fff", "volili demokraty"),
                               (doma, DOMA, "#101432", "zůstali doma"), (jine, JINE, "#101432", "jiná strana nebo bez hlasu do Sněmovny")]
        )
        tucne = ' style="font-weight:700"' if i == 0 else ""
        rows.append(f'<div class="g-radek"><span class="g-lab"{tucne}>{nazev}</span><div class="g-bar">{seg}</div></div>')
    leg = ('<div class="g-leg">'
           f'<span><b style="background:{R}"></b>volili republikány</span>'
           f'<span><b style="background:{D}"></b>volili demokraty</span>'
           f'<span><b style="background:{DOMA}"></b>zůstali doma</span>'
           f'<span><b style="background:{JINE}"></b>jiná strana nebo bez hlasu do Sněmovny</span></div>')
    return CSS + '<div class="g-tv">' + "".join(rows) + leg + "</div>\n"


if __name__ == "__main__":
    (ROOT / "graf-ze-sta-volicu.html").write_text(graf1(), encoding="utf-8")
    (ROOT / "graf-skupiny.html").write_text(graf2(), encoding="utf-8")
    (ROOT / "_data_pipeline" / "grafy.json").write_text(
        json.dumps({"analyzy": ANALYZY, "skupiny_jlp": SKUPINY}, ensure_ascii=False, indent=1), encoding="utf-8")
    print("ok")
