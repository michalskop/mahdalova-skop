"""Kolik Cechu by bylo pod evropskym prahem chudoby (kapitola 6, clanek 05-overili-40-procent-domacnosti).

Spusteni: python -I skript_prah-chudoby-eu.py "<Zdrojova data>/Regiony" "<Zdrojova data>/Ekonomicka-nerovnost_2026-12-07"

Vstupy (viz CSU/ZDROJE.md a Ekonomicka-nerovnost_2026-12-07/_radky-ZDROJE_A.md):
  Regiony/eurostat_ilc_li02_mira-ohrozeni-chudobou_2020-2025.json  SHA-256 42fd634f24c3f0e53e14af742dc6b00a048efa11ea0e973da0f8534b17a39f91
  Ekonomicka-nerovnost_2026-12-07/eurostat_ilc_di03_median-ekvivalentni-prijem_PPS_vsechny-zeme_2019-2025.json
                                                                   SHA-256 159d91b9f77a448256d0aebb072e428e6897f53ce23cb99efffe94440592c694
  Ekonomicka-nerovnost_2026-12-07/eurostat_ilc_di03_median-ekvivalentni-prijem_EUR_vsechny-zeme_2019-2025.json
                                                                   SHA-256 32a89cb531164235e8703165c45ce3f3ed44f3a0d7f87bf5466d3485a967721c
Postup (nahrazuje mikrodata EU-SILC, ktera nemame):
 1. Evropsky prah = 60 % mediany ekvivalentniho prijmu EU27 v PPS (ilc_di03).
 2. Vyjadrime ho jako podil ceske mediany v PPS (ilc_di03): r = 0,6 * median_EU / median_CZ.
 3. Podil lidi pod prahem r * ceska median = distribucni funkce ceskych prijmu v bode r.
    Zname ji v bodech 40, 50, 60, 70 % ceske mediany (ilc_li02, B_40..B_70) a v 100 % (z definice mediany 50 %);
    mezi nimi interpolujeme monotonni kubickou funkci (PCHIP, cisty Python).
Vystup je odhad (osoby, ne domacnosti; interpolace), ne puvodni vypocet z mikrodat. Pro rok 2023 ma
potvrdit PAQ (21 % pri prahu 60 % evropske mediany v PPS).
"""
import json, sys, os
sys.stdout.reconfigure(encoding='utf-8')

def load(path):
    d = json.load(open(path, encoding='utf-8'))
    dims, sizes = d['id'], d['size']
    strides = []; s = 1
    for sz in reversed(sizes):
        strides.insert(0, s); s *= sz
    def val(**kw):
        i = 0
        for dim, st in zip(dims, strides):
            k = kw.get(dim) or list(d['dimension'][dim]['category']['index'])[0]
            i += d['dimension'][dim]['category']['index'][k] * st
        return d['value'].get(str(i))
    return d, val

_, li02 = load(os.path.join(sys.argv[1], 'eurostat_ilc_li02_mira-ohrozeni-chudobou_2020-2025.json'))
d3, di03 = load(os.path.join(sys.argv[2], 'eurostat_ilc_di03_median-ekvivalentni-prijem_PPS_vsechny-zeme_2019-2025.json'))
_, di03e = load(os.path.join(sys.argv[2], 'eurostat_ilc_di03_median-ekvivalentni-prijem_EUR_vsechny-zeme_2019-2025.json'))

def pchip(xs, ys):
    """Monotonni kubicka interpolace (Fritsch-Carlson), cisty Python."""
    n = len(xs)
    h = [xs[i + 1] - xs[i] for i in range(n - 1)]
    dl = [(ys[i + 1] - ys[i]) / h[i] for i in range(n - 1)]
    m = [0.0] * n
    for i in range(1, n - 1):
        w1 = 2 * h[i] + h[i - 1]; w2 = h[i] + 2 * h[i - 1]
        m[i] = 0.0 if dl[i - 1] * dl[i] <= 0 else (w1 + w2) / (w1 / dl[i - 1] + w2 / dl[i])
    m[0] = dl[0]; m[-1] = dl[-1]
    def f(x):
        i = max(j for j in range(n - 1) if xs[j] <= x)
        t = (x - xs[i]) / h[i]
        h00 = 2*t**3 - 3*t**2 + 1; h10 = t**3 - 2*t**2 + t; h01 = -2*t**3 + 3*t**2; h11 = t**3 - t**2
        return h00 * ys[i] + h10 * h[i] * m[i] + h01 * ys[i + 1] + h11 * h[i] * m[i + 1]
    return f

def share_below(geo, year, ratio):
    pts = [(0.0, 0.0)] + [(p / 100, li02(geo=geo, statinfo='MED_EI', rskpovth=f'B_{p}', time=year)) for p in (40, 50, 60, 70)] + [(1.0, 50.0)]
    f = pchip([a for a, _ in pts], [b for _, b in pts])
    return f(min(ratio, 0.999999))

print("Cesko: prah chudoby EU (60 % mediany EU27 v PPS) jako podil ceske mediany a odhad podilu lidi pod nim")
for y in ('2020', '2021', '2022', '2023', '2024', '2025'):
    cz = di03(geo='CZ', time=y); eu = di03(geo='EU27_2020', time=y)
    r = 0.6 * eu / cz
    nat = li02(geo='CZ', statinfo='MED_EI', rskpovth='B_60', time=y)
    print(f"{y}: median CZ {cz} PPS, EU27 {eu} PPS; evropsky prah = {r*100:.0f} % ceske mediany; "
          f"narodni mira ohrozeni {nat} %; odhad pod evropskym prahem {share_below('CZ', y, r):.1f} %")

print("\nKontrola: co kdyz se evropska hranice spocte v eurech podle kurzu, bez prepoctu na ceny (PPS)?")
for y in ('2023', '2024', '2025'):
    r = 0.6 * di03e(geo='EU27_2020', time=y) / di03e(geo='CZ', time=y)
    print(f"{y}: median CZ {di03e(geo='CZ', time=y)} EUR, EU27 {di03e(geo='EU27_2020', time=y)} EUR; hranice = {r*100:.0f} % ceske mediany; odhad pod ni {share_below('CZ', y, r):.1f} %")

# na jake urovni evropske mediany by pod prahem bylo 40 %?
y = '2025'; cz = di03(geo='CZ', time=y); eu = di03(geo='EU27_2020', time=y)
for target in (30, 40):
    lo, hi = 0.5, 1.0
    for _ in range(60):
        m = (lo + hi) / 2
        if share_below('CZ', y, m) < target: lo = m
        else: hi = m
    print(f"{y}: {target} % lidi je pod {m*100:.0f} % ceske mediany = {m*cz/eu*100:.0f} % evropske mediany")

print("\nSrovnani zemi (2024, 2025): pomer mediany zeme k medianu EU27 v PPS")
for y in ('2024', '2025'):
    eu = di03(geo='EU27_2020', time=y)
    rows = []
    for g in d3['dimension']['geo']['category']['index']:
        v = di03(geo=g, time=y)
        if v: rows.append((v / eu * 100, g, v))
    rows.sort(reverse=True)
    print(y, 'EU27 median', eu, 'PPS; CZ:', f"{di03(geo='CZ', time=y)/eu*100:.0f} % evropske mediany")
