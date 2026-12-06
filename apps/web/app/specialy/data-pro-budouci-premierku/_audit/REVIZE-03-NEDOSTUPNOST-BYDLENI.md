# Revize kapitoly 3 Nedostupnost bydlení (Data pro budoucí premiérku), 30. 11. 2026

Stav k 30. 11. 2026: **texty článků, úvod kapitoly, tři grafy a složení kapitoly jsou přepracované; složení schválila Kateřina („Schvaluji všechny“) a bylo provedeno.** Nic není commitnuté ani publikované (větev `claude/dpbp-covery-baleni`). Covery (9 × 5 formátů) jsou v `public/specialy/dpbp/og/03-nedostupnost-bydleni/`, generátor `_cover_pipeline/covery-03.cjs`. Dva nové články jsou založené v hubu ve fázi `factcheck` (termín 7. 12. 2026, řešitelka Kate).

**Nové složení (8 dlaždic + one-pager):** `01-platy`, `svet-viden-socialni-bydleni`, `02-deficit` (sloučený s původním explainerem), `04-polsko-a-tokio` (sloučené Polsko a Tokio; staré slugy `04-polsky-paradox` a `06-japonsko-zoning` zrušeny), `03-rent`, `07-najmy-a-bytova-nouze` (nový), `05-overili-159-mezd` (zkrácený), `06-obecni-a-neziskove-bydleni` (nový).

Provedly tři nezávislé kontroly (Deloitte/ČSÚ/Eurostat; ČSÚ/IPR/Eurostat/GUS; Stadt Wien/Statistik Austria/MLIT). Primární zdroje u každého čísla jsou odkazem v textu. Zástupné souhrnné řádky „Zdroje:“ na konci jsme **nedali**: kanonický `REDAKCNI_MANUAL.md` je zakazuje (PSANI.md je mu podřízen).

## 1. Ověřené chyby (opravené)

| Článek | Tvrzení v původním textu | Správně | Zdroj |
|---|---|---|---|
| 05 | Pražský byt = 15,9 ročních mezd | V Deloitte indexu číslo není. 2025: Praha 15,0 (3. místo). 2026: 16,9 (2. místo po Vlorë 21,3, 49 měst) | Deloitte tiskové zprávy 26. 8. 2025 a 13. 10. 2026, Property Index 2026 |
| 01 | Bratislava 13,9, Varšava 9,2, Berlín 8,4, Vídeň 8,1 | Vydání 2026: Bratislava 13,7, Berlín 9,8, Varšava 9,4. Vídeň v indexu není | Deloitte Property Index 2026 |
| 01 | Praha má desetinu obyvatel | 12,9 % (1 407 084) | ČSÚ |
| 01 | 72 % vlastní, 22 % nájem (OECD) | 2024: 74,7 % vlastní, 19,0 % tržní nájem, 6,3 % snížený nájem | Eurostat ilc_lvho02 |
| 01, 02, one-pager | Praha „o třetinu pod cílem“ | 5 303 z 9 000 = o 41 % méně (cíl ze strategie z 23. 4. 2021) | ČSÚ, IPR Praha |
| 01, 02 | Dokončeno 2024: 6 511 | 6 489 (−18 %) | ČSÚ |
| 02 | Ostrava 10,9 platů | Neověřeno, vyřazeno | – |
| 03 | 45 % příjmu na nájem a energie, dříve 30 % | Nenalezeno. Praha 18,9 % čistého příjmu na bydlení; nájmy ve stávajících smlouvách +56 %, inzerované +94 %, příjmy +69 % od 2014 | ČSÚ SILC 2024, MMR přes ČTK (sekundární) |
| 03, Vídeň | Vídeň „polovina“ | Město: 62 % obyvatel v dotovaném bytě (výrok starosty). Statistik Austria: 20 % domácností v obecním, 22 % v družstevním | wien.gv.at, Statistik Austria Wohnen 2025 |
| 03 | Švýcarsko 36 % vlastníků | 42,0 % obyvatel (36 % platí pro byty) | Eurostat ilc_lvho02 |
| 03, Vídeň | Praha obecní fond „4 %“ / „25 000 bytů“ | 29 836 bytů, 4,1 % (konec 2024) | IPR Praha, e15 |
| 04 | Polsko vydává nejvíc povolení v EU, 280 tisíc | Platí jen pro 2024: 287 200 (Francie 277 700, Česko 34 600). 2025: Polsko 260 900, druhé za Francií. 2021–2023 vedla Francie. Nové byty +19,3 % | Eurostat sts_cobp_a, Deloitte 2025 |
| explainer | Investoři 40–50 % poptávky, nájmy +40 %, 48 000 povolení 2023 | U zdroje nenalezeno, vyřazeno | – |
| explainer | Česko nemá zákon o dostupném bydlení | Zákon o podpoře bydlení 175/2025 Sb. existuje a platí od 1. 1. 2026 (třetí část od 1. 7. 2026); původní zadání uvádělo chybně 2027 | zakonyprolidi.cz/cs/2025-175 (ověřit v e-Sbírce) |
| Vídeň | Příjmový limit 50 000 € pro jednotlivce | 61 280 € čistého ročního příjmu domácnosti (91 320 € pro dva) | Wohnberatung Wien 2026 |
| Vídeň | Nájem 6–7 vs 15–18 €/m² | Za celé Rakousko 8,2 vs 12,1 €/m² vč. provozních nákladů (2025); 18,3 € je nejdražší desetina | Statistik Austria Wohnen 2025 |
| Vídeň | Daň z luxusního zboží | Daň z bytů odstupňovaná podle luxusu, 2,1–36,6 % | Wien Geschichte Wiki |
| Tokio | Ceny stabilní desítky let | Index cen kondominií 234,8 (2010 = 100), prosinec 2025. Nová bytová výstavba v 23 obvodech 136,1 mil. jenů (+21,8 %, sekundární) | MLIT |
| Tokio | 12 národních zón, zónování „národní, ne lokální“ | 13 zón od 1. 4. 2018; druhy zón a pravidla jsou celostátní, mapu zón kreslí obce | MLIT, zákon o plánování měst |
| Tokio | „desítky tisíc bytů ročně“ | 122 130 zahájených v roce 2025, 8,6 na 1 000 obyvatel (Praha 5,2, vlastní přepočet) | Tokyo Metropolitan Government, ČSÚ |
| Úvod kapitoly | „cesta od pozemku ke kolaudaci trvá skoro deset let“, „Vídeň a Bratislava dosáhnou snáz“ | Nepodloženo / Vídeň v indexu není, přepsáno | – |

## 2. Neověřeno a jak jsme s tím naložili

- Odkud se vzalo 15,9, nevíme (text to přiznává).
- Hodnoty Deloitte 2025 pro Bratislavu, Varšavu, Berlín a Vídeň jsme nenašli (PDF příliš velké), v textu jsou jen čísla z vydání 2026.
- Ostrava 10,9 platů a 11 % obecních bytů v Ostravě: vyřazeno. Heimstaden (11, 7, 14 tisíc bytů) a příspěvky na bydlení (19, 16, 11 %) odpovídají našemu článku pro Seznam Zprávy (2024).
- Odhady chybějících bytů (150 tisíc, půl milionu) jsou označené jako odhady bez zdroje.
- Podíl investorů mezi kupci novostaveb: nenalezeno, text to přiznává.
- Vídeň „62 %“ je výrok města, nezávisle neověřený.
- Čísla ČSÚ za Prahu 2025 jsou předběžná.

## 3. Pro lidskou kontrolu před publikací

- § 27 odst. 1 písm. d) a § 73 zákona 283/2021 Sb. (z výtahu, ne z plného textu) a zda se po novele 2025–2026 něco nezměnilo (MMR).
- Zákon 175/2025 Sb. ověřit v Sbírce zákonů.
- Sekundární zdroje: ČTK (Boháč, 8 700 bytů), BrnoToday, Bankier jako zdroj dat NBP, MMR přes e15, Nippon.com (cena nového bytu v Tokiu).
- Přepočty na 1 000 obyvatel (Tokio × Praha, Vídeň × Praha) jsou naše. Jde o hrubé srovnání.
- Vídeň: rozdíl 199 100 bytů z šetření vs 220 000 od správce je v textu uveden; rozsah „Rotes Wien“ (61 617 bytů do 1933).
- Deloitte přitom srovnává nabídkové ceny novostaveb (u Amsterdamu a Londýna skutečné ceny), města proto nejsou přesně srovnatelná.

## 4. Grafy (upraveno)

- `CHART_AFFORDABILITY_INDEX`: z vydání 2025 na vydání 2026 (Vlorë 21,3, Praha 16,9, Atény 16,0, Amsterdam 14,8, Bratislava 13,7, Berlín 9,8, Varšava 9,4); Vídeň vyřazena.
- `CHART_PRAGUE_DEFICIT`: jen Brno (15,0) a Praha (16,9), Ostrava vyřazena; graf je o dostupnosti, ne o deficitu.
- `CHART_PERMIT_GAP`: Praha 4,1 % obecních bytů × Vídeň 20 % domácností v obecním bytě (Statistik Austria), Ostrava vyřazena. Čísla ověřit při vizuální kontrole grafu (obsah byl upraven jen v datech).

## 5. Složení kapitoly (schváleno 30. 11. 2026, provedeno)

1. `explainer-bytovy-deficit` sloučen do `02-deficit`: pražský schodek (5 303 proti 9 000, −41 %), odhady chybějících bytů v Česku (150 tisíc, půl milionu, bez oficiálního zdroje), celostátní růst jako přestavba, Airbnb. Explainer smazán.
2. `05-overili-159-mezd` zkrácen na krátké ověření; přepočet přes průměr a medián (16,9 / 16,2 / 20,1) přesunut do `01-platy`.
3. Polsko a Tokio sloučeny do `04-polsko-a-tokio` (teze: počet povolení či zahájených staveb sám ceny nesráží). Staré články smazány.
4. Nový článek `06-obecni-a-neziskove-bydleni` (obecní fondy Prahy a Brna, družstva, zákon 175/2025 Sb.).
5. Nový článek `07-najmy-a-bytova-nouze` (nájmy v krajích, bytová nouze, příspěvek na bydlení, regulace). Původně navržený „nájmy a bytová nouze“ jsme zúžili, aby nezdvojoval `03-rent`.
6. Upraveno: `_meta.json` (osm dlaždic, cesty ke coverům), `one-pager.mdx`, úvod kapitoly, cover pro nové a sloučené články, štítky `tags` u všech článků, `coverImage` ve frontmatteru.
7. Zákon 175/2025 Sb.: původní zadání uvádělo účinnost 1. 1. 2027, správně je 1. 1. 2026 (třetí část od 1. 7. 2026).
8. Graf `CHART_PRAGUE_DEFICIT` (Brno × Praha) už žádný článek nepoužívá (nový `02-deficit` Brno nepopisuje); je to osiřelý graf, použít v `01-platy` nebo smazat.

Hub: nové články jsou položky `clanek` v projektu `data-pro-premierku` (fáze `factcheck`).

## 6. Covery (9 × 5)

Čísla z ověřených textů; texty coverů jsou ruční kopie (viz `DEF` v `covery-03.cjs`), po každé změně titulku nebo čísla v článku je nutné cover přegenerovat. Nejbezpečnější čísla: 16,9 ročních mezd (Deloitte 2026), 5 303 dokončených bytů proti 9 000 (ČSÚ, IPR), 287 200 povolení v Polsku 2024 (Eurostat), 122 130 zahájených bytů v Tokiu 2025.

## 7. Dodatečná kontrola u primárních zdrojů (1. 12. 2026)

| Údaj | Výsledek |
|---|---|
| Zákon 175/2025 Sb. (celé znění k 1. 9. 2026, zakonyprolidi.cz; e-Sbírku se nepodařilo načíst) | Účinnost 1. 1. 2026, část třetí od 1. 7. 2026, čtyři formy podpory (§ 4) sedí. Opraveno: základní pověření může získat i fyzická osoba (§ 111/1), rozšířené mají obec, kraj, městská část a jimi zřízené organizace (§ 111/2); zprávu o bydlení zveřejní kontaktní místa do 30. 6. 2029, ministerstvo celostátní do 30. 6. 2030 (§ 129, 130, 142). Financování výstavby ani zvláštní postavení neziskových subjektů či družstev zákon neobsahuje. **Od 1. 1. 2027 mění zákon novela 129/2026 Sb. – před publikací po tomto datu zkontrolovat.** |
| Tokio, soukromé nájemné v listopadu 2026 | Sedí (+1,9 %, celková inflace 2,8 %; předběžná data z 27. 11. 2026). |
| REEI: nový byt v Tokiu 136,1 mil. jenů, +21,8 % | Potvrzeno tiskovou zprávou REEI (26. 1. 2026), odkaz přepojen na primární zdroj. |
| MMR: nájmy +56 % / +94 %, příjmy +69 % | Opraveno: jde o celou republiku za 2014–2023, ne o Prahu. |
| Vídeň 62 % / 20 % + 22 % / 220 000 | Potvrzeno; 62 % je výrok starosty (týká se obyvatel), 220 000 přepojeno na výroční zprávu města. |
| Praha 29 836 obecních bytů | Potvrzeno IPR (stav k 31. 12. 2024, 22 621 městské části). Opraveno „o rok dřív“ na „proti květnu 2023“. |
| Boháč (10 000 bytů ročně, Airbnb 8 700) | Zůstává sekundární (ČTK z konference 10. 9. 2025); v textu přiznáno. |

Data článků: kapitola 3 je rozložena od 18. 3. do 27. 11. 2026; datum nikde nepředchází nejnovější citovaný zdroj.
