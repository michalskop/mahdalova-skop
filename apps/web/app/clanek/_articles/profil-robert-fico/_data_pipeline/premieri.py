"""Délka ve funkci předsedy vlády samostatné SR (od 1. 1. 1993) k 15. 10. 2026 (datum dílu).

Zdroj: Úrad vlády SR, História vlád SR, https://www.vlada.gov.sk/vlada-sr/historia-vlad-sr/
(staženo 29. 11. 2026). Skript stránku stáhne a ověří, že v ní jsou uvedená data.
Stránka neuvádí samostatný oddíl pro 2. vládu M. Dzurindy (2002–2006) ani pro
4. vládu R. Fica; tyto úseky jsou odvozené z navazujících dat (viz poznámky).
Spuštění: python premieri.py
"""
import datetime as dt, re, sys, urllib.request, html

URL = "https://www.vlada.gov.sk/vlada-sr/historia-vlad-sr/"
KONEC = dt.date(2026, 10, 15)  # stav k datu dílu (zakonzervováno 30. 11. 2026, dřív 29. 11. 2026)
VZNIK_SR = dt.date(1993, 1, 1)

# (premiér, od, do, řetězec, který musí být na stránce, poznámka)
USEKY = [
    ("Vladimír Mečiar", "24.6.1992", "15.3.1994", "24.6.1992 - 15.3.1994", "počítáno až od 1. 1. 1993"),
    ("Jozef Moravčík", "15.3.1994", "13.12.1994", "15.3.1994 - 13.12.1994", ""),
    ("Vladimír Mečiar", "13.12.1994", "30.10.1998", "13.12.1994 - 30.10.1998", ""),
    ("Mikuláš Dzurinda", "30.10.1998", "15.10.2002", "30.10.1998 - 15.10.2002", ""),
    ("Mikuláš Dzurinda", "16.10.2002", "4.7.2006", "4.7.2006", "2. vláda: na stránce bez oddílu; od konce 1. vlády do nástupu Fica 4. 7. 2006"),
    ("Robert Fico", "4.7.2006", "8.7.2010", "od 4. 7. 2006 do 8. 7. 2010 predseda vlády", ""),
    ("Iveta Radičová", "9.7.2010", "4.4.2012", "9.7.2010 - 4.4.2012", ""),
    ("Robert Fico", "4.4.2012", "22.3.2018", "od 23. marca 2016 do 22. marca 2018", "2. a 3. vláda (4.4.2012 - 23.3.2016, pak do 22. 3. 2018)"),
    ("Peter Pellegrini", "22.3.2018", "20.3.2020", "predseda vlády SR od 22. marca 2018", ""),
    ("Igor Matovič / Eduard Heger", "21.3.2020", "15.5.2023", "21.3.2020 - 15.5.2023", "Matovič a Heger v jedné vládě, sečteno dohromady jako horní mez"),
    ("Ľudovít Ódor", "16.5.2023", "24.10.2023", "16.5.2023 - 24.10.2023", ""),
    ("Robert Fico", "25.10.2023", None, "24.10.2023", "4. vláda: den po skončení Ódorovy vlády, trvá"),
]

def d(s):
    den, mes, rok = [int(x) for x in s.split(".")]
    return dt.date(rok, mes, den)

def main():
    try:
        req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0"})
        t = urllib.request.urlopen(req, timeout=30).read().decode("utf8")
        t = html.unescape(re.sub(r"<[^>]+>", "\n", t))
        t = re.sub(r"[ \t]+", " ", t)
        chybi = [u[3] for u in USEKY if u[3] not in t]
        print("Kontrola dat na stránce:", "OK" if not chybi else f"CHYBÍ {chybi}")
    except Exception as e:
        print("Stránku se nepodařilo stáhnout, počítám z pevných dat:", e, file=sys.stderr)
    soucty = {}
    for jmeno, od, do, _, _ in USEKY:
        a = max(d(od), VZNIK_SR)
        b = d(do) if do else KONEC
        soucty[jmeno] = soucty.get(jmeno, 0) + (b - a).days
    for jmeno, dny in sorted(soucty.items(), key=lambda x: -x[1]):
        print(f"{jmeno:30s} {dny:6d} dní  ({dny/365.25:4.1f} roku)")

if __name__ == "__main__":
    main()
