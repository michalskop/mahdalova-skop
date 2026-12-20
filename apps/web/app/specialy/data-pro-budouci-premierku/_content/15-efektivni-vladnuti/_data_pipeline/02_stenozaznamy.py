"""Stenozáznamy PSP 2010–2026 -> jeden řádek na úsek řeči jednoho řečníka.

Vstupy (parametry): archiv 2017–2026, složka s doplňky a s 2010ps/2013ps, rozbalená opendata, výstupní CSV.
"""
import csv, html, os, re, sys, zipfile

arch, dopl, od, out = sys.argv[1:5]
OBD = {"2010ps": "170", "2013ps": "171", "2017ps": "172", "2021ps": "173", "2025ps": "174"}
ORG = set(OBD.values())


def unl(name):
    with open(os.path.join(od, name), encoding="cp1250") as f:
        for line in f:
            yield line.rstrip("\n").split("|")


steno, ids_org = {}, {}
for f in unl("steno.unl"):
    if f[1] in ORG:
        a = int(f[6]) if f[6].lstrip("-").isdigit() else -1
        b = int(f[7]) if f[7].lstrip("-").isdigit() else -1
        steno[(f[1], int(f[2]), int(f[3]))] = (f[0], f[4], a, b)
        ids_org[f[0]] = f[1]
rec = {}
for f in unl("rec.unl"):
    if f[0] in ids_org:
        rec.setdefault(f[0], {})[int(f[2])] = (f[1], f[3], f[4])

SPK = re.compile(r'^\s*(?:<b>\s*)*<a [^>]*>([^<]{3,120})</a>\s*(?:</b>\s*)*:+', re.S)
NOTE = re.compile(r"\(([^()]{2,400})\)")
TAG = re.compile(r"<[^>]+>")
# předsedající oznamuje, že pořad schůze je schválen
SCHV = re.compile(
    r"(pořad\w*[^.]{0,80}?\b(byl|je|jsme)\b[^.]{0,30}?schv[áa]l(en|ili)\b)|"
    r"(\bschválili jsme[^.]{0,40}?pořad)|"
    r"(pořad schůze[^.]{0,40}?schválen)", re.I)
NESCHV = re.compile(r"(nebyl|neschválili|neschválen|grémi|pokud|bude-li|budeme|byl-li)", re.I)


def clean(s):
    s = html.unescape(TAG.sub(" ", s)).replace("\xa0", " ")
    return re.sub(r"\s+", " ", s).strip()


def zdroje(obd):
    """schůze -> {jméno stránky: funkce pro načtení}; doplňky přebíjejí nic, jen doplňují."""
    z = {}
    for root in (dopl, arch):
        d = os.path.join(root, obd)
        if not os.path.isdir(d):
            continue
        for n in sorted(os.listdir(d)):
            m = re.fullmatch(r"(\d{3})schuz(\.zip)?", n)
            if not m:
                continue
            s, p = int(m.group(1)), os.path.join(d, n)
            if m.group(2):
                zf = zipfile.ZipFile(p)
                for x in zf.namelist():
                    if re.fullmatch(r"s\d{6}\.htm", x):
                        z.setdefault(s, {}).setdefault(x, (lambda zf=zf, x=x: zf.read(x)))
            else:
                for x in os.listdir(p):
                    if re.fullmatch(r"s\d{6}\.htm", x):
                        z.setdefault(s, {}).setdefault(x, (lambda q=os.path.join(p, x): open(q, "rb").read()))
    return z


cols = ["obdobi", "schuze", "turn", "datum", "od_t", "do_t", "k", "id_osoba", "id_bod", "druh", "label", "slov", "schvaleni", "veta"]
n = bez = 0
with open(out, "w", newline="", encoding="utf-8") as fo:
    w = csv.DictWriter(fo, fieldnames=cols)
    w.writeheader()
    for obd, org in OBD.items():
        for schuze, pages in sorted(zdroje(obd).items()):
            cur = None
            buf = []
            for pn in sorted(pages):
                turn = int(pn[4:7])
                raw = pages[pn]().decode("cp1250", errors="replace")
                st = next((raw.index(s) + len(s) for s in ("<!-- eh -->", "<!-- ex -->", "<body") if s in raw), None)
                en = next((raw.index(s, st) for s in ("<!-- sf -->", "<!-- sy -->", "</body>") if st is not None and s in raw[st:]), None)
                if st is None or en is None:
                    bez += 1
                    continue
                key = (org, schuze, turn)
                if key not in steno:
                    bez += 1
                    continue
                ids_, datum, a, b = steno[key]
                r = rec.get(ids_, {})
                k = 0
                segs = []
                for par in re.split(r"<p[^>]*>|<br>\s*<br>", raw[st:en]):
                    sm = SPK.match(par)
                    if sm:
                        k += 1
                        io, ib, druh = r.get(k, ("", "", ""))
                        cur = {"label": clean(sm.group(1)), "id_osoba": io, "id_bod": ib, "druh": druh}
                        segs.append(dict(cur, k=k, slov=0, text=[]))
                        par = par[sm.end():]
                    text = clean(par)
                    if not text or cur is None:
                        continue
                    if not segs:  # pokračování projevu z předchozí stránky
                        segs.append(dict(cur, k=0, slov=0, text=[]))
                    segs[-1]["slov"] += len(NOTE.sub(" ", text).split())
                    segs[-1]["text"].append(text)
                for s in segs:
                    officer = s["label"].startswith(("Předsed", "Místopřed", "Místropřed")) and " PSP " in s["label"]
                    chair = (s["druh"] in ("2", "4") or s["label"].startswith("Předsedající")
                             or (officer and (s["druh"] in ("", "0", "1") or obd == "2010ps")))
                    t = " ".join(s["text"])
                    schv = 0
                    veta = ""
                    if chair:
                        for m in SCHV.finditer(t):
                            okno = t[max(0, m.start() - 60):m.end() + 10]
                            if not NESCHV.search(okno):
                                schv = 1
                                veta = t[max(0, m.start() - 120):m.end() + 40]
                                break
                    w.writerow({"obdobi": obd, "schuze": schuze, "turn": turn, "datum": datum, "od_t": a, "do_t": b,
                                "k": s["k"], "id_osoba": s["id_osoba"], "id_bod": s["id_bod"], "druh": s["druh"],
                                "label": s["label"], "slov": s["slov"], "schvaleni": schv, "veta": veta})
                    n += 1
        print(obd, "hotovo", n, flush=True)
print("úseků", n, "stránek bez obsahu/steno", bez)
