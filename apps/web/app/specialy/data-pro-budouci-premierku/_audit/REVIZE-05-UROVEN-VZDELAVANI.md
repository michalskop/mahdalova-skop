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

---

## Přepracování 7. 12. 2026 (fact-check proti primárním zdrojům a srovnání s PAQ Research)

Podrobné protokoly dvou agentů jsou níže beze změny (část A: články 01, 02, 07, explainer, one-pager; část B: 03, 04, 08, 09, 10, svět).

**Složení kapitoly.** Doporučení agentů: ponechat všech deset článků a one-pager; volitelně přidat krátké texty o opakování ročníku a přijímačkách (PAQ). Rozhodnutí Kateřiny zatím čeká.

**Zásadní zjištění.** V PISA 2025 je česká nejlépe zázemím vybavená čtvrtina na 11. místě z 31 evropských zemí a nejhůř vybavená na 12. místě, tedy tvrzení o „evropské špičce“ z roku 2022 neplatí. Rozdíl mezi čtvrtinami činí 96 bodů (Estonsko 68, OECD 85).

**Titulky a covery 8. 12. 2026.** Podle zpětné vazby Kateřiny přeformulovány na laické znění (bez zbytečných čísel, bez anglického slovosledu, s vysvětlením, co „nezvládá čtení“ znamená); mapy Evropy bez popisku Česko, Pobaltí zvýrazněno.

**K ověření před publikací.** Hypotéza v článku 04 o tom, že školy a stát přebírají zodpovědnost za rodinné zázemí (pobaltské země, Dánsko), není z dat PISA doložená; titulky 08 a svět hraničí s kauzalitou; úvod v `_meta.json` je delší než u jiných kapitol; karta `VLIV_STATUSU` má neodpovídající id; odkazy do OECD Data Explorer znovu otevřít; čísla převzatá z PAQ bez primárního zdroje.

### Příloha A: protokol agenta A

# Revize kapitoly 5, agent A (01 PISA, 02 nerovnost, 07 čtení, explainer PISA, one-pager), 7. 12. 2026

Větev `claude/dpbp-kapitola-5-doladeni`. Změněné soubory: `_content/05-uroven-vzdelavani/articles/{01-pisa,02-nerovnost,07-propad-ve-cteni,explainer-pisa,one-pager}.mdx`, nový skript `_data_pipeline/skript_pisa_overeni.py`, řádky zdrojů `Zdrojová data\Vzdelavani_2026-12-07\_radky-ZDROJE_A.md` a výstup `pisa2025_overeni_A.json`. Nic jsem necommitoval ani nepushoval. Kapitolu 6 jsem neměnil.

## 1. Co je v textech hotové

- Všech pět textů má nový titulek (nejvýš 90 znaků, bez desetinných míst), úvod pro laika (PISA jako skok do dálky, OECD jako klub vyspělých zemí, body nejsou známky), oddíl Co z toho plyne s hodnocením a návrhy označenými jako návrh a poznámku `*Aktualizováno 7. 12. 2026…*`.
- Délka bez adres odkazů: 01 asi 6,0 tis. znaků, 02 asi 8,8 tis., 07 asi 6,8 tis., explainer asi 6,2 tis., one-pager asi 2,9 tis. (rozcestník, ostatní jsou v mezích 5 až 9 tisíc).

## 2. Ověřené chyby a opravy (bylo, správně, zdroj)

| Text | Bylo | Správně | Zdroj |
|---|---|---|---|
| 02 | „Ve složení rozdílu s ním (PAQ) souhlasíme: čeští zvýhodnění žáci patří k evropské špičce, znevýhodnění jsou kolem průměru“ (psáno jako současný stav) | Platí pro PISA 2022: nejlépe zajištěná čtvrtina 6. z 30 evropských zemí (555,7 bodu), nejhůře zajištěná 17. z 30 (437,1). V PISA 2025 je nejlépe zajištěná čtvrtina 11. z 31 (542,2), nejhůře zajištěná 12. z 31 (446,1). Evropu tvoří země v příloze ČŠI, počty zemí se mezi cykly liší | `csi-PISA2025_priloha_data_3.xlsx`, list `SCI_ESCS_kvartily`, výpočet `skript_pisa_overeni.py` |
| 02 | Rozdíl 96 bodů je uveden jen jako „větší než průměr OECD (85)“, čtenář si z toho odnese výjimečnost | Mezi 31 evropskými zeměmi je Česko 12. od největšího rozdílu: větší mají Lucembursko 130, Německo 125, Rumunsko 122, Slovensko 114, Nizozemsko 105, Maďarsko 103, Bulharsko 101, Francie 100, Švýcarsko 99, Rakousko 98, Belgie 98 | tamtéž |
| 02 | „Zázemí vysvětluje 15 %, sedmé nejvyšší ze 42“ bez evropského kontextu | Platí (ČŠI). Doplněno: mezi evropskými zeměmi šesté (nad Českem Rumunsko 21,7, Lucembursko 21,7, Slovensko 20,7, Německo 19,0, Maďarsko 17,9; Česko 15,0) | tamtéž, list s podílem vysvětleného rozptylu |
| 02 | Tvrzení o širším rozdílu „čeští zvýhodnění žáci jsou nad svými protějšky v zahraničí“ bylo bez čísel | Platí a je nyní podloženo: nejhůře zajištěná čtvrtina CZ 446 bodů, průměr 35 zemí OECD s porovnatelnými daty 447; nejlépe zajištěná CZ 542, OECD-35 531 | tamtéž |
| 02 | Chybělo, že číslo 116 se týká matematiky 2022 | Zůstává správně: 545 minus 429 bodů, interval přibližně 107 až 125 (standardní chyba 4,4) | PISA 2022 Vol. I |
| 02 | Chyběl rozměr „která škola“ | V Česku vzniká 44 % rozdílů výsledků mezi školami, průměr OECD 31 %, Estonsko 19 %, Finsko 7 %, Polsko 45 % | datová příloha ČŠI, list o rozptylu mezi školami |
| 07 | Chybělo srovnání s ostatními zeměmi EU, český podíl 27 % stál bez kontextu | Průměrný výsledek 468,4 je nejnižší od roku 2000 (předtím nejnižší 478,2 v roce 2009), ověřeno. Doplněno srovnání v EU: lépe než Česko (27,0 % pod úrovní 2) je jen Irsko 16,5, Estonsko 17,0, Polsko 23,9, Itálie 24,4, Finsko 25,8, tedy Česko je šesté z uvedených zemí EU | `skript_pisa_overeni.py`, list o čtení |
| 07 | Pokles ve čtení „víc než OECD“ bez rozlišení období | 2022 až 2025: Česko minus 20,2 bodu (488,6 na 468,4), OECD-35 minus 14,3 (477,3 na 463,0). 2018 až 2025: Česko minus 21,9, OECD-35 minus 24,6, tedy od 2018 méně | tamtéž |
| 07, explainer, 01 | PAQ píše o českém čtení jako o „poměrně stabilním“ (listopad 2025) | Platí do PISA 2022 (rozpětí 478 až 493 bodů od roku 2000). PISA 2025 přináší pokles na 468. PAQ psal před zveřejněním výsledků | PAQ, `ceske-zactvo-v-mezinarodnim-srovnani…` |
| 01, one-pager | Titulek jen u matematiky (staré „umějí matematiku hůř než před dvaceti lety“) | Čtení i matematika jsou nejnižší od začátku měření: čtení 468 (nejnižší dřív 478 v 2009, 492 v 2000), matematika 477 (2003: 516, 2022: 487) | skript, list čtení a matematika |

Číselně správné, bez úpravy: 477 / 516 / 487 (matematika), 468 / 489 / 492 (čtení), pokles OECD-23 v matematice od 2003 o 32,7 (zaokrouhleno 33) proti českým 39,3; 29 % pod úrovní 2 v matematice (OECD 35 %); 27 % ve čtení (OECD 31 %); 21 % v přírodních vědách; rozdíl čtvrtin v přírodních vědách 2015 107,0, 2022 118,6, 2025 96,1; OECD-35 83,8; odolní žáci 10,4 % (OECD 11,9); osmáci TIMSS 2023 matematika 518 (EU 503), přírodní vědy 527; 8 462 žáků ze 387 škol zastupuje 113 100 patnáctiletých (89 % ročníku).

## 3. Co se nepodařilo ověřit

- Přepočty bodů na „školní roky“ v médiích (například „dva a půl roku“): v národní zprávě ČŠI ani v OECD Vol. I jsme je nenašli, OECD přepočet výslovně nedoporučuje. V textech jsme je nepoužili.
- PAQ uvádí rozdíl PISA 2022 v přírodních vědách jako největší za 19 let (u pětin). Přepočet nelze udělat, protože k tomu nemáme data jednotlivých žáků. Na čtvrtinách máme 2015 (107), 2022 (119), 2025 (96); OECD píše o stabilitě od roku 2015.
- PAQ a IDEA uvádějí, že po zohlednění dalších vlivů (kraj, typ školy) zbývá z rozdílu přibližně 50 až 70 bodů. Neověřili jsme to, náš rozdíl 96 bodů je bez těchto kontrol.
- Rozpad poklesu ve čtení podle rodinného zázemí pro Česko neexistuje. OECD uvádí jen průměr OECD (pohoršily si nejvíc děti z bohatších rodin), v textu to je výslovně odlišeno.
- Neověřili jsme přijímací data ČŠI a MŠMT proti PAQ šetření rodičů (N = 1 035). Čísla o přijímačkách v 02 jsou ze šetření PAQ a tak jsou v textu označena.
- Zda už zákon o indexovém financování znevýhodněných škol opravdu rozděluje peníze, jsme nezjišťovali (PAQ píše, že novela platí od září 2025, část opatření od roku 2026).

## 4. Ke kontrole člověkem před publikací

1. Údaj, že se podíl žáků čtoucích ukvapeně téměř zdvojnásobil (2018 až 2025), a údaj o zákazu telefonů (28 % českých žáků, OECD 49 %, rozptylování o 38 % méně často): z předmluvy OECD a ze stručné zprávy o Česku. Zkontrolujte přesnou stranu a znění.
2. Nové srovnávací pořadí v Evropě (02, 07) je náš výpočet ze souboru ČŠI: země v příloze nejsou celá Evropa, jde o evropské členy OECD a EU, o kterých ČŠI data uvádí. Pořadí je proto „mezi zeměmi v příloze“.
3. Odkazy na PAQ: ověřit, že adresy příspěvků fungují (stahováno 7. 12. 2026, uložené kopie jsou v archivu).
4. Odkaz v 02 na kapitolu 6 (`06-ekonomicka-nerovnost/03-mobilita`) musí po přepisu kapitoly 6 existovat se stejným názvem.
5. Doplňte obrázky coverů z návrhů v oddíle 8 (motivy a čísla).
6. `_meta.json` (úvod kapitoly) odpovídá novým textům, měnit ho nemusíme. Karty v `cards/` souhlasí s čísly. Poznámka: karta `VLIV_STATUSU` má podle obsahu téma „učitelé od 55 let“, název souboru tomu neodpovídá. Jde jen o pojmenování.

## 5. Srovnání s PAQ Research (kapitola 5 žádnou hotovou mapu PAQ nemá, tohle je naše)

PAQ nevydal samostatnou publikaci o PISA 2025 ani o TIMSS 2023. Poslední relevantní příspěvky jsou níže. Čísla PAQ nelze mechanicky odečítat od našich: jiná skupina, jiný rok, jiný předmět.

| Téma | PAQ říká | Naše číslo | Rozdíl a proč |
|---|---|---|---|
| Rozdíl nejlépe a nejhůře zajištěných v PISA | Listopad 2025: pětiny, PISA 2022, čtení 124, přírodní vědy 134 bodů | Čtvrtiny, přírodní vědy: 2022 119, 2025 96 (matematika 2022 116) | Jiná skupina (pětina je krajnější než čtvrtina), jiný rok i předmět. Čísla si neodporují |
| Postavení zvýhodněných a znevýhodněných žáků v Evropě | 2022: bohatí v evropské špičce, chudí kolem průměru | 2022 platí (6. a 17. z 30). 2025: 11. a 12. z 31 | PAQ psal před PISA 2025, v 02 opraveno a vysvětleno |
| Vliv zázemí v mezinárodním srovnání | Červen 2024: větší než ve všech zemích EU a OECD kromě Slovenska, Maďarska, Rumunska | 2025: nad Českem i Lucembursko a Německo (6. v Evropě, 7. ze 42 podle ČŠI) | Jiný rok měření a jiný soubor zemí |
| Čtení | Listopad 2025: poměrně stabilní | Pokles z 489 na 468 (2022 až 2025) | PAQ platí do 2022, PISA 2025 ho přehlásila |
| Plošné měření výsledků | Květen 2026: Česko plošně neověřuje výsledky, na rozdíl od téměř poloviny zemí Evropy. Mapa vzdělávání (září 2025): testy ČŠI jednou za čtyři roky a nejen pro část žactva | Souhlasíme. 07 a explainer to uvádějí a navrhují plošné ověřování | Bez rozporu |
| Přijímačky a rodina | Duben 2026: šetření 1 035 rodičů deváťáků, maturitní obor jako první volba 57 % (rodiče bez maturity) proti 86 až 91 %, placená příprava 54 % proti 69 %, algoritmu nerozumí 38 % proti 13 % | Převzato do 02 s označením zdroje | Šetření PAQ není oficiální statistika, z PISA se neověří |
| JPZ před přihláškami | Září 2026: ministr plánuje od 2028 nebo 2029, PAQ doporučuje i 5 přihlášek a nezvyšovat váhu školních kol z 40 na 60 % | Návrh 3 v 02 | Plán MŠMT, ne rozhodnutí |
| Opakování ročníku | Červen 2026: propadne zhruba 5 tisíc žáků, EEF z 95 studií říká, že efekt je nulový nebo záporný, zejména u znevýhodněných | V textech 5 zatím není | Chybějící téma (viz oddíl 7) |
| Nedokončování ZŠ a nejhorší pásmo testů ČŠI | Září 2025: 3,1 % nedokončuje, 25 % deváťáků v nejhorším pásmu testů ČŠI (cíl 17 %) | Není ve čtyřech textech A | Jiná data (ČŠI testy, ne PISA), jiný věk |

Chybějící témata z PAQ, která se do kapitoly hodí (mimo texty A): opakování ročníku, absence (PAQ: od pandemie výrazně narostly, ČŠI je jmenuje i jako možnou souvislost poklesu čtení), nabídka míst na všeobecných středních školách, převod peněz na obce a svazkové školy (agent B).

## 6. Překryv s kapitolou 6 (`06/03-mobilita`) a jaký úhel kapitola 6 zaujme

Aktuální přepis kapitoly 6 (jiný agent) stojí na datech Eurostatu o přenosu chudoby, studii IDEA o přenosu vzdělání a datech o majetku, a PISA jen odkazuje na kapitolu 5. Překryv je proto malý. Jediný společný údaj (zázemí vysvětluje 15 % proti 12 %) kapitola 6 správně opravila na hodnotu PISA 2025. Doporučení:

- 02 zůstává vlastníkem všeho, co se týká dětí do patnácti let (rozdíl 96 bodů, školy, přijímačky). Kapitola 6 se věnuje tomu, co zbude v dospělosti: chudoba podle vzdělání rodičů, příjem, majetek a dědictví.
- Kapitola 6 nemá opakovat čísla PISA ani Estonsko, jen odkazovat na 02. Důležité je držet jednu větu: „výsledky v patnácti jsou začátek, ne osud“.
- Pro sjednocení: v 6 neříkat „Česko má vysokou nerovnost ve škole“ bez čísla, ve 02 je správně „12. od největšího rozdílu z 31 evropských zemí“.
- Pokud kapitola 6 chce uvést i údaj z PISA, použít 96 a 85 bodů a zdroj ČŠI, ne 116.

## 7. Návrh složení kapitoly (škrtnout, sloučit, doplnit)

- **Škrtnout:** nic. 07 zůstává samostatně, je jediný plnohodnotný text o čtení.
- **Sloučit:** nic dalšího. 01 a explainer se částečně překrývají v číslech, ale explainer je záměrně pro laika a odkazuje na 01. Ověření čísla 116 už je v 02.
- **Doplnit:** (a) krátký text o opakování ročníku (PAQ, EEF, 5 tisíc žáků ročně), (b) krátký text o přijímačkách a rodině, který by vyvedl pasáž z 02 do samostatné položky (PAQ šetření N = 1 035, plán JPZ před přihláškami od 2028 až 2029), (c) odstavec o absencích a čtení, až budou k dispozici ČŠI údaje.
- Pořadí v kapitole: explainer, 01, 07, 02, 08, 04, svět, 03, 09, 10, one-pager (beze změny).

## 8. Titulky a coverové návrhy

Všechny údaje ověřeny skriptem `skript_pisa_overeni.py` nebo ČŠI.

| Text | Titulek (nejvýš 90 znaků) | Krátký cover titulek (nejvýš 60) | Podtitulek coveru | Motiv: číslo a typ |
|---|---|---|---|---|
| 01-pisa | Čeští žáci čtou a počítají nejhůř od začátku měření, ale pořád nad průměrem vyspělých zemí | Třem z deseti žáků chybí v matematice základ | Matematika: 477 bodů v roce 2025, 516 v roce 2003 | 29 % žáků pod základní úrovní v matematice (2025), 100 teček, 29 zvýrazněných. Nebo pár 516 (2003) a 477 (2025) sloupci teček |
| 02-nerovnost | Rodina rozhoduje o školních výsledcích víc než v Estonsku, propast se ale zmenšila | Rodina rozhoduje o výsledcích dětí víc než v Estonsku | Rozdíl bohatší a chudší čtvrtiny: Česko 96 bodů, Estonsko 68 (PISA 2025) | Mapa Evropy podle rozdílu v bodech: Česko 96,1, Estonsko 68,0, průměr OECD 85, Německo 125 (přírodní vědy, 2025) |
| 07-propad-ve-cteni | Čtvrtina českých patnáctiletých nezvládá základ čtení, před třemi lety to byla pětina | Čtvrtina patnáctiletých nenajde v textu hlavní myšlenku | 27 ze 100 v roce 2025, před třemi lety 21 | Dvojice 27 % (2025) a 21 % (2022): dvě mřížky po 100 tečkách. Případně mapa Evropy podle podílu slabých čtenářů (Irsko 16,5, Estonsko 17,0, Česko 27,0, Kypr 62,1) |
| explainer-pisa | PISA není známkování: jak číst body, pořadí a titulky o českých školách | PISA není známkování | Jak číst body, pořadí a titulky | 8 462 testovaných žáků zastupuje 113 100 patnáctiletých (2025), obrys Česka z teček |
| one-pager | Čeští žáci jsou pořád nad průměrem, ale umějí méně než dřív a hodně rozhoduje rodina | České školy: nad průměrem, ale hůř než dřív | Čtení i matematika nejhůř od začátku měření, rodina rozhoduje víc než jinde | Dvojice 477 (matematika 2025) a 516 (2003), sloupce teček |

### Příloha B: protokol agenta B

# Revize kapitoly 5 Úroveň vzdělávání, agent B (7. 12. 2026)

Rozsah: `03-zrizovatele`, `04-estonsko-rovnost`, `08-vicelete-gymnazia`, `09-podpora-od-ucitelu`, `10-overili-chybejici-ucitele`, `svet-polsko-vs-finsko`, dále `_meta.json` (úvod kapitoly) a `cards/`. Články 01, 02, 07, explainer a one-pager patří jiným agentům, jejich texty jsem nečetl do hloubky, jen jsem zkontroloval, že úvod a karty jim neodporují (titulky a čísla 27 %, 21 %, 31 %).

Stav: všech šest článků přepsáno (titulek, excerpt, oddíl „Co z toho plyne“ s hodnocením a návrhy, srovnání s PAQ, poznámka „Aktualizováno 7. 12. 2026“). Délky těl: 6,6 až 8,5 tisíce znaků. `validate-meta.mjs` PASS, `checkArticles.js` bez chyb, všechny JSON jdou parsovat. Nic jsem necommitoval.

## 1. Ověřené chyby a opravy

Čísla z předchozí revize (6. 12.) jsem znovu ověřil na primárních zdrojích z archivu a drží, našel jsem jen drobnosti.

| Kde | Bylo | Správně | Zdroj |
|---|---|---|---|
| svět | Polsko, čtení 2025: 481 bodů | 482 (481,54 po zaokrouhlení) | příloha ČŠI `csi-PISA2025_priloha_data_3.xlsx`, list REA_trend |
| 03 | pravidlo 180 dětí se nevztahuje na jedinou organizaci obce a na speciální a menšinové školy | nevztahuje se ani na svazkové školy (doplněno) | MŠMT, Svazkové školství 2026, § 179a |
| 03 | „spolehlivý údaj o času ředitelů na administrativu jsme nenašli“ | existuje: TALIS 2018 40 % pracovního času (EU 29 %), 2013 50 %, 2024 denně administrativu dělá 54 % ředitelů (EU 42 %) | ČŠI, TALIS 2024 ředitelé, tabulka přehledu |
| 10 | šetření prezentováno jako „všech škol“ | šetření zahrnulo mateřské, základní, střední a vyšší odborné školy | MŠMT, Základní výstupy mimořádného šetření 2025 |
| 04 | srovnání rozdílů podle zázemí bez Polska a Finska | Polsko 82 a Finsko 78 bodů (rozdíl horní a dolní čtvrtiny, přírodní vědy 2025); Česko 96, Estonsko 68; v EU menší rozdíl než Estonsko jen Lotyšsko (58) a Litva (63) | ČŠI příloha, list SCI_ESCS_kvartily (skript `skript_zazemi_evropa.py`) |
| 04, 09 | věty o PAQ doporučeních bez zdroje | doplněny odkazy na konkrétní příspěvky PAQ | viz oddíl 4 |

Ověřeno beze změny (vzorek): Estonsko 527/508/499, Česko 490/477/468 (MŠ Estonska a ČŠI); rozdíl 68 proti 96 a OECD 85 (ČŠI; estonské ministerstvo uvádí pro OECD 86, jiné zaokrouhlení průměru, v textu držím ČŠI); 65 % a 39 % nedostatku učitelů, 40 bodů ruské školy, −12 bodů ve čtení; PISA 2025 školy 595 proti 459, OECD 482, Island 441, Japonsko 538, Singapur 560; inspekce 69/48 %, CLoSE 5 229 žáků, 180 škol, 68 %; 46/69/63 %, 44/66/52 %, 58/73/76 %, index −0,51; MŠMT 177,7 tis. učitelů, 158,4 tis. úvazků, 0,89, 0,74 na 1. stupni, 99,7 % a 8 694 škol, 1,6 + 5,4 + 4,8 tis.; PedF 90 proti 113 tis., 20 tis., 21 %; IDEA 72/87 % a 108,4 %; DataPAQ 6,0 a 9,9 %.

## 2. Co jsem nedokázal ověřit

- Čísla PAQ převzatá z jeho příspěvků bez primárního zdroje: 756 podlimitních škol a +31 tisíc Kč na žáka, devět svazkových škol (stav 2024, po novele 2026 jistě jiný), 877 škol pod 50 žáků, úspora 1,87 mld. Kč, 48 % konkurzů s jediným uchazečem (údaj ČŠI), Estonsko 213 na 79 samospráv a 6,5 až 6,8 školy na zřizovatele (esti.ee), „ředitelé mají dvakrát až čtyřikrát víc času“ (studie PAQ a Partnerství 2030+), 30 % všeobecných míst proti zhruba polovině v Evropě, šetření rodičů 63 % proti 89 až 93 % (N = 860, PAQ), 130 a 17 úvazků psychologů. U všech je v textu uvedeno, že jde o PAQ.
- Zda PAQ srovnání „Polsko 4,75 školy na zřizovatele“ používá stejnou definici zřizovatele jako české 1,37 (PAQ sám píše, že definice u zahraničí se liší rokem 2019 až 2023).
- Aktuální počet svazkových škol a to, kolik právnických osob zasáhne pravidlo 180 dětí.
- Odkazy do OECD Data Explorer (platy, výdaje) jsem znovu neotevíral v prohlížeči, hodnoty jsou z archivovaného CSV.
- Tabulka ČŠI o první prioritě gymnázia podle SES školy (příloha k přijímačkám 2023/24) se z PDF čte rozbitě, proto v textu citujeme formulaci PAQ („každý desátý, každý čtvrtý“), ne přesná čísla.

## 3. Co je třeba lidsky zkontrolovat

- Titulky a cover titulky (oddíl 6): mají pointu, ale u 08 a svět jde o hranici mezi pointou a kauzalitou (u gymnázií „co za to může škola“, u Polska pořadí „po reformě… po zrušení“).
- Věta v 04, že Estonsko je „chudší“: HDP na obyvatele 79 % unijního průměru proti 90 % u Česka v roce 2024 (Eurostat tec00114, parita kupní síly), počet obyvatel 1,4 proti 10,9 milionu (Eurostat tps00001, 1. 1. 2025).
- Ve svět jsem napsal, že Polsko ukazuje zlepšení po reformě (studie Světové banky je modelový odhad) a že reformu zrušili po 17 letech (1999 až 2016). Pandemie propad 2022 vysvětluje jen zčásti, to v textu zůstává jako „nelze určit“.
- Úvod kapitoly (`_meta.json`) je delší než u kapitoly 4 (textAfter 499 znaků), pokud se nevejde na stránku, vypustit větu o učitelích.
- Karta VLIV_STATUSU má id, které s obsahem (učitelské úvazky 55+) nesouvisí, jen jsem upravil text, id ponechal.

## 4. Srovnání s PAQ Research

Mapu jsem si udělal ze sitemapy `sitemap-posts.xml` (229 příspěvků do 3. 12. 2026) a vybral jsem 27 příspěvků o vzdělávání (všechny uložené v `Zdrojová data\Vzdelavani_2026-12-07\`, řádky v `_radky-ZDROJE_B.md`). PAQ nemá žádnou studii o výsledcích PISA 2025 ani o indexu podpory od učitelů, nemá vlastní data o odchodech učitelů a o estonském a polském systému píše jen okrajově (hlavně zřizovatelé a referenční země).

| Téma | Náš údaj | PAQ údaj | Shoda a proč se liší | Kde použito |
|---|---|---|---|---|
| Zřizovatelé ZŠ | 2 635 obcí, 2 356 (89,4 %) s jednou školou, 1,37 školy na zřizovatele (PAQ, 2022/23) | totéž (PAQ je zdroj); „90 %“ v perexu | shoda, převzato | 03 |
| Zřizovatelé, rozsah | jen základní školy | v příspěvku z října 2024 „3 519 obcí zřizuje mateřskou nebo základní školu“ | liší se rozsah (MŠ + ZŠ proti jen ZŠ), ne spor | 03 (jen ZŠ) |
| Zahraničí | Estonsko 6,8, Nizozemsko 5,6, Polsko 4,75 škol na zřizovatele (PAQ) | totéž; Estonsko 2,4 → 6,5 školy v letech 2017 až 2019 | shoda, různé roky (2019 až 2023) | 03, 04 |
| Náklady malých škol | 28 230 a 10 242 Kč na žáka | totéž; podlimitní školy +31 tis. Kč na žáka (756 škol, 2024) | shoda; podlimitní = jiná skupina (škola s málo žáky na třídu) | 03 |
| Malé školy a výsledky | rozdíl 3 a 5 procentních bodů v úspěšnosti devátáků (ČŠI 2022, pětina nejmenších proti pětině největších druhých stupňů) | PAQ: „podlimitní školy nemají lepší výsledky, devítiletky horší průměr“ (cituje ČŠI) | shoda, ČŠI ověřena v původním PDF; po zohlednění zázemí rozdíl klesá | 03 |
| Rozdíly mezi školami | PISA 2025 přír. vědy 44 % (OECD 31 %, Estonsko 19 %); ČŠI 9. ročník 31 a 34 % | PAQ 2024: „polovina rozdílů v matematice“ (OECD 32 %), PISA 2022 | liší se rok (2022 proti 2025), obor (matematika proti přírodním vědám) a metoda; směr stejný | 04, 08 |
| Čas ředitelů | TALIS 2018 40 % času (EU 29 %), 2024 54 % ředitelů denně (EU 42 %); 39 % ředitelů hlásí nedostatek času na pedagogické vedení (EU 26 %) | PAQ (2022 a 2023): 40 % proti 29 %, „až 30 hodin týdně nepedagogické práce“ (studie VŠE) | 40 % a 29 % shodné, ověřeno v ČŠI; „30 hodin“ neověřeno | 03, 09 |
| Osmiletá gymnázia | MŠMT 2025/26: hlásilo se 17,6 % pátých tříd, přijato 8,4 %, přijato z uchazečů 47,5 %, Praha 34,6 %, Karlovarský kraj 60,7 % | PAQ (květen 2026): „vybírají z 17 % páťáků (19 tis. z 113 tis.), v Praze a Středočeském přijat každý třetí, jinde kolem poloviny“ | shoda; PAQ zaokrouhluje | 08 |
| Soukromá gymnázia | nemáme | PAQ: veřejná osmiletá v Praze přijatí s percentilem 84 až 98, soukromá 60 až 99; 4letá veřejná 88, soukromá 67 | doplněno (sekundární údaj PAQ z dat Cermatu) | 08 |
| Všeobecné vzdělávání | nemáme | PAQ: 30 % žáků na všeobecných oborech, v Evropě kolem 50 %; 71 % odborné proti 29 % (2023); 18 % přijatých deváťáků (2025); 25 % přijatých (2022) | čísla nejsou ve sporu, liší se definice (žactvo proti nově přijatým, s lyceí nebo bez nich, víceletá gymnázia) | 08 (jen 30 % proti polovině) |
| Přijímačky a zázemí | nemáme | PAQ (duben 2026, N = 860): jedničkáři až trojkaři z rodin bez maturity 63 % hlásí maturitní obor, z rodin s maturitou 89 až 93 %; gymnázium první volbou 1 z 10 ze škol se slabším zázemím, 1 ze 4 s vysokým | doplněno do 08, částečně ověřeno proti ČŠI 2024 (tabulka 8) | 08 |
| Zázemí a výsledky | rozdíl horní a dolní čtvrtiny přír. vědy 2025: Česko 96, Estonsko 68, Polsko 82, Finsko 78 | PAQ 2021 (PISA 2018): děti ze sociálně slabších rodin horší o 50 až 70 bodů, Estonsko a Polsko menší rozdíly | shoda směru; liší se rok, obor i definice (čtvrtiny proti kontrole dalších faktorů) | 04, svět |
| Referenční země | Estonsko, Polsko, Finsko | PAQ (indikátory): Estonsko, Polsko, Rakousko; ČŠI vybrala Estonsko jako zemi bývalého východního bloku | shoda v Estonsku a Polsku, Finsko přidáváme jako příklad pádu; Rakousko ve svět nepoužito | 04, svět |
| Nekvalifikovaná výuka | MŠMT 2025: 4,6 % úvazků bez kvalifikace, 5,8 % doplňuje si; Středočeský 82,7 % kvalifikovaných, Praha 83,4 %, Karlovarský 84,3 % | DataPAQ: 9,9 % hodin 2025/26 (6,0 % v 2017/18), Karlovarský 19,8 %, Středočeský 18,7 %, Praha 15,8 %, Ústecký 12,3 % | shoda v pořadí tří krajů; liší se jednotka (hodiny proti úvazkům), školy a rok; PAQ text z 2024 jmenuje i Ústecký | 10 |
| Nedostatek učitelů | šest tisíc úvazků na příští školní rok; PedF 23 tisíc kvalifikovaných do 2035 | PAQ 2024: „více než 6 000 učitelů“ bez jednotky a zdroje | PAQ jednotku neuvádí, srovnání nejasné | 10 |
| Platy | OECD 69 % (IDEA 72 %), cíl 130 % mzdy, 2025 108,4 % | PAQ 2024: 125 % → 110 %; 2026 přebírá IDEA 108 % | shoda | 10 |
| Podpůrné pozice | nemáme | PAQ (14. 1. 2026): Praha 130 úvazků psychologů na 300 škol, Ústecký 17 na 284 | doplněno do 09 (sekundární, bez přepočtu na velikost škol) | 09 |
| Absence | nemáme | PAQ (4. 12. 2025): 87,5 hodiny na žáka před pandemií, 103 po ní (ČŠI, tříleté průměry); nejvíc Ústecký, Karlovarský, Plzeňský; sběr dat od 2025/26 | v kapitole chybí, viz doplnění | nenapsáno |
| Přijímačky, plošný test | nemáme | PAQ navrhuje test před přihláškou, pět přihlášek, plošnou zkoušku pro páťáky; program vlády z ledna 2026 zmiňuje předsunutí testu | doplněno do návrhů 08 | 08 |

Témata PAQ, která se do kapitoly hodí a nejsou v ní: absence žáků, přijímačky a taktizování (průřez 2024 až 2026), indexové financování škol se znevýhodněnými dětmi, podlimitní a svazkové školy (rozvedeno jen v 03), školní psychologové po krajích, předčasné odchody (3 % nedokončí základní školu, 6 až 8 % mladých nedokončí střední), pětina patnáctiletých s velmi nízkou gramotností v PISA 2018 (srovnání s Polskem a Estonskem), TIMSS (archiv obsahuje `csi-TIMSS-2023_*`, jiný agent).

## 5. Proč právě Estonsko, Polsko a Finsko (jak je to v textech)

- **Estonsko**: bývalá komunistická země jako Česko, nejlepší výsledky v Evropě, rozdíl podle zázemí 68 bodů proti 96, chudší (HDP na obyvatele 79 % unijního průměru proti 90 %) a osmkrát menší. ČŠI ho samo vybrala v národní zprávě jako zemi bývalého východního bloku s nejlepšími výsledky.
- **Polsko**: sousední bývalá komunistická země, rovněž chudší (79 %), s reformou z roku 1999 a zrušením gymnázií v roce 2017, a tedy s příběhem toho, co se děje se změnou stavby školy. Rozdíl podle zázemí 82 bodů.
- **Finsko**: bohatší (102 %), světový vzor od PISA 2000, dnes v matematice pod Českem (469 proti 477). Ukazuje, že vzor není záruka.
- PAQ doporučuje srovnávat se zeměmi sociálně a kulturně blízkými (Estonsko, Polsko, Rakousko). Rakousko nepoužito, protože kapitola nemá srovnatelná data (v textu 08 je jen zmínka, že má obdobu víceletých gymnázií).

## 6. Návrh složení

Dnes 10 dlaždic (explainer, svět, 01, 07, 02, 08, 09, 03, 10, 04) plus one-pager. Mé doporučení:

1. **Ponechat všech šest mých článků.** Překryv 04 a svět je teď rozlišený: svět vypráví o Finsku a Polsku (pád a reforma s návratem) a jako první vysvětluje, proč právě tyto tři země; 04 je o Estonsku jako vzoru rovnosti a správy škol, s odkazem na 03. Společná věta o Estonsku je jedna a odkazuje z jednoho na druhý.
2. **Alternativa, kdyby Kateřina chtěla uvolnit dlaždici**: sloučit 04 do svět (nová délka asi 12 tisíc znaků, tedy nad limit, musel by se krátit zázemí a správa škol) a uvolněné místo dát novému článku o přijímačkách (viz bod 3). Slučování nedoporučuji, protože 04 nese hlavní číselné srovnání rovnosti a svět vyžaduje samostatné vyprávění.
3. **Doplnit novým článkem** (pokud se uvolní dlaždice, nebo místo 04 podle bodu 2): „Přijímačky na střední: proč děti z rodin bez maturity míří jinam i s dobrými známkami“. Z čeho: PAQ šetření duben 2026 (63 % proti 89 až 93 %), PAQ „Gymnázia nejsou pro chudé“ a „Přijímačky na střední ukázaly“, ČŠI sekundární analýza přihlášek 2023/24, program vlády ledna 2026 (test před přihláškou). 08 řeší jen víceletá gymnázia a krátce přijímačky po deváté třídě.
4. **Menší doplnění do stávajících článků** (zatím nenapsáno): absence žáků (PAQ: 87,5 → 103 hodin na žáka) jako oddíl v 02 (zázemí) nebo jako krátký samostatný článek „Data stručně“; školní psychologové po krajích jako oddíl v 09 (už je tam jedna věta).
5. **Neduplikovat** s kapitolou 4: v 03 odkazuji jen na souvislost obec a ředitel, ne na region a chudobu, mapu po obcích jsem nedělal.
6. Čísla učitelů (55+ a 6 tisíc) jsou jak v 10, tak na kartě a v one-pageru, držet je ve stejném tvaru (30 % úvazků od 55 let, šest tisíc úvazků, kolem 23 tisíc kvalifikovaných do 2035).

## 7. Titulky, cover titulky a motivy covery

Limity: titulek do cca 90 znaků, cover titulek do cca 60 znaků.

| Článek | Finální titulek (znaků) | Cover titulek (znaků) | Podtitulek na cover | Motiv a čísla |
|---|---|---|---|---|
| 03-zrizovatele | Devět z deseti obcí má jedinou školu a ředitelé na účetnictví často zůstávají sami (82) | Devět z deseti obcí má jedinou školu a nikoho na pomoc (54) | Starosta jmenuje ředitele, odborníka na školství často nemá. | **Tečková mřížka 100 teček**: 89 teček obce s jedinou školou (89,4 %, 2 356 z 2 635 obcí, školní rok 2022/23, PAQ), 11 teček obce s víc školami (10,6 %). Druhé číslo na coveru: 1,4 školy na zřizovatele u nás, 6,8 v Estonsku (PAQ). Mapa Česka: data po krajích existují (DataPAQ, podíl zřizovatelů s jedinou školou 2022/23: Praha 60,0 %, Středočeský 91,6, Jihočeský 87,2, Plzeňský 91,8, Karlovarský 82,4, Ústecký 82,7, Liberecký 86,2, Královéhradecký 90,9, Pardubický 89,8, Vysočina 92,2, Jihomoravský 93,0, Olomoucký 93,6, Zlínský 92,9, Moravskoslezský 84,7), skript `skript_zrizovatele_kraje.py`. Rozdíly jsou ale jen 82 až 94 % (mimo Prahu) a PAQ píše, že se regionálně nemění, takže mapa by neříkala nic nového. Doporučuji mřížku teček. |
| 04-estonsko-rovnost | Estonští žáci jsou v Evropě nejlepší a rodina rozhoduje o výsledku míň než u nás (80) | Estonsko: nejlepší v Evropě, rodina tam rozhoduje míň (53) | Slabší žáci tam mají v přírodovědném testu o 46 bodů víc než čeští. | **Mapa Evropy** (tečky): rozdíl mezi čtvrtinou žáků s nejsilnějším a nejslabším zázemím, PISA 2025 přírodní vědy, země EU, Estonsko a Česko zvýrazněné. Hlavní dvojice: Estonsko 68, Česko 96 (OECD 85); nebo spodní čtvrtina 492 proti 446 bodům. Hodnoty zemí níže v oddíle 8. |
| 08-vicelete-gymnazia | Víceletá gymnázia mají nejlepší výsledky, ale srovnání nevypoví, co za to může škola (84) | Gymnázia mají nejlepší žáky, ale co za to může škola? (53) | Rozdíl ve výsledcích byl vidět už v páté třídě. | **Tečková mřížka 100 pátých tříd** (MŠMT, přijímací řízení 2025/26): 8 přijatých (8,4 %), dalších 9 hlásilo se a nepřijato (17,6 % uchazečů celkem), 83 se nehlásilo. Druhé číslo: 595 proti 459 bodů v PISA 2025 (přírodní vědy, patnáctiletí, víceletá gymnázia proti základním školám), nebo matematika v 5. třídě 69 % proti 48 % (ČŠI 2022). |
| 09-podpora-od-ucitelu | Zájem učitelů o každého žáka cítí v Česku méně dětí než jinde a za deset let to kleslo (86) | Zájem učitele o každého žáka cítí jen 46 % českých dětí (55) | V zemích OECD je to 69 % dětí, v Česku před deseti lety to bylo 63 %. | **Sloupce z teček**, tři sloupce po 100 tečkách: Česko 2025 = 46, Česko 2015 = 63, průměr OECD 2025 = 69 (PISA 2025, patnáctiletí, hodiny přírodovědného předmětu, odpověď „ve většině hodin nebo v každé“). Bez desetinných čísel. |
| 10-overili-chybejici-ucitele | Šest tisíc chybějících učitelů jsou úvazky pro kvalifikované a do roku 2035 může být víc (88) | Chybí šest tisíc učitelů? Čísla počítají každé něco jiného (58) | Od šesti do dvaceti tisíc: úvazky, osoby, nebo jen kvalifikovaní. | **Sloupce z teček** (jedna tečka = 1 000): 5 a půl tečky = 5,4 tisíce úvazků na příští školní rok (MŠMT, šetření duben až květen 2025), 12 teček = 11,8 tisíce úvazků za pět let, 23 teček = kolem 23 tisíc kvalifikovaných učitelů, kteří mohou chybět v roce 2035 (PedF UK, průběžný odhad únor 2025). Pozor: tři různé jednotky, na coveru popsat „úvazky“, „úvazky“, „kvalifikovaných“. Případně mřížka 100 teček: 3 až 4 tečky z 100 úvazků (5,4 z 158,4 tisíce = 3,4 %). |
| svet-polsko-vs-finsko | Polsko se po reformě zlepšilo a po jejím zrušení propadlo, Finsko z čela spadlo samo (84) | Finsko spadlo z čela, Polsko vyletělo a zase klesá (50) | Dva zahraniční vzory a Estonsko. Co si z nich Česko vzít může? | **Mapa Evropy** (tečky) s Finskem, Polskem, Estonskem a Českem zvýrazněnými, matematika PISA 2025: Estonsko 508, Polsko 484, Česko 477, Finsko 469. Druhý motiv: čtení Finsko 546 (rok 2000) → 474 (2025), Polsko 479 (2000) → 518 (2012) → 482 (2025). |

## 8. Data pro covery

Rozdíl mezi čtvrtinou žáků s nejsilnějším a nejslabším zázemím (body), PISA 2025, přírodní vědy, země EU (skript `skript_zazemi_evropa.py`, příloha ČŠI, list SCI_ESCS_kvartily; Česko spodní 446, horní 542): Lotyšsko 58, Litva 63, **Estonsko 68**, Dánsko 69, Malta 69, Španělsko 71, Slovinsko 71, Irsko 73, Kypr 73, Řecko 76, Finsko 78, Itálie 80, **Polsko 82**, Chorvatsko 84, Portugalsko 92, Švédsko 92, **Česko 96**, Belgie 98, Rakousko 98, Francie 100, Bulharsko 101, Maďarsko 103, Nizozemsko 105, Slovensko 114, Rumunsko 122, Německo 125, Lucembursko 130. Průměr 35 zemí OECD s trendovými daty 83,8, ČŠI v textu uvádí 85 pro celé OECD a 88 pro EU.

Příloha je v anglických názvech zemí, na coveru stačí české názvy, tři země (EE, PL, FI) mají ve zdroji spodní čtvrtinu 492, 459 a 470 bodů a horní čtvrtinu 560, 540 a 548.

## 9. Co jsem změnil (stručně)

- 03: nový titulek a excerpt, vysvětlen pojem zřizovatel, Polsko 4,75, pravidlo 180 včetně výjimky pro svazkové školy, malé školy podle ČŠI, PAQ o podlimitních školách, svazkové školy, převod peněz na obce (PAQ), čas ředitelů z TALIS, oddíl Co z toho plyne se čtyřmi návrhy.
- 04: nový titulek, proč Estonsko (společný start, ČŠI, HDP, velikost), Polsko a Finsko v rozdílech podle zázemí, estonská správa škol (PAQ), vysvětlení PISA, Co z toho plyne se čtyřmi návrhy.
- 08: nový titulek, soukromá gymnázia a percentily (PAQ), výběr po deváté třídě, šetření rodičů deváťáků (PAQ 2026), Co z toho plyne se čtyřmi návrhy včetně plošné zkoušky a programu vlády.
- 09: nový titulek, vysvětlen index a PISA, psychologická pomoc po krajích (PAQ), úprava a zkrácení administrativy ředitelů (odkaz na 03), Co z toho plyne se čtyřmi návrhy.
- 10: nový titulek, upřesněn rozsah šetření, shoda s PAQ v pořadí krajů, nedostatek podle oborů a stupňů (PedF), Co z toho plyne se čtyřmi návrhy.
- svět: nový titulek, nový oddíl „Proč právě Finsko, Polsko a Estonsko“, HDP, rozdíl podle zázemí Polska, opraven údaj o čtení v Polsku, Co z toho plyne se čtyřmi návrhy.
- `_meta.json`: úvod přepsán lidštěji (každý čtvrtý, devět z deseti, 23 tisíc), vysvětlena OECD, odkaz na oddíly Co z toho plyne. Karty: lidské formulace, P_ZRIZOVATELU „9 z 10“.

## 10. Kontroly

- Ruční prohledání textů: žádné dlouhé pomlčky, žádný řádek „Zdroje:“, žádné jmenování konkrétních malých obcí, žádné „korelace“, „konvergence“, „vytváří“, „měřitelný cíl“. Percentil a přidanou hodnotu vysvětluji v textu.
- Skripty: `_content/05-uroven-vzdelavani/_data_pipeline/skript_zazemi_evropa.py`, `skript_zrizovatele_kraje.py`, `skript_ucitele_uvazky.py` (všechny spuštěny, běží).
- Zdroje: `Zdrojová data\Vzdelavani_2026-12-07\_radky-ZDROJE_B.md` (30 řádků včetně SHA-256).
