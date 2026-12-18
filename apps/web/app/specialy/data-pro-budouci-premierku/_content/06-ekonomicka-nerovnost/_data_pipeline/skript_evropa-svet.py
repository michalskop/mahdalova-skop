"""Cisla pro clanky 05-francie-majetkova-dan, 06-nemecko-minimalni-mzda a svet-usa-vs-skandinavie (kapitola 6).

Spusteni: python -I skript_evropa-svet.py "<Zdrojova data>/Ekonomicka-nerovnost_2026-12-07/C_Evropa-a-svet"

Vstupy (slozka C_Evropa-a-svet; SHA-256 viz _radky-ZDROJE_C.md):
  oecd_idd_distribuce-prijmu_...csv             OECD Income Distribution Database (Gini pred zdanenim a po zdaneni a davkach)
  wid_2026-12-02_bulk/WID_data_<zeme>.csv       World Inequality Database, bulk z 2. 12. 2026 (podily deciliu na prijmu a majetku)
  oecd_tud_odborova-organizovanost_...csv       OECD, odborova organizovanost
  oecd_cbc_pokryti-kolektivnim-vyjednavanim_... OECD, pokryti kolektivnim vyjednavanim
  eurostat_earn_mw_avgr2_...json                Eurostat, minimalni mzda jako podil prumerne a mediani mzdy
  eurostat_earn_mw_cur_...json                  Eurostat, minimalni mzda v EUR, PPS a narodni mene
  eurostat_gov_10a_taxag_...json                Eurostat, dane z pozemku a budov (D29A) a kapitalove dane (D91) v % HDP
Cisla z Francie (France Strategie, 3. zprava komise, rijen 2021) a z nemecke Mindestlohnkommission (5. zprava, cerven 2025)
jsou opsana z PDF rucne (strana v PDF viz REVIZE-06-C.md); tento skript je nepocita.
Vystup: tabulky, ze kterych cerpaji texty. Nic se tu nenasazuje do dat; je to kontrola cisel v clancich.
"""
import csv, json, os, sys, itertools, collections

sys.stdout.reconfigure(encoding='utf-8')
slozka = sys.argv[1] if len(sys.argv) > 1 else '.'


def cesta(*cast):
    return os.path.join(slozka, *cast)


def najdi(prefix):
    for f in sorted(os.listdir(slozka)):
        if f.startswith(prefix):
            return cesta(f)
    raise FileNotFoundError(prefix)


# ---------- OECD IDD: Gini pred a po zdaneni ----------
print('1) OECD IDD: Giniho koeficient (0 az 1), nejnovejsi rok, metodika 2012, vsechny vekove skupiny')
gini = collections.defaultdict(dict)
with open(najdi('oecd_idd_'), encoding='utf-8') as f:
    for r in csv.DictReader(f):
        if r['AGE'] == '_T' and r['METHODOLOGY'] == 'METH2012' and r['MEASURE'] in ('INC_DISP_GINI', 'INC_MRKT_GINI'):
            gini[(r['MEASURE'], r['REF_AREA'])][int(r['TIME_PERIOD'])] = float(r['OBS_VALUE'])
zeme = ['USA', 'DNK', 'SWE', 'NOR', 'FIN', 'CZE', 'DEU', 'FRA']
for z in zeme:
    d = gini[('INC_DISP_GINI', z)]
    m = gini[('INC_MRKT_GINI', z)]
    rok = max(set(d) & set(m))
    print(f'  {z} {rok}: pred zdanenim a davkami {m[rok]:.3f}, po nich {d[rok]:.3f}, zmenseni nerovnosti {100*(m[rok]-d[rok])/m[rok]:.0f} %')
print('  Pozor: OECD pocita verejne duchody jako davky, tedy ne jako trzni prijem; u zemi se starsi populaci je "pred zdanenim" vyssi.')

# ---------- WID: podily na prijmu a majetku ----------
print('\n2) WID (bulk 2. 12. 2026), rok 2024: podil na narodnim prijmu pred zdanenim (sptinc992j) a na cistem majetku (shweal992j)')
wid = {}
for z, kod in (('USA', 'US'), ('SWE', 'SE'), ('DNK', 'DK'), ('NOR', 'NO'), ('FIN', 'FI'), ('CZE', 'CZ'), ('DEU', 'DE'), ('FRA', 'FR')):
    with open(cesta('wid_2026-12-02_bulk', f'WID_data_{kod}.csv'), encoding='utf-8') as f:
        rd = csv.reader(f, delimiter=';')
        next(rd)
        for row in rd:
            var, pct, rok, val = row[1], row[2], int(row[3]), row[4]
            if var in ('sptinc992j', 'shweal992j') and pct in ('p0p50', 'p90p100', 'p99p100') and rok == 2024:
                wid[(z, var, pct)] = float(val)
print('  zeme   spodni polovina (prijem) | nejbohatsich 10 % (prijem) | nejbohatsich 10 % (majetek) | nejbohatsi 1 % (majetek)')
for z in zeme:
    print(f"  {z}    {100*wid[(z,'sptinc992j','p0p50')]:5.1f} %                   {100*wid[(z,'sptinc992j','p90p100')]:5.1f} %                      {100*wid[(z,'shweal992j','p90p100')]:5.1f} %                       {100*wid[(z,'shweal992j','p99p100')]:5.1f} %")
print('  Pozor: prijmy se v poslednich letech odhaduji predbezne; majetek je odhad (u Ceska chybi danova data o majetku).')

# ---------- OECD zdravi ----------
# ---------- odbory a kolektivni vyjednavani ----------
print('\n3) OECD: odborova organizovanost (podil zamestnancu v odborech) a pokryti kolektivnim vyjednavanim, posledni rok')
for nazev, prefix in (('odbory', 'oecd_tud_'), ('kolektivni vyjednavani', 'oecd_cbc_')):
    d = collections.defaultdict(dict)
    with open(najdi(prefix), encoding='utf-8') as f:
        for r in csv.DictReader(f):
            d[r['REF_AREA']][int(r['TIME_PERIOD'])] = float(r['OBS_VALUE'])
    print(' ', nazev, {z: f'{max(d[z].items())[1]:.0f} % ({max(d[z])})' for z in zeme if z in d})

# ---------- Eurostat: minimalni mzda ----------
def jsonstat(soubor):
    d = json.load(open(najdi(soubor), encoding='utf-8'))
    ids = d['id']
    kategorie = []
    for i in ids:
        idx = d['dimension'][i]['category']['index']
        kategorie.append(idx if isinstance(idx, list) else sorted(idx, key=lambda k: idx[k]))
    hodnoty = d['value']
    for n, kombinace in enumerate(itertools.product(*kategorie)):
        v = hodnoty.get(str(n)) if isinstance(hodnoty, dict) else hodnoty[n]
        if v is not None:
            yield dict(zip(ids, kombinace)), v


print('\n4) Eurostat earn_mw_avgr2: minimalni mzda jako % prumerne a mediani mesicni hruba mzdy (NACE B-S)')
t = collections.defaultdict(dict)
for k, v in jsonstat('eurostat_earn_mw_avgr2_'):
    if k['nace_r2'] == 'B-S':
        t[(k['geo'], k['indic_se'])][k['time']] = v
for g in ('CZ', 'DE', 'FR'):
    print(' ', g, 'z prumeru:', {r: t[(g, 'MMW_MEAN_ME_PP')].get(r) for r in ('2015', '2020', '2023', '2025', '2026')})
print('  DE z medianu:', {r: t[('DE', 'MMW_MED_ME_PP')].get(r) for r in ('2015', '2020', '2023', '2025', '2026')})
print('  (rok 2026 je predbezny; CZ ma median jen v nekterych letech, proto z nej neporovnavame)')

print('\n5) Eurostat earn_mw_cur: minimalni mzda mesicne, 1. pololeti')
u = collections.defaultdict(dict)
for k, v in jsonstat('eurostat_earn_mw_cur_'):
    u[(k['geo'], k['currency'])][k['time']] = v
for g in ('CZ', 'DE'):
    for m in ('NAC', 'EUR', 'PPS'):
        print(' ', g, m, {p: u[(g, m)].get(p) for p in ('2015-S1', '2025-S1', '2026-S1')})
print('  Pomer v paritach kupni sily 2026-S1 (DE / CZ):', round(u[('DE', 'PPS')]['2026-S1'] / u[('CZ', 'PPS')]['2026-S1'], 2))

print('\n6) Eurostat gov_10a_taxag, rok 2024, % HDP: dane z pozemku a budov (D29A), kapitalove dane vcetne dedicke a darovaci (D91)')
x = collections.defaultdict(dict)
for k, v in jsonstat('eurostat_gov_10a_taxag_'):
    if k['na_item'] in ('D29A', 'D91') and k['time'] == '2024':
        x[k['geo']][k['na_item']] = v
for g in ('CZ', 'FR', 'DE', 'SE', 'DK', 'FI', 'EU27_2020'):
    print(' ', g, x.get(g))
