"""Krok 2: rozparsuje stenozáznamy Sněmovny na vystoupení a poznámky stenografů.

Vstup (archiv statisticka-data/cesko, odkaz csu-data; najde se sám, jinak proměnná CSU_DATA):
  parlament/psp-stenoprotokoly/20261210/{2017ps,2021ps,2025ps}/NNNschuz.zip
      komprimované stenozáznamy po schůzích, https://www.psp.cz/eknih/<obd>/stenprot/zip/
  parlament/psp-stenoprotokoly/20261210/{2021ps,2025ps}/NNNschuz/sNNNTTT.htm
      schůze, ke kterým psp.cz zip nemá (2021: 147.; 2025: 24.–39.), stažené po stránkách z
      https://www.psp.cz/eknih/<obd>/stenprot/NNNschuz/sNNNTTT.htm (01_stahni.sh)
  parlament/psp-stenoprotokoly/20261210/opendata/raw/{steno,rec}.unl
      otevřená data „Stenozáznamy“, https://www.psp.cz/eknih/cdrom/opendata/steno.zip
      (rec.unl: řečník = id_osoba podle pořadí kotvy na stránce; steno.unl: datum stránky)
Výstup (do archivu, je velký a do gitu nepatří):
  parlament/psp-stenoprotokoly/20261210/odvozene/vystoupeni.csv  jeden úsek řeči jednoho řečníka
  parlament/psp-stenoprotokoly/20261210/odvozene/poznamky.csv   každá závorková poznámka stenografa
"""
import csv, html, os, re, sys, zipfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")


def najdi_archiv() -> Path:
    if os.environ.get("CSU_DATA"):
        return Path(os.environ["CSU_DATA"])
    for p in Path(__file__).resolve().parents:
        for k in (p / "csu-data", p / "statisticka-data" / "cesko"):
            if k.exists():
                return k
    raise SystemExit("Archiv csu-data nenalezen – nastav CSU_DATA")


BASE = najdi_archiv() / "parlament/psp-stenoprotokoly/20261210"
OUT = BASE / "odvozene"
OBD = {"2017ps": "172", "2021ps": "173", "2025ps": "174"}  # id_organ volebního období

steno = {}
for line in open(BASE / "opendata/raw/steno.unl", encoding="cp1250"):
    f = line.split("|")
    steno[(f[1], int(f[2]), int(f[3]))] = (f[0], f[4])
rec = {}
for line in open(BASE / "opendata/raw/rec.unl", encoding="cp1250"):
    f = line.split("|")
    rec.setdefault(f[0], {})[int(f[2])] = f[1]

# řečník: <a ...>Poslankyně Jana Nováková</a>: (formát se liší podle období: <b>, ::)
SPK = re.compile(r'^\s*(?:<b>\s*)*<a [^>]*>([^<]{3,120})</a>\s*(?:</b>\s*)*:+', re.S)
NOTE = re.compile(r"\(([^()]{2,400})\)")
TAG = re.compile(r"<[^>]+>")


def clean(s):
    s = html.unescape(TAG.sub(" ", s)).replace("\xa0", " ")
    return re.sub(r"\s+", " ", s).strip()


vys, poz, bez_obsahu = [], [], 0
for obd, org in OBD.items():
    zdroje = {int(p.name[:3]): p for p in (BASE / obd).iterdir() if re.fullmatch(r"\d{3}schuz(\.zip)?", p.name)}
    for schuze, z in sorted(zdroje.items()):
        if z.suffix == ".zip":
            zf = zipfile.ZipFile(z); names = zf.namelist(); read = zf.read
        else:
            names = [p.name for p in z.iterdir()]; read = lambda n, z=z: (z / n).read_bytes()
        cur = None
        for pn in sorted(n for n in names if re.fullmatch(r"s\d{6}\.htm", n)):
            turn = int(pn[4:7])
            raw = read(pn).decode("cp1250", errors="replace")
            st = next((raw.index(s) + len(s) for s in ("<!-- eh -->", "<!-- ex -->", "<body") if s in raw), None)
            en = next((raw.index(s, st) for s in ("<!-- sf -->", "<!-- sy -->", "</body>") if st is not None and s in raw[st:]), None)
            if st is None or en is None:
                bez_obsahu += 1; continue  # prázdné soubory navíc v zipu 112. schůze (2021)
            id_steno, datum = steno.get((org, schuze, turn), ("", ""))
            ids = rec.get(id_steno, {})
            k = 0
            for par in re.split(r"<p[^>]*>|<br>\s*<br>", raw[st:en]):
                sm = SPK.match(par)
                if sm:
                    k += 1
                    cur = {"obdobi": obd, "schuze": schuze, "turn": turn, "datum": datum, "poradi": k,
                           "id_osoba": ids.get(k, ""), "label": clean(sm.group(1)), "slov": 0, "zacatek": ""}
                    vys.append(cur)
                    par = par[sm.end():]
                text = clean(par)
                if not text or cur is None:
                    continue
                for nm in NOTE.finditer(text):
                    n = nm.group(1).strip()
                    if re.match(r"(pokračuje|\d+[.:]\d+\s*hodin)", n):  # pokračování na další stránce, čas
                        continue
                    poz.append({"obdobi": obd, "schuze": schuze, "turn": turn, "vys_idx": len(vys) - 1, "text": n})
                cur["slov"] += len(NOTE.sub(" ", text).split())
                if len(cur["zacatek"]) < 300:
                    cur["zacatek"] = (cur["zacatek"] + " " + text)[:300].strip()

OUT.mkdir(exist_ok=True)
for name, rows in (("vystoupeni.csv", vys), ("poznamky.csv", poz)):
    with open(OUT / name, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader(); w.writerows(rows)
print(f"vystoupení {len(vys)}, poznámek {len(poz)}, bez id_osoba {sum(not v['id_osoba'] for v in vys)}, "
      f"stránek bez obsahu {bez_obsahu}")
