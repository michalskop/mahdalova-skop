# Revize kapitoly 6, agent C (7. 12. 2026)

Články: `05-francie-majetkova-dan.mdx`, `06-nemecko-minimalni-mzda.mdx`, `svet-usa-vs-skandinavie.mdx`. Větev `claude/dpbp-kapitola-6`. Nic jsem nesmazal ani nesloučil, necommitoval, nepushoval. Změnil jsem jen tři články, nový skript `_data_pipeline/skript_evropa-svet.py` a tento report. Zdroje jsou v `Zdrojová data\Ekonomicka-nerovnost_2026-12-07\C_Evropa-a-svet\`, řádky pro ZDROJE.md v `_radky-ZDROJE_C.md` (do ZDROJE.md nezapsáno).

## Nové titulky

| Článek | Starý titulek | Nový titulek |
|---|---|---|
| Francie | Francie měla majetkovou daň třicet pět let. V roce 2018 ji zrušila – proč? | Francie zrušila daň z bohatství. Stát přišel o tři miliardy eur ročně, vyšší investice se neprokázaly |
| Německo | (původní název o minimální mzdě od 2015) | Německo zvedlo nejnižší mzdy a nezaměstnanost nevzrostla. Česko je dnes tam, kde Německo začínalo |
| USA vs. Skandinávie | USA vs. severní Evropa: dvě cesty k různé majetkové nerovnosti | Američtí bohatí berou téměř polovinu příjmů, skandinávští třetinu. U majetku je ale Švédsko skoro jako USA |

Délka textů (bez frontmatteru): Francie 7,3 tis. znaků, Německo 6,8 tis., USA 7,2 tis. Všechny jsou v rozsahu 5 až 9 tis., s krátkými nadpisy, závěrem a návrhem pro Česko označeným jako návrh. Na konci každého je poznámka „Aktualizováno 7. 12. 2026. Co jsme změnili: …“. Do frontmatteru jsem doplnil `coverImage` a `tags` (covery samotné nevytvářím, cesta odpovídá schématu `/specialy/dpbp/og/<kapitola>/<slug>/cover-og.jpg`, soubory musí doplnit tým od coverů).

## Chyby a opravy

| Článek | Bylo | Správně | Zdroj |
|---|---|---|---|
| Francie | daň „třicet pět let“ | ISF platila 1989 až 2017 (28 let), IFI od 2018 | OECD 2018; France Stratégie 2021 |
| Francie | sazby „až několik procent“ | 0,5 až 1,5 %, práh 1,3 mil. eur | France Stratégie 2020, 2021 |
| Francie | „náklady na vyhýbání se dani srovnatelné s výnosem“ | v žádné použité studii; vyřazeno | France Stratégie, IPP |
| Francie | „část kapitálu se vrátila, odliv klesl“ | odliv byl malý už před zrušením (čistě asi 600 domácností ročně, 0,2 % plátců); v roce 2019 odešlo 280 plátců IFI a vrátilo se 340; tvrzení o návratu kapitálu nepodloženo | France Stratégie 2021 |
| Francie | chyběl dopad na rozpočet | čistě 4,1 mld. eur z ISF (2017), IFI 1,2 mld. (2018), 1,6 mld. (2019, 2020); čistá ztráta asi 3,1 mld. eur ročně; 358 tis. přiznání vs. 130 tis. plátců IFI | France Stratégie 2021 |
| Francie | chyběl účinek na investice | IPP: investice firem s vysokým a nízkým ISF se po 2017 vyvíjely stejně; předběžné výsledky | France Stratégie 2021, IPP 2021 |
| Francie | chybělo vysvětlení, proč daň „nefungovala“ | díry: osvobození firemního majetku (66 % jmění 400 nejbohatších), strop; efektivní sazba 0,12 % | IPP 2021 |
| Francie | chyběla vazba na Česko | PAQ: 1,2 % HDP vs. 3,1 % v EU (2024), rozdíl 150 až 170 mld. Kč; bez dědické daně od 2014 | PAQ (archiv) |
| Německo | „4 až 5 milionů zaměstnanců“ pod novým minimem | asi 4 miliony pracovních poměrů | Mindestlohnkommission, 5. zpráva |
| Německo | „mírný pokles minijobů a stabilní standardní zaměstnanost“ bez čísel | nahrazeno čísly: celková zaměstnanost v zasažených regionech o 0,6 % nižší, celý rozdíl tvoří minijoby; po skoku na 12 eur se studie rozcházejí | Mindestlohnkommission, 5. zpráva |
| Německo | chyběla výše a vývoj | 8,50 eur (2015), 13,90 eur dnes, 14,60 eur od 2027; Eurostat: 42 % průměru v 2015, kolem 50 % v 2026 (předběžné) | Aerzteblatt, Eurostat |
| Německo | chyběl vliv na chudobu | chudoba se celkově nesnížila (16 až 17 % v letech 2010 až 2018); Gini disponibilního příjmu 0,289 (2014) a 0,307 (2023) | Mindestlohnkommission, OECD IDD |
| Německo | chyběla vazba na Česko | ČR: 43 % průměrné mzdy (2025), cíl 47 % do 2029; po přepočtu na ceny německé minimum dvojnásobné (2 164 vs. 1 015 PPS) | MPSV, Eurostat |
| USA | Gini Česka 0,26 | 0,24 (OECD 2023; Eurostat 2025 také 0,24) | OECD IDD, Eurostat |
| USA | majetková nerovnost v USA „výrazně vyšší“ než ve skandinávských zemích | platí pro Dánsko, Norsko, Finsko; Švédsko je USA blízko (nejbohatší desetina 68 % vs. 70 %, spodní polovina Švédů má záporný majetek) | WID, bulk z 2. 12. 2026 |
| USA | odbory 35 % (dříve) a 10 % (dnes) | 1954 vyřazeno (nelze ověřit); dnes USA 10 %, Dánsko 60 %, Švédsko 66 %, Norsko 52 %, Finsko 51 %, ČR 9 % | OECD TUD |
| USA | výdaje na zdraví „dvojnásobek průměru OECD, platí hlavně jednotlivci“ | v textu nepoužito, nelze jednoduše ověřit v použitých datech; vyřazeno | |
| USA | česká mobilita „nadprůměrná v EU“ | bez zdroje, vyřazeno (mobilita je v článku 03) | |
| USA | chyběla vazba na Česko | příjmy nejrovnější z celé skupiny, odbory a kolektivní smlouvy (43 %) slabé, daně z kapitálu a majetku 1,2 % HDP vs. 3,1 % | OECD, PAQ, Eurostat |

## Srovnání s PAQ Research

- Čísla 1,2 % HDP vs. 3,1 % v EU (2024), rozdíl 171 mld. Kč, pořadí „méně než Česko vybírá jen Nizozemsko, Slovensko a Estonsko“ a zrušení dědické daně v roce 2014 jsou ve Francii a v USA článku převzata a odkázána.
- PAQ uvádí, že roční daň z majetku mají ze 32 sledovaných zemí jen Norsko, Španělsko, Švýcarsko a v jisté formě Nizozemsko, a že se v Norsku a Švédsku převádí až polovina dividend přes osobní holdingy (Ring, Seim, Zucman 2026). Obojí je v článku o USA a Skandinávii.
- V českých článcích dosud chybí a stojí za samostatný článek nebo kartu: osvobození kapitálových zisků po tříletém časovém testu (PAQ: v Česku se zisky z veřejně obchodovaných akcií fakticky nedaní), osobní holdingy v ČR, daň z nemovitých věcí (0,2 % HDP vs. 0,9 % v EU), dědická daň. Francouzský článek na ně odkazuje v návrhu, ale nerozebírá je.
- PAQ: „nižší desítky miliard korun“ ročně navíc by dalo lepší zdanění kapitálu. Konkrétní reformu PAQ teprve připravuje, proto neuvádíme žádné číslo.
- Nesrovnáno: PAQ neřeší německou minimální mzdu, tam jsme zdrojem Mindestlohnkommission a Eurostat.

## Návrh složení

1. Francii a Německo nesloučit. Jsou to dvě různá témata (daň z majetku vs. minimální mzda), sloučení by mělo přes 14 tisíc znaků a ztratilo by odpovědi na „proč právě tato země“. Doporučuji ponechat tři dlaždice vedle sebe pod společným štítkem „Co zkusili jinde“ a mezi sebou je propojit (už jsou v textu: Francie a Německo odkazují na USA/Skandinávii, ta na obě).
2. Pořadí v dlaždicích: svět-usa-vs-skandinavie (úvod a přehled), potom Francie, potom Německo. Vstupní dlaždici USA vs. Skandinávie bych dal před 04-majetkova-koncentrace, protože čtenář tam uvidí, že v Evropě neexistuje jediná „skandinávská“ nerovnost.
3. Doporučuji doplnit nový článek „Kde Česko nedaní kapitál“ (kapitálové zisky po tříletém časovém testu, osobní holdingy, nemovitosti, dědická daň). Je to hlavní zjištění PAQ a nemá zatím v kapitole vlastní místo. Francie by na něj navazovala.
4. Závažná nekonzistence mimo moje soubory: `explainer-gini.mdx` a `one-pager.mdx` uvádějí Gini Česka 0,26 a údaj „40 %“, platí 0,24 (OECD 2023, Eurostat 2025 24,0). Opravit musí kolega, kterému patří ty soubory.

## Co jsem neověřil

- Čísla z francouzských PDF a z německé zprávy komise jsem opsal ručně a nezaznamenal čísla stran. Doporučuji, aby je člověk zkontroloval proti PDF v archivu (Francie: zprávy 2020 a 2021; Německo: 5. zpráva 2025).
- Studie IPP (2021) a Dustmann a kol. (Quarterly Journal of Economics) jsem nečetl v originále, jen podle shrnutí komisí a jejich citací. Odkaz na PDF IPP není uložen v archivu.
- Číslo „přes šest tisíc řízení celní správy v roce 2024“ v německém článku jsem nezkontroloval na zdroji v archivu; ověřit.
- Údaj „13,90 eura dnes“ je z Eurostatu a Ärzteblattu (14,60 eur od 2027), nikoli z primárního textu zákona.
- Údaje o OECD 2017 (čtyři země s majetkovou daní) jsou ze souhrnu publikace z roku 2018, ne z novější verze.
- Zucmanova daň: hlasování 31. 10. 2025 podle LCP, vývoj po listopadu 2025 jsem nesledoval.
- WID: podíly za rok 2024 jsou předběžné; majetek u Česka a Švédska je odhad (WID sám upozorňuje na chybějící daňová data o majetku). Český majetkový podíl (59 %) se liší od HFCS (asi 36 až 38 %); v článku jsou uvedeny obě hodnoty.
- Údaje o odborech v USA z BLS jsem nezískal (stránka blokována); použito OECD (10 %, 2024).
- Zrušení české dědické daně v roce 2014: podle PAQ, nehledal jsem zákon.
- Souvislost „odbory, kolektivní smlouvy a nižší nerovnost“ je v textu označena jako naše čtení, ne důkaz (v zemích se liší i daně, školství a historie).

## Kontroly

- `node scripts/checkArticles.js` (z `apps\web`): „56 zkontrolováno, bez chyb“.
- Ruční grep na „vytváří“, „korelace“, „konvergence“, „percentil“, „Zdroje:“, dlouhé pomlčky: ve třech textech nenalezeno. „Medián“ se objevuje jen v německém článku s vysvětlením v textu.
- Skript `skript_evropa-svet.py` běží (stdlib, `python -I -X utf8 skript_evropa-svet.py "<archiv>/Ekonomicka-nerovnost_2026-12-07/C_Evropa-a-svet"`), vypisuje tabulky Gini, WID, odbory, minimální mzda a daně z majetku; čísla z PDF se v něm nepočítají.
