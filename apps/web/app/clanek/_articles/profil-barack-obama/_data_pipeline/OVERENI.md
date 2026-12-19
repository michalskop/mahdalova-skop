# Ověření faktů – profil Barack Obama

Text ke stavu 20. 1. 2026 (`date: "2026-01-20"`), dodatek „Aktualizováno k 30. listopadu 2026“ zvlášť. Přístup ke všem zdrojům 6. 12. 2026.
P = primární zdroj (úřad, soud, oficiální dokument, vlastní text dotčeného), S = sekundární (média, fact-checking). Stav: ověřeno / jen sekundárně / neověřeno → v textu není.

Funkce osob: Barack Obama – bez veřejné funkce od 20. 1. 2017. Donald Trump – prezident USA od 20. 1. 2025. Abigail Spanberger a Mikie Sherrill – kandidátky na guvernérky (zvolené 4. 11. 2025); Tulsi Gabbard, Pam Bondi, Patrick Rodenbush, Marco Rubio, John Brennan, Eric Holder, Janet Murguía, Elizabeth Warren, Geir Lundestad, Dmitrij Medveděv jsou v textu jen v dobové roli; jejich funkce k 30. 11. 2026 jsem neověřoval a text jim žádnou aktuální nepřisuzuje.

Technika: congress.gov, senate.gov, migrationpolicy.org, npr.org (část) a ppic.org vracejí automatickému klientovi 403 nebo neodpovídají (neobcházeno). CDC PDF z roku 2017 je na webu CDC nedostupné (404), staženo přes Internet Archive (snímek 24. 10. 2024) a převedeno `pdftotext`. PDF FEC 2008 a 2012 stažena a převedena `pdftotext -layout`. Nezaměstnanost stažena z API BLS (`api.bls.gov/publicAPI/v1`, řada LNS14000000).

## Otvírák

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| 1. 11. 2025 Norfolk (Spanberger) a Newark (Sherrill); citáty „The stakes are now clear“, „We don't need to speculate about the dangers to our democracy“; „lawlessness and recklessness“, „autocratic impulses“; nekáral voliče Trumpa kvůli inflaci | [AP (Diaz, Catalini, Barrow), 1. 11. 2025, přes Yahoo](https://www.yahoo.com/news/articles/obama-rally-democrats-virginia-jersey-040525664.html) | S | ověřeno |
| Spot pro Prop 50, citát „Republicans want to steal enough seats in Congress to rig the next election…“ | [AP (Michael R. Blood) přes ABC7, 15. 10. 2025](https://abc7.com/18005700/) | S | ověřeno |
| Prop 50 odstavila nezávislou komisi na šest let (do sčítání 2030), odpověď na texaské překreslení na Trumpův popud, schválena 4. 11. 2025 | [CalMatters, 4. 11. 2025](https://calmatters.org/politics/2025/11/proposition-50-newsom-election-day/) | S | ověřeno; konečný výsledek ~64 % jen podle Ballotpedie (v textu není číslo) |
| Demokraté vyhráli guvernérské volby ve Virginii a NJ 4. 11. 2025 | obecně známé (výsledky AP) | – | běžný fakt; konkrétní čísla v textu nejsou |
| SOTU 12. 1. 2016: „…end the practice of drawing our congressional districts so that politicians can pick their voters and not the other way around. Let a bipartisan group do it.“ | [Daily Compilation of Presidential Documents DCPD-201600012, govinfo](https://www.govinfo.gov/content/pkg/DCPD-201600012/html/DCPD-201600012.htm) | P | ověřeno (staženo, vyhledáno v textu) |
| 17 let od inaugurace (2009→2026), rok od Trumpova návratu | výpočet | – | ověřeno |

## Cesta k moci

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Narozen 4. 8. 1961 na Havaji, otec z Keni, matka z Kansasu; komunitní práce s církvemi v Chicagu po zavírání oceláren; první Afroameričan v čele Harvard Law Review | [Obama White House archive, životopis](https://obamawhitehouse.archives.gov/1600/presidents/barackobama) | P | ověřeno |
| Honolulu, Indonésie, prarodiče, Columbia, svatba 1992, dcery Malia a Sasha, Michelle Robinson právnička; senát Illinois od 1997 (zvolen 1996), projev na sjezdu 2004, Senát USA 2005, ohlášení kandidatury 2/2007, Clinton hlasovala pro válku v Iráku 2002, Obama proti ní vystoupil 2002 | obecně známé | – | běžné fakty, bez odkazu |
| Volby 2008: 365 : 173 volitelů | [National Archives](https://www.archives.gov/electoral-college/2008) | P | ověřeno |
| Volby 2008: Obama 69 498 516 (52,93 %), McCain 59 948 323 (45,65 %), rozdíl 9 550 193 | [FEC, Federal Elections 2008 (PDF)](https://www.fec.gov/resources/cms-content/documents/federalelections2008.pdf), s. „2008 Presidential Popular Vote Summary“ | P | ověřeno, rozdíl dopočítán |
| Praha 5. 4. 2009, citát „…America's commitment to seek the peace and security of a world without nuclear weapons“ | [Obama White House archive, projev v Praze](https://obamawhitehouse.archives.gov/the-press-office/remarks-president-barack-obama-prague-delivered) | P | ověřeno |
| New START podepsán v Praze s Medveděvem (8. 4. 2010) | obecně známé | – | běžný fakt |
| Zrušení radaru, telefonát Fischerovi 9/2009 | interní odkaz na [profil Mirka Topolánka](/clanek/profil-mirek-topolanek) (zdroj tam: HN) | S | převzato z publikovaného textu |

## První mandát a zdravotní reforma

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Nezaměstnanost 1/2009 7,8 %, 10/2009 10,0 % (maximum 2009–2017), 1/2017 4,7 % | [BLS, řada LNS14000000](https://data.bls.gov/timeseries/LNS14000000), staženo z API 6. 12. 2026 | P | ověřeno (max. dopočítán z řady) |
| TARP podepsal Bush, záchrana GM a Chrysleru, balík na oživení ekonomiky | obecně známé | – | běžný fakt, bez čísel |
| H.R. 3590, 21. 3. 2010, souhlas se senátními změnami 219 : 212; republikáni 0 pro, 178 proti; demokraté 219 : 34 | [House Clerk, roll call 165/2010 (XML)](https://clerk.house.gov/evs/2010/roll165.xml) | P | ověřeno |
| Podpis 23. 3. 2010 | obecně známé | – | běžný fakt (congress.gov nedostupný) |
| Nepojištění: 2010 48,6 mil. (16,0 %), 2016 28,6 mil. (9,0 %), o 20,0 mil. méně; 2010–2013 stabilní | [NCHS/CDC, Health Insurance Coverage: Early Release 2016, 5/2017 (PDF)](https://www.cdc.gov/nchs/data/nhis/earlyrelease/insur201705.pdf) – přes Internet Archive | P | ověřeno; text nepřisuzuje pokles výlučně zákonu, jen časově („po které“, „začal v roce 2014“) |
| Ztráta Sněmovny 2010, Senátu 2014, Garland 2016 neprojednán, místo připadlo Trumpovu kandidátovi | obecně známé | – | běžné fakty |
| Volby 2012: 332 : 206 volitelů | [National Archives](https://www.archives.gov/electoral-college/2012) | P | ověřeno |
| Volby 2012: Obama 65 915 795 (51,06 %), Romney 60 933 504 (47,20 %) | [FEC, Federal Elections 2012 (PDF)](https://www.fec.gov/resources/cms-content/documents/federalelections2012.pdf) | P | ověřeno |
| DACA 2012, rozšíření na rodiče 2014 (DAPA) zastaveno soudy | obecně známé | – | běžný fakt |

## Zahraniční politika a bezpečnost

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Nobelova cena 2009, motivace „for his extraordinary efforts to strengthen international diplomacy and cooperation between peoples“ | [Nobelprize.org, tisková zpráva 2009](https://www.nobelprize.org/prizes/peace/2009/press-release/) | P | ověřeno (staženo curl) |
| Lundestad (bez hlasu ve výboru), paměti 2015: „Even many of Obama's supporters thought the prize was a mistake“; „In that sense the committee did not achieve what it hoped for“ | [Irish Times podle Reuters, 17. 9. 2015](https://www.irishtimes.com/news/world/us/barack-obama-s-nobel-prize-fell-short-of-hopes-says-committee-insider-1.2355535) | S | ověřeno sekundárně (kniha nečtena) |
| Stažení z Iráku 12/2011, +30 tis. vojáků do Afghánistánu 12/2009, údery proti IS od 2014, bin Ládin 5/2011, Libye 3/2011 s Francií a Británií | obecně známé | – | běžné fakty |
| ODNI 1. 7. 2016: 473 úderů mimo oblasti aktivních bojů (Afghánistán, Irák, Sýrie), 20. 1. 2009–31. 12. 2015; 2 372–2 581 bojovníků, 64–116 civilistů; NGO „more than 200 to slightly more than 900“ | [NPR přes GBH, 1. 7. 2016](https://www.wgbh.org/news/2016-07-01/7-years-of-u-s-drone-and-airstrikes-white-house-tallies-civilian-deaths) | S (cituje dokument ODNI) | ověřeno sekundárně; originál ODNI/FAS PDF nešel stáhnout |
| Holder 5/2013: drony zabily 4 Američany, cíleně jen al-Awlakího (9/2011), mezi nimi jeho 16letý syn | [NPR přes GBH, 22. 5. 2013](https://www.wgbh.org/news/2013-05-22/holder-acknowledges-u-s-citizens-killed-in-drone-strikes) | S | ověřeno |
| Libye: „Probably failing to plan for the day after what I think was the right thing to do in intervening in Libya.“ Fox News Sunday, 10. 4. 2016 | [TIME, 11. 4. 2016](https://time.com/4288634/president-obama-worst-mistake) | S | ověřeno; v textu přeložena první část citátu, druhá parafrází |
| Červená čára 20. 8. 2012: „a red line for us is we start seeing a whole bunch of chemical weapons moving around or being utilized. That would change my calculus.“ | [Obama White House archive, 20. 8. 2012](https://obamawhitehouse.archives.gov/the-press-office/2012/08/20/remarks-president-white-house-press-corps) | P | ověřeno |
| Ghúta 21. 8. 2013: 1 429 mrtvých, nejméně 426 dětí (předběžný odhad vlády USA) | [Government Assessment, 30. 8. 2013](https://obamawhitehouse.archives.gov/the-press-office/2013/08/30/government-assessment-syrian-government-s-use-chemical-weapons-august-21) | P | ověřeno |
| 31. 8. 2013 ohlásil úder a požádal Kongres o souhlas | [Obama White House blog, 31. 8. 2013](https://obamawhitehouse.archives.gov/blog/2013/08/31/president-obamas-decision-syria) | P | ověřeno |
| Rámec USA–Rusko 14. 9. 2013, Kongres nehlasoval | výsledky vyhledávání (govinfo PPP 2013, CRS) | P/S | jen ze snippetů, běžný fakt |

## Guantánamo, deportace, NSA

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| EO 13492, 22. 1. 2009, zavřít do roka; 240 vězňů při přezkumu 2009; Kongres od 2011 omezoval převozy, problém se zeměmi přijetí | [Frontline/PBS, 1/2017](https://www.pbs.org/wgbh/frontline/article/trump-inherits-guantanamos-remaining-detainees); datum a lhůta výnosu též ve výsledcích hledání (govinfo DCPD-200900013) | S/P | ověřeno |
| 41 vězňů 19. 1. 2017 | [RFE/RL, 19. 1. 2017](https://www.rferl.org/amp/guantanamo-obama-four-prisoners-transferred/28244236.html) (podle Pentagonu) | S | ověřeno |
| Přes 3 miliony (cca 3,1 mil.) formálních vyhoštění FY2009–2016; většina (průměr ~74 %) zrychlené vyhoštění / obnovení příkazu bez slyšení | [Snopes přes Yahoo, 4. 5. 2025](https://www.yahoo.com/news/fact-check-us-deported-more-130000074.html) podle DHS „Immigration Enforcement Actions“ | S (data DHS) | ověřeno sekundárně; tabulky DHS neotevřeny |
| Murguía (NCLR), 4. 3. 2014, „deporter in chief“ | [NPR, 4. 3. 2014](https://www.npr.org/sections/thetwo-way/2014/03/04/285907255/national-council-of-la-raza-dubs-obama-deporter-in-chief) | S | ověřeno ze shodných výsledků vyhledávání (NPR, CBS, MPR); stránka NPR botovi neodpověděla |
| Imigrační reforma Kongresem neprošla | obecně známé | – | běžný fakt |
| Snowden 6/2013; odvolací soud 2. obvodu 7. 5. 2015: oddíl 215 „does not authorize the telephone metadata program“ | [PBS NewsHour, 8. 5. 2015](https://www.pbs.org/newshour/nation/5-things-know-nsa-court-ruling) | S | ověřeno |
| USA Freedom Act podepsán 2. 6. 2015, zakázal hromadný sběr záznamů | výsledky hledání (ACLU), obecně známé | S | jen sekundárně |
| ProPublica 30. 7. 2013: sedm případů podle Espionage Act za Obamy, předtím tři známé | [ProPublica, 30. 7. 2013](https://www.propublica.org/article/sealing-loose-lips-charting-obamas-crackdown-on-national-security-leaks) | S | ověřeno |

## Po odchodu z úřadu

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Gallup: průměr 47,9 %, poslední měření 59 % | [Gallup, 1/2017](https://news.gallup.com/poll/203006/obama-job-approval-average-tops-george-bush.aspx) | P | ověřeno |
| 400 000 USD, Cantor Fitzgerald, zářijová konference o zdravotnictví; Warren „troubled“; mluvčí Eric Schultz – zdravotnictví „an issue of great importance to him“ | [PBS/AP, 28. 4. 2017](https://www.pbs.org/newshour/politics/warren-troubled-report-wall-street-paid-obama-speech) | S | ověřeno |
| Netflix 21. 5. 2018, „multi-year agreement to produce films and series“; Higher Ground | [Netflix, tisková zpráva](https://about.netflix.com/en/news/netflix-to-partner-with-barack-and-michelle-obama); název firmy [NPR](https://www.npr.org/sections/thetwo-way/2018/05/22/613246456/obamas-sign-content-deal-with-netlfix-form-higher-ground-productions) (snippet) | P/S | ověřeno |
| Centrum: otevření 18. 6. 2026, veřejnost od 19. 6. 2026; původně 2021, odklad kvůli sporům a pandemii | [Obama Foundation, FAQ](https://www.obama.org/visit/grand-opening/faq/); spory a pandemie [Chicago Sun-Times](https://chicago.suntimes.com/politics/2026/06/18/obama-presidential-center-opening-jackson-park) | P/S | ověřeno |
| Podpora Harris 26. 7. 2024 (Biden odstoupil 21. 7.) | [PBS/AP](https://www.pbs.org/newshour/politics/barack-and-michelle-obama-endorse-kamala-harris-for-president-giving-crucial-support) | S | ověřeno z výsledků hledání (AP) |
| Trumpovo AI video se zatčením Obamy (7/2025), Gabbard „treasonous conspiracy“, Bondi 4. 8. 2025 nařídila předložit důkazy velké porotě; zpráva výboru Senátu 2020 (Rubio) potvrdila ruské vměšování | [NBC News, 4. 8. 2025](https://www.nbcnews.com/politics/justice-department/pam-bondi-orders-grand-jury-probe-obama-admin-review-2016-election-rcna223016) | S | ověřeno |
| Rodenbush 22. 7. 2025: „These bizarre allegations are ridiculous and a weak attempt at distraction“; odkaz na zprávu výboru Senátu 2020 pod Rubiem | [TheWrap přes Yahoo, 22. 7. 2025](https://www.yahoo.com/news/articles/obama-makes-rare-statement-slamming-213100684.html) | S (cituje prohlášení) | ověřeno |
| ACA přečkala tři spory u Nejvyššího soudu (2012, 2015, 2021) a pokus o zrušení 2017 | obecně známé | – | běžný fakt |
| KFF 30. 9. 2025: vypršení zvýšených dotací na konci 2025, platby za pojistné +114 % (888 → 1 904 USD) | [KFF, 30. 9. 2025](https://www.kff.org/affordable-care-act/issue-brief/aca-marketplace-premium-payments-would-more-than-double-on-average-next-year-if-enhanced-premium-tax-credits-expire/) | S (analýza) | ověřeno; jde o odhad, v textu tak označen |
| Íránská dohoda a pařížská dohoda bez schválení Senátu, Trump vystoupil (2018, 2017/2020 a znovu 2025) | obecně známé | – | běžný fakt |

## Dodatek k 30. 11. 2026

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Centrum otevřeno 18. 6. 2026, 850 mil. USD, protest subdodavatelů kvůli neuhrazeným fakturám, nadace: dodavateli platila včas | [Chicago Sun-Times, 18. 6. 2026](https://chicago.suntimes.com/politics/2026/06/18/obama-presidential-center-opening-jackson-park) | S | ověřeno |
| 24. 10. 2026 Cleveland a Detroit, citát „he decided to start an unnecessary war that nobody asked for“ (Írán) | [Al Jazeera, 25. 10. 2026](https://www.aljazeera.com/news/2026/10/25/obamas-ohio-michigan-speeches-key-takeaways-on-trump-iran-war-midterms) | S | ověřeno |
| Demokraté získali obě komory 3. 11. 2026 | interní [volby-usa-2026-11-04-proc-vyhrali-demokrate](/clanek/volby-usa-2026-11-04-proc-vyhrali-demokrate) | S | převzato z publikovaného textu |
| Brennan předvolán k velké porotě ve Fort Pierce na 15. 10. 2026; vyšetřování spiknutí proti Trumpovým občanským právům; Obama v článku nezmíněn | [PBS/AP, 14. 9. 2026](https://pbs.org/newshour/nation/former-cia-director-issued-subpoena-in-trumps-grand-conspiracy-investigation-lawyer-says) | S | ověřeno |
| Obžaloba Brennana ani jiného člena Obamovy vlády do 30. 11. 2026 | vyhledávání 6. 12. 2026 bez nálezu | – | „nenalezeno“ ≠ „neexistuje“; v textu formulováno jako „zprávu jsme nenašli“ |

## Co jsem vynechal (neověřeno nebo slabé)

- Údaj Bureau of Investigative Journalism o 563 úderech dronů – nestaženo, nahrazeno oficiálním přehledem ODNI.
- Podíl Obamy na Bidenově odstoupení v červenci 2024 – jen anonymní zdroje v médiích, v textu není.
- Rozhovor pro New Yorker (2026) a podcast s Brianem Tylerem Cohenem – přesné datum a znění neověřeno.
- Prohlášení Obamových k zastřelení Renee Good a Alexe Prettiho (25. 1. 2026) – po datu profilu, do dodatku jsem ho nedal (vhodné doplnit při další aktualizaci).
- Hlasování Senátu o ACA 24. 12. 2009 (60 : 39) – senate.gov nedostupný, v textu jen hlasování Sněmovny.
