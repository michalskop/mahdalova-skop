# Revize kapitoly 9: Energie a energetická bezpečnost (19.–20. 12. 2026)

Upraveno: intro v `_meta.json`, 3 karty, 9 článků, 7 grafů. Nic není commitnuté. Přepočty: `_content/09-…/_data_pipeline/prepocty/`. Stažené podklady: `Zdrojová data\Revize-kap09_2026-12-19\` (řádky pro `ZDROJE.md` jsou v `_radky-ZDROJE.md`).

## 1. Nové titulky

| Kde | Bylo | Je |
|---|---|---|
| intro | Elektřina naším odchodem z burzy nezlevní, cesta budoucí premiérky musí vést jinudy | Odchod z burzy by elektřinu nezlevnil. Drahé uhlí by zůstalo |
| 01-lipsko | Kdo se bojí Lipska? Cena za politický sen o energetickém ostrově | Odchod z lipské burzy by sám elektřinu nezlevnil |
| 02-krajina | Solární panely potřebují zlomek plochy, kterou krajina dala autům a řepce | Soláry místo uhlí by zabraly zlomek plochy, na které roste řepka |
| 03-mezera | Jaderná mezera 2033 a desetiletí na hraně | Nový blok v Dukovanech čekejte nejdřív v roce 2036. Co do té doby? |
| 04-evropske-cesty | Francie, Polsko, Finsko: tři evropské cesty k energetické bezpečnosti po roce 2022 | Francie, Polsko, Finsko: tři cesty k bezpečnější elektřině |
| 05-vypocet | Ověřili jsme číslo 350 km²: kolik plochy reálně potřebují solární panely k náhradě uhlí | Ověřili jsme číslo 350 km² solárů místo uhlí: řádově sedí, přesné není |
| 06-jak-rychle-oze | Polsko zkrátilo povolování offshore větru na zlomek české doby. Jak to udělalo? | Polsko má první proud z větru na moři. Trvalo to osm let |
| explainer | Proč cena elektřiny v Česku roste s cenou plynu v Německu | Proč o ceně elektřiny v Česku rozhoduje i cena plynu |
| one-pager | Energetická bezpečnost a strategie | Uhlí ubývá a nový jaderný blok přijde nejdřív kolem roku 2036 |
| Německo | Německo přestavělo energetiku za půl bilionu eur. Co dvacet let přineslo? | Německo přestavělo výrobu elektřiny. Co za čtvrt století dokázalo? |

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Citát Babiše (intro, 01) | „Opustíme lipskou burzu, to je náš plán…“, odkaz vedl na chybu 404 | doložený výrok: „A potom bychom mohli odejít z lipské burzy.“ | [CNN Prima News](https://cnn.iprima.cz/babis-chce-cesko-vyvezt-z-lipske-burzy-cena-elektriny-se-da-snizit-jinak-radi-experti-477773) |
| Odkaz na e15 (01) | „miliardové žaloby“ | odkaz vedl na nesouvisející článek o Bartošovi, odstraněn | ověřeno otevřením |
| Odkaz na ACER (01) | adresa vracela 404 | správný dokument, 34 mld. eur za rok 2021 | [ACER](https://www.acer.europa.eu/sites/default/files/documents/Publications/Final_Assessment_EU_Wholesale_Electricity_Market_Design.pdf) |
| Povolenka na kWh z uhlí | 2,20 Kč | asi 1,9 Kč v 2025 (1,7–2,0), asi 2,0 Kč v 2026 | EEX, ČNB, nařízení 2018/2066, `prepocty.py` |
| Součet 4,80 Kč/kWh | míchal výrobu s distribucí | vypuštěn i s neověřenými 0,65 a 1,95 Kč | – |
| Uhlí 2024 | 23,7 TWh, 32 % | 26,5 TWh, 36 % | [ERÚ](https://eru.gov.cz/rocni-zprava-o-provozu-elektrizacni-soustavy-cr-pro-rok-2025) |
| Výroba 2024 | „historické minimum“ | v roce 2000 byla nižší (73,5 TWh) | ERÚ |
| Graf bilance | 2018 uhlí 43,1; 2024 jádro 28,0, uhlí 23,7 | 41,2; 29,7; 26,5 (celé přepočteno) | ERÚ |
| Uhlí v lednu 2025 | meziročně −15 % | asi +21 % | [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/nrg_cb_pem/default/table) |
| Zpoždění jádra | průměr 14 let, Flamanville 5 + 14 | průměr čtyř bloků 11 let (14, 12, 11, 7) | WNA, EIA |
| Brownfieldy | ~380 km², „matematická shoda“ | 168 km² | [CzechInvest](https://czechinvest.gov.cz/cz/Homepage/Novinky/Kveten-2026/CzechInvest-rozsiril-nabidku-lokalit-pro-investory-Na-jednu-poptavku-pripada-dvakrat-vic-moznosti) |
| Plochy dopravy | silnice 1 270 km², celkem 2 950 km² | dálnice a silnice 780 km², doprava celkem asi 2 800 km² | [ČÚZK](https://cuzk.gov.cz/Periodika-a-publikace/Statisticke-udaje/Souhrne-prehledy-pudniho-fondu/Rocenka_pudniho_fondu_2026.aspx) |
| Parkoviště | polovina by nahradila uhlí i s vývozem | nevychází to ani podle původních čísel; vypuštěno | – |
| „11 % dopravní plochy“ | 400 / 2 950 | to je 13,5 %; vypuštěno | – |
| Zimní výroba solárů | 3–5 % letní | prosinec 2025 asi 14 % června | ERÚ |
| Finsko | stalo se čistým vývozcem | čistý dovoz 5,6 TWh v 2025 (2021: 17,8) | [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/nrg_cb_e/default/table) |
| Francie, jádro | přes 70 % | zhruba dvě třetiny | Eurostat |
| OZE v ČR | 16 % | 19,2 % (2025), druhé nejméně v EU | [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/nrg_ind_ren/default/table) |
| Domácnosti v Německu | 31 centů/kWh | 39–40 centů v 2024, 36 v 1. pololetí 2026 | Eurostat |
| EEG-Umlage | „dnes přejmenované“ | od července 2022 zrušeno | [Clean Energy Wire](https://www.cleanenergywire.org/news/germany-stops-landmark-mechanism-funded-renewables-expansion-power-bills) |
| Soláry na obyvatele | 4× méně než Německo | asi 3× | Ember |
| Cena v ČR 2021–2022 | více než dvojnásobek | zdvojnásobení to nebylo (4,66 → 6,03 Kč v 1. pololetí); vrchol 8,46 Kč v 2024 | Eurostat |
| Merit order | elektřinu nakupují provozovatelé sítí | je to aukce na trhu | – |
| Polsko | „zlomek české doby“, jediný úřad, zóny | nedoloženo; Baltic Power 2018 → 2026 | [power-technology](https://www.power-technology.com/projects/baltic-power-offshore-wind-farm-baltic-sea/), [Northland](https://northlandpower.com/northlands-baltic-power-reaches-first-power-delivering-first-offshore-wind-electricity-to-polands-grid/) |

Vypuštěno jako nedoložené: potenciál větru 28 TWh (ÚFA má pro rok 2040 realisticky 6,2–18,8 TWh), hluk turbíny jako lednice, poměr úhynu ptáků 1 : 1 000, plocha Agrofertu, 500 mld. eur v Německu, náklady Olkiluota 13 mld. eur, emise na obyvatele, čínská omezení magnetů „od 11/2025“, 60 GWh baterií v autech, akumulace tepla 10–50× levnější, sítě za 271 mld. Kč (nahrazeno 476 mld. do roku 2035).

Nově od sepsání textů: vláda v červenci 2026 zmenšila akcelerační oblasti na 297 km²; Baltic Power dodal první elektřinu; Sev.en prodloužil Počerady a Chvaletice do března 2028; vláda 9. 11. 2026 schválila návrh na regulaci cen v nouzi; ministr mluví o dokončení bloku do roku 2037.

Graf `CHART_ENERGY_GAP` stál na scénáři ČEPS, který jsme neověřili a neodpovídal termínům Dukovan. Nahradil jsem ho historií výroby 2016–2025. Graf `CHART_NUCLEAR_DELAYS` má nově podobu „plánovaný rok → skutečný rok“.

## 3. Co se nepodařilo ověřit

- **Termín Dukovan:** vláda (červen 2025) uvádí zkušební provoz 2036, ministr (prosinec 2026) dokončení do 2037, [World Nuclear News (říjen 2026)](https://www.world-nuclear-news.org/articles/khnp-ends-negotiations-with-construction-consortium-czech-units) dokončení 2039. Rozpor je v článku 03 přiznaný.
- Aktuální hodnocení přiměřenosti zdrojů od ČEPS (novější než 2023) jsem nenašel.
- Konečné rozhodnutí Evropské komise o veřejné podpoře dvou bloků jsem nenašel; v textech o něm nic není.
- Americký poměr plochy NREL (3,6 akru na GWh) jsem neotevřel; web nešel načíst.
- Průměrnou délku povolování větru statisticky doloženou nemáme, jen vyjádření právníků Frank Bold v článku z roku 2025.
- Předpoklady přepočtů (účinnost 33–38 %, 1–2 ha na MWp) jsou naše.
- Odkazy na eia.gov a fws.gov vracejí programu `curl` kód 403; přes načtení stránky se obě otevřely.
- Grafy jsem zkontroloval jen vykreslením mimo web, ne v prohlížeči na stránce.
- Údaj o ptácích je americký a z roku 2017.

## 4. Srovnání s PAQ Research

PAQ energetiku v rozsahu této kapitoly nepokrývá, takže rozpor v číslech není. Řeší sociální dopady: [ETS2 a domácnosti](https://www.paqresearch.cz/post/ets2/) (březen 2026), v jejich scénáři by průměrná domácnost platila o 447 Kč měsíčně víc, téměř polovina nejvýš o 250 Kč. Kapitole dopad cen energií na domácnosti chybí.

## 5. Návrh změn složení (neprovedeno)

1. **Doplnit:** kdo platí drahou energii (domácnosti, ETS2, kompenzace). Podklad PAQ a kapitola o regionech.
2. **Sloučit 02 a 05:** oba počítají plochu solárů. Nechal bych ověřovací text a do něj dal srovnání s řepkou.
3. **06 přepsat, nebo zrušit:** po opravě z něj zbývá krátké shrnutí. Lepší téma: proč vláda zmenšila akcelerační oblasti.
4. **One-pager** dnes hodně opakuje články; stačil by kratší.
5. Chybí plyn a teplo (dovozní závislost, teplárny), což je pro energetickou bezpečnost podstatné.

## 6. K rozhodnutí pro Kateřinu

1. Souhlasíš s novým citátem Babiše? Máš-li doklad k původnímu („Opustíme lipskou burzu, to je náš plán“), dá se vrátit.
2. Karta REPKA teď ukazuje plochu řepky (3 360 km²) místo „8,5×“. Nechat, nebo „nejméně 6×“?
3. V článku 03 je zmíněn i rok 2039 podle WNN. Nechat, nebo ověřit u ČEZ a do té doby vypustit?
4. Článek 05 má nový verdikt „řádově sedí, přesné není“ (dřív „číslo je správně“).
5. Titulek 06 se změnil v podstatě: původní tvrzení o Polsku neobstálo.
6. Publikované články mají na konci poznámku „Aktualizováno 19. 12. 2026“.
