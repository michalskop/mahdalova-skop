# Revize kapitoly 7 (AI a trh práce): 19.–20. 12. 2026

Upraveno: intro v `_meta.json`, všech devět MDX (osm článků a one-pager), karty `PARADOX`, `DANE`, `RESKILL`, grafy `CHART_AI_PARADOX` a `CHART_RESKILLING_GAP`. Graf `CHART_TAX_WEDGE` jsem neměnil (sdílí ho kapitola 14). Autorské řádky a data článků zůstaly.

Přepočty: `_content/07-ai-a-trh-prace/_data_pipeline/` (`05-overili-35-procent/overeni.py`, `01-paradox/demografie.py`, README). Zdroje v archivu `Zdrojová data\Revize-kap07_2026-12-19\` (řádky pro ZDROJE.md v `_radky-ZDROJE.md`, do `ZDROJE.md` jsem nezapisoval).

## 1. Nové titulky

| Kde | Bylo | Je |
|---|---|---|
| intro | Automatizace ohrožuje třetinu českých pracovních míst. Bojí se jí sedm procent lidí | Riziko automatizace má Česko vysoké, kvůli AI se o práci bojí 8 % zaměstnanců |
| 01-paradox | Paradox nebezpečného klidu: Proč se Češi nebojí AI? | Češi se kvůli AI o práci bojí nejméně z jedenácti zemí EU |
| 02-fiskal | Fiskální past: Kdo zaplatí důchody, až práci převezme AI? | Sociální systém platíme ze 70 % pojistným. Co s ním udělá AI, není jisté |
| 03-reskilling | Měřítko 2,2 milionu: Maraton celonárodní rekvalifikace | Digitální dovednosti si má zlepšit až 2,2 milionu pracujících |
| 04-nemecko-roboti | Německo má dvojnásobek robotů na pracovníka než Česko. Proč automatizace nezpůsobila masovou nezaměstnanost? | Roboti v Německu brali místa v továrnách, přibyla ale ve službách |
| 05-overili | Ověřili jsme číslo 35 %: kolik českých pracovních míst je skutečně v ohrožení automatizací | Ověřili jsme 35 %: číslo sedí, neznamená ale třetinu míst k zániku |
| 06-finsko | Finsko proškolilo 1 % populace v základech AI za pár milionů eur. Proč to je levnější, než to zní | Finský kurz o umělé inteligenci je zdarma a česky existuje od roku 2021 |
| explainer | Co AI skutečně nahrazuje na trhu práce – a co zatím ne | Co AI v práci umí převzít a co zatím ne |
| svet (Korea) | Jižní Korea: jak stát reaguje na nástup AI v pracovním trhu | Jižní Korea chce do roku 2030 proškolit v AI přes milion lidí |
| one-pager | AI a trh práce: nebezpečný klid nad rychle se měnící prací | AI a trh práce: Češi se bojí málo, riziko automatizace mají vysoké |

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Obavy Čechů ze ztráty práce (intro, 01, 05, one-pager, karta, graf) | 7 % | 8 % (graf v policy briefu; na slidech 7,9) | [Cedefop 9201](https://www.cedefop.europa.eu/files/9201_en.pdf) |
| S kým se Česko srovnává | „ze sledovaných zemí OECD“, „v Evropě“ | 11 zemí EU, online průzkum 2/2024–5/2024, asi 500 lidí na zemi | tamtéž |
| Co měří 35 % (článek 05) | podíl automatizovatelných úkolů, metoda rozebírá úkoly, ne profese | Podíl zaměstnanosti v profesích z nejrizikovější čtvrtiny, 2019. Vysoce automatizovat lze 18–27 % dovedností v nich | [OECD, data k obr. 3.5](https://stat.link/xkr98z), [Lassébie a Quintini](https://ideas.repec.org/p/oec/elsaab/282-en.html) |
| „Nejohroženější pracovní trh“ (titulek grafu) | Česko nejohroženější | Třetí z 27 zemí; vyšší podíl má Maďarsko a Slovensko | tamtéž |
| Demografie (01, one-pager) | do důchodu odchází o 30 000 lidí víc, než přichází, do 2035 až o 70 000 ročně | Lidí 20–64 let ubude mezi 2026 a 2046 asi o 410 000; v letech 2028–2034 jich podle projekce neubývá (počítá s migrací +35 000 ročně). Odkazovaný článek kapitoly 1 číslo neobsahuje | [ČSÚ, projekce](https://csu.gov.cz/produkty/projekce-obyvatelstva-ceske-republiky-2023-2100), `demografie.py` |
| Sociální systém (02, one-pager) | 80 % příjmů ze zdanění práce | Pojistné 70,05 % příjmů sociální ochrany (2024), EU 55,75 % | [Eurostat ESSPROS](https://ec.europa.eu/eurostat/databrowser/view/spr_rec_sumt/default/table) |
| Fiskální past (02, one-pager) | „matematicky neřešitelné“, stát narazí na zeď | Riziko, ne jistota. Podíl práce na HDP 2004–2025 rostl | [PAQ Research](https://www.paqresearch.cz/post/kapital-majetek/) |
| 2,2 milionu (03, one-pager, karta, graf) | rekvalifikace / změna oboru; 90 % míst bude chtít pokročilé digitální dovednosti a spolupráci s AI | Až 2,2 mil. lidí si má zlepšit digitální dovednosti; 90 % míst bude chtít aspoň základní. Část (až 900 tis.) pokryjí absolventi | [BCG a Aspen 2022](https://s3.eu-central-1.amazonaws.com/uploads.mangoweb.org/shared-prod/aspeninstitutece.org/uploads/2022/08/budoucnost-ceskeho-pracovniho-trhu.pdf), s. 15 |
| Zdroj karty a grafu | „MPSV, Strategie reskillingu 2030“ | Takový dokument jsem nenašel. Číslo je z BCG a Aspen Institute | tamtéž |
| Kurzy (03, one-pager, graf) | 110 000 lidí = 5 % cíle, potřeba 20× rychleji | Asi 140 000 dokončených kurzů (2023–2025). Poměr k 2,2 mil. nedává smysl, měří jiné věci | [HN, 24. 1. 2026](https://archiv.hn.cz/c1-67836460-kurzy-digitalnich-dovednosti-pro-verejnost-budou-pokracovat-stat-planuje-rozdelit-az-dve-miliardy-ale-zprisni-pravidla) |
| Vzdělávání dospělých (one-pager) | 5,8 %, zvednout na 40 % přes Elements of AI | 11,6 % v roce 2025 (EU 14,9 %). 5,9 % platilo v roce 2021. Návrh se 40 % nedával smysl | [Eurostat sdg_04_60](https://ec.europa.eu/eurostat/databrowser/view/sdg_04_60/default/table) |
| Junioři (one-pager) | AI Index: 20% pokles náboru juniorů v exponovaných oborech | AI Index: zaměstnanost vývojářů ve věku 22–25 let v USA klesla od roku 2024 skoro o 20 %. Canaries: 22–25 let v exponovaných profesích o 19 % pod srovnávací dráhou | [AI Index 2026, kap. 4](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf), [Canaries, 8/2026](https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf) |
| Robotizace Česka (01, 02, one-pager) | 200 na 10 000 | 216 (2024); EU 231, Německo 449, Korea 1 220 | [Moore podle IFR](https://www.moore-czech.cz/cesko-patri-v-robotizaci-k-nejrychleji-rostoucim-zemim-spicce-se-presto-vzdaluje/), [IFR](https://ifr.org/ifr-press-releases/news/robot-density-surges-in-europe-asia-and-americas) |
| Korea, robotizace a porodnost | „přibližně 1 000“, nejnižší plodnost v dějinách statistiky | 1 220; 0,72 (2023), 0,80 (2025); superlativ vypuštěn | IFR, [Asiae](https://www.asiae.co.kr/en/article/2026022509505496898) |
| Korea, program | 2,2 mld. USD, 50 000 firem, 100 000 účastníků, NEET 19 % | Nedoloženo, nahrazeno plánem z 7/2026 | [Sedaily](https://en.sedaily.com/society/2026/07/09/korea-to-score-ais-impact-by-job-and-industry-support-1) |
| Finsko | statisíce absolventů; náklady jednotky milionů eur / 2 mil. USD; překlad do češtiny by byl levný; lídr Evropy v AI | V EU 244 902 zapsaných (5/2021), dokončilo 15,9 %; unijní iniciativa 1,68 mil. EUR; česká verze od 2021; ve využití AI ve firmách druhé za Dánskem | [Helsinská univerzita](https://www.helsinki.fi/en/news/teaching/elements-ai-online-course-now-available-22-eu-countries-and-languages), [finská vláda](https://valtioneuvosto.fi/en/-/11707387/suomen-eu-puheenjohtajuuden-aloite-suomi-investoi-eurooppalaisten-tulevaisuustaitoihin-tavoitteena-kouluttaa-prosentti-eu-kansalaisista-tekoalyn-perus), [prg.ai](https://prg.ai/en/popular-ai-basics-course-expanded/) |
| Německo | zaměstnanost v průmyslu si drží; Draghi: energie jsou větší riziko než automatizace | Zpracovatelský průmysl 2019–2025 −6,6 % (ČR −6,3 %); takové srovnání Draghiho zpráva neobsahuje | [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64_e/default/table), [Draghi](https://commission.europa.eu/document/download/97e481fd-2dc3-412d-be4c-f152a8232961_en) |
| Estonsko (one-pager) | AI jako povinná gramotnost ve školách | Program AI Leap dává nástroje a výcvik žákům 10.–11. tříd a učitelům; povinný předmět to není. Věta vypuštěna | [estonské ministerstvo školství](https://hm.ee/en/news/estonia-announces-groundbreaking-national-initiative-ai-leap-programme-bring-ai-tools-all) |

Ověřeno a sedí: daňový klín 41,2 % (OECD 35,1 %, 11. z 38), sazba 21 % a srážková daň 15 %, 35,2 % a 26,8 % u OECD, hodnoty obav ostatních deseti zemí v grafu.

Verdikt článku 05: číslo odpovídá datům, běžný výklad ne. Vlastní kontrola není replikace (chybí bodové hodnocení profesí): ISCO 7+8 mělo v roce 2019 v Česku 30,1 % zaměstnaných (1. v EU), korelace s údajem OECD napříč 26 zeměmi 0,94; v roce 2025 27,8 %.

## 3. Co se nepodařilo ověřit

- Regionální údaje OECD o generativní AI (25,2 % ČR, 26 % OECD, Praha 46,7 %, Severozápad 18,2 %). Stránka OECD automatickému načtení odpovídá 403, viděl jsem jen úryvky z vyhledávání. Z textů jsem je vypustil. Ověřit v prohlížeči: https://www.oecd.org/en/publications/job-creation-and-local-economic-development-2024-country-notes_ad2806c1-en/czechia_d70660e3-en.html
- „40 % úkolů se do pěti let změní“, kapacita úřadů práce 400 000 lidí ročně: zdroj jsem nenašel, vypuštěno.
- Odkazy na BCG 2025 a Moore Czech vracejí při strojové kontrole 403; obsah jsem načetl přes WebFetch. Zkontrolovat kliknutím.
- Hustota robotů v Česku je z tiskové zprávy Moore Czech, která cituje IFR; přímo u IFR jsem českou hodnotu neviděl.
- Aktuální data Eurostatu o AI ve firmách za rok 2026 v době revize nebyla.
- Zda byl schválen zákon o snížení daně firem na 19 %: žádný jsem nenašel, v textu je jen slib z programového prohlášení.
- Grafy jsem vykreslil samostatně přes vega, ne v běžící aplikaci. Stránku kapitoly v prohlížeči jsem neviděl.
- `scripts/checkArticles.js` kontroluje jen `app/clanek/_articles`, na kapitoly speciálu se nevztahuje. Pravidla manuálu jsem prošel vlastní kontrolou textu.

## 4. Srovnání s PAQ Research

PAQ Research nemá k AI, automatizaci ani rekvalifikaci vlastní publikaci (viz mapa).

| Téma | PAQ Research | Kapitola před revizí | Po revizi |
|---|---|---|---|
| Fiskální dopad | Podíl práce na HDP +3,4 p. b. (2004–2025); nelze říct, že výběr daní ohrožuje růst podílu kapitálu; AI v projekcích není | „matematicky neřešitelné“ | Převzato jako riziko se stejnou výhradou |
| Zdanění kapitálu a majetku | 1,2 % HDP proti 3,1 % v EU | chybělo | Doplněno do 02 |
| Digitální vyloučení | Až 17 % dospělých vyloučeno, dalších 16 % ohroženo ([příspěvek z 10/2024](https://www.paqresearch.cz/post/digitalni-vylouceni-v-cesku/)) | chybělo | Nedoplněno, návrh pro 03 |

## 5. Návrh změn složení (jen návrh)

1. One-pager a 01-paradox se z velké části překrývají. One-pager nechat jako souhrn, v 01 nechat jen obavy a riziko.
2. 01 teď nese i demografii a juniory. Juniory vyčlenit do samostatného článku s českými daty (ISPV a LFS podle věku a vystavení AI). To je největší mezera kapitoly a možný vlastní přepočet.
3. 04 (Německo) a Korea by šly sloučit do jednoho srovnání „co dělají země s roboty“.
4. 06 (Finsko) zkrátit a připojit k 03.
5. Doplnit digitální vyloučení (PAQ Research) do 03.

## 6. K rozhodnutí pro Kateřinu

1. Vypustil jsem autorská doporučení, která stála na chybných číslech nebo neměla oporu: „Digitální pas“, daňové úlevy za hodiny rekvalifikace, kapacitu 400 000 lidí ročně, AI od školky a závěrečná hesla o suverenitě 2030. Pokud je chcete zpět jako názor, jsou v gitu.
2. Daň z robotů: v 02 je teď „podle nás“ spíš ne a přesun na majetek, kapitál a spotřebu. Souhlasí to s vaším postojem?
3. Kapitola už netvrdí, že Češi jsou ve „falešném klidu“. Data příčinu nízkých obav neukazují. Chcete tuhle tezi vrátit jako hypotézu?
4. `CHART_TAX_WEDGE` (sdílený s kapitolou 14): u pojistného má 45,5 %, OECD API dává za 2023 45,6 %. Neměnil jsem; ať to upraví ten, kdo dělá kapitolu 14.
5. Obálky kapitoly 7 ještě neexistují (`og/07-ai-a-trh-prace` je prázdná). Při výrobě použít 8 %, ne 7 %.
6. Poznámky „Aktualizováno 19. 12. 2026“ jsem dal pod články s opravou. U Koreje a explaineru jde hlavně o vypuštěné nebo nahrazené údaje.
