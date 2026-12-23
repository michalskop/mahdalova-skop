# Ověření – profil Elon Musk

Stav k 29. 11. 2026. Datum přístupu ke všem zdrojům: 29. 11. 2026. P = primární zdroj, S = sekundární (seriózní médium nebo právní kancelář), V = jen vodítko.

## Peníze ve volbách (FEC)

Dotaz na otevřené API FEC (`api.open.fec.gov/v1/schedules/schedule_a/`, `contributor_name=MUSK, ELON`, `contributor_state=TX`, `two_year_transaction_period=2024` a `2026`, řazeno podle částky). Sčítáme položky bez `memo_code = X` (memo položky jsou atribuce a nepeněžní plnění, ty uvádíme zvlášť). Webový přehled: https://www.fec.gov/data/receipts/individual-contributions/?contributor_name=musk%2C+elon&two_year_transaction_period=2026

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Cyklus 2025–2026 (18. 2. 2025 – 28. 9. 2026): přes 330 milionů USD politickým výborům a kandidátům, naprostá většina na podporu republikánů (součet bez memo položek 332 554 300 USD, bez filtru na stát) | web FEC, `fec_musk_2026.py --tsv` + `fec_musk_2026_web.tsv` | P | ověřeno primárně (2. kolo) |
| SLF PAC (Senate Leadership Fund): 168 mil. USD, z toho 75 mil. 9. 9. 2026 a 83 mil. 23. 9. 2026 | FEC API | P | ověřeno |
| CLF (Congressional Leadership Fund): 30 mil. USD | FEC API | P | ověřeno |
| America PAC: 102,9 mil. USD v penězích v cyklu 2026 („přes sto milionů“) | FEC API | P | ověřeno |
| Lone Star Liberty PAC: 10 mil. USD od Elon Musk Revocable Trust, 21. 8. 2026; výbor podporoval Kena Paxtona | FEC API; AP přes PBS https://www.pbs.org/newshour/politics/elon-musk-quietly-becomes-biggest-known-donor-in-midterm-contests-as-he-tries-to-save-republicans | P + S | ověřeno |
| Prosinec 2025: 5 mil. SLF a 5 mil. CLF (15. 12. 2025) – „od prosince 2025 znovu miliony vedení Kongresu“ | FEC API | P | ověřeno (pozn.: 27. 6. 2025, ještě během sporu s Trumpem, dal po 5 mil. MAGA Inc., SLF a CLF) |
| AP: největší známý dárce voleb 2026; v květnu 2026 řekl „I think I've done enough“; tišeji než 2024 | AP přes PBS (12. 10. 2026) | S | ověřeno |
| 2024: 277 mil. USD, největší dárce cyklu, většina do America PAC | CBS News, https://www.cbsnews.com/news/elon-musk-277-million-trump-republican-candidates-donations/ (6. 12. 2024, z podání FEC) | S | ověřeno |
| 2024: nepeněžní příspěvky „INKIND – PETITION INCENTIVES“ připsané Muskovi: 40 495 178 USD (25. 11. 2024) + 11 215 136 USD (31. 12. 2024) = 51,7 mil. | FEC API, America PAC, memo položky | P | ověřeno |
| Milion denně voliči, který podepíše petici, nejdřív v Pensylvánii; žaloba, soud rozdávání nezastavil | CBS News (viz výše) | S | ověřeno |
| Wisconsin 2025: přes 20 mil., šeky v Green Bay, Crawford vyhrála | vlastní článek cislo-dne-2025-04-02-soudkyne-porazila-muska | S | převzato z vlastního publikovaného článku |
| Volby 3. 11. 2026: demokraté obě komory, +7 senátorských křesel (NC, SC, OH, TX, KS, IA, ME); v Texasu Talarico porazil Paxtona | [NPR podle race calls AP (přes KPBS)](https://www.kpbs.org/news/politics/2026/11/03/democrats-win-full-control-of-congress-ushering-in-a-new-era-of-divided-government); [Fox 4 podle AP](https://fox4news.com/news/james-talarico-defeats-ken-paxton-become-next-us-senator-from-texas) | S (agentura AP) | ověřeno ve 2. kole přes AP/NPR; oficiální výsledky států (kanvas) neotevřeny |

Poznámka k číslům FEC: ve 2. kole přepočteno bez filtru na stát (viz oddíl 2. kolo) – všech 115 záznamů má adresu TX, filtr nic nevynechal.

## SpaceX, Tesla, X (SEC a soudy)

Prospekt SpaceX (Form S-1, květen 2026): https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm (P, staženo a prohledáno 29. 11. 2026)

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| CEO SpaceX od května 2002, CEO Tesly od října 2008; Zip2 koupil Compaq v březnu 1999; PayPal koupil eBay v říjnu 2002; X+xAI sloučeny v březnu 2025, SpaceX převzala xAI v únoru 2026 | S-1, oddíl o vedení | P | ověřeno |
| Tržby 2025: 18 674 mil. USD | S-1, finanční výkazy | P | ověřeno |
| „In 2025, approximately one-fifth of our revenue was attributable to agencies within the U.S. federal government.“ | S-1, rizikové faktory | P | ověřeno |
| 11 z 12 misí NSSL v roce 2025, všech 5 amerických letů s posádkou/nákladem k ISS pro NASA | S-1 | P | ověřeno |
| Starshield pro vládní zákazníky a národní bezpečnost | S-1 | P | ověřeno |
| Riziko: vztahy s úřady se mohou měnit podle toho, kdo ovládá prezidentský úřad a komory Kongresu | S-1, rizikové faktory | P | ověřeno |
| „We are highly dependent on the continued service and performance of Mr. Musk“ | S-1 | P | ověřeno |
| Třída B = 10 hlasů na akcii, Musk většina hlasů, volí většinu rady, „controlled company“ | S-1 | P | ověřeno |
| Brazílie: zmrazení účtů Starlinku v srpnu 2024 kvůli údajnému porušování zákonů sítí X; může se opakovat | S-1 | P | ověřeno |
| SEC 2018: pokuta 20 mil., 3 roky mimo čelo rady Tesly, předběžné schvalování výroků, bez přiznání viny | S-1, „Additional Information“ | P | ověřeno |
| Pampena v. Musk: verdikt poroty 20. 3. 2026 (2 výroky z května 2022 porušily §10(b)), ve prospěch Muska u třetího výroku a „scheme“; částečný rozsudek 3. 4. 2026; Muskovy námitky 1. 5. 2026 | S-1 | P | ověřeno |
| Odhad žalobců 2,6 mld. USD; Muskovi advokáti verdikt nazvali „setback“ a chtějí ho napadnout | Al Jazeera, https://www.aljazeera.com/news/2026/3/21/us-jury-finds-elon-musk-misled-investors-during-twitter-purchase (21. 3. 2026) | S | ověřeno |
| Hromadné žaloby kvůli Groku od ledna 2026 (Jane Doe v. X.AI, 23. 1. 2026; Jane Doe 1 et al., 16. 3. 2026) | S-1 | P | ověřeno |
| SEC žaloba leden 2025, ~500 mil. nákupů, úspora ~150 mil.; v květnu 2026 SEC stáhla požadavek na vrácení zisku; smír 1,5 mil. placený trustem, soudkyně Sooknanan „serious misgivings“ | Fortune, https://fortune.com/2026/07/09/elon-musk-judge-twitter-red-flags-misgivings/ (9. 7. 2026) | S | ověřeno |
| Delaware Supreme Court 19. 12. 2025: rescise nepřípustná, 1 USD nominální odškodné, nezávislostí rady se nezabýval | Gibson Dunn, https://gibsondunn.com/delaware-reinstates-musk-pay-package-slashes-345-million-fee-award/ | S | ověřeno (rozsudek sám neotevřen: In re Tesla, Inc. Deriv. Litig., No. 534, 2024) |
| Chancery 2024: ředitelé ve střetu zájmů, klíčová fakta zatajena; 56 mld. (2018); Texas: žalovat smí akcionář s ≥ 3 % | Al Jazeera, https://www.aljazeera.com/economy/2025/12/19/musk-wins-us-appeal-to-restore-2018-tesla-pay-package | S | ověřeno |
| Balík až 1 bilion, >75 % hlasů, 6. 11. 2025, cíl 8,5 bilionu, proti norský fond | NBC News, https://www.nbcnews.com/tech/elon-musk/tesla-elon-musk-shareholder-meeting-1-trillion-dollar-pay-package-rcna242223 | S | ověřeno |
| IPO SpaceX 12. 6. 2026, 75 mld. USD, ocenění 1,77 bilionu, Musk první bilionář | Al Jazeera, https://www.aljazeera.com/economy/2026/6/12/spacex-ipo-debuts-in-us-markets-musk-becomes-worlds-first-trillionaire | S | ověřeno |
| Jmění 862,8 mld. USD k 28. 11. 2026, 1. místo | Forbes real-time, https://www.forbes.com/profile/elon-musk/ | S | ověřeno |

## Vláda, DOGE, Trump

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Nařízení 20. 1. 2025, přejmenování USDS na U. S. DOGE Service, dočasná organizace do 4. 7. 2026 | https://www.whitehouse.gov/presidential-actions/2025/01/establishing-and-implementing-the-presidents-department-of-government-efficiency/ (EO 14158) | P | ověřeno |
| Chuang 18. 3. 2025: Musk „exercised significant authority reserved for an officer“, žádný zákon nedovoluje zavřít USAID, obnova přístupu k e-mailům a platebním systémům; DOJ: Musk jen poradce | CBS News, https://www.cbsnews.com/news/judge-finds-doges-usaid-shutdown-likely-unconstitutional | S | ověřeno (rozhodnutí D. Md. neotevřeno) |
| 4. obvod 28. 3. 2025 pozastavil, Quattlebaum „unconventional does not necessarily equal unconstitutional“ | The Hill, https://digital-release.thehill.com/regulation/court-battles/5220767-appeals-court-musk-doge-usaid/amp | S | ověřeno |
| Snyder: puč | vlastní článek komentar-2025-02-05-snyder-samozrejme-ze-je-to-puc | S | názor citovaného autora |
| Sliby 1–2 biliony, pak 150 mld.; web DOGE 175 mld. s chybami; odchod 30. 5. 2025 | PBS, https://www.pbs.org/newshour/politics/watch-live-trump-and-musk-hold-news-briefing-as-billionaire-leaves-white-house-advisor-role | S | ověřeno |
| Kupor: „That doesn't exist“; bez podrobného veřejného vyúčtování | Reuters přes Spokesman-Review, https://www.spokesman.com/stories/2025/nov/24/doge-doesnt-exist-with-eight-months-left-on-its-ch/ | S | ověřeno |
| 5. 6. 2025: Epstein post, Trump navrhl vypovědět zakázky a dotace, hrozba vyřazení Dragonu a „Ok, we won't decommission Dragon“ | ABC News, https://abcnews.com/Politics/day-after-blistering-exchange-trump-calls-elon-musk/story?id=122567621 | S | ověřeno |
| America Party 5. 7. 2025, bez ověřené registrace u FEC | PBS, https://www.pbs.org/newshour/politics/musk-says-hes-formed-the-america-party-heres-what-to-know | S | ověřeno |

## Zahraničí a regulace

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Video na zahájení kampaně AfD v Halle 25. 1. 2025, „zu viel Fokus auf vergangener Schuld“, děti a hříchy praprarodičů; Wehowski „Frontalangriff auf die deutsche Erinnerungskultur“ | ZDFheute, https://www.zdfheute.de/politik/deutschland/afd-elon-musk-wahlkampf-100.html | S | ověřeno |
| Starlink/Sevastopol: „asking us to take part in a major act of war“, presidential directive | Kyiv Independent, https://kyivindependent.com/musk-says-he-didnt-turn-on-starlink-due-to-us-sanctions-on-russia/ (13. 9. 2023) | S | ověřeno |
| EK 5. 12. 2025: 120 mil. EUR, první rozhodnutí podle DSA, modré odznáčky, archiv reklam, přístup výzkumníků | https://digital-strategy.ec.europa.eu/en/news/commission-fines-x-eu120-million-under-digital-services-act | P | ověřeno |
| Paříž: vyšetřování od ledna 2025, prohlídka v únoru 2026 („political attack“), nedostavil se 20. 4. 2026, 7. 5. 2026 soudní vyšetřování (spoluúčast na šíření sexuálních snímků nezletilých, deepfaky, popírání zločinů proti lidskosti, manipulace systému); Musk obviněn není | Euronews, https://www.euronews.com/2026/05/08/elon-musk-faces-criminal-probe-in-france-as-prosecutors-escalate-xs-ai-investigation | S | ověřeno k 8. 5. 2026; pozdější vývoj neověřen |

## Vypuštěno (neověřeno v plném zdroji)

- Podpora Tommyho Robinsona (video na demonstraci v Londýně 13. 9. 2025) a výrok „civil war is inevitable“ (2024) – nepodařilo se otevřít zdroj (Guardian, BBC, NPR nedostupné).
- Op-ed ve Welt am Sonntag z prosince 2024 na podporu AfD – zdroj neotevřen.
- Zpráva WSJ z října 2024 o pravidelných rozhovorech s Putinem – neotevřeno (WSJ za paywallem).
- Pentagonská smlouva na Starlink pro Ukrajinu (červen 2023) – Reuters nedostupný.
- Hodnota všech federálních zakázek SpaceX a seznam vyšetřování Muskových firem, která úřady v roce 2025 zastavily (zpráva senátních demokratů) – neověřeno.
- Usmíření s Trumpem (pohřeb Charlieho Kirka, září 2025; večeře v Bílém domě) – neověřeno; v textu jen doložené dary od prosince 2025.
- Výše rezervy 530 mil. USD v S-1 – není jasné, k jakým sporům se vztahuje.

## Právo na vyjádření

Požádat Elona Muska (přes X Corp./SpaceX press, America PAC – mluvčí Andrew Romeo) o odpověď:

1. Dal jste v cyklu 2025–2026 republikánským výborům přes 330 milionů dolarů a SpaceX má zhruba pětinu tržeb od federálních úřadů. Jak oddělujete politické dary od obchodních zájmů svých firem u vlády?
2. Soudce Chuang v březnu 2025 rozhodl, že jste v DOGE nejspíš vykonával pravomoc vyhrazenou úředníkovi schválenému Senátem. Jak na rozhodnutí odpovídáte? Měl jste vy nebo váš tým přístup k datům, která se týkala vašich firem nebo jejich konkurentů?
3. Kolik peněz DOGE podle vás skutečně ušetřilo a proč úřad nezveřejnil podrobné vyúčtování?
4. Porota v San Francisku rozhodla, že jste dvěma výroky z května 2022 uvedl akcionáře Twitteru v omyl. Na jakém základě se odvoláváte?
5. Proč jste vystoupil na zahájení kampaně AfD a stojíte za výrokem o „vině z minulosti“?
6. Pařížská prokuratura vede soudní vyšetřování X a Groku. Proč jste se 20. dubna 2026 nedostavil k výslechu? Jaká opatření X a xAI přijaly proti generování sexualizovaných snímků skutečných lidí?
7. Hrozba vyřazením lodi Dragon v červnu 2025: šlo o reálnou možnost? Kdo by o ní rozhodl?

## Otevřené

- Výsledek Muskových námitek proti verdiktu v Pampena v. Musk (projednání v červnu 2026) a výše odškodnění.
- Další vývoj pařížského vyšetřování po 8. 5. 2026 (soudce, případné obvinění).
- Pokračující šetření Evropské komise vůči X (nelegální obsah, Grok) – neověřeno v primárním zdroji.
- ~~Součty FEC bez filtru státu~~ (vyřešeno ve 2. kole); dary skupinám, které dárce nezveřejňují (NYT podle AP) – nelze ověřit.
- Podrobnosti rozhodnutí Delaware Supreme Court a D. Md. otevřít v plném znění.

## 2. kolo (29. 11. 2026)

**(a) FEC bez filtru na stát – ověřeno primárně.** OpenFEC API s DEMO_KEY vracelo celý den HTTP 429 (Retry-After ~19 h), proto jsme použili webový výstup FEC: https://www.fec.gov/data/receipts/individual-contributions/?contributor_name=musk%2C+elon&two_year_transaction_period=2026 (bez filtru na stát). Web vrátil 115 záznamů; všech 115 jsme vypsali z dat tabulky do `_data_pipeline/fec_musk_2026_web.tsv` a spočítali skriptem `python fec_musk_2026.py --tsv` (bez argumentu skript stáhne totéž z API, až nebude vyčerpané). Kontrolní součet spočítaný přímo na webu FEC sedí s výstupem skriptu.

- Všech 115 záznamů má adresu dárce TX → dřívější filtr nic nevynechal.
- Bez memo položek: **332 554 300 USD** (dřív uvedeno 332 676 525 – rozdíl 122 225 USD, pravděpodobně memo nebo opravená podání v 1. kole; na „přes 330 milionů“ to nic nemění). Z toho 322 554 300 „MUSK, ELON“ a 10 000 000 „ELON MUSK REVOCABLE TRUST“ (Lone Star Liberty PAC).
- Po výborech: SLF PAC 168 000 000; America PAC 102 900 000; CLF 30 000 000 (vedeno na „non contribution account“); Lone Star Liberty PAC 10 000 000; Fight for Kentucky 10 000 000 (14. 1. 2026); V-PAC: Victors, Not Victims 5 000 000 (8. 5. 2026); MAGA Inc. 5 000 000; Aurora Action Network 1 500 000 (6. 7. 2026); 24 výborů republikánských kongresmanů a senátorů (kampaně, jeden společný fundraisingový výbor) po 3 100–6 600 USD (březen–duben 2025), dohromady 154 300 USD.
- Memo položky (nesčítáno): 36 437 884 USD, hlavně nepeněžní plnění America PAC („INKIND – PETITION INCENTIVES“ aj., „partnership attribution“), plus atribuce z JFC Trump 47 (RNC a státní strany, datum 21. 10. 2024).
- Data FEC sahají k 30. 9. 2026 (čtvrtletní zprávy); dary z října 2026 (pre-general a post-general zprávy) v nich zatím nejsou.
- **Změna v textu:** „republikánským výborům“ → „politickým výborům a kandidátům…, naprostou většinu na podporu republikánů“ (perex i 1. odstavec), protože orientaci výborů V-PAC a Aurora Action Network (6,5 mil.) jsme neověřili; i bez nich jde 326 mil. prokazatelně republikánským výborům a kandidátům. Doplněno „do konce září 2026“.

**(b) „Republikáni pak o obě komory přišli“ – ověřeno přes agenturu AP.** NPR (Claudia Grisales, Eric McDaniel, 3.–4. 11. 2026, převzato KPBS) podle race calls AP: demokraté získali obě komory, v Senátu přebrali sedm republikánských křesel (Severní Karolína, Jižní Karolína, Ohio, Texas, Kansas, Iowa, Maine). Texas: AP vyhlásila vítězem Jamese Talarica (D) proti Kenu Paxtonovi (R) (Fox 4 podle AP; Axios 403). Do textu doplněny odkazy u věty o obou komorách a u Texasu. Oficiální certifikované výsledky (kanvasy států, Clerk of the House) neotevřeny.

**(c) Carole Cadwalladr – jen kontext.** Přečtena stránka TED talku „This is what a digital coup looks like“ (TED2025, duben 2025) a přehled jejího Substacku „How to Survive the Broligarchy“ (výraz „broligarch“ podle ní použila poprvé v červenci 2024; text „The dark lord of Silicon Valley: Peter Thiel enters the chat“, 2. 6. 2025). Žádné faktické tvrzení jsme z ní nepřevzali; do oddílu o DOGE doplněna jedna věta s atribucí a odkazem na TED talk (její rámování „digitální převrat“ a „broligarchie“), vedle Snydera. Přepis talku neotevřen.

**Zůstává otevřené:** říjnové dary (FEC post-general report do 3. 12. 2026); orientace V-PAC a Aurora Action Network; ostatní body oddílu „Otevřené“ beze změny.

## Zakonzervování k datu dílu (30. 11. 2026)

Datum dílu 28. 9. 2026. Dary za léto a září 2026 výbory FEC ohlásily až ve čtvrtletních zprávách podaných 11.–15. 10. 2026 (podle image_number v `fec_musk_2026_web.tsv`), tedy po datu dílu.

- **Přepočet k datu dílu:** z `fec_musk_2026_web.tsv` (bez memo položek) jen záznamy z podání do 27. 9. 2026 (image_number ≤ 20260927): 46 záznamů, dary 18. 2. 2025 – 8. 5. 2026, celkem 60 254 300 USD (America PAC 20,1 mil., SLF 10 mil., CLF 10 mil., Fight for Kentucky 10 mil., MAGA Inc. 5 mil., V-PAC 5 mil., kandidáti 0,15 mil.). Totéž dává řez podle data daru do 30. 6. 2026. Republikánským výborům a kandidátům prokazatelně nejméně 55,25 mil. (92 %, bez V-PAC), proto „naprostou většinu“.
- **Titulek beze změny** (platí k 28. 9.).
- **Perex:** „od února 2025 do září 2026 … přes 330 milionů dolarů“ → „od února 2025 do konce června 2026 … přes 60 milionů dolarů“.
- **Otvírák:** zářijové platby SLF, součet 330 mil., označení AP (říjen 2026), Lone Star Liberty PAC (dar 21. 8., ohlášen v říjnu) a výsledek voleb (Paxton × Talarico) přesunuty do poznámky. Nový otvírák: 60 mil. do konce června podle FEC, novější dary až v říjnových zprávách, květnový výrok „na politiku už dal dost“ (odkaz AP ponechán). Forbes 862,8 mld. (28. 11.) přesunut do poznámky, v textu „od června 2026 na papíře první bilionář“ (IPO, Al Jazeera 12. 6. 2026). „co z jeho vlivu zbylo po prohraných volbách“ → „co jeho peníze znamenají pro listopadové volby do Kongresu“.
- **Oddíl o volbách 2026:** 168/30/přes 100 mil. a „republikáni o obě komory přišli“ → stav do konce června (20,1 mil. America PAC, po 10 mil. SLF a CLF).
- **„Co zůstává otevřené“:** demokratická většina od ledna 2027 → podmíněně před volbami.
- **Časová osa:** odstraněna zastávka 2026-11-03 „Prohrané volby do Kongresu“.
- **Related:** odebrány volby-usa-2026-11-04 a volby-usa-2026-11-03-predikce; přidány profil-peter-thiel (19. 8.) a profil-donald-trump (10. 8.); kontext-2026-09-27 (27. 9.) ponechán.


## Úprava 20. 12. 2026

Kateřina rozhodla, že dotčené nyní neoslovujeme. Text stojí na doložených faktech a na postojích, které už zveřejnili. V článku se nesmí objevit, že jsme je oslovili.

- Opraveno: soudce Breyer 6. 7. 2026 zrušil verdikt u výroku ze 17. 5. 2022, potvrdil u výroku z 13. 5. (Courthouse News, otevřeno). Odvolání k 9. obvodu 23. 11. 2026 (Business Upturn 24. 11., Political.org 25. 11.; původní zprávu Reuters jsme neotevřeli).
- Odstraněna poznámka DOPLNIT.

- 20. 12. 2026, odstavce o akcionářích Twitteru přepsány podle Kateřiny: Muskova obhajoba, zprostředkovaně cena pod 33 USD (NBC New York/AP, otevřeno); cena 54,20 USD, obsah tweetu ze 17. 5. 2022 a důvod zrušení verdiktu (chybí důkaz příčinné souvislosti se ztrátou) z rozhodnutí soudu Pampena v. Musk, dok. 590, 6. 7. 2026 (PDF otevřeno).
