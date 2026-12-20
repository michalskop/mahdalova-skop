"""Dotace skupiny Agrofert podle konsolidovaných výročních zpráv (tis. Kč, přijaté platby).

Použití: python skript_agrofert-dotace.py <složka s PDF výročních zpráv>
Potřebuje program pdftotext (poppler). Čísla jsou opsaná z přílohy "Dotace" a skript
u každého ověří, že se v textu příslušné zprávy opravdu vyskytuje.
"""
import re
import subprocess
import sys
from pathlib import Path

# rok: (provozní, investiční, soubor se zprávou, ze které číslo pochází)
DATA = {
    2014: (1_023_454, 561_526, "agrofert_vz2015.pdf"),  # srovnávací údaj ve zprávě za 2015
    2015: (802_095, 665_099, "agrofert_vz2015.pdf"),
    2016: (1_130_776, 371_818, "agrofert_vz2016.pdf"),
    2017: (1_347_444, 607_045, "agrofert_vz2017.pdf"),  # zpráva za 2018 uvádí provozní 1 351 456
    2018: (1_517_256, 276_987, "agrofert_vz2018.pdf"),
    2019: (1_619_756, 354_382, "agrofert_vz2019.pdf"),
    2020: (1_243_975, 291_733, "agrofert_vz2020.pdf"),
    2021: (1_870_984, 382_196, "agrofert_vz2021.pdf"),
    2025: (1_331_139, 401_559, "agrofert_agrofert_vyrocni-zprava-2025-konsolidovana.pdf"),
}


def text_of(pdf: Path) -> str:
    out = subprocess.run(
        ["pdftotext", "-layout", "-enc", "UTF-8", str(pdf), "-"],
        check=True, capture_output=True,
    ).stdout.decode("utf-8", errors="ignore")
    return re.sub(r"[ \t\u00a0]+", " ", out)


def cz(n: int) -> str:
    return f"{n:,}".replace(",", " ")


def main() -> None:
    folder = Path(sys.argv[1])
    cache: dict[str, str] = {}
    missing = []
    for year, (op, inv, name) in DATA.items():
        text = cache.setdefault(name, text_of(folder / name))
        for value in (op, inv):
            if cz(value) not in text:
                missing.append(f"{year}: {cz(value)} není v {name}")
        print(f"{year}: provozní {cz(op):>10}  investiční {cz(inv):>8}  celkem {cz(op + inv):>10}")
    if missing:
        sys.exit("NESOUHLASÍ:\n" + "\n".join(missing))

    years = range(2014, 2022)
    op = sum(DATA[y][0] for y in years)
    inv = sum(DATA[y][1] for y in years)
    print(f"2014–2021 (8 let): provozní {cz(op)}, investiční {cz(inv)}, celkem {cz(op + inv)} tis. Kč")


if __name__ == "__main__":
    main()
