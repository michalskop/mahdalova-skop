# Revize kapitoly 4 Regionální propasti (Data pro budoucí premiérku), 6. 12. 2026

Stav: **deset dlaždic a one-pager přepsané nebo nově napsané podle ověřených zdrojů, úvod v `_meta.json`, karta REGION a graf `G09_01_REGION_GAP` upravené, covery (11 × 5) v `public/specialy/dpbp/og/04-regionalni-propasti/`, generátor `_cover_pipeline/covery-04.cjs`.** Texty prošly revizí autorů a lidskou kontrolu (zejména čísla z PAQ Research a Ministerstva financí) ještě potřebují. Revidované články mají na konci poznámku „Aktualizováno 6. 12. 2026“, protože datum článku (rozložené přes rok) je starší než některé citované zdroje.

## 1. Změna složení

| Bylo (8 dlaždic) | Je (10 dlaždic) | Proč |
|---|---|---|
| `explainer-regionalni-mezera`, `05-overili-27-procent-hdp` | `explainer-regionalni-mezera` | Obě vysvětlovaly totéž (27 % HDP Prahy), sloučeno |
| `04-nemecko-vyrovnavani`, `svet-italie-sever-jih` | `svet-italie-nemecko` | Dva články o tomtéž tématu (co zmohou transfery), sloučeno do jednoho |
| (nebylo) | `07-chudoba-a-vylouceni` | PAQ Research a MMR mají regionální data o chudobě a vyloučení; kapitola je neměla |
| (nebylo) | `08-sluzby-na-dosah` | Propast se pozná podle dosahu služeb (psycholog, školka, praktik, autobus) |
| (nebylo) | `09-penize-pro-regiony` | Rozpočtové určení daní, investiční dotace, měřitelnost cílů |
| (v `02-exekuce-mapa`) | `10-overili-exekuce-volby` | Část o volbách vyňata z mapy exekucí, ověřena zvlášť |
| `01`, `02`, `03`, `06`, one-pager | zůstávají (přepsané) | |

Energetická chudoba **zůstává** v kapitole 4, protože PAQ Research má o ní krajská data.

Staré adresy zrušených článků: `05-overili-27-procent-hdp` → `explainer-regionalni-mezera`, `04-nemecko-vyrovnavani` a `svet-italie-sever-jih` → `svet-italie-nemecko`. Vnitřní odkazy v kapitole jsou opravené; zbývá případné přesměrování ve vnějším světě.

## 2. Co se změnilo v titulcích a číslech

| Článek | Bylo | Je |
|---|---|---|
| `01-regiony` | „Za hranice pražského mediánu“ | HDP Ústecka a Karlovarska 61 % unijního průměru, příjmy domácností se přibližují (data Eurostat, příjmy v paritě kupní síly) |
| `02-exekuce-mapa` | „V Obrnicích je v exekuci každý druhý dospělý. Průměr ČR je pod 7 %.“ | 46 % obyvatel od 15 let v Obrnicích, 21 % v Bílině, 6 % v celém Česku; Mapa zadlužení za 1. pololetí 2026; část o volbách vyjmuta |
| `03-energeticka-chudoba` | obecná otázka | 4 % lidí si nevytopí byt, asi osmina domácností je energeticky chudá; krajské rozdíly jsou nejisté; dopad ETS2 477 Kč (PDF PAQ) |
| `06-slovinsko-konvergence` | „jedna z nejnižších regionálních nerovností v EU“ | 2,8krát proti 3,4 v Česku, na začátku století 2,0; poznámka, že Slovinsko není bezvýhradný vzor |
| `explainer-regionalni-mezera` | „Co je regionální mezera“ | 27 % HDP Prahy, 220 tisíc dojíždějících, příjmy o třetinu nad průměrem; doplněna PAQ studie o rozpočtovém určení daní |
| one-pager | „rovnostářská země s mikroregiony v rozpadu“ | „nerovnost je nízká v průměru, ne v místech“ |
| karta REGION | bez krajů | Karlovarský kraj 56 %, Ústecký 63 % |

## 3. Ověřeno (primární zdroje)

- HDP na obyvatele po regionech: Eurostat `tgs00006` (2024), 61 % (Severozápad), 192 % (Praha).
- Podíl Prahy na HDP a dojíždění: ČSÚ regionální účty, sčítání 2021.
- Exekuce: Exekutorská komora (otevřená data, k 1. 10. 2026), počty obyvatel ČSÚ, volby 2025 z volby.cz. Přepočet v `_data_pipeline/skript_regiony_exekuce-volby.py`.
- Zákon 243/2000 Sb., § 4: dělení daní obcím podle velikosti (72,73 % + 9,32 % z 82 % podle obyvatel, 15,15 % děti a žáci, 2,80 % rozloha).
- Revize výdajů MF (8. 10. 2025): národní investice 216 mld. Kč za 2014–2023; Ústecký a Moravskoslezský kraj o 15 % pod průměrem na obyvatele, Karlovarský o 6 %; 54,7 % programů s cíli, SMART asi pětina.
- Ročenka dopravy 2025: autobus do 4 536 z 6 258 obcí v sobotu.
- NZIP/ÚZIS: pojištěnci na úvazek praktika po okresech (náš přepočet): Ústecký kraj 1 722, Praha 1 394, ČR 1 540.
- MMR: index sociálního vyloučení 2025 (Karviná 21,6, Orlová 21,3, Bílina 20,1, Most 19,9).

## 4. Neověřeno nebo jen z PAQ Research

- Počet žáků na psychologa po krajích (4 312 Ústecký, 929 Praha), 87 % × 43 % škol bez psychologa: jen PAQ Research (ověřeno v jeho příspěvku), státní tabulku po krajích jsme nenašli.
- 350 mld. Kč rozpočtového určení daní v roce 2026, přesun 15 mld. Kč a −10 mld. Kč pro Prahu: jen PAQ Research, v textu označeno jako model.
- 486 obcí, které musí hledat, jak zachovat školku, a 343 obcí s přibývajícími dětmi: jen PAQ, definice nereprodukována.
- Krajské údaje o energetické chudobě 2025: z tisku, úplnou zprávu jsme nenašli.
- Čísla z Mapy zadlužení za 1. pololetí 2026 přebíráme z přehledu ČTK, interaktivní mapa je v textu nezobrazuje.
- Vzdálenost k pediatrovi nebo gymnáziu, souhrn evropských fondů po krajích, rozpočtové určení na obyvatele po krajích: v dostupných datech jsme nenašli.

## 5. Srovnání s PAQ Research

| Téma kapitoly | PAQ Research | Jak je zapracováno |
|---|---|---|
| Rozpočtové určení daní | Návrh reformy RUD (4. 11. 2026), Praha drží 44 % zůstatků obcí, váha obyvatele Prahy 4,064 | `explainer`, `09-penize-pro-regiony` |
| Chudoba a vyloučení | Index destabilizující chudoby po ORP (Litvínov vede) | `07-chudoba-a-vylouceni` |
| Školní psychologové | Málo psychologů (13. 11. 2026) | `08-sluzby-na-dosah` |
| Školky a úbytek dětí | Úbytek dětí dopadá na obce rozdílně | `08-sluzby-na-dosah` |
| Energetická chudoba, ETS2 | Studie o dopadech ETS2 (477 Kč na domácnost) | `03-energeticka-chudoba` |
| Exekuce a volby | Zjištění z voleb 2025 a 2026 | `10-overili-exekuce-volby` |
| Brief pro NERV | Příjmy podle parity kupní síly, nezaměstnanost | `01-regiony` |

Nesrovnalosti: PAQ uvádí podíl dětí v RUD 8 %, zákon 15,15 %, držíme zákon. PAQ webové shrnutí ETS2 dává 447 Kč, PDF 477 Kč, držíme PDF. Studie PAQ o RUD z 11. 11. 2025 uvádí 81 % podle obyvatel, zákon 82 %.

## 6. Pro lidskou kontrolu

- Kategorie „Ústecký kraj dostal o 15 % méně investic“ pochází z výpočtu MF pro 2014–2023 a netýká se evropských fondů ani rozpočtového určení daní, text to uvádí.
- Prověřit u `07`, že pořadí (Karviná, Litvínov, Ústecký kraj) čte čtenář jako odlišné míry, ne jako spor.
- Datum `08` (18. 11. 2026) a ostatních nových textů je nastavené po nejnovějším citovaném zdroji, u přepsaných článků platí poznámka „Aktualizováno 6. 12. 2026“.
- Souvislost exekucí s volbami (korelace) je na úrovni okresů, ne jednotlivců. V textu je ošetřeno, titulek kapitoly to nenese.

## 7. Zdroje

Soubory v `Zdrojová data\Regiony\` (včetně `kap4-sluzby-penize_2026-12-06\`), zapsané v `Zdrojová data\CSU\ZDROJE.md`. Skripty: `_data_pipeline/skript_regiony_exekuce-volby.py`, `Zdrojová data\Regiony\skript_regiony_sluzby-penize.py`.
