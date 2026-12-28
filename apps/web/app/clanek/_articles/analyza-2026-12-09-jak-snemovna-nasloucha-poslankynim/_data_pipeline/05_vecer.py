"""Krok 5: mluví poslankyně méně večer a v noci? (hypotéza Kateřiny 10. 12. 2026)

Každá stránka stenozáznamu (sNNNTTT.htm = schůze NNN, úsek TTT) začíná časem „(HH.MM hodin)“.
Vystoupení dostane čas začátku stránky, na které začíná (sloupec turn ve vystoupeni.csv).
Počítáme podíl poslankyň na slovech pronesených u pultu jako poslanec/poslankyně podle denní doby
a stejně podíl poslankyň na poslancích, kteří v té době vůbec mluvili.
Výstup: vecer.json + výpis na konec vystup.txt.
"""
import csv, json, re, sys, zipfile, collections
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
ST = None
for kand in [Path("C:/Users/datov/Desktop/datatimes/statisticka-data/cesko")]:
    if (kand / "parlament/psp-stenoprotokoly/20261210").exists(): ST = kand / "parlament/psp-stenoprotokoly/20261210"
assert ST, "archiv stenozáznamů nenalezen"
CAS = re.compile(r"\((\d{1,2})\.(\d{2}) hodin")

def stranky(obd):
    """(schůze, úsek) → čas začátku stránky v minutách od půlnoci"""
    out = {}
    def zpracuj(nazev, data):
        m = re.search(r"s(\d{3})(\d{3})\.htm$", nazev)
        if not m: return
        c = CAS.search(data.decode("cp1250", "replace"))
        if c: out[(int(m.group(1)), int(m.group(2)))] = int(c.group(1)) * 60 + int(c.group(2))
    for z in sorted((ST / obd).glob("*.zip")):
        with zipfile.ZipFile(z) as zf:
            for n in zf.namelist(): zpracuj(n, zf.read(n))
    for f in sorted((ST / obd).glob("*schuz/s*.htm")): zpracuj(f.name, f.read_bytes())
    return out

PASMA = [("do 18 h", 0, 18 * 60), ("18–21 h", 18 * 60, 21 * 60), ("po 21 h", 21 * 60, 24 * 60)]
V = list(csv.DictReader(open(ST / "odvozene/vystoupeni.csv", encoding="utf-8")))
cas = {o: stranky(o) for o in ("2017ps", "2021ps", "2025ps")}
NAZEV = {"2017ps": "2017–2021", "2021ps": "2021–2025", "2025ps": "od 2025"}
vys, chybi = {}, collections.Counter()
for o in cas:
    sl = collections.defaultdict(lambda: [0, 0]); lide = collections.defaultdict(lambda: [set(), set()])
    for v in V:
        if v["obdobi"] != o: continue
        role = v["label"].split()[0]
        if role not in ("Poslanec", "Poslankyně"): continue
        t = cas[o].get((int(v["schuze"]), int(v["turn"])))
        if t is None: chybi[o] += 1; continue
        # jednání po půlnoci (0–6 h) patří k předchozímu večeru
        p = "po 21 h" if t < 6 * 60 else next(n for n, a, b in PASMA if a <= t < b)
        z = role == "Poslankyně"
        sl[p][z] += int(v["slov"]); lide[p][z].add(v["id_osoba"])
    vys[o] = {p: {"slov": sum(sl[p]), "zeny_slova_pct": round(100 * sl[p][1] / sum(sl[p]), 1) if sum(sl[p]) else None,
                  "mluvilo_zen": len(lide[p][1]), "mluvilo_muzu": len(lide[p][0])} for p, _, _ in PASMA}
log = ["\n--- 5) Podíl poslankyň na slovech podle denní doby (čas začátku stránky stenozáznamu) ---"]
for o, x in vys.items():
    log.append(f"{NAZEV[o]}: " + "; ".join(f"{p}: {x[p]['zeny_slova_pct']} % slov ({x[p]['slov']:,} slov, mluvilo {x[p]['mluvilo_zen']} žen a {x[p]['mluvilo_muzu']} mužů)" for p, _, _ in PASMA)
               + f"; vystoupení bez času: {chybi[o]}")
print("\n".join(log))
(HERE / "vecer.json").write_text(json.dumps(vys, ensure_ascii=False, indent=1), encoding="utf-8")
with open(HERE / "vystup.txt", "a", encoding="utf-8") as f: f.write("\n".join(log) + "\n")
