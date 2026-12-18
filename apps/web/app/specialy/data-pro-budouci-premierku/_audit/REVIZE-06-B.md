# Revize kapitoly 6 (Ekonomická nerovnost), část B: 7. 12. 2026

Články: `03-mobilita` (přepsán), `04-majetkova-koncentrace` (přepsán), nové `07-realne-prijmy-a-dane` a `08-davky-necerpani`, karty `MZDY`, `EXEKUCE`, `VZDELANI`. Přepočty: `_content/06-ekonomicka-nerovnost/_data_pipeline/` (`skript_majetek.py`, `skript_mobilita.py`, `skript_realne-prijmy-dane.py`). Zdroje v archivu `Zdrojová data\Ekonomicka-nerovnost_2026-12-07\B_majetek-mobilita-dane\` (řádky pro ZDROJE.md v `_radky-ZDROJE_B.md`). Karty jsem upravil podle `REVIZE-06-A.md`.

## 1. Nové titulky

| Článek | Nový titulek |
|---|---|
| 03-mobilita | Chudoba je v Česku vzácná, ale kdo vyrostl v rodině se základní školou, je jí ohrožen třikrát častěji |
| 04-majetkova-koncentrace | Nejbohatší desetina Čechů vlastní třetinu až dvě třetiny majetku. Bohatí se do průzkumů nehlásí |
| 07-realne-prijmy-a-dane (nový, datum 2026-07-01) | Mzdy po inflaci znovu rostou, ale třetina domácností si koupí míň než před pěti lety. A daně dopadají na chudší víc |
| 08-davky-necerpani (nový, datum 2026-10-13; slug změněn z navrženého „…nezvysuji-chudobu“, který tvrdil opak článku) | Polovina domácností v nouzi nečerpá dávky a šest z deseti z nich si myslí, že na ně nemá nárok |

Nové články mají `coverImage` ve tvaru `/specialy/dpbp/og/06-ekonomicka-nerovnost/<slug>/cover-og.jpg` (03 a 04 také; cover u 03 a 04 je potřeba taky vytvořit, v kapitole žádný neexistuje). Data: 07 a 08 jsou po zdrojích (PAQ 18. 6. 2026, MPSV 2. 10. 2026), tedy nejsou v rozporu s tím, že články „vyšly dřív“. 03 a 04 mají starší datum než některé zdroje (30. 11. 2026, PAQ 16. 11. 2026), proto poznámka „Aktualizováno 7. 12. 2026“.

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| 04: podíl nejbohatší desetiny | „podstatně větší podíl majetku, než kolik vydělává“ (bez čísla) | Čísla se liší podle zdroje: HFCS 2021 38,0 %, HFCS 2023 35,7 % (české šetření), WID 58,7 % (2024), PAQ 59 až 69 % | ECB HFCS Statistical Tables, tab. J4; WID přes OWID; PAQ kapital-majetek |
| 04: top 1 % | neuvedeno | WID: 26,3 % (2024), 21,8 % (2000). PAQ „26 až 38 %“ = WID 26,3 + UBS 37,8 | OWID/WID; PAQ |
| 04: Gini majetku | neuvedeno | 51,6 % (2025), 53,0 % (2024), 52,9 % (2023); souhlasí s HFCS 2023 (0,529). Gini příjmu 24,0 (EU 29,2), 2025 | ČSÚ FSD Tab. 13; ECB J4; Eurostat ilc_di12 |
| 04: medián vs. průměr čistého jmění | „medián nižší než průměr“ (bez čísel) | 2025: medián 3 854 tis. Kč, průměr 4 895 tis. Kč (poměr 1,27) | ČSÚ FSD Tab. 8 až 9 |
| 04: vlastnické bydlení | „jedna z nejvyšších měr vlastnického bydlení v EU“ | 75,1 % obyvatel ve vlastním (EU27 68,5 %, 2025); nad průměrem, ale pod Slovenskem (93,8 %) a Polskem (87,2 %) | Eurostat ilc_lvho02 |
| 04: „domácnosti, které se do vlastnického bydlení nedostaly před rokem 2000“ | tvrzení bez zdroje | Vyřazeno. Doloženo: medián čistého jmění nájemníků 180 tis. Kč vs. vlastníků téměř 4,9 mil. Kč (2025) | ČSÚ FSD Tab. 9 |
| 04: „české šetření majetek bohatých zachytí“ | implicitně ano | Ne: FSD vidí 69 % čistého jmění z národních účtů a asi pětinu finančních aktiv; v HFCS 2021 je podíl horních 5 % (25,8 %) nižší než podíl horního 1 % podle WID (26,3 %), což je nemožné | ČSÚ FSD Tab. 2 a text; ECB J4; WID |
| 03: „22 % vs. 15 % OECD, vliv rodiny“ | karta VZDELANI i text | Nedohledáno. Kapitola 5 uvádí 15 % (ČR) vs. 12 % (OECD), PISA 2025, přírodní vědy. Karta i text přepsány | REVIZE-05; OECD PISA 2025 |
| 03: „PSČ rodiště určuje příjem víc než IQ“; „nejnižší sociální mobilita v OECD“ | karta VZDELANI | Nedoloženo, vyřazeno | |
| 03: „až 30 % nekvalifikovaných učitelů do 2035“ | text | Patří do kapitoly 5 (odhady PedF UK); vyřazeno. „Učitel v Karlovarském kraji učí děti, které řeší, zda exekutor nezabaví lednici“ (neověřená metafora) vyřazeno | |
| 03: „školství je zdarma, ale přesto nepřístupné; náklady jsou pro rodinu na hranici chudoby nepřekonatelné“ | text | Bez zdroje, vyřazeno | |
| 03: „sociální mobilita je v Česku nadprůměrná v EU, ale klesá“ (z `svet-usa-vs-skandinavie`, cizí soubor) | | Neověřeno; IDEA 2025: vazba vzdělání rodičů a dětí v Česku po 1990 sílí (ročníky 1975 až 1985 vs. 1965 až 1974), v ostatních zemích slábne | IDEA Studie 8/2025 |
| 07: reálné mzdy | PAQ „v 1Q 2026 +1,7 % nad 2021“ | Z předběžných ročních údajů ČSÚ vychází 2025 na 98,3 % úrovně 2021 (−7,5 %, −2,9 %, +4,6 %, +4,6 %); 1Q 2026 je +6,4 % meziročně. PAQ číslo je nepřepočítané, ale souvisí. PAQ původně uvedl +5,5 % a opravil na +1,7 % | ČSÚ rychlé informace; skript_realne-prijmy-dane.py; PAQ korekce |
| 07: reálné příjmy domácností | | 2024: +3,0 %, „vrátily se na úroveň obvyklou před rokem 2022“ (nominálně +5,4 %, inflace 2,4 %) | ČSÚ SILC 2025 |
| 07: chudoba | | 9,6 % (2025), v pásmu 8,5 až 10,5 % dlouhodobě; hranice 19 090 Kč čistého měsíčně pro jednotlivce | ČSÚ SILC 2025 |
| 08: počátek superdávky | PAQ: „od června 2026“ i „od srpna 2026“ v jednom textu | MPSV: zákon od 1. 10. 2025; kdo zažádal do konce 2025, staré dávky měl do dubna 2026; 280 326 žádostí k 25. 11. 2025 | MPSV 27. 11. 2025 |
| 08: ŽM | | Životní minimum jednotlivce 4 860 → 5 500 Kč, normativy podle 77 okresů, samoživitelé do 15 let, od 1. 10. 2026 | MPSV 2. 10. 2026 (primární) |

## 3. Co jsem nedokázal ověřit

- Odkud PAQ bere horní mez „69 %“ nejbohatší desetiny: v textu zdroj chybí. Dolní mez 59 % odpovídá WID (58,7 %). Hodnota 37,8 % pro top 1 % pochází z UBS Global Wealth Databook 2023 (přes web třetí strany), neotevřel jsem ji.
- Metodiku WID pro Česko (kolik je modelový dopočet). Česká řada WID je před rokem 2000 skoro konstantní (21,56 %), vypadá jako dopočet. V článku píšu, že jde o odhad.
- ECB Distributional Wealth Accounts: z textu ECB (data portal, ověřeno přes výsledky vyhledávání) pokrývají jen eurozónu a Maďarsko, Česko v nich není. Samotnou datovou sadu jsem neotevřel.
- PAQ panel (695 domácností): odhad „třetina má nižší reálný příjem“, „6 900 Kč“ (PAQ neuvádí, zda měsíčně), 43 % a čtvrtina u maturantů a vysokoškoláků. Oficiální dlouhodobé panelové SILC nemám. Zadání chtělo ověřit z ČSÚ SILC: nelze, SILC v otevřené podobě tohle srovnání nedává (průřezová data). Ověřen je jen průměr (+3,0 % za 2024).
- PAQ daňová zátěž (40,3 % vs. 38,9 %): jde o vlastní simulaci z dotazníku; PAQ píše „více než 1 300“ i „1 310“ respondentů a „2 010 ekonomicky aktivních“ (nejednoznačné). Nezávislou kontrolu (ministerstvo financí, Euromod) jsem nenašel. OECD Taxing Wages: Czechia country note vrací 403.
- Tvrzení PAQ, že sleva na poplatníka se od 2022 nezvýšila (v textu 07 jako výklad PAQ).
- Tvrzení „zlepšování výsledků znevýhodněných dětí patří k nejvýnosnějším investicím“ (PAQ 2021, převzato z `PAQ-MAPA`, studii jsem nečetl).
- Že „propojování dat ČSÚ, daní a škol je možné například v severských zemích“ (obecná znalost, neověřil jsem).
- Údaje Eurostatu ilc_igtp03 za ČR 2023 mají příznak „u“ (nízká spolehlivost); 2019 je bez příznaku a vychází stejně (9,3 / 5,3 / 2,5 %).
- Přesné datum, kdy všichni přešli na superdávku: MPSV (zákon 1. 10. 2025; staré dávky do dubna 2026), agent A uvádí „od 1. 7. 2026 jen superdávka“ (Kurzy.cz, sekundární), PAQ „od června/srpna“. V mých textech uvádím jen 1. 10. 2025.
- Zda MPSV zveřejnilo skutečné čerpání superdávky (podíl oprávněných). MPSV uvádí „dopisy 418 tis., žádosti 254 tis.“ (to je jiný údaj).

## 4. Co je třeba zkontrolovat lidsky

- Sloupec CZ v tabulce J4 (ECB HFCS) jsem četl z textu PDF (sloupce jsou rozházené). Kontrola: Gini české vlny 2023 (0,529) odpovídá ČSÚ (52,9 %), vlna 2021 Slovensko 32,6 % jako nejnižší. Přesto otevřít PDF (str. 58) a ověřit řádky Top 5 %, Top 10 % u CZ.
- „Druhý nejnižší z 22 zemí v tabulce“ (04) platí pro HFCS 2021; pro 2023 jsem pořadí nepočítal.
- Odkaz na Eurostat ilc_igtp03 v 03 je do databrowseru, zkontrolovat, že se otevře správný dataset.
- Cover obrázky pro 03, 04, 07, 08 neexistují.
- Karty: EXEKUCE (586 tis.) a MZDY (21 %) jsem napsal podle `REVIZE-06-A.md`; VZDELANI je nová (3×).

## 5. Srovnání s PAQ

| Téma | PAQ | Kapitola před revizí | Po revizi |
|---|---|---|---|
| Top 10 % majetku | 59 až 69 % (bez zdroje) | bez čísla | 36 až 69 % (HFCS 35,7 % vs. WID 58,7 % a PAQ), vysvětleno proč |
| Top 1 % majetku | 26 až 38 % (WID 26,3 + UBS 37,8) | bez čísla | 26 % (WID), nárůst z 22 % v 2000 |
| Daně z kapitálu a majetku | 1,2 % HDP vs. 3,1 % EU (2024) | bez čísla | uvedeno, s vysvětlením HDP; zdroj PAQ (Evropská komise nezkoumána) |
| Reálné příjmy | třetina domácností má nižší než 2021 (panel) | bez čísla | uvedeno s výhradami, doplněn průměr ČSÚ |
| Regresivita daní | 40,3 % vs. 38,9 % | bez čísla | v 07 jako simulace PAQ, bez nezávislé kontroly |
| Nečerpání dávek | 30 % čerpá aspoň jednu; 52 % ohrožených; 60 % se mýlí | bez čísla (A to dal do 02) | samostatný článek 08 |
| Superdávka | 29 % → 23 % s nárokem, jednočlenné ztratí | bez čísla | v 08, s reakcí MPSV z října 2026 |
| Mobilita | PAQ ji měří nepřímo přes vzdělání | PISA 22 % (nedoloženo) | Eurostat (chudoba podle vzdělání rodičů) + IDEA (přenos vzdělání) |
| Rodinné zázemí v PISA | 124 a 134 bodů (PISA 2022, pětiny), 2025 jinak | | patří do kapitoly 5, v 03 jen odkaz |

PAQ témata, která se hodí a v kapitole nejsou: příjmové nerovnosti mezi pracujícími a seniory (PAQ 2023), daň z nemovitosti dopadá na chudé (PAQ 5/2024), „Zajištěná střední třída a nastupující kosmopolitní“ (PAQ 3/2025), přijímačky a nerovnosti (PAQ 4/2026, patří do kap. 5), nová podpora na bydlení (PAQ 8/2026). Zvlášť doporučuji témata seniorů a samoživitelů (A) a daň z nemovitosti.

## 6. Návrh složení kapitoly

Dlaždice po revizi: `explainer-gini`, `svet-usa-vs-skandinavie`, `05-francie-majetkova-dan`, `02-dluhy`, `03-mobilita`, `04-majetkova-koncentrace`, `07-realne-prijmy-a-dane`, `08-davky-necerpani`, `05-overili-40-procent-domacnosti`, `06-nemecko-minimalni-mzda` (10) + `one-pager`.

| Článek | Návrh | Důvod |
|---|---|---|
| 03-mobilita | Ponechat s novým úhlem (dospělost, přenos chudoby a majetku), PISA a učitele jsou jen odkazem na kapitolu 5 | Duplicita s `05-uroven-vzdelavani/02-nerovnost` odstraněna; příběh o dětech dospělých dává kapitole unikátní data (Eurostat, IDEA) |
| 04-majetkova-koncentrace | Ponechat, doplnit cover | Hlavní kus kapitoly; vazba na Francii (05-francie) a na daň z kapitálu |
| 07 a 08 | Ponechat, přidat do `_meta.json` (viz níže) | Chyběl pohled na „co lidé dnes cítí v peněžence“ a na to, proč pomoc nedoléhá |
| 08 vs. 02-dluhy | Zkrátit bod o nečerpání v 02 na jednu větu s odkazem na 08 | V 02 je odstavec o nečerpání dávek, v 08 podrobnosti (pomyslná duplicita) |
| 05-francie + 06-nemecko + svět | Beze změny z mé strany; A navrhuje sloučit Francii a Německo. Pokud kapitola nesmí překročit 10, je to cesta | |

Do `_meta.json` (cizí soubor, neměnil jsem) patří do `tiles`: `{ "slug": "07-realne-prijmy-a-dane", "topic": "Analýza" }` a `{ "slug": "08-davky-necerpani", "topic": "Analýza" }` (obě s `image` podle vzoru kapitoly 5, až budou covery). Intro kapitoly a `introChart`: viz REVIZE-06-A (40 % a graf G09_02 jsou zastaralé).

## 7. Poznámky k cizím souborům

- `articles/explainer-gini.mdx`: agent A odstranil číslo „55 % majetku nejbohatší decil“ jako nedoložené. Je třeba ho nahradit údajem z 04 (HFCS 35,7 % až PAQ 59 až 69 %).
- `articles/one-pager.mdx` a `_meta.json`: stále odkazují na „medián čistého jmění nižší než průměr“ a „školu, která konzervuje“; doplnit odkaz na 03 a nová čísla.
- `dpbp-config.json` ještě mluví o kapitole s grafem `G09_03_PISA_STATUS` pro 03-mobilita. Graf jsem z článku odebral (v repozitáři jsem ho nenašel a čísla 22 % vs. 15 % se nepodařilo ověřit). Pro 03 se hodí nový graf: riziko chudoby podle vzdělání rodičů, CZ vs. EU27 (data v archivu, `skript_mobilita.py`).
- Karta `VZDELANI` má nově hodnotu „3×“. Pokud komponenta jednotku „×“ neumí zobrazit, nahradit „krát“.
- A píše, že životní minimum 5 500 Kč od 1. 10. 2026 je sporné (jedna zpráva: odloženo). Primární zdroj, MPSV z 2. 10. 2026, ho uvádí jako platné; v 02-dluhy je potřeba případně doplnit.
- `02-dluhy` uvádí „od 1. července 2026 jen superdávka“ (Kurzy.cz); MPSV (27. 11. 2025) uvádí zákon od 1. 10. 2025 a přechod do dubna 2026. Doporučuji sjednotit podle MPSV.
