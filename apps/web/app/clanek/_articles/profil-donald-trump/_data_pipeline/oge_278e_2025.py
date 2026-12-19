"""Přepočet kryptoměnových příjmů a vyrovnání z Trumpova majetkového přiznání za rok 2025.

Zdroj: OGE Form 278e, Annual, Year 2025, Donald J. Trump (OGE přijal 29. 6. 2026,
zveřejněno 30. 6. 2026, 927 stran). Tisková zpráva OGE:
https://www.oge.gov/web/oge.nsf/News+Releases/B8B9EA45F5EB86EC85258E2600701B77?opendocument
PDF: https://oge.box.com/shared/static/zycb5i2ny8kssm51uzqm8ygyq2zkpkqq.pdf

Použití:  python oge_278e_2025.py [cesta_k_pdf]
Bez argumentu PDF stáhne do dočasné složky (PDF se do gitu nedává).
Potřebuje pypdf. Řádky formuláře (Schedule 1 for Part 2, s. 848, 855, 856 a 869 PDF)
se hledají podle textu a částky se vytahují z extrahovaného textu stránky.
"""
import os
import re
import sys
import tempfile
import urllib.request

PDF_URL = "https://oge.box.com/shared/static/zycb5i2ny8kssm51uzqm8ygyq2zkpkqq.pdf"


def nacti_pdf():
    if len(sys.argv) > 1:
        return sys.argv[1]
    cesta = os.path.join(tempfile.gettempdir(), "trump_oge_278e_2025.pdf")
    if not os.path.exists(cesta):
        req = urllib.request.Request(PDF_URL, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as r, open(cesta, "wb") as f:
            f.write(r.read())
    return cesta


def castky(text):
    return [int(m.replace(",", "").split(".")[0]) for m in re.findall(r"\$ ([\d,]+(?:\.\d\d)?)", text)]


def main():
    from pypdf import PdfReader

    r = PdfReader(nacti_pdf())
    print("Stran:", len(r.pages))
    s855 = r.pages[854].extract_text()  # Page 8 of 23 (řádky 118–124.8)
    s856 = r.pages[855].extract_text()  # Page 9 of 23 (řádky 124.9–135)
    s848 = r.pages[847].extract_text()  # Page 1 of 23 (CIC Digital, řádek 21)
    s869 = r.pages[868].extract_text()  # Page 22 of 23 (řádek 431 Legal Settlements)

    # --- DT Marks Defi LLC (řádek 124): podíl 38,25 % ve WLF Holdco; vlastníci
    #     DTTM Operations LLC 69 %, Trump Family Members 30 %, DT Marks Defi Member Corp 1 %
    blok = s855[s855.find("DT Marks Defi LLC"):]
    assert "38.25%" in blok and "Trump Family Members 30%" in blok
    prodej_podilu = castky(blok[blok.find("Sale of Equity"):blok.find("Token Sales")])
    assert prodej_podilu == [65_625_000], prodej_podilu

    # Proceeds from token sales distributed by World Liberty Financial: řádky 124.3–124.12
    tok = []
    for t in (blok, s856[:s856.find("DT Marks Defi Member Corp")]):
        for kus in re.split(r"(?=Cryptocurrency Wallet|Token Sales See line|Etherium staked)", t):
            if "Token sales" in kus or kus.startswith("Token Sales"):
                tok += castky(kus)
    ocekavane = [236_250_000, 42_250_000, 56_036_445, 150_606_931, 33_462_160,
                 2_754_611, 2_608_773, 1_930_440, 810_716, 100_245]
    assert tok == ocekavane, tok
    tokeny = sum(tok)

    # --- CIC Digital LLC (řádek 21, „License fees for NFT's and meme coins“),
    #     100 % The Donald J. Trump Revocable Trust: licence s Celebration Coins
    assert "CIC Digital LLC (License fees for NFT's and meme" in s848
    j = s848.find("License agreement with Celebration Coins")
    royalty = castky(s848[j:j + 200])[0]
    assert royalty == 635_068_835

    # --- Vyrovnání (řádek 431)
    vyr = castky(s869[s869.find("Legal Settlements"):s869.find("Trademarks reported")])
    assert vyr == [8_000_000, 16_000_000, 16_000_000, 24_500_000, 22_000_000], vyr
    # 431.1 X Corp 8 mil. (bez poznámky o příjemci); 431.2 ABC 16 mil., 431.3 CBS 16 mil.,
    # 431.4 Meta 24,5 mil. -> „net proceeds paid to The Donald J. Trump Presidential Library
    # Foundation“; 431.5 YouTube/Alphabet 22 mil. -> „proceeds paid to The Trust for the National Mall“
    assert s869.count("Presidential Library") >= 3 and "Trust for the National Mall" in s869

    # --- DT Marks SC LLC (řádek 114, s. 854 PDF): 38,25 % ve Stablecoin Holdco LLC
    #     („Stablecoin business“, Miami); vlastníci jako u DT Marks Defi (69 % / 30 % / 1 %)
    s854 = r.pages[853].extract_text()
    b = s854[s854.find("DT Marks SC LLC"):s854.find("DT Marks SC Member Corp See")]
    assert "Stablecoin Holdco LLC (38.25% ownership)" in b and "Trump Family Members 30%" in b
    stablecoin = castky(b)
    assert stablecoin == [196_875_000], stablecoin

    krypto_bez_sc = tokeny + prodej_podilu[0] + royalty
    krypto = krypto_bez_sc + stablecoin[0]
    print(f"WLF tokeny (124.3–124.12, 10 položek): {tokeny:>14,} USD")
    print(f"  z toho řádek 124.3 'Token Sales':      {tok[0]:>14,} USD")
    print(f"WLF prodej podílu (124.2):             {prodej_podilu[0]:>14,} USD")
    print(f"Celebration Coins royalties (21.6):    {royalty:>14,} USD")
    print(f"Stablecoin Holdco – prodej podílů (114): {stablecoin[0]:>12,} USD")
    print(f"Krypto bez stablecoinu:                {krypto_bez_sc:>14,} USD")
    print(f"Krypto celkem:                         {krypto:>14,} USD")
    print(f"Vyrovnání celkem (431.1–431.5):        {sum(vyr):>14,} USD")
    print(f"  z toho knihovní nadace (ABC, CBS, Meta): {16_000_000 + 16_000_000 + 24_500_000:,} USD")
    print(f"  Trust for the National Mall (YouTube):  {22_000_000:,} USD")
    print(f"  X Corp (příjemce neuveden):             {8_000_000:,} USD")


if __name__ == "__main__":
    main()
