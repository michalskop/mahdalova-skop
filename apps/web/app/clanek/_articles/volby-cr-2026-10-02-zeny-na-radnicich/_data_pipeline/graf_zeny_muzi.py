"""Graf „ženy proti mužům“ s přepínáním (HTML+CSS, bez JS): data/zeny_muzi.json -> ../zeny-muzi.html
Podíly obcí a měst: Fórum 50 % podle ČSÚ, starostky MV/Úřad vlády; kraje a „ze 100 kandidujících“: zeny_a_muzi.py.
Spuštění: python -X utf8 graf_zeny_muzi.py"""
import json
from pathlib import Path
A = Path(__file__).resolve().parent.parent
D = json.loads((A / 'data' / 'zeny_muzi.json').read_text(encoding='utf-8'))
N = '\u00a0'

def radek(r):
    z = int(r['zeny'] + 0.5)  # ne round(): 18,5 by zaokrouhlil na 18
    m = 100 - z
    pozn = f'<small>{r["pozn"]}</small>' if r.get('pozn') else ''
    return (f'<div class="zm-r"><div class="zm-l">{r["nazev"]}{pozn}</div><div class="zm-b" role="img" aria-label="{r["nazev"]}: ženy {z} %, muži {m} %">'
            f'<span class="zm-w" style="width:{r["zeny"]}%">{z}{N}%</span><span class="zm-m">{m}{N}%</span></div></div>')

def panel(p):
    out = f'<p class="zm-s">{p["popis"]}</p>'
    for i, g in enumerate(p['skupiny']):
        out += f'<h4>{g["nazev"]}</h4>' + ('<div class="zm-p">polovina</div>' if i == 0 else '') + ''.join(map(radek, g['radky']))
        out += f'<p class="zm-n">Zvoleno bylo <b class="zm-tm">{g["muzi_ze_100"]}{N}ze{N}100 kandidujících mužů</b>, ale jen <b class="zm-tw">{g["zeny_ze_100"]}{N}ze{N}100 žen</b>.</p>'
    return out

CSS = """.zm{font-family:var(--font-roboto-condensed),Arial,sans-serif;color:#1a1a1a;font-size:18px;line-height:1.3;position:relative}
.zm input{position:absolute;opacity:0;pointer-events:none}
.zm-t{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.zm-t label{cursor:pointer;padding:7px 16px;border-radius:99px;background:#e4e5ef;color:#272a59;font-weight:700;font-size:17px}
#zm-a:checked~.zm-t label[for=zm-a],#zm-b:checked~.zm-t label[for=zm-b]{background:#272a59;color:#fff}
#zm-a:focus-visible~.zm-t label[for=zm-a],#zm-b:focus-visible~.zm-t label[for=zm-b]{outline:3px solid #f76800;outline-offset:2px}
.zm-x{display:none}#zm-a:checked~.zm-xa,#zm-b:checked~.zm-xb{display:block}
.zm-k{display:flex;gap:20px;font-weight:700}.zm-k i{display:inline-block;width:15px;height:15px;margin-right:7px;vertical-align:-2px}
.zm p{margin:0;font:inherit}.zm .zm-s{margin:10px 0 0;color:#333}
.zm h4{margin:20px 0 6px;font:700 20px/1.2 var(--font-roboto-condensed),Arial,sans-serif;color:#1a1a1a}
.zm-r{display:grid;grid-template-columns:205px minmax(0,1fr);align-items:center;margin:7px 0}
.zm-l small{display:block;font-size:16px;color:#4a4d6e}
.zm-b{position:relative;display:flex;height:38px}.zm-b span{display:flex;align-items:center;font-weight:700;font-size:19px}
.zm-w{background:#f76800;color:#101432;padding-left:9px;box-sizing:border-box;border-right:2px solid #f8f6f0}
.zm-m{background:#06677d;color:#fff;flex:1;justify-content:flex-end;padding-right:11px}
.zm-b:after{content:'';position:absolute;left:50%;top:0;bottom:0;border-left:2px dashed #fff}
.zm-p{margin-left:205px;text-align:center;font-size:16px;color:#4a4d6e;line-height:1}
.zm .zm-n{margin:9px 0 0 205px}.zm-tm{color:#06677d}.zm-tw{color:#b34700}
@media(max-width:600px){.zm-r{display:block;margin:11px 0}.zm-l{margin-bottom:4px}.zm-l small{display:inline;margin-left:6px}.zm-p{margin:0 0 -30px calc(50% + 5px);text-align:left;line-height:23px}.zm-w{padding-left:5px}.zm-b span{font-size:17px;white-space:nowrap}.zm .zm-n{margin-left:0}}"""
html = (f'<style>{CSS}</style><div class="zm"><input type="radio" name="zm" id="zm-a" checked><input type="radio" name="zm" id="zm-b">'
        f'<div class="zm-t"><label for="zm-a">{D["panely"][0]["tlacitko"]}</label><label for="zm-b">{D["panely"][1]["tlacitko"]}</label></div>'
        '<div class="zm-k"><span><i style="background:#f76800"></i>ženy</span><span><i style="background:#06677d"></i>muži</span></div>'
        f'<div class="zm-x zm-xa">{panel(D["panely"][0])}</div><div class="zm-x zm-xb">{panel(D["panely"][1])}</div></div>\n')
(A / 'zeny-muzi.html').write_text(html, encoding='utf-8', newline='\n')
print('hotovo', len(html))
