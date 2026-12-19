"""Přepočet volebních čísel v profilu Rudolfa Schustera.

Zdroj: Štatistický úrad SR, výsledky voľby prezidenta (staženo 29. 11. 2026)
- 1999, 1. kolo (15. 5. 1999): http://volby.statistics.sk/prez/prez1999/prezid99/results/tab6.jsp.htm
- 1999, 2. kolo (29. 5. 1999): http://volby.statistics.sk/prez/prez1999/prezid99/results/tab10.jsp.htm
- 2004, 1. kolo (3. 4. 2004):  http://volby.statistics.sk/prez/prez2004/prezident/prezident_obv/files/tab5.pdf
Pozn.: ŠÚ SR podíly uřezává na dvě desetinná místa (Schuster 1999: ŠÚ 47,37 %,
zaokrouhleně 47,38 %). V textu uvádíme hodnotu ŠÚ.
Spuštění: python volby.py
"""

R1999_K1 = {"platne": 2_948_402, "Schuster": 1_396_950, "Mečiar": 1_097_956}
R1999_K2 = {"Schuster": 1_727_481, "Mečiar": 1_293_642}
R2004_K1 = {"platne": 1_986_214, "Mečiar": 650_242, "Gašparovič": 442_564,
            "Kukan": 438_920, "Schuster": 147_549}


def pct(a, b):
    return 100 * a / b


import sys
sys.stdout.reconfigure(encoding="utf-8")

if __name__ == "__main__":
    print(f"1999 K1 Schuster: {pct(R1999_K1['Schuster'], R1999_K1['platne']):.3f} %")
    k2 = sum(R1999_K2.values())
    print(f"1999 K2 platné: {k2}, Schuster {pct(R1999_K2['Schuster'], k2):.3f} %")
    for k in ("Mečiar", "Gašparovič", "Kukan", "Schuster"):
        print(f"2004 K1 {k}: {pct(R2004_K1[k], R2004_K1['platne']):.3f} %")
    print(f"1999 K1 / 2004 K1 (Schuster): {R1999_K1['Schuster'] / R2004_K1['Schuster']:.2f}x  -> 'skoro desetkrát méně'")
    print(f"2004 K1 / 1999 K2 (Schuster): {pct(R2004_K1['Schuster'], R1999_K2['Schuster']):.1f} %  -> 'ani desetinu'")
