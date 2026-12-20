import sys, io, contextlib, datetime as dt, collections
src = open('03_vystoupeni.py', encoding='utf-8').read().split('def souhrn(')[0]
sys.argv = ['x', sys.argv[1], sys.argv[2]]
exec(src)
page = collections.defaultdict(float)
for s in rows:
    page[(s['obdobi'], s['schuze'], s['turn'])] += s['min']
def run(obd, do=None):
    R = [(i, s) for i, s in enumerate(rows) if s['obdobi'] == obd and (do is None or s['date'] <= do)]
    X = [s for _, s in R if not s['chair']]
    out = {}
    for jm, pred in (('pred', 'pred'), ('den', 'pred_dne')):
        for kdo, f in (('predn', lambda s: s['prio']), ('vsichni', lambda s: True)):
            Y = [s for s in X if s[pred] and f(s)]
            out[f'{jm}-{kdo}-slova'] = sum(s['min'] for s in Y) / 60
            K = {(s['schuze'], s['turn'], s['id_osoba'] or s['label']) for s in Y}
            out[f'{jm}-{kdo}-cely_usek_kazdemu'] = sum(page[(obd, a, b)] for a, b, _ in K) / 60
            P = {(s['schuze'], s['turn']) for s in Y}
            out[f'{jm}-{kdo}-useky_bez_dvoji'] = sum(page[(obd, a, b)] for a, b in P) / 60
    # vsechny useky pred schvalenim vcetne rizeni schuze
    out['pred-vse_vcetne_rizeni'] = sum(s['min'] for _, s in R if s['pred']) / 60
    return out
T = {'2010': run('2010ps'), '2013': run('2013ps'), '2017': run('2017ps'),
     '21-3/25': run('2021ps', dt.date(2025, 3, 31)), '21-25': run('2021ps')}
print(f"{'varianta':36}" + ''.join(f'{k:>9}' for k in T) + '   pomer_k_prumeru')
for v in T['2010']:
    prev = (T['2010'][v] + T['2013'][v] + T['2017'][v]) / 3
    print(f'{v:36}' + ''.join(f'{T[k][v]:9.0f}' for k in T) + f"{T['21-3/25'][v]/prev:9.1f}")
