"""Docházka na hlasování a hlasování proti klubu z otevřených dat PSP (hl-2021ps, hl-2025ps, poslanci).

python hl.py <rozbalena_hl_data> <rozbalena_opendata_poslanci> [vystup.json]
"""
import collections, csv, datetime as dt, glob, json, os, sys

HL, OD = sys.argv[1:3]
OUT = sys.argv[3] if len(sys.argv) > 3 else None


def unl(path):
    with open(path, encoding="cp1250") as f:
        for line in f:
            yield line.rstrip("\n").split("|")


def datum(s):
    s = s.strip()[:10]
    if not s:
        return None
    if "." in s:
        a, b, c = s.split(".")
        return dt.date(int(c), int(b), int(a))
    return dt.date(int(s[:4]), int(s[5:7]), int(s[8:10]))


organy = {f[0]: f for f in unl(os.path.join(OD, "organy.unl"))}
osoby = {f[0]: f"{f[3]} {f[2]}" for f in unl(os.path.join(OD, "osoby.unl"))}
poslanec = {f[0]: (f[1], f[4]) for f in unl(os.path.join(OD, "poslanec.unl"))}  # id_poslanec -> (osoba, obdobi)
clen = collections.defaultdict(list)  # (id_organ_obdobi, osoba) -> [(od, do, klub)]
for f in unl(os.path.join(OD, "zarazeni.unl")):
    o = organy.get(f[1])
    if o and f[2] == "0" and o[2] == "1":
        clen[(o[1], f[0])].append((datum(f[3]) or dt.date(1990, 1, 1), datum(f[4]) or dt.date(2100, 1, 1), o[3]))


def klub(obd, osoba, d):
    k = None
    for a, b, z in clen.get((obd, osoba), []):
        if a <= d <= b:
            k = z
    return k


POZICE = {"A": "pro", "B": "proti", "N": "proti", "C": "zdrzel", "K": "zdrzel"}


def analyza(rok, obd_id, do=None):
    zmat = {f[0] for f in unl(os.path.join(HL, "zmatecne.unl"))} if os.path.exists(os.path.join(HL, "zmatecne.unl")) else set()
    hl = {}
    for f in unl(os.path.join(HL, f"hl{rok}s.unl")):
        d = datum(f[5])
        if f[0] not in zmat and (do is None or d <= do):
            hl[f[0]] = {"d": d, "cas": f[6][:5], "schuze": f[2], "cislo": f[3], "bod": f[4], "nazev": f[15] or f[16], "vysl": f[14]}
    omluvy = collections.defaultdict(list)  # (id_poslanec, den) -> [(od, do)]; viz psp.cz: '@' v době omluvy = omluven
    for f in unl(os.path.join(HL, "omluvy.unl")):
        if f[0] == obd_id:
            omluvy[(f[1], datum(f[2]))].append((f[3] or "00:00", f[4] or "23:59"))
    hlasy = collections.defaultdict(list)
    for p in glob.glob(os.path.join(HL, f"hl{rok}h*.unl")):
        for f in unl(p):
            if f[1] in hl:
                hlasy[f[1]].append((f[0], f[2]))
    ucast = collections.defaultdict(collections.Counter)  # osoba -> Counter
    klub_posl = {}
    reb = collections.defaultdict(collections.Counter)    # klub -> Counter
    reb_osoba = collections.Counter()
    reb_hl = collections.Counter()
    for hid, h in hl.items():
        po_klubu = collections.defaultdict(list)
        for ip, v in hlasy.get(hid, []):
            if ip not in poslanec:
                continue
            os_id = poslanec[ip][0]
            if v == "W":
                continue
            if v == "@" and any(a <= h["cas"] <= b for a, b in omluvy.get((ip, h["d"]), [])):
                v = "M"
            k = klub(obd_id, os_id, h["d"])
            ucast[os_id]["celkem"] += 1
            ucast[os_id]["omluven" if v == "M" else "neprihlasen" if v == "@" else "pritomen"] += 1
            if k:
                klub_posl[os_id] = k
            if k and v in POZICE:
                po_klubu[k].append((os_id, POZICE[v]))
        for k, lst in po_klubu.items():
            if k.startswith("Nezař") or len(lst) < 3:
                continue
            c = collections.Counter(p for _, p in lst)
            linie, n = c.most_common(1)[0]
            if n * 2 <= len(lst) or linie == "zdrzel":
                continue
            for os_id, p in lst:
                reb[k]["hlasu"] += 1
                if p != linie and p != "zdrzel":
                    reb[k]["proti"] += 1
                    reb_osoba[os_id] += 1
                    reb_hl[hid] += 1
                elif p != linie:
                    reb[k]["zdrzel"] += 1
    return hl, ucast, klub_posl, reb, reb_osoba, reb_hl


res = {}
for rok, obd_id, do, nazev in (("2025", "174", dt.date(2026, 6, 30), "2025 do 30. 6. 2026"),
                               ("2025", "174", None, "2025 celé"),
                               ("2021", "173", None, "2021–2025")):
    hl, ucast, kp, reb, ro, rh = analyza(rok, obd_id, do)
    print("=====", nazev, "hlasování", len(hl), "poslední", max(h["d"] for h in hl.values()))
    klubu = collections.defaultdict(collections.Counter)
    for o, c in ucast.items():
        klubu[kp.get(o, "-")].update(c)
    tot = collections.Counter()
    for c in ucast.values():
        tot.update(c)
    print("celkem: chyběl %.1f %% (omluven %.1f, nepřihlášen %.1f)" % (100 * (tot["omluven"] + tot["neprihlasen"]) / tot["celkem"], 100 * tot["omluven"] / tot["celkem"], 100 * tot["neprihlasen"] / tot["celkem"]))
    kl = {k: (round(100 * (c["omluven"] + c["neprihlasen"]) / c["celkem"], 1), round(100 * c["omluven"] / c["celkem"], 1)) for k, c in klubu.items() if c["celkem"]}
    print("podle klubů (chyběl %, z toho omluven %):", dict(sorted(kl.items(), key=lambda x: -x[1][0])))
    full = max(c["celkem"] for c in ucast.values())
    top = sorted(((100 * (c["omluven"] + c["neprihlasen"]) / c["celkem"], 100 * c["omluven"] / c["celkem"], osoby[o], kp.get(o), c["celkem"]) for o, c in ucast.items() if c["celkem"] > full * 0.5), reverse=True)[:12]
    for t in top:
        print("   %.1f %% (omluven %.1f) %s %s n=%d" % t)
    half = sum(1 for o, c in ucast.items() if c["celkem"] > full * 0.5 and (c["omluven"] + c["neprihlasen"]) > c["celkem"] / 2)
    print("poslanců, kteří chyběli na víc než polovině:", half)
    for o, c in ucast.items():
        if "Hoppe" in osoby[o]:
            print("Hoppe", dict(c), kp.get(o))
    rk = {k: (round(100 * c["proti"] / c["hlasu"], 2), round(100 * (c["proti"] + c["zdrzel"]) / c["hlasu"], 2)) for k, c in reb.items() if c["hlasu"]}
    print("hlasování opačně než většina klubu (%; i se zdržením):", dict(sorted(rk.items(), key=lambda x: -x[1][0])))
    a = sum(c["proti"] for c in reb.values()); b = sum(c["hlasu"] for c in reb.values()); z = sum(c["zdrzel"] for c in reb.values())
    print("celkem opačně %.2f %%, se zdržením %.2f %%" % (100 * a / b, 100 * (a + z) / b))
    print("nejčastěji opačně:", [(osoby[o], kp.get(o), n) for o, n in ro.most_common(8)])
    for hid, n in rh.most_common(12):
        h = hl[hid]
        print("   %d rebelů | %s sch.%s hl.%s | %s | %s" % (n, h["d"], h["schuze"], h["cislo"], h["vysl"], h["nazev"][:150]))
    res[nazev] = {"hlasovani": len(hl), "posledni": str(max(h["d"] for h in hl.values())), "chybel_celkem_pct": round(100 * (tot["omluven"] + tot["neprihlasen"]) / tot["celkem"], 1),
                  "omluven_pct": round(100 * tot["omluven"] / tot["celkem"], 1), "kluby_chybel_omluven": kl, "nad_polovinu": half,
                  "nejvic_chybeli": [(t[2], t[3], round(t[0], 1), round(t[1], 1)) for t in top], "opacne_nez_klub_pct": rk, "opacne_celkem_pct": round(100 * a / b, 2)}
if OUT:
    json.dump(res, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
