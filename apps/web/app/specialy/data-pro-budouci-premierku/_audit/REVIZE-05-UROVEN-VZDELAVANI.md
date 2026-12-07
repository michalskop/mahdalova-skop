# Revize kapitoly 5 Úroveň vzdělávání (Data pro budoucí premiérku), 6. 12. 2026

Stav: **deset dlaždic a one-pager přepsané nebo nově napsané podle ověřených zdrojů, úvod v `_meta.json`, karty a tři grafy upravené. Složení kapitoly je od 6. 12. 2026 nové (viz oddíl 4).** Covery (11 × 5) v `public/specialy/dpbp/og/05-uroven-vzdelavani/`, generátor `_cover_pipeline/covery-05.cjs`. Podstatná novinka: **PISA 2025 vyšla 8. 9. 2026**, texty stojí na ní. Revidované články mají na konci poznámku „Aktualizováno 6. 12. 2026“, protože datum článku (rozložené přes rok) je starší než některé citované zdroje.

## 1. Ověřené chyby (opravené)

| Kde | Bylo | Správně |
|---|---|---|
| 01, one-pager, úvod | „30 bodů pod rokem 2003“ | 2025: 477 bodů v matematice, o 39 méně než 2003 (516) |
| 02, 05, one-pager | 116 bodů = téměř čtyři roky školy | 116 platí pro matematiku 2022 (545 × 429, OECD 93); ČŠI: asi tři roky, OECD před převodem varuje. 2025 přírodní vědy: 96 (OECD 85) |
| 05 | resilientní žáci v OECD 12 % (2022) | 10 % |
| 06, one-pager | přes 30 % / třetina učitelů odejde | asi 30 % úvazků patří lidem 55+ (30,5 %, součet z tabulky MŠMT 2025); odchod je odhad PedF UK |
| one-pager | učitelé berou o 28 % méně | 69 % příjmu ostatních vysokoškoláků (2024, 2. stupeň), OECD 90 % |
| one-pager | ředitelé 70 % času administrativa | zdroj to neuvádí |
| explainer | přírodní vědy 504, asi 7 000 žáků | 498 (2022); 2025: 8 462 žáků |
| 04 | magisterský titul učitele odlišuje Estonsko; žádný výběr do 16 let | titul požaduje i český zákon; některé estonské školy vybírají prvňáky |
| svět | finské umístění v PISA 2000, polská reforma, platy | 1., 4. a 3. místo; 6 let + 3 roky gymnázia (zrušena 2017); vůči vysokoškolákům 69 % × OECD 90 % |
| 06 | Singapur: jedna z nejnižších fluktuací díky drahám | nedoloženo |
| grafy | GRAF_01 bez 2025; GRAF_02 Polsko 15, Finsko 14; GRAF_03 2 371/204/60 | 2025 doplněn, OECD řada 23 zemí; Polsko 16, Finsko 12, Estonsko 13; 2 356/121/45/113 (PAQ 2022/23) |

## 2. Neověřeno

- Rozdíl v matematice 2025 podle zázemí; novější počet zřizovatelů (PAQ 2022/23 je sekundární zpracování).
- České roční výpovědi učitelů srovnatelné se Singapurem.
- EaG 2026 (web OECD vracel 403).

## 3. Pro lidskou kontrolu

- Odkazy do OECD Data Explorer otevřít v prohlížeči (hodnoty brané z OECD API).
- Informace o estonských elitních školách je z případové studie NCEE, ne z úředního zdroje.
- Pravidlo minima 180 dětí/žáků (od 2026, výmaz od 2029) a výjimky ověřit v zákoně.
- Karty kapitoly (`cards/`) mohou nést stará čísla (−29, „4 roky“) a neprošly revizí.

## 4. Změna složení (PROVEDENO 6. 12. 2026)

Pořadí dlaždic: `explainer-pisa`, `svet-polsko-vs-finsko`, `01-pisa`, `07-propad-ve-cteni`, `02-nerovnost`, `08-vicelete-gymnazia`, `09-podpora-od-ucitelu`, `03-zrizovatele`, `10-overili-chybejici-ucitele`, `04-estonsko-rovnost` + `one-pager`.

1. `05-overili-116-bodu` sloučen do `02-nerovnost` (silné překrytí), článek i cover smazány.
2. Nový `08-vicelete-gymnazia` (výběr žáků a výsledky škol).
3. Nový `07-propad-ve-cteni` (27 % žáků nezvládá základ čtení, dřív 21 %) a `09-podpora-od-ucitelu` (46 % českých žáků vs. 69 % v OECD).
4. `06-singapur-ucitele` nahrazen `10-overili-chybejici-ucitele` (kolik učitelů chybí a co čísla měří); tvrzení o Singapuru nebylo doložené.

Nové články 07, 08, 09 a 10 jsou v hubu ve fázi `factcheck` (termín 14. 12. 2026).

## 4a. Srovnání s PAQ Research (zbývá dopracovat)

Návrh doplnění do `02-nerovnost` a `03-zrizovatele`, zatím neprovedeno: výsledky přijímaček a rozdíly mezi školami, Estonsko (213 → 79 zřizovatelů), absence žáků. Odkazy na PAQ studie jsou v `PAQ-MAPA-KAPITOLY-06-15.md` pro kap. 6 až 15, pro kap. 4 a 5 v tabulce ve zprávě k revizi.

## 5. Zdroje

Soubory v `Zdrojová data\Vzdelavani\`, zapsané v `Zdrojová data\CSU\ZDROJE.md`.
