# Revize kapitoly 6 (Ekonomická nerovnost), část A: 7. 12. 2026

Články: `02-dluhy`, `05-overili-40-procent-domacnosti`, `explainer-gini`, `one-pager`. Přepočty: `_content/06-ekonomicka-nerovnost/_data_pipeline/` (`skript_exekuce-pocty.py`, `skript_prah-chudoby-eu.py`, `skript_srazky-priklad.py`). Zdroje v archivu `Zdrojová data\Ekonomicka-nerovnost_2026-12-07\` (řádky pro ZDROJE.md v `_radky-ZDROJE_A.md`).

## 1. Nové titulky

| Článek | Nový titulek |
|---|---|
| 02-dluhy | Lidem v exekuci seberou z přidané tisícovky třetinu až dvě třetiny. Proč se jim legální práce navíc nevyplácí a co s tím |
| 05-overili | Pod evropskou hranicí chudoby je pětina až čtvrtina Čechů, ne dvě pětiny. Čtyřicet procent vyjde jen tehdy, když se nepočítá s cenami |
| explainer-gini | Česko je třetí nejrovnější zemí EU. Číslo, kterým se to měří, ale neříká, jak bohatě lidé žijí ani kolik mají majetku |
| one-pager | Česko patří k nejrovnějším zemím EU, ale pětina až čtvrtina lidí je pod evropskou hranicí chudoby a skoro šest set tisíc v exekuci |

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Podíl pod evropskou hranicí chudoby (karta MZDY, intro kapitoly, 05-overili, one-pager) | „přes 40 % domácností“ | Zhruba 21 % lidí pro rok 2023 (PAQ: 21,7 %; náš přepočet 20,9 %), 22 % pro 2024, odhad 26 % pro 2025 (nejistý, viz níže). Jednotka jsou lidé, ne domácnosti | PAQ chudoba-cesko-eu (EU-SILC 2023); Eurostat ilc_di03, ilc_li02; skript_prah-chudoby-eu.py |
| Původ čísla 40 % | „PAQ Research / Conven“, bez výpočtu | PAQ číslo nezveřejnil. 40 % vychází přibližně (38 % za 2023, 39 % za 2025), pokud se evropský medián a český medián přepočtou na eura jen směnným kurzem, bez přepočtu na ceny (PPS). Je to hypotéza, původ se nepodařilo doložit | skript_prah-chudoby-eu.py, Eurostat ilc_di03 (EUR vs PPS) |
| Co to „40 %“ znamená jinak | | Odpovídalo by hranici zhruba 69 % evropského mediánu v PPS (2025), ne 60 % | tentýž skript |
| Národní hranice, EU srovnání | neuvedeno | CZ 9,6 % (2025), nejnižší v EU; EU27 16,3 %. AROPE: CZ 11,5 %, EU 20,9 % | Eurostat ilc_li02, ilc_peps01n |
| Počet lidí v exekuci | „zhruba 600 tisíc“ (bez roku) | 586 014 lidí k 1. 10. 2026 (Exekutorská komora, otevřená data); 589 700 k 30. 6. 2026 (Mapa zadlužení). „600 tisíc“ je přijatelné zaokrouhlení pro „aspoň jedna exekuce“ | ekcr_exekuce-povinni/obce, skript_exekuce-pocty.py |
| Podíl s víc exekucemi | „téměř 80 %“ (02), „přes tři čtvrtiny“ (one-pager) | 2+ exekuce: 438 877 lidí = 74,9 %; 3+: 62,2 %; 4+: 52,0 %; 5+: 43,3 % | tentýž skript |
| Rozpor s PAQ 450 tis. | | PAQ: asi 450 tis. lidí s 2+ exekucemi k 8/2025; naše 2+ k 10/2026: 439 tis. Není spor, jen jiná definice (aspoň jedna vs aspoň dvě), a dlužníků ubývá | PAQ vstup-do-oddluzeni (16. 9. 2025) |
| Ztráta z šedé ekonomiky | „10 miliard ročně“, „200 až 300 tisíc lidí“ | Prokop (PAQ, 2023): konzervativní odhad aspoň 12 mld. Kč ročně na nezaplacených odvodech; zhruba polovina lidí v neřešitelných exekucích pracuje načerno nebo snižuje oficiální příjem (z ~450 tis. by to dávalo ~225 tis., náš dopočet). Jde o odhad z jednoho průzkumu | Radiožurnál 13. 9. 2023; Demagog |
| „Efektivní zdanění přes 80 %“ | v textu, na kartě EXEKUCE | Nedohledatelné. Srážka ze mzdy bere z přírůstku 1/3 (běžná exekuce) nebo 2/3 (4+ exekucí, přednostní dluh, oddlužení), nad čistou mzdou asi 45 600 Kč vše. Víc než 2/3 může vzít jen ztráta dávek (PAQ: +10 000 Kč čisté mzdy v oddlužení = −1 200 Kč celkem, podle vládního návrhu z března 2025) | MSp exekuce.justice.cz; nař. vlády 548/2025 Sb.; PAQ reforma-davek-mire-do-finise |
| Graf G09_02_EXECUTION_TRAP | „o 20 tisíc vyšší hrubá mzda přinese 1 600 Kč“ | Nereprodukovatelné: při srážce 1/3 přinese zhruba +9 800 Kč čistého, při 2/3 zhruba +4 900 Kč (po odečtení pojistného a daně, sazby z paměti, neověřeno). Graf jsme z článku odebrali | skript_srazky-priklad.py |
| Gini | „přibližně 0,26“, „druhá nejnižší v EU“ | 24,0 za 2025 (0,24), 2024: 23,7 (druhé), 2025 třetí nejnižší (SK 23,0, BE 23,4). EU 29,2. Rozdíl mezi 2.–5. místem je malý | Eurostat ilc_di12 |
| Mzdy v explaineru | průměr 45 000 a medián 35 000 Kč (2024), rozdíl 10 000 | ČSÚ 2025 (struktura mezd): průměr 52 202, medián 44 337 Kč, rozdíl asi 7 900 Kč | ČSÚ, struktura mezd zaměstnanců |
| Majetek v explaineru | „nejbohatší decil vlastní asi 55 %, podle Eurostatu a ČNB“ | Nedoloženo. Eurostat majetek takto nepublikuje. PAQ uvádí 59 až 69 % bez zdroje a pro top 1 % 26 až 38 % (WID, UBS). Číslo jsem z explaineru odstranil | PAQ kapital-majetek (16. 11. 2026) |
| Vzdělání v one-pageru | „Česko patří k zemím s nejsilnějším vztahem vzdělání rodičů a příjmu dětí v OECD“ | Neověřeno (patří do kapitoly 6, článek 03). Z one-pageru vyjmuto, odkaz na článek 03 | |
| Superdávka | PAQ 2025: „po schválení ověřit“ | Od 1. 7. 2026 jen superdávka (Kurzy.cz, sekundární). Problém insolvence se nevyřešil: poslanci 8. 7. 2026 odmítli zohlednit insolvenční srážky; PAQ (Galan, červen 2026) i Alarm (26. 8. 2026) to potvrzují | Peníze.cz, Alarm, PAQ |
| Nezabavitelná částka 2026 | | 14 101,50 Kč (85 % z 4 860 + 9 430 + 2 300), hranice plné zabavitelnosti zbytku 31 521 Kč; platí celý rok 2026 (hodnoty k 1. lednu) | MSp, nař. vlády 548/2025 Sb. |

## 3. Co jsem nedokázal ověřit

- Přesný podíl pod evropskou hranicí za 2024 a 2025: je to interpolace z tabulek Eurostatu (PCHIP přes body 40, 50, 60, 70 % a 100 % českého mediánu), ne z mikrodat EU-SILC. Pro 2023 to vychází 20,9 % proti PAQ 21,7 %. Za 2025 pozor: evropský medián v PPS skočil o 6,6 % a český jen o 1,3 % (EU27 aggregate i zemové údaje jsou předběžné, SK 2025 skočilo z 11,4 na 15,3 tis. PPS, což vypadá jako anomálie). Doporučuji držet formulaci „pětina až čtvrtina“.
- Odkud se číslo 40 % vzalo. Zdroj „Conven“ jsem nenašel. Moje vysvětlení (euro podle kurzu) je hypotéza.
- Sazby daní a pojistného pro rok 2026 (7,1 % + 4,5 %, 15 %, sleva 2 570 Kč), použité jen v kontrole grafu. Zákon jsem v této revizi neověřoval.
- Původní data grafu G09_02 (v repozitáři jen hotový JSON, bez zdroje a metodiky).
- Zda „více než tři exekuce“ (podmínka dvou třetin) platí pro všech 305 tis. lidí se 4+ exekucemi: zákon vyžaduje, aby šlo o exekuce srážkami ze mzdy se doručeným příkazem zaměstnavateli. Skutečný počet lidí se srážkou 2/3 je tedy nižší než 305 tis. a z otevřených dat ho neznáme.
- Počet 4,68 milionu řízení (tisková zpráva Komory k roku 2025, jen z výsledků vyhledávání, stránku jsem nečetl). V textu jsem ho nepoužil.
- Aktuální znění superdávky na mpsv.cz a ve Sbírce zákonů (použity sekundární zdroje: Kurzy.cz, Peníze.cz, Alarm, PAQ). Číslo novely (152/2026 Sb.?) jsem neověřil a v textu nepíšu.
- Životní minimum 5 500 Kč od 1. 10. 2026: zdroje se rozcházejí (jedna zpráva: odloženo), v textu neuvádím.
- Dánský model oddlužení: pouze podle PAQ, nezkoumal jsem ho.

## 4. Co je třeba zkontrolovat lidsky

- Tvrzení o srážkách při 4+ exekucích a v oddlužení (kapitola 02): zkontrolovat proti znění § 279 OSŘ s právníkem nebo na stránce Ministerstva spravedlnosti.
- Věta o poslancích a insolvenčních srážkách (Peníze.cz, 8. 7. 2026) se opírá o jeden článek, který neuvádí, kdo návrh podal.
- Zda ponechat odkaz na PAQ (Galan) jako zdroj stavu k prosinci 2026, nebo ho před publikací obnovit u MPSV.
- Cizí texty: `_meta.json` (intro kapitoly, introChart, pořadí dlaždic), karty `MZDY.json` a `EXEKUCE.json`, `dpbp-config.json` obsahují stará čísla (viz oddíl 6). Já je neměnil.
- Odkazy z one-pageru na články 03, 04, 05-francie, 06, svet: pokud jiní agenti změní slugy, upravit.

## 5. Srovnání s PAQ

| Téma | PAQ | Kapitola před revizí | Po revizi |
|---|---|---|---|
| Pod evropskou hranicí (60 % evropského mediánu v PPS) | 21,7 % (2023), EU 19,3 %; 10,3 % při 50 % | 40 % | 21 až 26 % lidí, shodné s PAQ pro 2023 |
| Národní AROP | 9,8 % (2023) | neuvedeno | 9,6 % (2025), nejnižší v EU |
| Samostatně žijící senioři pod evropskou hranicí | 62 % (EU 28 %) | neuvedeno | doplněno (05) |
| Samoživitelé s dětmi | 43 % (EU ~27 %) | neuvedeno | doplněno (05) |
| Lidé v exekuci | 450 tis. s 2+ (8/2025) | 600 tis. | 586 tis. (aspoň 1), 439 tis. (2+), tři čtvrtiny, vysvětleno |
| Regresivita daní | 40,3 % vs 38,9 % (data 2024) | neuvedeno | doplněno (02) |
| Nečerpání dávek | 30 % čerpá aspoň jednu; 60 % chybně myslí, že nárok nemá | neuvedeno | doplněno (02) |
| Oddlužení | 40 % nezná; 68 % neví o zrušení 30% podmínky | neuvedeno | doplněno (02) |
| Insolvence a superdávka | +10 000 Kč čisté mzdy = −1 200 Kč celkem (návrh z 3/2025) | „přes 80 %“ | PAQ čísla, stav po 7/2026 |
| Šedá ekonomika | 12 mld. Kč, ~polovina neřešitelných exekucí | 10 mld., 200 až 300 tis. | PAQ čísla s fixem a výhradou |
| Majetek (top 10 %) | 59 až 69 %, bez zdroje | 55 % bez zdroje | číslo vyňato |

Chybějící témata z PAQ, která se do kapitoly hodí a ještě v ní nejsou: reálné příjmy domácností (už řeší nový článek 07-realne-prijmy-a-dane), daň z nemovitosti dopadá na chudé (PAQ 2024), dopad ETS2 na domácnosti (soubor `paq_ets2_dopady-na-domacnosti_2026-03.pdf` v archivu), nová podpora bydlení (PAQ 8/2026), příjmové nerovnosti pracujících a seniorů (PAQ 2023, Gini kolem 0,26 je z té doby).

## 6. Co v cizích souborech zastaralo (nezměněno, prosím upravit)

- `_meta.json` intro: „pod něj spadlo přes 40 % českých domácností“ a „šest set tisíc lidí žije v exekuci“. Návrh: „Pod evropskou hranicí chudoby je pětina až čtvrtina Čechů, tolik co v průměru EU. A 586 tisíc lidí je v exekuci, většina z nich s několika najednou.“ Titulek intra „Na papíře skoro nejrovnější země Evropy. V realitě 600 tisíc lidí v exekuci“ změnit na „586 tisíc“ nebo „skoro 600 tisíc“. Věta „lidé měří chudobu vlastním, nízkým metrem“ je v pořádku, jen „stačí přiložit evropské pravítko“ už neznamená dramatickou změnu.
- `_meta.json`: `introChart` G09_02_EXECUTION_TRAP (a `dpbp-config.json`): graf odpovídá chybnému modelu. Buď odebrat, nebo nahradit grafem z `skript_srazky-priklad.py` (při +10 000 Kč čisté mzdy zbude 6 667 Kč při srážce 1/3 a 3 333 Kč při 2/3).
- Karta `MZDY.json`: „40 %“, „Domácností pod evropským příjmovým prahem“, zdroj „Conven / PAQ Research“ změnit na „21 %“ (rok 2023, PAQ) nebo „pětina“, štítek „lidí pod evropskou hranicí chudoby“, zdroj „Eurostat EU-SILC, PAQ Research (2023)“. Kontext opravit: „Jde o příjmový přepočet… přes dvě pětiny“.
- Karta `EXEKUCE.json`: „600 000“ → „586 000“ (k 1. 10. 2026), zdroj „Exekutorská komora, otevřená data“, kontext: smazat „efektivním zdaněním přes 80 %“ a „vyřazena z legálního trhu práce“ (není doložené).
- Cover/OG obrázky pro 02, 05, explainer a one-pager neexistují, `coverImage` jsem nepřidával.

## 7. Návrh složení kapitoly

Kapitola má dnes 8 dlaždic (plus nový 07-realne-prijmy-a-dane od jiného agenta) a nedrží cíl cca 10.

| Článek | Návrh | Důvod |
|---|---|---|
| 02-dluhy | Ponechat jako otvírák, odkaz na kapitolu 4 pro regiony a příčiny | Nejsilnější téma, po revizi neduplikuje kap. 4 |
| 05-overili-40-procent | Ponechat, přejmenovat slug na `05-overili-evropsky-prah-chudoby` (nebo `05-overili-40-procent`) a vyřešit dvojí „05-“ (stejně číslované je 05-francie) | Slug „…40-procent-domacnosti“ šíří chybnou jednotku |
| explainer-gini | Ponechat jako explainer | Jasně vysvětluje, slouží celé kapitole |
| one-pager | Ponechat | |
| 03-mobilita | Zkontrolovat, zda neduplikuje kap. 5 (vzdělání) | Dvě kapitoly o stejném PISA číslu |
| 04-majetkova-koncentrace | Doplnit nejnovějšími odhady PAQ (top 1 % 26 až 38 %) a srovnáním daní z kapitálu (1,2 % vs 3,1 % HDP, 171 mld.) | PAQ 11/2026 |
| 05-francie + 06-nemecko + svet-usa-skandinavie | Zvážit sloučení Francie a Německa do jednoho „Co dělají jinde“ s jasným „proč zrovna tyto země“ | Tři zahraniční články pro jednu kapitolu je hodně a nemají ke kapitole jasnou vazbu |
| Nový článek: „Senioři a samoživitelé“ | Doplnit | 62 % samostatně žijících seniorů a 43 % samoživitelů pod evropskou hranicí (PAQ 2023); chybí v kapitole, je největším rozdílem proti EU. Zdroje: PAQ chudoba-cesko-eu, Eurostat ilc_li02 podle věku/typu domácnosti, superdávka (PAQ 12/2025: čtvrtina samostatně žijících seniorů ztratí nárok) |
| Nový článek: „Dávky, které si lidé neberou“ | Doplnit nebo sloučit do 02 | PAQ 4/2026: čerpá jen polovina; 8 mld. Kč ročně navíc. Je krátký, vejde se do 02 (je tam), samostatný článek jen když kapitola potřebuje dlaždici |
| Nový článek: „Oddlužení: cesta ven, o které lidé nevědí“ | Doplnit, pokud kap. 4 (02-exekuce-mapa) téma jen zmiňuje | PAQ 9/2025: bariéry, 20 tis. ročně, opt-out, dánský model; ověřit současná čísla z insolvenčního rejstříku |
