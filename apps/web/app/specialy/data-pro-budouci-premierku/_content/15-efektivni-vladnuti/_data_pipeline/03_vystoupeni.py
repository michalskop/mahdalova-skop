"""Čas u řečnického pultu 2010–2026 z úseků ze skriptu 02. Všechna čísla v textech kapitoly 15 o délce projevů.

python 03_vystoupeni.py <useky.csv> <rozbalena_opendata> [vystup.json]

Metoda: délka stenozáznamu (cca 10 min, steno.unl) se dělí mezi řečníky podle počtu slov; stránky bez
platného času se odhadnou podle mediánu slov za minutu. Řízení schůze se nepočítá. "Před schválením pořadu"
= do věty předsedajícího, že pořad byl schválen; kde se nenašla, do prvního projevu k bodu pořadu.
"""
import collections, csv, datetime as dt, json, os, statistics, sys

USEKY, OD = sys.argv[1:3]
OUT = sys.argv[3] if len(sys.argv) > 3 else None
NAZ = {"2010ps": "2010–2013", "2013ps": "2013–2017", "2017ps": "2017–2021", "2021ps": "2021–2025", "2025ps": "od 2025"}
TERM = {"170": "2010ps", "171": "2013ps", "172": "2017ps", "173": "2021ps", "174": "2025ps"}
ZACATEK = {"2010ps": dt.date(2010, 6, 1), "2013ps": dt.date(2013, 11, 1), "2017ps": dt.date(2017, 11, 1),
           "2021ps": dt.date(2021, 11, 1), "2025ps": dt.date(2025, 11, 1)}
# předsedové stran s přednostním právem (sestaveno ručně; šéfy klubů dodá zarazeni.unl)
LIDRI = {
    "2010ps": ["Petr Nečas", "Bohuslav Sobotka", "Karel Schwarzenberg", "Radek John", "Vojtěch Filip"],
    "2013ps": ["Bohuslav Sobotka", "Andrej Babiš", "Pavel Bělobrádek", "Petr Fiala", "Karel Schwarzenberg",
               "Miroslav Kalousek", "Tomio Okamura", "Vojtěch Filip"],
    "2017ps": ["Andrej Babiš", "Petr Fiala", "Ivan Bartoš", "Tomio Okamura", "Vojtěch Filip", "Jan Hamáček",
               "Pavel Bělobrádek", "Marek Výborný", "Marian Jurečka", "Jiří Pospíšil", "Markéta Pekarová Adamová",
               "Petr Gazdík", "Vít Rakušan"],
    "2021ps": ["Andrej Babiš", "Petr Fiala", "Ivan Bartoš", "Tomio Okamura", "Marian Jurečka", "Marek Výborný",
               "Markéta Pekarová Adamová", "Vít Rakušan", "Zdeněk Hřib", "Matěj Ondřej Havel"],
    "2025ps": ["Andrej Babiš", "Tomio Okamura", "Petr Macinka", "Petr Fiala", "Martin Kupka", "Vít Rakušan",
               "Marek Výborný", "Jan Grolich", "Zdeněk Hřib", "Matěj Ondřej Havel", "Ivan Bartoš"],
}


def unl(n):
    with open(os.path.join(OD, n), encoding="cp1250") as f:
        for l in f:
            yield l.rstrip("\n").split("|")


def datum(s):
    s = s.strip()[:10]
    if not s:
        return None
    if "." in s:
        a, b, c = s.split(".")
        return dt.date(int(c), int(b), int(a))
    return dt.date(int(s[:4]), int(s[5:7]), int(s[8:10]))


organ = {f[0]: f for f in unl("organy.unl")}
osoby = {f[0]: f"{f[3]} {f[2]}" for f in unl("osoby.unl")}
funkce = {f[0]: f for f in unl("funkce.unl")}
kluby, sefove = collections.defaultdict(list), collections.defaultdict(list)
for f in unl("zarazeni.unl"):
    od_, do_ = datum(f[3]) or dt.date(1990, 1, 1), datum(f[4]) or dt.date(2100, 1, 1)
    if f[2] == "0":
        o = organ.get(f[1])
        if o and o[2] == "1" and o[1] in TERM:
            kluby[(TERM[o[1]], f[0])].append((od_, do_, o[3]))
    else:
        fu = funkce.get(f[1])
        o = fu and organ.get(fu[1])
        if o and o[2] == "1" and o[1] in TERM and fu[3].strip() == "Předseda":
            sefove[(TERM[o[1]], f[0])].append((od_, do_))


def koalice(obd, d):
    if obd == "2010ps":
        return {"ODS", "TOP09-S", "TOP09", "VV"} if d < dt.date(2012, 4, 22) else {"ODS", "TOP09-S", "TOP09"}
    if obd == "2013ps":
        return {"ČSSD", "ANO2011", "ANO", "KDU-ČSL"}
    if obd == "2017ps":
        return {"ANO2011", "ANO"} if d < dt.date(2018, 6, 27) else {"ANO2011", "ANO", "ČSSD"}
    if obd == "2021ps":
        s = {"ODS", "STAN", "KDU-ČSL", "TOP09", "Piráti"}
        return s - {"Piráti"} if d >= dt.date(2024, 10, 1) else s
    return {"ANO2011", "ANO", "SPD", "MS"}


turns = collections.defaultdict(list)
for r in csv.DictReader(open(USEKY, encoding="utf-8")):
    r["slov"] = int(r["slov"])
    turns[(r["obdobi"], int(r["schuze"]), int(r["turn"]))].append(r)


def delka(a, b):
    if a < 0 or b < 0:
        return None
    d = b - a + (1440 if b < a else 0)
    return d if 0 < d <= 20 else None


wpm = collections.defaultdict(list)
for k, segs in turns.items():
    w = sum(s["slov"] for s in segs)
    if delka(int(segs[0]["od_t"]), int(segs[0]["do_t"])) == 10 and w > 200:
        wpm[k[0]].append(w / 10)
med = {k: statistics.median(v) for k, v in wpm.items()}

rows = []
for k in sorted(turns):
    segs = turns[k]
    w = sum(s["slov"] for s in segs)
    d = delka(int(segs[0]["od_t"]), int(segs[0]["do_t"])) or min(w / med[k[0]], 20)
    for s in segs:
        s["min"] = d * s["slov"] / w if w else 0
        funkcionar = s["label"].startswith(("Předsed", "Místopřed", "Místropřed")) and " PSP " in s["label"]
        s["chair"] = (s["druh"] in ("2", "4") or s["label"].startswith("Předsedající")
                      or (funkcionar and (s["druh"] in ("", "0", "1") or k[0] == "2010ps")))
        rows.append(s)

# u nejnovějších stránek rec.unl ještě nemá id řečníka: doplní se podle jména v popisku
poslanci = collections.defaultdict(dict)
for f in unl("poslanec.unl"):
    if f[4] in TERM:
        poslanci[TERM[f[4]]][osoby.get(f[1], "?")] = f[1]
for s in rows:
    if not s["id_osoba"]:
        for jm, oid in poslanci[s["obdobi"]].items():
            if s["label"].endswith(" " + jm):
                s["id_osoba"] = oid
                break

for s in rows:
    obd = s["obdobi"]
    s["date"] = datum(s["datum"])
    kl = None
    for a, b, z in kluby.get((obd, s["id_osoba"]), []):
        if a <= s["date"] <= b:
            kl = z
    s["klub"] = kl
    vlada = s["label"].startswith(("Ministr", "Předseda vlády", "Místopředseda vlády", "Předsedkyně vlády",
                                   "Místopředsedkyně vlády", "1. místopředseda vlády", "První místopředseda"))
    if (kl is not None and kl in koalice(obd, s["date"])) or vlada:
        s["strana"] = "koalice"
    elif kl is not None or s["label"].startswith(("Poslan", "Předsed", "Místopřed")):
        s["strana"] = "opozice"
    else:
        s["strana"] = "ostatni"
    s["prio"] = (s["label"].startswith(("Ministr", "Předsed", "Místopřed", "Místropřed", "Prezident", "1. místopřed"))
                 or any(a <= s["date"] <= b for a, b in sefove.get((obd, s["id_osoba"]), []))
                 or osoby.get(s["id_osoba"], "") in LIDRI[obd])
    s["mimo"] = s["id_bod"] in ("", "0")

schvaleni, prvni_bod, prvni_bod_dne = {}, {}, {}
for i, s in enumerate(rows):
    m = (s["obdobi"], s["schuze"])
    if s.get("schvaleni") == "1":
        schvaleni.setdefault(m, i)
    if not s["mimo"] and not s["chair"]:
        prvni_bod.setdefault(m, i)
        prvni_bod_dne.setdefault(m + (s["datum"],), i)
for i, s in enumerate(rows):
    m = (s["obdobi"], s["schuze"])
    hranice = schvaleni.get(m, prvni_bod.get(m))
    s["pred"] = hranice is None or i < hranice
    den = m + (s["datum"],)
    s["pred_dne"] = den not in prvni_bod_dne or i < prvni_bod_dne[den]

schuze = sorted({(s["obdobi"], s["schuze"]) for s in rows})
detekce = {o: [sum(m in schvaleni for m in schuze if m[0] == o), sum(m[0] == o for m in schuze)] for o in NAZ}


def souhrn(o, do=None, od=None):
    R = [s for s in rows if s["obdobi"] == o and (do is None or s["date"] <= do) and (od is None or s["date"] >= od)]
    mesice = {(s["date"].year, s["date"].month) for s in R}
    a, b = min(mesice), max(mesice)
    nm = (b[0] - a[0]) * 12 + b[1] - a[1] + 1
    X = [s for s in R if not s["chair"]]
    h = lambda cond: round(sum(s["min"] for s in X if cond(s)) / 60)
    hm = lambda cond: round(sum(s["min"] for s in X if cond(s)) / 60 / nm, 1)
    dny = {s["date"] for s in R}
    noci = {s["date"] for s in R if int(s["od_t"]) >= 1260 or int(s["do_t"]) > 1260}
    recnici = collections.Counter()
    for s in X:
        recnici[osoby.get(s["id_osoba"], s["label"])] += s["min"]
    return {
        "od": str(min(s["date"] for s in R)), "do": str(max(s["date"] for s in R)), "mesicu": nm,
        "h_mesicne": hm(lambda s: True), "h_mesicne_koalice": hm(lambda s: s["strana"] == "koalice"),
        "h_mesicne_opozice": hm(lambda s: s["strana"] == "opozice"),
        "mimo_bod_h_mesicne_opozice": hm(lambda s: s["mimo"] and s["strana"] == "opozice"),
        "pred_schvalenim_h": h(lambda s: s["pred"]), "pred_schvalenim_h_opozice": h(lambda s: s["pred"] and s["strana"] == "opozice"),
        "pred_schvalenim_prednostni_h": h(lambda s: s["pred"] and s["prio"]),
        "pred_schvalenim_prednostni_h_opozice": h(lambda s: s["pred"] and s["prio"] and s["strana"] == "opozice"),
        "od_zahajeni_dne_po_prvni_bod_h": h(lambda s: s["pred_dne"]),
        "jednacich_dni_mesicne": round(len(dny) / nm, 1), "dni_po_21_h": len(noci),
        "recnici_min_mesicne": {k: round(v / nm) for k, v in recnici.most_common(12)},
    }


def po_14_mesicich(z):
    """Poslední den čtrnáctého kalendářního měsíce od začátku období (u období od 2025: prosinec 2026)."""
    m = z.month - 1 + 14
    return dt.date(z.year + m // 12, m % 12 + 1, 1) - dt.timedelta(days=1)


res = {"schuze_se_zachycenym_schvalenim_[nalezeno, celkem]": detekce,
       "cela_obdobi": {NAZ[o]: souhrn(o) for o in NAZ},
       "prvnich_14_mesicu": {NAZ[o]: souhrn(o, do=po_14_mesicich(ZACATEK[o])) for o in NAZ},
       "2021_az_brezen_2025": souhrn("2021ps", do=dt.date(2025, 3, 31)),
       "od_voleb_2025_do_cervna_2026": souhrn("2025ps", do=dt.date(2026, 6, 30)),
       "po_novele_od_15_9_2026": souhrn("2025ps", od=dt.date(2026, 9, 15))}

pocet = collections.Counter()
for (obd, _), v in kluby.items():
    if obd == "2025ps":
        for a, b, z in v:
            if a <= dt.date(2026, 6, 1) <= b:
                pocet[z] += 1
hod = collections.Counter()
for s in rows:
    if s["obdobi"] == "2025ps" and not s["chair"] and s["klub"] in pocet:
        hod[s["klub"]] += s["min"] / 60
res["od_voleb_2025_hodin_na_poslance_podle_klubu"] = {k: round(v / pocet[k], 1) for k, v in hod.most_common()}

txt = json.dumps(res, ensure_ascii=False, indent=1)
print(txt)
if OUT:
    open(OUT, "w", encoding="utf-8").write(txt)
