# Revize kapitoly 12 (Informační manipulace): 19.–20. 12. 2026

Prošly: intro a všechny tři karty, devět článků, grafy GRAF_12_01 až 03. Nově: `_content/12-informacni-manipulace/_data_pipeline/overeni-91/`. Zdroje v archivu `Zdrojová data\Revize-kap12_2026-12-19\` (řádky pro ZDROJE.md v `_radky-ZDROJE.md`). Necommitováno.

## 1. Nové titulky

| Místo | Bylo | Je |
|---|---|---|
| intro | 91 % Čechů nevěří politikům. Přesně na tom stavějí cizí vlivové operace | Proruské účty na českém TikToku sbíraly miliony zhlédnutí týdně |
| 01-algoritmy | 286 anonymních účtů, miliony zhlédnutí týdně: infrastruktura vlivu na TikToku | Proruské účty na českém TikToku sbíraly miliony zhlédnutí týdně |
| 02-dezinfo | Kdo platí dezinformační stroj? | Dezinformační weby v Česku žijí hlavně z darů a reklamy |
| 03-odolnost | Finská prevence a maďarská oprava | Finská prevence a maďarská oprava médií |
| 04-madarsky-kesma | Maďarská KESMA spojila přes 470 médií pod jednu nadaci. Jak vypadá mediální koncentrace moci? | Jak maďarská KESMA spojila stovky médií pod jednu provládní nadaci |
| 06-finsko | Finsko učí mediální gramotnost od školky. Proč je dlouhodobě nejodolnější zemí proti dezinformacím? | Finsko učí o médiích od školky a v indexu sdílí nejvyšší skóre |
| one-pager | Informační manipulace: 286 anonymních účtů překoná dosah všech demokratických lídrů | Informační manipulace: co víme o sítích, důvěře a penězích |
| Tchaj-wan | Tchaj-wan: jak demokracie čelí dezinformacím jinak než zákazem | Tchaj-wan čelí dezinformacím rychlými odpověďmi a vtipem |

Titulky explaineru a článku 05 zůstaly. Novou podobu mají i titulky všech tří grafů.

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Graf GRAF_12_01 (i intro) | sloupec „3 nejsledovanější demokratičtí politici dohromady ≈ 1,5 mil. týdně“ | Ve zdroji takové číslo ani trojice politiků není. Jen: víc než oficiální účty lídrů největších stran. Graf nahrazen tabulkou tří doložených údajů | Online Risk Labs, 28. 9. 2025 |
| Intro, 01, one-pager, karta DOSAH | „několikanásobně větší publikum“, „všichni demokratičtí lídři“, „v generaci 18–24 řádově víc“, karta „9 mil.“ | 5–9 mil. zhlédnutí týdně (ne lidí), lídři největších stran, o věku zpráva nic neříká | tamtéž |
| 01, studie o TikToku | negativní emoce dávají „řádově vyšší“ zapojení než faktická zpráva | Pozorovací studie 25 292 videí německých politiků našla vyšší zapojení, řád ani příčinu neuvádí | arXiv 2509.10336 |
| 01, explainer, kauzalita algoritmů | algoritmus jako hlavní příčina, bez experimentů | Doplněny experimenty s různými výsledky (X 2023, Meta 2020, přeřazování 2024, audit Twitteru) | Nature, UT Austin, arXiv, PMC |
| 01, CEDMO | 80 % nevystaveno; „dávky“ zaznamenalo 31 %, věřilo 41 % | 75 % (říjen 2025); údaj 31/41 jsme nenašli, nahrazen 48/48 % (léto 2025) | CEDMO Trends, 27. a 29. vlna |
| 01, explainer, český zákon | „Česko transponuje DSA“ | DSA platí přímo; zákon o digitální ekonomice Sněmovna znovu schválila 15. 12. 2026, čeká na prezidenta | psp.cz, tisk 69 |
| 05 (ověřovací článek), intro, karta DUVERA | otázka jako „politici plní své sliby“, 91 % nesouhlasí | Výrok zněl „Většina politiků slibuje mnoho věcí, ale nesplní je“, 57,6 + 33 = 90,6 % souhlasí | graf v české zprávě CEDMO, přepočet v `_data_pipeline/overeni-91` |
| 02 a GRAF_12_02, Zdravé fórum | přes 1,2 mil. Kč, „PSSI 2024“ | zhruba 1 mil. Kč vydaných na služby, PSSI 2023; dary v řádu milionů | PSSI, červen 2023 |
| 02 a graf, ostatní | dary „PSSI 2024“; reklama až 190 tis. (2020); 197 177 článků „ročně“ | studie PSSI je ze září 2023; odhad reklamy 2023 nejvýš přes 300 tis. Kč; články za rok 2021 | PSSI 2023, Česko v datech 2022 |
| 02, řetězové e-maily | klíčový kanál pro 65+ (odkaz to nedokládal) | dostává je skoro 40 % uživatelů internetu, nejčastěji nejstarší (2022) | Ipsos přes MediaGuru |
| 02, Doppelgänger | odkaz cybershafarat vracel 404; tvrzení o českých volbách 2025 | zpráva EEAS dokládá Německo, Francii, Itálii a Polsko před eurovolbami 2024 | EEAS, červen 2024 |
| 02, „informační pouště“ | okresy bez nezávislých novin | bez zdroje, odstraněno | |
| 03, 06, GRAF_12_03 | „mediální gramotnost“ FI 95, CZ 48, HU 25 | Tyto hodnoty v uvedených zdrojích nejsou. Media Literacy Index 2026: 71, 59, 43 | OSI Sofia |
| 03, one-pager, karta DUVERA_MEDIA | důvěra ve zprávy 67 / 33 / 18 % (2025) | 2026: 63 / 31 / 17 % | Reuters Institute DNR 2026 |
| Karta DUVERA_MEDIA | rozdíl je „v mediální gramotnosti a důvěře“ | příčinu čísla neukazují, věta odstraněna | |
| 03 | odkaz na finské zásady vracel 404 | nahrazen stránkou ministerstva | okm.fi |
| 04 | „75–80 % veškeré státní reklamy“ šlo vládním médiím | 75–80 % reklamních příjmů mnoha provládních titulů pocházelo od státu; nezávislá média dostala asi čtvrtinu státní reklamy | EurOMo 2025 |
| 04 | „největší koncentrace v EU v moderní historii“, hodnocení RSF a Freedom House | nedoloženo, odstraněno; článek neměl žádný odkaz | |
| 06 | Finsko první v indexu; zesílení po roce 2014; finské průzkumy a EU DisinfoLab | 2026 čtyřnásobná shoda, Finsko formálně druhé; ostatní nedoloženo | OSI Sofia |
| Tchaj-wan | odpověď do 24 hodin; ústav „INSIDE“; 500 kampaní podle INDSR | pravidlo 2-2-2 (20 minut, většinou do hodiny); zbylé dva údaje nedoložené, odstraněny | rozhovor A. Tang, FRS 2020 |
| Tchaj-wan | mediální gramotnost v českých osnovách chybí | je průřezovým tématem (ČŠI 2018: téměř 90 % navštívených škol) | ČŠI |
| Explainer | studie MIT: 126 000 článků, „novost jako emoce“, práce algoritmu | 126 000 řetězců přeposílání, šíření hlavně lidmi | MIT News |

## 3. Co se nepodařilo ověřit

- Dnešní velikost sítě účtů na TikToku. Zpráva Online Risk Labs neuvádí jména ani dosahy politiků.
- Údaj „31 % zaznamenalo, 41 % věří“ o dávkách pro Ukrajince (prošli jsme stránky a dostupné zprávy CEDMO).
- Zpráva 29. vlny CEDMO uvádí v hlavičce 2 731 a u grafů 3 068 respondentů. Velikost vzorku v textu nepíšeme.
- Útoky sítě Doppelgänger na Česko před volbami 2025.
- Osud nadace KESMA po polovině roku 2026.
- Současný stav Centra proti hybridním hrozbám (web ministerstva vnitra vracel 503). Zmínka odstraněna.
- Zda Tchaj-wan pravidlo 2-2-2 stále používá a jaký má účinek.
- Ověření 91 % stojí na zveřejněných zaokrouhlených podílech, mikrodata nemáme.
- Zprávu EEAS z března 2026 (stovky anonymních účtů před českými volbami) web odmítl s chybou 403, do kapitoly jsme ji nepřidali.
- Grafy a stránky jsme neprohlédli v prohlížeči; grafy jen vykreslené mimo web. `checkArticles.js` kapitoly speciálu nekontroluje.
- Webový článek `analyza-2026-09-28-ruska-propaganda-v-eu` v dlaždicích kapitoly revidován nebyl.

## 4. Srovnání s PAQ Research

- PAQ nemá studii o dezinformacích, sociálních sítích ani médiích. Číselný rozpor jsme nenašli.
- [Důvěra v demokracii a kvalita života](https://www.paqresearch.cz/post/duvera_v_demokracii/) (2021, data 2019): souvislost s dovednostmi, příjmem a sociálními problémy. Kapitole tento úhel chybí; do textu zatím nepřidán.
- [Technologie v 9. třídě](https://www.paqresearch.cz/content/files/2025/07/PAQ_skoly_vyuzivani_technologii-1.pdf) (data PISA 2022): třetina žáků věří obsahu na internetu, 7 z 10 říká, že ověřuje. Doplněno do článku 06.
- Studie o digitálním vyloučení (2024) by mohla doplnit, koho se mediální výchova ve škole netýká. Neotevírali jsme ji.

## 5. Návrh změn složení (nic jsem nepřidal ani nesmazal)

1. Sloučit překryvy: finskou část 03 do 06, maďarskou do 04. Z 03 udělat „co s tím v Česku“, nebo ho zrušit.
2. Doplnit český článek o kapacitách státu: konec Stratkomu, zákon o digitální ekonomice, poplatky ČT a ČRo, kdo reaguje při útoku.
3. Doplnit, co se dělo před volbami 2025 (propojit s webovou analýzou a se zprávou EEAS, pokud ji půjde otevřít).
4. Pro intro zvážit graf s časovou řadou (důvěra ve zprávy v Česku podle Reuters) místo tabulky o TikToku.
5. U 05 přidat dlouhodobou řadu z CVVM.

## 6. K rozhodnutí pro Kateřinu

1. Intro už netvrdí, že cizí operace „stavějí“ na nedůvěře. Souhlasíš s novým titulkem (shoduje se s článkem 01)?
2. GRAF_12_01 je teď tabulka tří údajů. Ponechat, nebo nahradit jiným grafem?
3. V článku 02 a grafu jmenujeme Zdravé fórum podle PSSI. Jednotlivce nejmenujeme. Chceš jméno projektu nechat?
4. `dpbp-config.json` má u kapitoly 12 starý titulek intra a `scripts/sync-dpbp.mjs` by jím mohl opravy přepsat. Neměnil jsem.
5. Opravy v článcích jsou datované 19. 12. 2026. Pokud vyjdou později, datum upravit.
6. Po podpisu zákona o digitální ekonomice upravit 01 a explainer.
