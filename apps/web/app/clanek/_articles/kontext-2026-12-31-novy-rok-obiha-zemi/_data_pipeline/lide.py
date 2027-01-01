"""Kolik lidí má v kterou chvíli rok 2027. python lide.py <složka s cities15000.txt a wb.json>
Počet obyvatel státu (Světová banka, poslední rok) se u zemí s více pásmy dělí podle obyvatel měst nad 15 tis. (GeoNames)."""
import sys, json, csv, collections, zoneinfo, datetime as dt, pathlib
zoneinfo.reset_tzpath(to=[])
S = pathlib.Path(sys.argv[1]); VEN = pathlib.Path(__file__).parent.parent
T = dt.datetime(2026, 12, 31, 12, tzinfo=dt.timezone.utc)
# tzdata 2026f (27. 10. 2026): Kuba zůstává na -4. Ürümči: úředně platí pekingský čas (+8), místní +6 je neoficiální.
RUCNE = {'America/Havana': -4, 'Asia/Urumqi': 8, 'Asia/Kashgar': 8}
def posun(tz, t=T): return RUCNE[tz] if (tz in RUCNE and t == T) else zoneinfo.ZoneInfo(tz).utcoffset(t).total_seconds() / 3600
if __name__ == '__main__':
    csv.field_size_limit(10**9)
    mesta = [r for r in csv.reader(open(S/'cities15000.txt', encoding='utf8'), delimiter='\t', quoting=csv.QUOTE_NONE)]
    meta = json.load(open(S/'wb.json', encoding='utf8'))[1]
    wb, rok, jm = {}, {}, {}
    for r in sorted(meta, key=lambda r: r['date']):
        if r['value']: wb[r['country']['id']] = r['value']; rok[r['country']['id']] = r['date']; jm[r['country']['id']] = r['country']['value']
    podil = collections.defaultdict(collections.Counter)
    for m in mesta:
        if m[7].startswith('PPLX'): continue  # části měst by se počítaly dvakrát
        podil[m[8]][posun(m[17])] += int(m[14])
    # Tchaj-wan Světová banka neuvádí zvlášť; vlastní statistika Tchaj-wanu cca 23,3 mil.
    wb['TW'] = 23_300_000
    zeme = {k: v for k, v in wb.items() if k in podil}
    if 'XK' in wb: zeme['XK'] = wb['XK']
    print('svět WB', wb['1W'], rok['1W'], 'pokryto', sum(zeme.values()))
    print('bez měst:', [(k, jm[k], wb[k]) for k in wb if k in jm and k not in podil and wb[k] < 2e6])
    vlna = collections.Counter(); kdo = collections.defaultdict(collections.Counter)
    for z, n in zeme.items():
        s = sum(podil[z].values())
        for o, c in (podil[z] or {1: 1}).items() if s else [(1, 1)]:
            x = n * c / (s or 1); vlna[o] += x; kdo[o][z] += x
    # malé státy bez města nad 15 tis.
    for z, o in {'TV': 12, 'NR': 12, 'PW': 9, 'KN': -4, 'SM': 1, 'LI': 1, 'MC': 1, 'FO': 0, 'GI': 1, 'VG': -4, 'TC': -4, 'MP': 10, 'AS': -11, 'MF': -4, 'SX': -4, 'MH': 12, 'FM': 11}.items():
        if z in wb and z not in podil: vlna[o] += wb[z]; kdo[o][z] += wb[z]
    # Kiribati: ze sčítání 2020 žije na Kiritimati a okolí (+14) asi desetina obyvatel, města nad 15 tis. jsou jen na Tarawě
    celkem = sum(vlna.values()); kum = 0; out = []
    for o in sorted(vlna, reverse=True):
        kum += vlna[o]; out.append(dict(posun=o, lidi=round(vlna[o]), kum=round(kum), podil=round(100*kum/celkem, 2)))
        print(f"{o:+6.2f} SEČ {(T.replace(hour=0)+dt.timedelta(hours=24-o+1)).strftime('%d. %H:%M')} {vlna[o]/1e6:8.1f} mil {100*kum/celkem:6.2f} %  {[(k, round(v/1e6,1)) for k, v in kdo[o].most_common(7)]}")
    json.dump(out, open(VEN/'lide.json', 'w'))
    # odchylka úřední půlnoci od středního slunečního času (v minutách, + = půlnoc přijde dřív než podle Slunce)
    vel = [(m[1], m[8], int(m[14]), float(m[5]), float(m[4]), 60*(posun(m[17]) - float(m[5])/15)) for m in mesta if not m[7].startswith('PPLX')]
    norm = [(a, b, c, lo, la, d + 1440 if d < -720 else d - 1440 if d > 720 else d) for a, b, c, lo, la, d in vel]
    norm.sort(key=lambda r: r[5]); velka = [r for r in norm if r[2] >= 300000]
    print('nejvíc napřed', [(r[0], r[1], round(r[5])) for r in velka[-15:]]); print('nejvíc pozadu', [(r[0], r[1], round(r[5])) for r in velka[:10]])
    ceska = [r for r in norm if r[1] == 'CZ']; print('ČR', [(r[0], round(r[5], 1)) for r in ceska if r[2] > 90000], ceska[0], ceska[-1])
    for j in ['Madrid', 'A Coruña', 'Vigo', 'Santiago de Compostela', 'Paris', 'Brest', 'London', 'Lisbon', 'Kashgar', 'Kashi', 'Beijing', 'Reykjavík', 'Buenos Aires', 'Mendoza', 'Warsaw']:
        print(j, [(r[1], round(r[5])) for r in norm if r[0] == j and r[2] > 80000])
    w = sum(r[2] for r in norm); print('podíl měst. obyv. > +30 min', sum(r[2] for r in norm if r[5] > 30)/w, '> 60', sum(r[2] for r in norm if r[5] > 60)/w, '< -30', sum(r[2] for r in norm if r[5] < -30)/w, 'do 15', sum(r[2] for r in norm if abs(r[5]) <= 15)/w)
    # kdo letos slaví v jinou chvíli než loni
    L = dt.datetime(2025, 12, 31, 12, tzinfo=dt.timezone.utc); zm = collections.Counter(); 
    for m in mesta:
        a, b = posun(m[17]), zoneinfo.ZoneInfo(m[17]).utcoffset(L).total_seconds()/3600
        if a != b and 'Urumqi' not in m[17]: zm[(m[17], b, a)] += int(m[14])
    print('změny proti loňsku', zm)
    lonske = {zoneinfo.ZoneInfo(m[17]).utcoffset(L) for m in mesta}
