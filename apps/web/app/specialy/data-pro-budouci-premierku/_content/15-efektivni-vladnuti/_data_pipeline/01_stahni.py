"""Stáhne z psp.cz to, co chybí v místním archivu stenozáznamů (jen čtení veřejných stránek).

python 01_stahni.py <archiv_20261210> <cil> <rozbalena_opendata>

<cil>/2010ps a <cil>/2013ps: ZIPy celých schůzí; <cil>/2021ps a <cil>/2025ps: jednotlivé stránky,
které jsou v steno.unl, ale v archivu chybějí.
"""
import os, re, sys, time, urllib.request, zipfile

arch, cil, od = sys.argv[1:4]


def nacti(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "research-fetch"}), timeout=60).read()


for obd in ("2010ps", "2013ps"):
    d = os.path.join(cil, obd)
    os.makedirs(d, exist_ok=True)
    zaklad = f"https://www.psp.cz/eknih/{obd}/stenprot/zip/"
    for f in re.findall(r'href="(\d+schuz\.zip)"', nacti(zaklad).decode("cp1250", "replace")):
        p = os.path.join(d, f)
        if not os.path.exists(p):
            open(p, "wb").write(nacti(zaklad + f))
            time.sleep(0.3)
    print(obd, "hotovo")

for obd, org in (("2021ps", "173"), ("2025ps", "174")):
    mame = {}
    for n in os.listdir(os.path.join(arch, obd)):
        m = re.fullmatch(r"(\d{3})schuz(\.zip)?", n)
        if m:
            p = os.path.join(arch, obd, n)
            jm = zipfile.ZipFile(p).namelist() if n.endswith(".zip") else os.listdir(p)
            mame[int(m.group(1))] = {int(x[4:7]) for x in jm if re.fullmatch(r"s\d{6}\.htm", x)}
    for l in open(os.path.join(od, "steno.unl"), encoding="cp1250"):
        f = l.split("|")
        if f[1] != org or int(f[3]) in mame.get(int(f[2]), set()):
            continue
        s, t = int(f[2]), int(f[3])
        d = os.path.join(cil, obd, f"{s:03d}schuz")
        os.makedirs(d, exist_ok=True)
        jm = f"s{s:03d}{t:03d}.htm"
        p = os.path.join(d, jm)
        if not os.path.exists(p):
            try:
                open(p, "wb").write(nacti(f"https://www.psp.cz/eknih/{obd}/stenprot/{s:03d}schuz/{jm}"))
            except Exception as e:
                print("chybí", jm, e)
            time.sleep(0.2)
    print(obd, "hotovo")
