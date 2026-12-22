# Revize kapitoly 10: Klimatická změna

Revize 19.–20. 12. 2026. Upravené soubory: `_meta.json` (jen `intro`), všech devět článků,
tři karty, pět grafů kapitoly a nová složka `_data_pipeline/`. `dpbp-config.json` ani jiné
kapitoly jsem neměnila. Nic není commitnuté.

Ke zdrojovým datům: `Zdrojová data\Revize-kap10_2026-12-19\` (25 souborů), řádky pro
`ZDROJE.md` jsou v `_radky-ZDROJE.md` v téže složce.

## 1. Nové titulky

| Kde | Bylo | Je |
|---|---|---|
| intro | Česko se ohřívá dvakrát rychleji než svět. Léto 2024 stálo 544 životů | Česko se od 60. let otepluje dvakrát rychleji než svět jako celek |
| 01 | Problémem není déšť, ale horko: Fyzika „teplotního sucha“ | Sucho v Česku zhoršuje hlavně teplo, deště neubylo |
| 02 | Česko je dost velké na to, aby mohlo věci měnit | Česko je dost velké na to, aby na jeho emisích záleželo |
| 03 | Kolik stojí nečinnost: nemovitosti, zdraví a produktivita v číslech | Kolik Česko stojí horko: co víme a co jen odhadujeme |
| 04 | Vlna veder 2003 zabila v Evropě přes 70 000 lidí. Co se od té doby naučila Francie a Španělsko? | Po vedrech roku 2003 se Francie a Španělsko začaly na horko chystat |
| 05 | Ověřili jsme tvrzení, že se Česko otepluje dvakrát rychleji než svět | Ověřili jsme: otepluje se Česko dvakrát rychleji než svět? |
| 06 | Jak Španělsko sleduje úmrtnost z horka v reálném čase – a co by z toho mohlo zkopírovat Česko | Španělsko odhaduje úmrtí z horka každý den. Co si z toho vzít |
| explainer | Uhlíkový rozpočet: kolik CO₂ zbývá před překročením 1,5 °C | Uhlíkový rozpočet: na 1,5 °C zbývají necelé čtyři roky emisí |
| one-pager | Klimatická změna: Česko se otepluje dvakrát rychleji než planeta | Klimatická změna: Česko se od 60. let oteplilo o 2,3 °C |
| Pákistán | Pákistán 2022: klimatická pohroma jako geopolitický fakt | Pákistán 2022: kdo zaplatí škody, které zesílilo oteplování |

## 2. Ověřené chyby

Přepočet k článku 05 (`_data_pipeline/05-overili-2x-rychleji/`): od roku 1961 se Česko
otepluje 1,9–2,0krát rychleji než průměr planety (HadCRUT5, NOAA, ERA5), proti pevnině jen
1,2–1,4krát (CRUTEM5, NOAA). Od 1850–1900 vychází z Berkeley Earth (do roku 2015) poměr
1,75 ke světu a 1,2 k pevnině.

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Oteplení světa od 1961 | +1,3 °C | asi +1,2 °C (lineární trend 1961–2025) | [HadCRUT5](https://www.metoffice.gov.uk/hadobs/hadcrut5/data/HadCRUT.5.0.2.0/analysis/diagnostics/HadCRUT.5.0.2.0.analysis.summary_series.global.annual.csv), vlastní přepočet |
| ČHMÚ dokládá přes 2 °C od předindustriální doby | ano | řada začíná 1961 | [ČHMÚ](https://opendata.chmi.cz/meteorology/products/regional_averages/) |
| Rok 2025 | pršelo téměř normálně | 571 mm, 84 % normálu 1991–2020 | ČHMÚ |
| Graf pruhů | hodnoty neodpovídaly ČHMÚ, „pod průměrem naposledy 1996“ | naposledy 2010 | ČHMÚ |
| Uhlíkové clo CBAM | zasáhne český vývoz do EU | platí při dovozu do EU ze třetích zemí | [Evropská komise](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en) |
| Vývoz do EU | 80 % | 77,5 % (2025) | [MZV](https://mzv.gov.cz/ekonomika/cz/proped_a_propea/aktuality/teritorialni_vyvoj_ceskeho_exportu.html) |
| Čína nad Českem na hlavu | poprvé 2024 | od 2023; 2025: 11,1 vs. 9,7 t | [EDGAR 2026](https://edgar.jrc.ec.europa.eu/report_2026) |
| Pořadí Česka v EU | 5. | 4. (2025) | EDGAR 2026 |
| Indie | Česko 4× víc | asi 3× | EDGAR 2026 |
| Francie / Švédsko na hlavu | 5,8 (i 4,1) / 3,6 | 5,6 / 5,3 | EDGAR 2026 |
| Lesy 2020 | 10 % emisí | asi 8 % emisí ostatních odvětví (celé LULUCF) | Eurostat env_air_gge |
| 3,60 Kč za korunu do adaptace | adaptace | studie o klimatických opatřeních a úsporách energie | [Obnovitelně.cz](https://www.obnovitelne.cz/clanek/2986/studie-investice-do-energetickych-uspor-se-vrati-3-6krat-rychla-dekarbonizace-se-vyplati) |
| 800 mld. Kč ročně | karta: „Šance pro budovy / Nature 2024“ | odhad Zámečníka a Lhotáka z roku 2017 pro rok 2060, s Nature nesouvisí | [Ekolist](https://ekolist.cz/cz/zpravodajstvi/zpravy/letni-horka-budou-cesko-stat-miliardy-rika-studie) |
| Uhlíkový rozpočet | 500 Gt od začátku 2023, asi 13 let | 500 Gt platilo od 2020; dnes asi 150 Gt, méně než 4 roky | [GCB 2026](https://globalcarbonbudget.org/fossil-co2-emissions-decrease-in-2026/), [ESSD](https://essd.copernicus.org/articles/17/2641/2025/) |
| Pákistán, pravděpodobnost | 5× pravděpodobnější | nešlo vyčíslit; intenzita deště vyšší až o 50 % (modely) | [WWA](https://www.worldweatherattribution.org/climate-change-likely-increased-extreme-monsoon-rainfall-flooding-highly-vulnerable-communities-in-pakistan/) |
| Pákistán, bez domova | 33 milionů | 33 mil. zasažených, téměř 8 mil. vysídlených | [PDNA](https://thedocs.worldbank.org/en/doc/4a0114eb7d1cecbbbf2f65c5ce0789db-0310012022/original/Pakistan-Floods-2022-PDNA-Main-Report.pdf) |
| 216 milionů migrantů | IOM | Světová banka, vnitřní migrace, horní scénář | [Světová banka](https://www.worldbank.org/en/news/press-release/2021/09/13/climate-change-could-force-216-million-people-to-migrate-within-their-own-countries-by-2050) |
| Francouzský plán | „Plan national canicule“, čtyři stupně | systém výstrah od 2004, žlutá/oranžová/červená | [Santé publique France](https://www.santepubliquefrance.fr/en/fortes-chaleurs-canicule/our-work) |
| 04, text | poškozené čínské znaky ve větě | odstraněno | |
| 03, text | zdvojená věta | odstraněno | |

Odstraněno jako nedoložené: výpar 450→580 mm, o 25 % méně vody, extrémní půdní sucho na 25 %
území, deficit až 800 mm ročně na jižní Moravě, 40% nárůst rizika úmrtí, pokles cen
nemovitostí, údaje 750/139 v grafu adaptace, 13 000 km silnic v Pákistánu.

Grafy: všech pět vzniká znovu skriptem `_data_pipeline/grafy.py`. `CHART_EKONOMIKA_ADAPTACE`
nově ukazuje odhad úmrtí z horka 2022–2024 (ID zůstalo, aby se neměnila konfigurace).

## 3. Co se nepodařilo ověřit

- Primární studie k 800 mld. Kč (2017) se mi neotevřela, vycházím z Ekolistu.
- Podíl domácností s klimatizací (asi 15 %) je z komerčního průzkumu pro výrobce.
- Berkeley Earth má českou řadu jen do poloviny 2016; srovnání s předindustriální dobou je proto méně jisté.
- Odhad úmrtí z horka v Česku za léto 2026 jsem nenašla.
- „Jen Praha má krizový plán“ přebírám z našeho článku z 30. 7. 2026; zdroj (iROZHLAS) mi vrátil chybu 403.
- Stránky IPCC vracely 403; údaje o rozpočtu AR6 jsou přes ESSD.
- Počet obětí ve Francii v srpnu 2003: odkazovaná práce uvádí asi 15 900, starší literatura asi 15 000.
- Francouzské omezení práce venku jsem z textu vyřadila.
- Vzhled grafů v prohlížeči jsem nezkontrolovala; ověřila jsem jen, že se specifikace zkompilují a vykreslí ve Vega.

## 4. Srovnání s PAQ Research

PAQ Research samostatnou klimatickou studii nemá, takže tu není žádné číslo v rozporu.
Kapitole chybí téma, které PAQ Research zpracoval: [dopady ETS2 na domácnosti](https://www.paqresearch.cz/post/ets2/)
(při ceně 55 eur v průměru 447 Kč měsíčně na domácnost, u nejchudší desetiny 1,6 % příjmu;
start odložen na 2028, česká vláda v prosinci 2025 zavedení odmítla). V textu jejich stránky
se vedle 447 Kč objevuje i asi 477 Kč, před převzetím je potřeba to vyjasnit.

## 5. Návrh změn složení (neprovedeno)

1. Doplnit článek o ETS2 a o tom, kdo ho zaplatí. Bez něj kapitola o emisích míjí nejbližší
   politické rozhodnutí.
2. Sloučit 04 a 06: obě popisují španělský systém. 04 nechat o Francii a Španělsku jako plánech,
   nebo z 06 udělat jeho součást.
3. Na konci 03 a 04 se téma překrývá s článkem o vedrech z 30. 7. 2026; stačí na něj odkazovat.
4. Doplnit krátký text o českých emisích podle odvětví (energetika, průmysl, doprava, budovy).

## 6. K rozhodnutí pro Kateřinu

1. Karta `SKODY`: místo „800 mld.“ teď ukazuje 544 úmrtí za léto 2024. Vyhovuje, nebo chceš
   vrátit peníze s jasným označením „odhad z roku 2017“?
2. Intro titulek už nezmiňuje úmrtí z horka, drží jedno sdělení.
3. Verdikt v článku 05: „platí proti průměru planety, ne proti pevnině“.
4. ETS2 a sloučení 04 + 06 (viz výše).
5. Opravné poznámky „Aktualizováno 19. 12. 2026“ jsou u 01–06, explaineru a Pákistánu.
   One-pager ji nemá; doplnit?
