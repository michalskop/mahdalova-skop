"""Vloží data z out/ do šablon templates/*.html a uloží hotové vložky do složky článku."""
import json
from pathlib import Path

HERE = Path(__file__).parent
ART = HERE.parent
T = HERE / "templates"
common = (T / "_common.html").read_text(encoding="utf-8")
model = json.loads((HERE / "out" / "model.json").read_text(encoding="utf-8"))
districts = json.loads((HERE / "out" / "districts.json").read_text(encoding="utf-8"))
mp = json.loads((HERE / "out" / "map.json").read_text(encoding="utf-8"))
h = model["hist"]

slim = [{k: d[k] for k in ("id", "st", "n", "pvi", "p", "b", "incb", "fx", "inc", "win", "dn", "rn", "dp", "rp")} for d in districts]

data = {
    "simulace": {"__DATA__": h},
    "vyvoj": {"__DATA__": model["series"]},
    "jistota": {"__DATA__": {"cats": model["cats"], "actual": {"d": h["actual_d"], "r": h["actual_r"], "tbd": h["tbd"]}}},
    "mapa": {"__DATA__": slim, "__MAP__": mp},
    "souboj": {"__DATA__": {"districts": slim, "polls": model["polls_t"],
                            "sigma_dist": model["params"]["sigma_dist"], "start": model["race"]["id"]}},
}
for name, repl in data.items():
    s = (T / f"{name}.html").read_text(encoding="utf-8")
    for k, v in repl.items():
        s = s.replace(k, json.dumps(v, ensure_ascii=False, separators=(",", ":")))
    out = ART / f"{name}.html"
    out.write_text(common + s, encoding="utf-8")
    print(out.name, round(out.stat().st_size / 1024), "kB")
