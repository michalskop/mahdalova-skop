# -*- coding: utf-8 -*-
r"""
Ověření čísel PISA 2025 pro články kapitoly 5 (01-pisa, 02-nerovnost, 07-propad-ve-cteni, explainer, one-pager).
Autor: agent A, 7. 12. 2026.

Vstup (parametr): složka archivu Zdrojová data\Vzdelavani s datovou přílohou ČŠI k národní zprávě PISA 2025.
  soubor: csi-PISA2025_priloha_data_3.xlsx
  SHA-256: 65d772c5ecf6afbff9c08bd927b10cdca378f8172034dccca73b835904616223
  URL: https://www.csicr.cz/CSICR/media/Prilohy/2024_p%c5%99%c3%adlohy/Dokumenty/PISA2025_priloha_data_3.xlsx
Použití:
  python skript_pisa_overeni.py "<cesta ke Zdrojová data\\Vzdelavani>" [vystup.json]
Výstup: tisk ověřených hodnot a JSON s hodnotami pro covery (mapa Evropy podle zemí).
"""
import sys, json, hashlib, os
import openpyxl

EU_OECD = {  # země EU a OECD zúčastněné v PISA 2025 (anglické názvy jako v příloze)
 'Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany',
 'Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Poland','Portugal','Romania',
 'Slovak Republic','Slovenia','Spain','Sweden',  # EU
 'Australia','Canada','Chile','Colombia','Costa Rica','Iceland','Israel','Japan','Korea','Mexico','Netherlands',
 'New Zealand','Norway','Switzerland','Türkiye','United Kingdom','United States'}  # OECD mimo EU

def clean(n): return n.rstrip('*') if isinstance(n, str) else n
def num(x): return x if isinstance(x, (int, float)) else None

def table(ws):
    return [r for r in ws.iter_rows(values_only=True)]

def by_country(rows, start=9):
    d = {}
    for r in rows[start:]:
        if r[0] and isinstance(r[0], str):
            d[clean(r[0])] = r
    return d

def main(folder, out=None):
    p = os.path.join(folder, 'csi-PISA2025_priloha_data_3.xlsx')
    sha = hashlib.sha256(open(p, 'rb').read()).hexdigest()
    print('SHA-256', sha)
    wb = openpyxl.load_workbook(p, data_only=True)
    res = {}

    # Matematika: sloupce 1,3,5,...,15 = 2003,2006,2009,2012,2015,2018,2022,2025
    mat = by_country(table(wb['MAT_trend']))
    cz = mat['Czechia']
    res['mat_CZ_2003'] = num(cz[1]); res['mat_CZ_2022'] = num(cz[13]); res['mat_CZ_2025'] = num(cz[15])
    res['mat_CZ_zmena_2003_2025'] = num(cz[17])
    res['mat_OECD23_zmena_2003_2025'] = num(mat['OECD average-23'][17])
    res['mat_OECD_2025'] = num(mat['OECD average'][15])
    eu25 = {k: num(v[15]) for k, v in mat.items() if k in EU_OECD and num(v[15]) and k not in ('Japan','Korea','Australia','Canada','Chile','Colombia','Costa Rica','Israel','Mexico','New Zealand','Türkiye','United States')}
    top = sorted(eu25.items(), key=lambda kv: -kv[1])[:5]
    res['mat_evropa_top5_2025'] = top
    print('Matematika CZ 2003/2022/2025', res['mat_CZ_2003'], res['mat_CZ_2022'], res['mat_CZ_2025'])
    print('  top Evropa 2025 (jen země v příloze):', top)

    # Čtení: sloupce 1.. = 2000,2003,2006,2009,2012,2015,2018,2022,2025
    rea = by_country(table(wb['REA_trend']))
    cz = rea['Czechia']
    res['cteni_CZ'] = {y: num(cz[1 + 2 * i]) for i, y in enumerate([2000,2003,2006,2009,2012,2015,2018,2022,2025])}
    print('Čtení CZ', res['cteni_CZ'])
    res['cteni_OECD35'] = {y: num(rea['OECD average-35'][1 + 2 * i]) for i, y in enumerate([2000,2003,2006,2009,2012,2015,2018,2022,2025])}
    print('Čtení OECD-35', res['cteni_OECD35'])

    # Čtení: úrovně (pod úrovní 2 = součet sloupců below 1c, 1c, 1b, 1a; sloupce 1,3,5,7)
    rl = by_country(table(wb['REA_úrovně']))
    pod = {}
    for k, v in rl.items():
        if k in EU_OECD or k == 'OECD average':
            vals = [num(v[i]) for i in (1, 3, 5, 7)]
            if all(x is not None for x in vals): pod[k] = round(sum(vals), 1)
    res['cteni_pod_urovni2_2025'] = pod
    print('Čtení pod úrovní 2 (2025): CZ', pod.get('Czechia'), 'OECD', pod.get('OECD average'))

    # Přírodní vědy: ESCS kvartily 2025: sloupce 31..39: bottom=31, top=37, rozdíl=39
    esc = by_country(table(wb['SCI_ESCS_kvartily']))
    c = esc['Czechia']
    res['sci_bottom_2015'] = num(c[1]); res['sci_top_2015'] = num(c[7]); res['sci_gap_2015'] = num(c[9])
    res['sci_bottom_2022'] = num(c[21]); res['sci_top_2022'] = num(c[27]); res['sci_gap_2022'] = num(c[29])
    res['sci_bottom_2025'] = num(c[31]); res['sci_top_2025'] = num(c[37]); res['sci_gap_2025'] = num(c[39])
    res['sci_gap_2025_OECD35'] = num(esc['OECD average-35'][39])
    print('Přír. vědy – rozdíl horní/dolní čtvrtina CZ 2022/2025:', res['sci_gap_2022'], res['sci_gap_2025'], 'OECD-35:', res['sci_gap_2025_OECD35'])
    gaps = {k: num(v[39]) for k, v in esc.items() if k in EU_OECD and num(v[39]) is not None}
    res['sci_gap_2025_zeme_EU_OECD'] = gaps
    srt = sorted(gaps.items(), key=lambda kv: -kv[1])
    print('  pořadí CZ podle rozdílu (z %d zemí): %d.' % (len(gaps), [k for k, _ in srt].index('Czechia') + 1))
    print('  nejvyšší:', srt[:6]); print('  nejnižší:', srt[-6:])

    # Síla vlivu zázemí: % rozptylu vysvětleného ESCS
    sr = by_country(table(wb['SCI_ESCS_rozptyl']))
    st = {k: num(v[1]) for k, v in sr.items() if k in EU_OECD and num(v[1]) is not None}
    res['escs_variance_pct'] = st
    srt = sorted(st.items(), key=lambda kv: -kv[1])
    print('ESCS vysvětlený rozptyl CZ %.1f, OECD %.1f, pořadí %d. z %d' % (st['Czechia'], num(sr['OECD average'][1]), [k for k, _ in srt].index('Czechia') + 1, len(st)))
    print('  odolní žáci CZ %.1f, OECD %.1f' % (num(sr['Czechia'][22]), num(sr['OECD average'][22])))

    # Rozdíly mezi školami
    sk = by_country(table(wb['SCI_rozdíly_školy']), 9)
    res['rozdily_mezi_skolami_pct'] = {k: num(v[1]) for k, v in sk.items() if num(v[1]) is not None and (k in EU_OECD or k == 'OECD average')}
    print('Mezi školami: CZ %.1f, Estonsko %.1f, OECD %s' % (res['rozdily_mezi_skolami_pct']['Czechia'], res['rozdily_mezi_skolami_pct']['Estonia'], res['rozdily_mezi_skolami_pct'].get('OECD average')))


    # --- Doplnění: evropské pořadí horní a dolní čtvrtiny, srovnání CZ / Estonsko / Polsko / Finsko / Slovensko / Německo ---
    EVROPA = {'Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany',
              'Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Poland','Portugal','Romania',
              'Slovak Republic','Slovenia','Spain','Sweden','Netherlands','Switzerland','United Kingdom','Norway','Iceland'}
    def rank(dct, key):
        srt = sorted(dct.items(), key=lambda kv: -kv[1]); return [k for k, _ in srt].index(key) + 1, len(srt)
    for rok, (ib, it) in {2022: (21, 27), 2025: (31, 37)}.items():
        bot = {k: num(v[ib]) for k, v in esc.items() if k in EVROPA and num(v[ib]) is not None}
        top = {k: num(v[it]) for k, v in esc.items() if k in EVROPA and num(v[it]) is not None}
        print('Evropa %d: horní čtvrtina CZ %.0f, pořadí %d./%d; dolní čtvrtina CZ %.0f, pořadí %d./%d' % (
            rok, top['Czechia'], *rank(top, 'Czechia'), bot['Czechia'], *rank(bot, 'Czechia')))
        res['evropa_horni_%d' % rok] = top; res['evropa_dolni_%d' % rok] = bot
    gap_eu = {k: v for k, v in gaps.items() if k in EVROPA}
    print('Rozdíl horní–dolní čtvrtina 2025, Evropa: CZ pořadí od nejvyššího %d./%d' % rank(gap_eu, 'Czechia'))
    for k in ('Czechia', 'Estonia', 'Poland', 'Finland', 'Slovak Republic', 'Germany', 'Latvia', 'Lithuania'):
        print('  %-16s rozdíl %.0f  variance ESCS %.1f  mezi školami %.0f %%  čtení %s  mat %s' % (
            k, gaps[k], st[k], res['rozdily_mezi_skolami_pct'][k], round(rea[k][17]) if num(rea[k][17]) else rea[k][17], round(mat[k][15])))
    ml = by_country(table(wb['MAT_úrovně']))
    for k in ('Czechia', 'Estonia', 'Poland', 'Finland', 'OECD average'):
        v = ml[k]; vals = [num(v[i]) for i in (1, 3, 5, 7)]
        print('  matematika pod úrovní 2 – %-14s %s' % (k, round(sum(x for x in vals if x is not None), 1) if all(x is not None for x in vals) else vals))

    if out:
        json.dump(res, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('uloženo', out)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)

