"""Přepočet volebních čísel v profilu Ivana Gašparoviče.

Zdroj: Štatistický úrad SR, voľba prezidenta 2004 (staženo 29. 11. 2026)
- 1. kolo (3. 4. 2004):  http://volby.statistics.sk/prez/prez2004/prezident/prezident_obv/files/tab5.pdf
- 2. kolo (17. 4. 2004): http://volby.statistics.sk/prez/prez2004/prezident/prezident_obv/results/tab10.jsp.htm
Pozn.: ŠÚ SR podíly uřezává na dvě desetinná místa. V textu uvádíme hodnotu ŠÚ.
Spuštění: python volby.py
"""

K1 = {"platne": 1_986_214, "Mečiar": 650_242, "Gašparovič": 442_564, "Kukan": 438_920}
K2 = {"Gašparovič": 1_079_592, "Mečiar": 722_368}

import sys
sys.stdout.reconfigure(encoding="utf-8")

if __name__ == "__main__":
    for k in ("Mečiar", "Gašparovič", "Kukan"):
        print(f"K1 {k}: {100 * K1[k] / K1['platne']:.3f} %")
    print(f"Rozdíl Gašparovič − Kukan v K1: {K1['Gašparovič'] - K1['Kukan']} hlasů")
    k2 = sum(K2.values())
    print(f"K2 platné: {k2}, Gašparovič {100 * K2['Gašparovič'] / k2:.3f} %")
