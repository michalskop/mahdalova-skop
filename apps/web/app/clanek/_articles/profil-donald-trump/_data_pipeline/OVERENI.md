# Ověření faktů – profil Donald Trump

Stav k 29. 11. 2026. Přístup ke všem zdrojům 29. 11. 2026, není-li uvedeno jinak.
P = primární zdroj (soud, úřad, oficiální dokument), S = sekundární (média). Stav: ověřeno / jen sekundárně / neověřeno → v textu není.

Funkce osob k 29. 11. 2026: Donald Trump – prezident USA (od 20. 1. 2025, 47. prezident; 2017–2021 45. prezident). Ostatní jmenovaní jsou uvedeni v roli, kterou měli v popisované době (Mueller, Smith, Merchan, Engoron, Cannon, Currie, Halligan, Skandalakis); aktuální funkce Halligan a Bookbindera (CREW) k 29. 11. 2026 neověřena, v textu jsou jen v dobové roli.

## Otvírák a peníze

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| 2. obvod 23. 11. 2026 zvrátil Hellersteinovo zamítnutí převodu případu k federálnímu soudu, státní odvolání zastaveno | [Al Jazeera, 24. 11. 2026](https://www.aljazeera.com/news/2026/11/24/appeals-court-renews-trump-bid-for-federal-jurisdiction-in-hush-money-case); CNN 23. 11. 2026 (HTTP 451, nečteno) | S | jen sekundárně (samotné usnesení 2. obvodu nedohledáno) |
| Verdikt 34 bodů (květen 2024), 130 000 USD Stormy Daniels, bezpodmínečné propuštění (leden 2025) | tamtéž | S | ověřeno sekundárně; obecně známý fakt |
| Majetkové přiznání OGE 278e za 2025 (927 stran, OGE přijal 29. 6. 2026, zveřejněno 30. 6. 2026): DT Marks Defi – tokeny WLF 526 810 321 USD (ř. 124.3–124.12), prodej podílu ve WLF Holdco 65 625 000 (ř. 124.2); DT Marks SC – prodej podílů ve Stablecoin Holdco 196 875 000 (ř. 114); CIC Digital – licence Celebration Coins 635 068 835 (ř. 21.6); vyrovnání 86 500 000 (ř. 431) | [OGE, tisková zpráva 30. 6. 2026](https://www.oge.gov/web/oge.nsf/News+Releases/B8B9EA45F5EB86EC85258E2600701B77?opendocument), [PDF formuláře](https://oge.box.com/shared/static/zycb5i2ny8kssm51uzqm8ygyq2zkpkqq.pdf); skript `oge_278e_2025.py` | P | ověřeno primárně (2. kolo) – čísla CNBC opravena, viz 2. kolo |
| Součet „přes 1,4 miliardy“ = 526,8 + 65,6 + 196,9 + 635,1 = 1 424,4 mil. USD (bez stablecoinu 1 227,5 mil.) | `oge_278e_2025.py` z PDF OGE | P (výpočet) | ověřeno primárně (2. kolo) |

## Cesta k moci

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Narozen 14. 6. 1946, Queens, otec Fred Trump; převzetí firmy, přejmenování na Trump Organization; bankroty kasin v Atlantic City; The Apprentice od 2004; birtherismus 2011–9/2016; ohlášení kandidatury 6/2015 | obecně známá fakta | – | běžná fakta bez odkazu |
| 2016: 304 volitelů × 227 | [National Archives, Electoral College 2016](https://www.archives.gov/electoral-college/2016) | P | ověřeno |
| 2016: Clinton 65 853 514, Trump 62 984 828 hlasů | [FEC, Federal Elections 2016](https://www.fec.gov/resources/cms-content/documents/federalelections2016.pdf) | P | ověřeno (rozdíl 2 868 686) |
| Muellerova zpráva: ruský zásah „sweeping and systematic“; „did not establish that members of the Trump Campaign conspired or coordinated“; Trump Tower Moscow nejméně do června 2016, Cohen a Peskovova kancelář; Manafort sdílel průzkumy s Kilimnikem, „FBI assesses to have ties to Russian intelligence“; „does not exonerate him“ | [Report On The Investigation Into Russian Interference, DOJ](https://www.justice.gov/archives/sco/file/1373816/dl) | P | ověřeno v plném textu (pdftotext, s. Vol. I souhrn, Vol. II souhrn) |
| Milost pro Manaforta 12/2020, Manafort odsouzen za finanční podvody | obecně známé | – | běžný fakt; doporučeno doplnit odkaz na DOJ Office of the Pardon Attorney |

## První mandát

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| První impeachment 18. 12. 2019 (zneužití moci, maření vyšetřování Kongresu), zproštění 5. 2. 2020 | [H.Res.755, congress.gov](https://www.congress.gov/bill/116th-congress/house-resolution/755) | P | URL standardní, curl blokován (403); obsah obecně známý |
| Druhý impeachment 13. 1. 2021, Senát 57 : 43 (7 republikánů), chybělo 10 do 67 | [H.Res.24, congress.gov](https://www.congress.gov/bill/117th-congress/house-resolution/24) | P | jako výše |
| 2020: 232 × 306 volitelů | [National Archives 2020](https://www.archives.gov/electoral-college/2020) | P | ověřeno |
| Smith: „but for Mr. Trump's election … sufficient to obtain and sustain a conviction at trial“ | [Report of Special Counsel Smith, Vol. 1, leden 2025](https://www.justice.gov/storage/Report-of-Special-Counsel-Smith-Volume-1-January-2025.pdf) | P | ověřeno v plném textu |
| Tři jmenovaní soudci NS | obecně známé | – | běžný fakt |

## Kauzy

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Trump v. United States, 1. 7. 2024: absolutní imunita za hlavní ústavní pravomoci, přinejmenším předpokládaná za úřední kroky, žádná za neúřední | [rozsudek 23-939](https://www.supremecourt.gov/opinions/23pdf/23-939_e2pg.pdf) | P | ověřeno (syllabus) |
| Cannon zastavila případ dokumentů (15. 7. 2024) kvůli jmenování zvl. vyšetřovatele; Smith po volbách ukončil oba případy | obecně známé; Smith report | P/– | ověřeno v obecné rovině, datum 15. 7. 2024 z paměti – doplnit odkaz na usnesení |
| Georgia: Skandalakis, zastavení 26. 11. 2025 | [NPR, 26. 11. 2025](https://www.npr.org/2025/11/26/nx-s1-5611431/georgia-election-case-dismissed) | S | ověřeno sekundárně |
| Engoron 2024: 355 mil. USD, s úroky přes 515 mil.; odvolací soud 21. 8. 2025 částku zrušil jako nepřiměřenou, zjištění odpovědnosti zachoval; odvolání k Court of Appeals | [PBS/AP](https://www.pbs.org/newshour/politics/trumps-massive-civil-fraud-penalty-for-exaggerating-financial-statements-is-thrown-out-by-appeals-court); rozsudek [People v Trump, 2025 NY Slip Op 04756](https://nycourts.gov/reporter/3dseries/2025/2025_04756.htm) (curl 403, nečteno) | S (+P nečten) | jen sekundárně; stav u Court of Appeals k 29. 11. 2026 podle médií bez termínu jednání – ověřit v rejstříku soudu |
| Carroll: 5 mil. USD (2023), cert. denied 29. 6. 2026, rehearing denied 17. 8. 2026 | [spis NS 25-573](https://www.supremecourt.gov/docket/docketfiles/html/public/25-573.html), SCOTUSblog | P | ověřeno |
| Carroll 83,3 mil. USD: petice 26-141 (Trump) a 26-142 (USA), nerozhodnuto | [petice 26-142](https://www.supremecourt.gov/DocketPDF/26/26-142/417503/20260730165551636_US%20v.%20Carroll%2026-142%20-%20Cert.%20Pet_2.pdf), brief in opposition 30. 10. 2026 | P | ověřeno v plném textu petice 26-142 (Question Presented: Westfall Act, výroky „within the scope of his federal office“) |

## Druhý mandát

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Proklamace 20. 1. 2025: milost všem odsouzeným za 6. 1. kromě 14 se zkráceným trestem (9 Oath Keepers vč. Rhodese, 5 Proud Boys), „grave national injustice“ | [whitehouse.gov](https://www.whitehouse.gov/presidential-actions/2025/01/granting-pardons-and-commutation-of-sentences-for-certain-offenses-relating-to-the-events-at-or-near-the-united-states-capitol-on-january-6-2021/) | P | ověřeno (seznam 14 jmen přečten) |
| EO 14257 „reciproční“ cla, duben 2025, IEEPA | [Federal Register 2025-06063](https://www.federalregister.gov/d/2025-06063) | P | URL ověřen (stránka za kontrolou přístupu), obsah obecně známý |
| Learning Resources v. Trump, 20. 2. 2026, 6 : 3, „IEEPA does not authorize the President to impose tariffs“; většina Roberts, Sotomayor, Kagan, Gorsuch, Barrett, Jackson | [rozsudek 24-1287](https://www.supremecourt.gov/opinions/25pdf/607us2r12_8nj9.pdf), Cornell LII | P | ověřeno |
| Trump v. Barbara, 30. 6. 2026: výnos o občanství protiústavní | [rozsudek 25-365](https://www.supremecourt.gov/opinions/25pdf/609us2r66_o7kq.pdf) | P | ověřeno (shrnutí na seznamu rozsudků NS) |
| Trump v. Slaughter, 29. 6. 2026: ochrana členů FTC před odvoláním protiústavní | [rozsudek 25-332](https://www.supremecourt.gov/opinions/25pdf/609us2r62_g314.pdf) | P | ověřeno |
| Trump v. Cook, 29. 6. 2026: žádost vlády o odklad zamítnuta, Cook zůstává; 5 : 4 | [usnesení 25A312](https://www.supremecourt.gov/opinions/25pdf/609us2r63_e2pg.pdf); Bloomberg Law | P | ověřeno; „Cook není obviněná“ podle Bloomberg Law (S) |
| Comey a L. James: obžaloby zrušeny 24. 11. 2025 (Currie), Halligan nejmenována zákonně, bez újmy pro nové podání | [NBC News](https://www.nbcnews.com/politics/rcna244775) | S | ověřeno sekundárně; další vývoj v roce 2026 NEOVĚŘEN |
| Útok USA a Izraele na Írán 28. 2. 2026, smrt Alího Chameneího, zastavení provozu v Hormuzu | [CRS R48887, 26. 3. 2026](https://www.congress.gov/crs_external_products/R/PDF/R48887/R48887.1.pdf) | P | ověřeno v plném textu |
| Spor o 60denní lhůtu War Powers Resolution, bez zvláštního zmocnění Kongresu | [Foreign Policy, 23. 4. 2026](https://foreignpolicy.com/2026/04/23/trump-iran-war-congress-war-powers-60-days/), CNN 25. 4. a 1. 5. 2026 | S | jen sekundárně; aktuální stav bojů k 29. 11. 2026 neověřen → v textu jen začátek války |
| Volby 3. 11. 2026: demokraté obě komory; AP VoteCast | vlastní článek [volby-usa-2026-11-04-proc-vyhrali-demokrate](/clanek/volby-usa-2026-11-04-proc-vyhrali-demokrate) | S | ověřeno přes vlastní článek (AP, NBC) |

## Byznys a vazby

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Slib 1. mandátu (žádné nové zahraniční obchody) × 2. mandát (žádné s vládami); Katar Dar Global + Qatari Diar; Rijád; Vietnam s firmou napojenou na komunistickou stranu; citace Bookbindera (CREW); mlčení republikánů | [AP, 30. 4. 2025](https://www.clickorlando.com/news/politics/2025/04/30/trump-company-strikes-qatari-golf-resort-deal-in-a-sign-its-not-holding-back-from-foreign-business/) | S | ověřeno sekundárně |
| Katarský 747 létá jako Air Force One od 1. 7. 2026 | [Las Vegas Sun/AP, 1. 7. 2026](https://lasvegassun.com/news/2026/jul/01/retrofitted-qatari-jet-takes-flight-as-air-force-o/) | S | ověřeno sekundárně (titulek a shrnutí) |
| Bílý dům 8/2026: o budoucnosti letadla nerozhodnuto | [ABC/GMA, 6. 8. 2026](https://www.goodmorningamerica.com/news/story/final-decision-future-qatar-donated-air-force-after-135413499) | S | jen sekundárně (ze shrnutí vyhledávání, článek nečten celý) |
| Podíl v Trump Media drží Donald J. Trump Revocable Trust, správce Donald Trump Jr. | ABC/GMA o podání SEC; Schedule 13D/A | S (o P) | jen sekundárně; SEC EDGAR curl blokován → OVĚŘIT 13D |
| $TRUMP memecoin od 17. 1. 2025; WLF založena 2024 | obecně známé | – | běžná fakta |
| BBC: žaloba 10 mld. USD (2 × 5 mld.), soudce Altman, proces od 15. 2. 2027; BBC se omluvila, pomluvu odmítá | [PBS/AP, 12. 2. 2026](https://www.pbs.org/newshour/world/trumps-lawsuit-against-the-bbc-will-to-go-to-trial-in-2027-u-s-judge-says) | S | ověřeno sekundárně |
| Epstein: zákon podepsán 11/2025; DOJ zveřejnilo přes 3 mil. stran (do 30. 1. 2026); Trump není obviněn z ničeho spojeného s Epsteinem | [DOJ](https://www.justice.gov/opa/pr/department-justice-publishes-35-million-responsive-pages-compliance-epstein-files), [PBS](https://www.pbs.org/newshour/politics/latest-epstein-document-release-includes-multiple-trump-mentions) | P + S | ověřeno (DOJ URL existuje, obsah ze shrnutí) |
| Přátelství s Epsteinem v 90. letech | obecně známé | – | běžný fakt, doporučeno doplnit odkaz |
| Impeachmentové návrhy (Larson, duben 2026) | Axios, PBS 4/2026 | S | jen sekundárně; v textu obecně „část demokratů podala návrhy“ |

## Vypuštěno (neověřeno nebo nadbytečné)

- Odsouzení Trump Organization za daňové podvody (prosinec 2022, pokuta 1,6 mil. USD) a Trump Foundation (2 mil. USD, 2019) – odkazy na tiskové zprávy Manhattan DA a NY AG vracely 404, do textu nedáno.
- Příjmy Steva Witkoffa z WLF (107 mil. USD) – jen kryptoměnový server, vypuštěno.
- Rozhodnutí soudce Kuntze/Altmana z 10. 11. 2026 v žalobě na BBC (částečné zamítnutí) – zdroje si odporují ve jméně soudce, vypuštěno.
- Vrácení cel po rozsudku IEEPA (165–175 mld. USD) – jen právnické blogy, vypuštěno.
- Útoky na Venezuelu, nasazení Národní gardy, DOGE a Musk (jen odkazem na vlastní článek), vlastnictví katarského letadla po 2029 – nedostatečně ověřeno nebo mimo rozsah.
- Trump v. California (24. 8. 2026, EO 14399) – nezjištěn obsah výnosu, vypuštěno.

## Právo na vyjádření

Požádat Bílý dům (tisková mluvčí) a Trumpovy právníky (Trump Organization; obhajoba v NY trestní věci) o reakci na:

1. Jak prezident odpovídá na kritiku, že rozhoduje o regulaci kryptoměn a zároveň za rok 2025 přiznal přes 1,4 miliardy dolarů z World Liberty Financial, stablecoinové firmy a licence s Celebration Coins (memecoiny)? Co je firma Celebration Coins? Kdo firmy řídí a jaká opatření proti střetu zájmů platí?
2. Jak Trump Organization vysvětluje rozpor mezi slibem „žádné obchody se zahraničními vládami“ a projektem v Kataru, na kterém se podílí státní Qatari Diar?
3. Přijetí katarského Boeingu 747: kdo bude letadlo vlastnit po skončení mandátu a proč nejde o dar zahraniční vlády podle emolumentové klauzule?
4. Odsouzení ve 34 bodech: jaké jsou hlavní důvody odvolání a trvá prezident na tom, že platba Stormy Daniels nebyla spojená s kampaní?
5. Spor o nadsazování majetku: proč podle Trumpa nejde o podvod, když odpovědnost potvrdil i odvolací soud?
6. Carroll: jak prezident reaguje na konečné rozhodnutí o 5 milionech dolarů za sexuální zneužití a pomluvu?
7. Obžaloby Comeyho a Letitie James: šlo o politicky motivované stíhání oponentů, jak tvrdí obžalovaní? Zasahoval prezident do jmenování Lindsey Halligan?
8. Válka s Íránem: na jakém právním základě vláda vede operace bez zvláštního zmocnění Kongresu?
9. Milosti pro útočníky na Kapitol včetně Stewarta Rhodese, odsouzeného za pobuřující spiknutí.

Volitelně (dotčení třetí strany): Dar Global (Katar, Rijád), BBC (Panorama), E. Jean Carroll (stav druhé petice).

## Otevřené

- ~~Plné znění formuláře OGE 278e za rok 2025~~ – vyřešeno ve 2. kole.
- Samotné usnesení 2. obvodu z 23. 11. 2026 (číslo spisu) a stav jednání u Appellate Division po listopadovém slyšení.
- Stav sporu o nadsazování majetku u NY Court of Appeals (termín jednání).
- Vývoj kauz Comey a L. James po listopadu 2025 (odvolání, nové obžaloby).
- Aktuální stav války s Íránem k 29. 11. 2026 (příměří, obnovené útoky) – v textu záměrně jen začátek války.
- Rozhodnutí NS o peticích 26-141/26-142 (Carroll, 83,3 mil.) – možné projednání na začátku prosince 2026.
- SEC Schedule 13D k podílu v Trump Media (přímé ověření správce svěřenského fondu).
- Datum usnesení soudkyně Cannon (15. 7. 2024) a primární odkaz.
- Rozpočet vyhledávání v této session vyčerpán; výše uvedené body doplnit v navazující kontrole.

## 2. kolo (29. 11. 2026)

**Ověřeno primárně:** formulář OGE 278e, Annual, Year 2025 (927 stran, „OGE Received 6/29/2026“, podpis etického úředníka 6/30/26; poznámky OGE: 45denní prodloužení lhůty, Trump zaplatil pokuty za pozdě hlášené transakce). PDF staženo z odkazu v tiskové zprávě OGE, text vytažen pypdf; přepočet ve skriptu `_data_pipeline/oge_278e_2025.py` (PDF stáhne sám, do gitu se nedává). Řádky Schedule 1 for Part 2:

| Řádek | Položka | Částka (USD) |
|---|---|---|
| 21.6 | CIC Digital LLC (100 % Donald J. Trump Revocable Trust; „License fees for NFT's and meme coins“) – Royalties, License agreement with Celebration Coins | 635 068 835 |
| 114 | DT Marks SC LLC (38,25 % ve Stablecoin Holdco LLC, „Stablecoin business“) – kapitálový vklad nových členů a prodej jednotek třídy C | 196 875 000 |
| 124.2 | DT Marks Defi LLC (38,25 % ve WLF Holdco LLC) – Net proceeds from Equity Sale in WLF Holdco | 65 625 000 |
| 124.3 | DT Marks Defi – Token Sales, net proceeds distributed by World Liberty Financial | 236 250 000 |
| 124.4–124.12 | DT Marks Defi – „Proceeds from Token sales distributed by WLF“ v peněženkách USD, USDC, ETH, BTC, LINK, AAVE, ENA, MOVE, ONDO | 42 250 000 + 56 036 445 + 150 606 931 + 33 462 160 + 2 754 611 + 2 608 773 + 1 930 440 + 810 716 + 100 245 |
| **124.3–124.12** | **tokeny WLF celkem** | **526 810 321** |
| 431.1 | vyrovnání X Corp (příjemce neuveden) | 8 000 000 |
| 431.2–431.4 | ABC 16 000 000, CBS 16 000 000, Meta 24 500 000 – „net proceeds paid to The Donald J. Trump Presidential Library Foundation“ | 56 500 000 |
| 431.5 | YouTube/Alphabet – „proceeds paid to The Trust for the National Mall“ | 22 000 000 |

Vlastníci DT Marks Defi i DT Marks SC: DTTM Operations LLC 69 % (ta z 99 % DJT Holdings LLC), Trump Family Members 30 %, member corp 1 %. Úrokové výnosy a odměny za staking (ř. 124.5a, 124.6a, 21.4a) do součtu nepočítáme.

**Proč se média liší:** The Block (236 mil.) vzal jen řádek 124.3, CNBC (~515 mil.) zřejmě jiný výběr řádků; Bloomberg („at least 1.4 billion“) odpovídá našemu součtu včetně stablecoinu. CNBC 65 mil. = zaokrouhlení 65,6 mil.

**Změněno v textu:**
- titulek: „přes miliardu“ → „přes 1,4 miliardy dolarů z kryptoměn“ (teze platí i bez stablecoinu, 1,23 mld.);
- perex: 1,2 → 1,4 miliardy;
- 2. odstavec přepsán podle formuláře: 527 mil. tokeny WLF (místo 515), 66 mil. podíly, nově 197 mil. stablecoin, 635 mil. z licence s Celebration Coins přes CIC Digital (dřív „memecoin, který nese jeho jméno“ – formulář memecoin $TRUMP výslovně nejmenuje, uvádí jen, že CIC Digital vybírá poplatky za memecoiny a NFT); upřesněno, že příjmy patří firmám, které vlastní z 69 % Trumpova firma a z 30 % rodina; odkaz na OGE místo CNBC;
- vyrovnání: „Dalších 86 milionů dostal“ bylo chybně – formulář uvádí 86,5 mil., z toho 56,5 mil. šlo nadaci prezidentské knihovny a 22 mil. Trust for the National Mall, u 8 mil. od X příjemce neuveden; opraveno i „86 milionů“ v oddílu o médiích;
- překlep „inaugurací, Firmu“.

**Zůstává otevřené:** totožnost firmy Celebration Coins (formulář ji nepopisuje, NBC podle zpráv nenašla její veřejnou stopu) a vazba Stablecoin Holdco na stablecoin USD1 od WLF (formulář ji nepíše, v textu proto jen „firma na stablecoin“); Ostatní body oddílu „Otevřené“ beze změny (hledání v tomto kole šlo na Muska a Thiela).

## Zakonzervování k datu dílu (30. 11. 2026)

Datum dílu 10. 8. 2026. Text upraven tak, aby popisoval stav k tomuto datu.

- **Titulek beze změny** (majetkové přiznání OGE zveřejněno 30. 6. 2026).
- **Perex:** vypuštěno „voliči mu v listopadu 2026 vzali Kongres“.
- **Otvírák:** dřívější úvodní odstavec o rozhodnutí 2. obvodu z 23. 11. 2026 přesunut do poznámky Aktualizováno; článek nově začíná zveřejněním majetkového přiznání (30. 6. 2026). Fakta o verdiktu (34 bodů, Stormy Daniels) přesunuta do oddílu o soudech, doplněno, že se Trump odvolává a usiluje o převzetí případu federálním soudem (stav před 23. 11. 2026). Odkaz na Al Jazeeru (24. 11. 2026) u bezpodmínečného propuštění odstraněn z hlavního textu, zůstává v poznámce.
- **Carroll:** odmítnutí žádosti o nové projednání (17. 8. 2026) přesunuto do poznámky; v textu „Téměř uzavřený“ a „Trump ještě požádal o nové projednání“.
- **Volby do Kongresu (3. 11. 2026):** výsledek přesunut do poznámky, oddíl „Co zůstává otevřené“ přepsán do stavu před volbami (republikáni obhajují obě komory; co by mohla demokratická Sněmovna).
- **Časová osa:** odstraněna zastávka 2026-11-03 „Kongres pro demokraty“.
- **Related:** odebrány volby-usa-2026-11-04, volby-usa-2026-11-03-predikce a profil-nicolas-sarkozy (díl 2. 12. 2026); boční box nově trumpova-obchodni-valka, volby-usa-2024-11-06, musk-a-techbros.
