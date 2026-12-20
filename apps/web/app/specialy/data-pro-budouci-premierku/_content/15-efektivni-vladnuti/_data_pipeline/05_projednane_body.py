"""Počet projednaných bodů pořadu po měsících volebního období (otevřená data PSP schuze.zip, steno.zip).

python body.py <rozbalena_opendata> [vystup.json]
"""
import collections, datetime as dt, json, os, sys

OD = sys.argv[1]
def unl(n):
    with open(os.path.join(OD, n), encoding="cp1250") as f:
        for l in f:
            yield l.rstrip("\n").split("|")
ORG = {"170": ("2010–2013", dt.date(2010, 6, 1)), "171": ("2013–2017", dt.date(2013, 11, 1)), "172": ("2017–2021", dt.date(2017, 11, 1)),
       "173": ("2021–2025", dt.date(2021, 11, 1)), "174": ("od 2025", dt.date(2025, 11, 1))}
sch = {f[0]: f[1] for f in unl("schuze.unl")}
datum = {f[0]: f[4] for f in unl("steno.unl")}
kdy = {}  # id_bod -> poslední den, kdy se o něm jednalo
for f in unl("steno_bod.unl"):
    if f[2] and f[2] != "0" and f[0] in datum:
        d = datum[f[0]]
        kdy[f[2]] = max(kdy.get(f[2], ""), d)
body = collections.defaultdict(dict)
for f in unl("bod_schuze.unl"):
    id_bod, id_sch, id_typ, stav, pozv = f[0], f[1], f[3], f[8], f[9]
    org = sch.get(id_sch)
    if org in ORG and stav == "0" and pozv != "1" and id_typ != "6" and id_bod in kdy:
        body[org][id_bod] = kdy[id_bod]
res = {}
for org, (naz, start) in ORG.items():
    m = collections.Counter()
    for d in body[org].values():
        y, mm = int(d[:4]), int(d[5:7])
        m[(y - start.year) * 12 + mm - start.month + 1] += 1
    cum, s, hit = [], 0, None
    for i in range(1, max(m) + 1):
        s += m[i]; cum.append(s)
        if s >= 600 and hit is None:
            hit = i
    res[naz] = {"celkem": s, "mesic_600": hit, "kumulativne": cum, "za_prvnich_14_mesicu": cum[min(13, len(cum) - 1)]}
    print(naz, "projednaných bodů", s, "| 600 bodů v měsíci", hit, "| prvních 14 měsíců", res[naz]["za_prvnich_14_mesicu"], "| 1.–6. měsíc", cum[:6])
if len(sys.argv) > 2:
    json.dump(res, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
