# Revize kapitoly 14: Veřejné finance a daně (19.–20. 12. 2026)

Upraveno všech 9 článků, úvod kapitoly, karta KLIN a graf CHART_TAX_WEDGE. Skript přepočtu je v `_data_pipeline/`, suroviny v `Zdrojová data\Revize-kap14_2026-12-19\` (řádky pro ZDROJE.md v `_radky-ZDROJE.md`).

## 1. Nové titulky (bylo → je)

| Kde | Bylo | Je |
|---|---|---|
| úvod (`_meta.json`) | Česko daní práci jako málokdo v Evropě. Majetek skoro vůbec | Skoro polovina českých daní je pojistné, z majetku necelé procento |
| 01 | Český pracující platí státu víc, než si myslí. Jen to nevidí na výplatní pásce | Větší část daní z práce platí firma ještě nad hrubou mzdou |
| 02 | Většina státního rozpočtu je předem zadaná. Vláda o ní vlastně nerozhoduje | Čtyři z pěti korun v rozpočtu na rok 2027 jsou zadané předem |
| 03 | Stát nevybere všechnu DPH, na kterou má ze zákona nárok. Kolik mu uniká? | Díra ve výběru DPH se v Česku za čtyři roky zmenšila skoro o polovinu |
| 05 | Ověřili jsme: má Česko skutečně jeden z nejvyšších daňových klínů v Evropě? | Ověřili jsme: český daňový klín patří k nejvyšším v Evropě? Nesedí |
| 06 | Nový Zéland zavedl daň, kterou neumí obejít skoro nikdo. Jak to udělal? | Nový Zéland má nižší sazbu DPH než Česko, a přesto z ní vybere víc |
| evropa | Česko má jednu z nejlevnějších daní z nemovitosti v Evropě. Proč to nikdo nechce změnit? | Daň z nemovitosti se v Česku v roce 2024 skoro zdvojnásobila. Pořád je nízká |
| explainer | Co je daňový mix a proč Česko vybírá jinak než většina Evropy | Co je daňový mix a čím se ten český liší od ostatních |
| svět | Estonsko má daňové přiznání na tři minuty. Jak to dokázalo? | Estonci podají přiznání za pár minut. Česko s předvyplňováním teprve začíná |
| one-pager | Veřejné finance a daně: co zatěžuje práci a co majetek | Česko vybírá na daních v Unii málo, pojistného ale nejvíc v OECD |

Na stránce kapitoly nahrazuje titulek a perex úvodu titulek a perex článku 01.

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Karta KLIN, klín | 43 %, „odhad“ | 41,2 % za rok 2025 | [OECD Taxing Wages 2026](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/04/taxing-wages-2026-country-notes_491a0e97/czechia_43e03785/e5066e64-en.pdf) |
| 05, verdikt | klín bezdětných patří k nejvyšším v Evropě | 11. z 22 unijních zemí OECD, pod jejich průměrem (41,7 %); 11. z 38 zemí OECD | [data OECD](https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_TAX_WAGES_COMP@DF_TW_COMP,/all?startPeriod=2025&dimensionAtObservation=AllDimensions&format=csvfilewithlabels), přepočet skriptem |
| 05, rodiny | rodiny s dětmi jsou v žebříčku výrazně níž | 8. až 12. místo z 22 podle typu rodiny | tamtéž |
| Úvod, explainer, one-pager | celkové daně kolem průměru EU | 34,1 % HDP v roce 2024, z 22 unijních zemí OECD méně jen Irsko a Litva; Eurostat 2025: 35,2 % proti 40,7 % v EU | [OECD](https://www.oecd.org/content/dam/oecd/en/topics/policy-sub-issues/global-tax-revenues/revenue-statistics-highlights-brochure.pdf), [PAQ Research](https://www.paqresearch.cz/post/vyber-dane-srovnani/), [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/gov_10a_taxag/default/table) |
| 02 | podíl mandatorních výdajů roste hlavně kvůli demografii | 84,1 % (2024) → 82,2 % (2027), proti HDP stále 21–22 % | [zpráva k rozpočtu 2027](https://www.psp.cz/sqw/text/orig2.sqw?idd=280811) |
| 03, one-pager | DPH mezera srovnatelná s průměrem EU, bez čísel | 8,0 % proti 9,5 % (2023), asi 50 mld. Kč | [Mind the Gap 2026](https://data.consilium.europa.eu/doc/document/ST-16481-2026-ADD-6/en/pdf) |
| 03 | EET zrušena, o návratu nic | od 1. 1. 2027 se vrací | [MF](https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/eet-2-0-startuje-1-ledna-2027-registraci-je-pres-1-66243) |
| evropa | sazba daně z nemovitosti je po desetiletí prakticky stejná | od 2024 v průměru 1,8krát vyšší; výnos 0,16 → 0,29 % HDP | [Finanční správa](https://financnisprava.gov.cz/cs/financni-sprava/media-a-verejnost/tiskove-zpravy-gfr/tiskove-zpravy-2023/koho-se-v-lednu-dotknou-zmeny-u-dnv), OECD |
| 06 | český DPH má tři sazby | od 2024 sazby 21 a 12 %, knihy 0 % | [Chytřejší daně](https://www.paqresearch.cz/content/files/2025/10/Chytrejsi_dane_2025-1.pdf) |
| svět | estonský model je pro menší stát | Estonsko vybírá víc než Česko (36,2 proti 34,1 % HDP, 2025) | OECD Revenue Statistics 2026 |
| Graf CHART_TAX_WEDGE | údaje za 2023, pojistné 45 %, majetek 0,5 % | údaje za 2024, pojistné 45,9 %, majetek 0,8 % | OECD Revenue Statistics 2026 |

Stav rozpočtu 2027 (k 20. 12. 2026): Sněmovna schválila 2. 12., prezident podepsal 17. 12. Příjmy 2 198,6 mld., výdaje 2 584,6 mld., schodek 386 mld. Kč ([historie tisku 324](https://www.psp.cz/sqw/historie.sqw?o=10&t=324)).

Do článků 01–03, 05, 06, evropa, explainer, svět a one-pager je přidána poznámka „Aktualizováno 19. 12. 2026“.

## 3. Co se nepodařilo ověřit nebo zůstává bez prolinku

- DPH mezera za rok 2024: stránka Komise uvádí k 20. 12. 2026 jako nejnovější rok 2023.
- Mezera za rok 2022 (asi 8,2 %) je dopočítaná z údaje Komise o meziročním poklesu o 0,2 bodu, v textu je proto jen „zhruba dvojnásobek“ starších 4,2 %.
- Předvyplnění příjmů v přiznáních 2027 je plán MPSV. Ověřit po daňové sezoně.
- Estonské „3–5 minut“ a 98 % pochází od vládní agentury na podporu investic, ne od statistického úřadu.
- Výnos EET po roce 2027: existují jen starší odhady pro jinou podobu systému.
- Bez prolinku zůstávají obecná tvrzení: daň z nemovitosti jde obcím a nezávisí na tržní ceně; ekonomové ji řadí k daním méně brzdícím růst.
- Zařazení obsluhy dluhu mezi zákonné mandatorní výdaje vychází z běžné klasifikace MF; příloha zprávy s rozpisem položek nebyla k dispozici v čitelné podobě.
- Stránky oecd.org (mimo PDF a API) vracejí automatickému stažení chybu 403; použity jsou PDF a datové rozhraní OECD.

## 4. Srovnání s PAQ Research

- Daně k HDP: PAQ Research má 34,0 % (2024) a třetí nejnižší výběr v EU-OECD. Nová data OECD dávají 34,1 %, pořadí sedí. Text kapitoly jsme opravili podle toho.
- DPH mezera: studie Chytřejší daně uvádí 4,2 % (2022) proti 7,0 % v EU. To bylo starší vydání zprávy Komise, novější dává pro Česko zhruba dvojnásobek. Použili jsme novější.
- Daňový klín nízkopříjmových: PAQ Research upozorňuje na jejich rostoucí zdanění; doplněno do 01. Verdikt v 05 tomu neodporuje (při 67 % mzdy je Česko mírně nad průměrem, 8. z 22).
- Regresivita (40,3 % proti 38,9 %): doplněno do explaineru.
- Snížená sazba DPH a návrh daně z nemovitostí: doplněno do 06 a evropa.
- V kapitole chybí: zdanění kapitálu a majetku dohromady ([PAQ Research uvádí 1,2 % HDP proti 3,1 % v EU za rok 2024](https://www.paqresearch.cz/post/kapital-majetek/)), zdanění OSVČ a švarcsystém, daňové výjimky, státní dluh a úroky.

## 5. Návrh změn složení (nic nepřidáno ani nesmazáno)

1. **Doplnit článek o OSVČ a švarcsystému.** Kapitola mluví o zdanění práce jen u zaměstnanců. Podklady: Chytřejší daně, PAQ Research 2026 k nové definici závislé práce.
2. **Doplnit článek o daňových výjimkách.** Komise v listu za Česko uvádí za rok 2023 ušlý příjem 892 mld. Kč (11,5 % HDP), jeden z nejvyšších v Unii.
3. **Doplnit dluh a úroky.** Rozpočet 2027: kapitola Státní dluh asi 130 mld. Kč, státní dluh na konci roku 4 384 mld. Kč (46 % HDP).
4. **Zkrátit 01.** Po přepracování se s 05 částečně překrývá; 05 může zůstat jako přepočet, 01 jako vysvětlení, kdo co platí. Sloučení nenavrhujeme.

## 6. K rozhodnutí pro Kateřinu

1. Článek 05 má po přepočtu opačný verdikt („Nesedí“). Publikovat v této podobě?
2. Teze úvodu se posunula z „daníme práci jako málokdo“ na skladbu daní. Souhlas?
3. Graf CHART_TAX_WEDGE používá i kapitola 07 (článek 02-fiskal). Po aktualizaci tam ukazuje údaje za 2024; text kapitoly 07 s nimi není v rozporu, ale stojí za pohled.
4. Které z návrhů ve složení (bod 5) zařadit.
