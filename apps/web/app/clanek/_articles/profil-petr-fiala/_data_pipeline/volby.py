# Přepočet výsledků SPOLU × ANO ve volbách do Sněmovny 2021 a 2025 z oficiálních dat ČSÚ.
# Zdroj (veřejný, opakovatelný bez archivu):
#   2021: https://volby.gov.cz/pls/ps2021/vysledky
#   2025: https://volby.gov.cz/appdata/ps2025/odata/vysledky.xml  (popis: https://volby.gov.cz/opendata/ps2025/ps2025_opendata.htm)
# Lokální kopie: statisticka-data/cesko/volby/ps2021/20211009/vysledky.xml, .../ps2025/20251005/vysledky.xml
# Postup: hlasy a mandáty se sečtou přes všech 14 krajů (zahraniční hlasy jsou podle zákona v kraji Praha),
# podíl = hlasy strany / platné hlasy ČR. Rozdíl v procentních bodech.
#   python volby.py
import os, sys, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
NS = {'v': 'http://www.volby.cz/ps/'}
URL = {2021: 'https://volby.gov.cz/pls/ps2021/vysledky',
       2025: 'https://volby.gov.cz/appdata/ps2025/odata/vysledky.xml'}
LOKAL = {2021: 'ps2021/20211009/vysledky.xml', 2025: 'ps2025/20251005/vysledky.xml'}

def archiv():
    if os.environ.get('CSU_DATA'): return Path(os.environ['CSU_DATA'])
    for p in Path(__file__).resolve().parents:
        for c in (p / 'statisticka-data' / 'cesko', p / 'csu-data'):
            if c.exists(): return c
    return None

def nacti(rok):
    a = archiv()
    if a and (a / 'volby' / LOKAL[rok]).exists():
        return ET.parse(a / 'volby' / LOKAL[rok]).getroot()
    data = urllib.request.urlopen(urllib.request.Request(URL[rok], headers={'User-Agent': 'Mozilla/5.0'})).read()
    return ET.fromstring(data)

def cislo(n): return f'{n:,}'.replace(',', ' ')

for rok in (2021, 2025):
    root = nacti(rok)
    # 1) vlastní součet přes kraje
    platne, hlasy, mand, nazvy = 0, {}, {}, {}
    for kraj in root.findall('v:KRAJ', NS):
        platne += int(kraj.find('v:UCAST', NS).get('PLATNE_HLASY'))
        for s in kraj.findall('v:STRANA', NS):
            k = s.get('KSTRANA'); nazvy[k] = s.get('NAZ_STR')
            h = s.find('v:HODNOTY_STRANA', NS)
            hlasy[k] = hlasy.get(k, 0) + int(h.get('HLASY'))
            mand[k] = mand.get(k, 0) + int(h.get('MANDATY', 0) or 0)
    # 2) oficiální celostátní blok <CR> (ČSÚ uvádí procenta oříznutá na dvě desetinná místa)
    cr = root.find('v:CR', NS)
    assert int(cr.find('v:UCAST', NS).get('PLATNE_HLASY')) == platne
    oficialni = {s.get('KSTRANA'): s.find('v:HODNOTY_STRANA', NS) for s in cr.findall('v:STRANA', NS)}
    def najdi(text): return next(k for k, n in nazvy.items() if text in n)
    spolu, ano = najdi('SPOLU'), najdi('ANO 2011')
    print(f'{rok}: platné hlasy {cislo(platne)}')
    for k in (spolu, ano):
        o = oficialni[k]
        assert int(o.get('HLASY')) == hlasy[k] and int(o.get('MANDATY')) == mand[k]
        print(f'  {nazvy[k]}: {cislo(hlasy[k])} hlasů, ČSÚ {o.get("PROC_HLASU")} % (přesně {100*hlasy[k]/platne:.3f} %), {mand[k]} mandátů')
    of = float(oficialni[spolu].get('PROC_HLASU')) - float(oficialni[ano].get('PROC_HLASU'))
    pr = 100 * (hlasy[spolu] - hlasy[ano]) / platne
    print(f'  rozdíl SPOLU − ANO: {of:+.2f} p. b. z čísel ČSÚ, {pr:+.3f} p. b. přesně; {cislo(hlasy[spolu]-hlasy[ano])} hlasů')
