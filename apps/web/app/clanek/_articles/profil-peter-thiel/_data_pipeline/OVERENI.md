# Ověření – profil Peter Thiel

Stav k 29. 11. 2026. Datum přístupu ke všem zdrojům: 29. 11. 2026. P = primární zdroj, S = sekundární, V = jen vodítko.

## Palantir: zakázky (USAspending.gov)

Dotaz na API USAspending (`api.usaspending.gov/api/v2/search/spending_by_category/awarding_agency/` a `.../awarding_subagency/`, `recipient_search_text = "Palantir Technologies"`, fiskální roky 1. 10.–30. 9.). Hledání zahrnuje příjemce PALANTIR TECHNOLOGIES INC. i PALANTIR USG INC. Částky jsou smluvní závazky (obligations), ne skutečně vyplacené peníze.

| Fiskální rok | Závazky celkem (mil. USD) | z toho ICE (mil. USD) |
|---|---|---|
| 2020 | 268,6 | 24,7 |
| 2021 | 229,0 | 23,5 |
| 2022 | 413,0 | 29,6 |
| 2023 | 380,8 | 20,5 |
| 2024 | 584,7 | 20,4 |
| 2025 | 1 097,2 | 81,1 |
| 2026 | 2 341,4 | 163,9 |

FY 2026: ministerstvo obrany 1 680 mil., DHS 215 mil. Poměr 2026/2023 = 6,15 („šestkrát“), ICE 2026/2024 = 8,0 („osmkrát“). Stav P, ověřeno.

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| ICE, Investigative Case Management, 70CTD022FR0000170, 26. 9. 2022 – 25. 9. 2027, 170,8 mil. USD | https://www.usaspending.gov/award/CONT_AWD_70CTD022FR0000170_7012_GS35F0086U_4730 | P | ověřeno (API) |
| ICE, ERO modernization, 70CTD026FC0000012, od 5. 5. 2026, 86,3 mil. USD | USAspending API | P | ověřeno |
| ICE, HSI system modernization, 70CTD026FC0000018, od 26. 6. 2026, 45,8 mil. USD | USAspending API | P | ověřeno |
| Army, Maven Smart System UI/UX, W911QX24F0053, 18. 6. 2024, 292,7 mil. USD | USAspending API | P | ověřeno |
| Odkaz na profil příjemce v textu | https://www.usaspending.gov/recipient/1ea8a9a4-3726-3491-9040-66950bb67606-C/latest | P | adresa podle formátu USAspending (stránka je JS aplikace, obsah se nepodařilo načíst automaticky – před publikací otevřít v prohlížeči) |

## Palantir: SEC

Výroční zpráva 10-K za 2025 (podána 17. 2. 2026): https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm (P)
Proxy DEF 14A (podáno 24. 4. 2026): https://www.sec.gov/Archives/edgar/data/1321655/000132165526000019/pltr-20260423.htm (P)

| Tvrzení | Zdroj | Stav |
|---|---|---|
| Tržby 2025: 4 475,4 mil. USD; vládní 2 402,3 mil.; od americké vlády 1,9 mld.; USA 74 %, Spojené království 10 % (427,4 mil.) | 10-K | ověřeno |
| Třída F ve svěřenském fondu Cohen, Karp, Thiel; až 49,999999 % hlasů | 10-K, DEF 14A | ověřeno |
| Thiel: 68 871 556 akcií A (3,0 %), 29 128 444 akcií B (29,1 %), 335 000 akcií F (33,3 %), 7,9 % celkových hlasů (k rozhodnému dni valné hromady 2026) | DEF 14A, tabulka vlastnictví | ověřeno |
| Thiel spoluzakladatel a předseda rady od 2003; prezident Thiel Capital od 2011; partner Founders Fund od 2005; PayPal 1998, CEO 2000–2002; rada Meta 2005–2022; BA filozofie a JD, Stanford | DEF 14A | ověřeno |
| 14. 11. 2025 STS Holdings II LLC (akcie lze přičíst Thielovi) přijala plán 10b5-1 na až 2 000 000 akcií | 10-K, Item 9B | ověřeno |
| „We are not in the business of collecting, mining, or selling data“; ochrana soukromí a občanských svobod; „mission to support Western liberal democracy and its strategic allies“ | 10-K | ověřeno |

## Politika a peníze

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| „Most importantly, I no longer believe that freedom and democracy are compatible.“; věta o roce 1920, příjemcích dávek a volebním právu žen; kyberprostor, vesmír, seasteading; dodatek „While I don't think any class of people should be disenfranchised, I have little hope that voting will make things better.“ | Cato Unbound, 13. 4. 2009, https://www.cato-unbound.org/2009/04/13/peter-thiel/education-libertarian/ | P | ověřeno |
| 2016: 1 000 000 USD Make America Number 1, 250 000 USD Trump Victory (součet 1,25 mil.) | FEC API, `contributor_name=THIEL, PETER`, cyklus 2016 | P | ověřeno (data darů před publikací doplnit, API bylo omezené) |
| 2022: 15 000 000 USD Protect Ohio Values PAC, 20 000 000 USD Saving Arizona PAC (položky 12. 3. 2021 – 20. 10. 2022) | FEC API, cyklus 2022 | P | ověřeno |
| Vance: po studiu práv investor do začínajících firem, zvolen do Senátu 2022, kandidát na VP 2024, viceprezident | https://www.whitehouse.gov/administration/jd-vance/ | P | ověřeno |
| Masters 2022 prohrál | obecně známý fakt | – | bez odkazu |

## Další

| Tvrzení | Zdroj | P/S | Stav |
|---|---|---|---|
| Roth IRA: 1 664 USD na konci 1999, kolem 5 mld. na konci 2019, bez daně; akcie PayPalu za 0,001 USD; mluvčí neodpověděl | ProPublica, 24. 6. 2021, https://www.propublica.org/article/lord-of-the-roths-how-tech-mogul-peter-thiel-turned-a-retirement-account-for-the-middle-class-into-a-5-billion-dollar-tax-free-piggy-bank | S | ověřeno |
| NZ občanství 2011, nikdy tam nežil, ministr Nathan Guy, Xero a dar na Christchurch, 145 stran 1. 2. 2017, 92 výjimek z ~150 000 žádostí | CBS News, https://www.cbsnews.com/news/peter-thiels-unusual-path-to-new-zealand-citizenship/ | S | ověřeno |
| Jmění 34,1 mld. USD k 28. 11. 2026, 68. místo, bydliště Buenos Aires | Forbes, https://www.forbes.com/profile/peter-thiel/ | S | ověřeno (bydliště podle Forbesu; nezávisle neověřeno) |
| Narozen 1967 ve Frankfurtu | obecně známý fakt | – | bez odkazu |
| Spolkový ústavní soud 16. 2. 2023 (1 BvR 1547/19, 1 BvR 2634/20): hesenská a hamburská úprava automatizované analýzy dat protiústavní, hessenDATA využívána tisíckrát ročně | https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2023/bvg23-018.html | P | ověřeno (soud dodavatele nejmenuje; v textu proto bez spojení s Palantirem) |
| Musk spoluzakladatel PayPalu; největší (známý) dárce 2024 a 2026 | prospekt SpaceX S-1; CBS News; AP – viz OVERENI profilu Muska | P + S | ověřeno |

## Gawker – JEN SEKUNDÁRNĚ, před publikací ověřit (částečně ověřeno ve 2. kole přes NPR, viz níže)

Následující fakta pocházejí z Wikipedie (hesla „Bollea v. Gawker“ a „Peter Thiel“) a jejích odkazů na NYT a Washington Post, které se nepodařilo automaticky otevřít (paywall/blokace). V textu jsou formulovaná s atribucí NYT, ale **redakce musí před publikací otevřít**:
- https://www.nytimes.com/2016/05/26/business/dealbook/peter-thiel-tech-billionaire-reveals-secret-war-with-gawker.html – Thiel potvrdil financování (~10 mil. USD), jeho zdůvodnění (ochrana soukromí lidí, kteří si soud nemohou dovolit)
- verdikt poroty březen 2016 (115 mil. + 25 mil. punitivní = ~140 mil.), bankrot Gawkeru 10. 6. 2016, vyrovnání 31 mil. 2. 11. 2016
- článek Valleywag z roku 2007, který Thiela „outoval“
- Thielův komentář v NYT ze srpna 2016 (https://www.nytimes.com/2016/08/16/opinion/peter-thiel-the-online-privacy-debate-wont-end-with-gawker.html) – doslovná formulace zdůvodnění

## Vypuštěno (neověřeno v plném zdroji)

- Vanceova práce v Thielově fondu Mithril Capital (2016–2017) a Thielova podpora fondu Narya – zdroje (Vanity Fair, Bloomberg) nedostupné.
- Thiel jako řečník na republikánském sjezdu 2016 a člen Trumpova přechodového týmu – neotevřeno.
- Michael Kratsios (ředitel OSTP – ověřeno na whitehouse.gov) jako bývalý šéf štábu Thiel Capital – vazba neověřena; Jim O'Neill (HHS), Ken Howery – aktuální funkce neověřeny.
- Thielovy přednášky o Antikristovi (San Francisco, září 2025) – Wired nedostupný.
- Dar 3 mil. USD proti kalifornské dani z bohatství (prosinec 2025) – neověřeno.
- Thielovy dary ve volbách 2024 a 2026 – FEC API při ověřování omezené, doplnit.
- hessenDATA (Hesensko) a Federated Data Platform NHS jako Palantir – rozsudek Spolkového ústavního soudu z 16. 2. 2023 (1 BvR 1547/19, 1 BvR 2634/20) dodavatele nejmenuje; NHS stránka se nenačetla.
- Vztahy s Jeffreym Epsteinem – bez primárního dokumentu vynecháno.

## Právo na vyjádření

Požádat Petera Thiela (Thiel Capital) a Palantir (tiskové oddělení) o odpověď:

1. Palantir: Federální závazky vůči firmě vzrostly z 381 milionů dolarů (FY 2023) na 2,34 miliardy (FY 2026). Jak firma zajišťuje, že vazby jejího předsedy rady na viceprezidenta Vance a Trumpovu administrativu nehrají roli při zadávání zakázek?
2. Palantir: K jakým datům mají přístup systémy, které dodáváte ICE (Investigative Case Management, ERO modernization), a jak kontrolujete, k čemu je úřad používá?
3. Thiel: Stojíte za větou z roku 2009, že svoboda a demokracie nejsou slučitelné? Jak ji slučujete s tím, že Palantir deklaruje poslání podporovat západní liberální demokracii?
4. Thiel: Kolik jste celkem dal na žaloby proti Gawkeru a považujete skryté financování žalob proti médiím za legitimní nástroj?
5. Thiel: Komu jste přispěl ve volbách 2024 a 2026?
6. Thiel: Kde máte dnes trvalé bydliště (Forbes uvádí Buenos Aires) a máte daňový domicil mimo USA?

## Otevřené

- Thielovy dary v cyklech 2024 a 2026 (FEC).
- Ověření Gawker faktů v plném textu NYT/WaPo.
- Data darů z roku 2016 (FEC).
- Profil příjemce na USAspending otevřít v prohlížeči.

## 2. kolo (29. 11. 2026)

**Cíl:** ověřit pasáž o Gawkeru v primárních nebo plně otevřených zdrojích.

**Nepodařilo se otevřít primárně:** NYT (rozhovor DealBook 25./26. 5. 2016 i Thielův op-ed „The Online Privacy Debate Won't End With Gawker“, 15./16. 8. 2016) – web NYT nástroj pro stahování odmítá; obcházení paywallu přes archivní kopie bylo zablokováno, a proto jsme ho nezkoušeli dál. Soudní spisy (Pinellas County, Bollea v. Gawker; SDNY Bankruptcy Court, In re Gawker Media LLC, č. 16-11700) neotevřeny. V druhé polovině kola navíc nástroj WebFetch narazil na limit použití, takže zbylé zdroje (AP přes NBC Bay Area, Time, AFP přes Rappler) zůstaly neotevřené.

**Ověřeno v plně otevřeném zdroji (NPR, 2. 11. 2016, https://text.npr.org/500389355):**
- vyrovnání: dokument podaný 2. 11. 2016 u konkurzního soudu v New Yorku; Bollea dostane 31 mil. USD v hotovosti a podíl z výnosu prodeje Gawkeru; Gawker se vzdává odvolání proti březnovému rozsudku; z webu zmizí tři články (jeden o Hoganovi);
- verdikt: porota na Floridě v březnu 2016 přiznala 140 mil. USD (NPR bez rozpadu);
- Thiel případ financoval a přiznal, že platil i další žaloby proti Gawkeru; Denton: vyrovnání odvrátilo „all-out legal war with Thiel“.

**Jen ze souhrnů vyhledávání (snippet ≠ zdroj, v textu proto s atribucí NYT):** Thiel v rozhovoru pro NYT potvrdil financování; částku kolem 10 mil. USD jako první uvedl Forbes a Thiel ji podle AFP a New York Post označil za „roughly in the ballpark“; jeho zdůvodnění „less about revenge and more about specific deterrence“; rozpad verdiktu 115 mil. odškodné + 25 mil. punitivní; bankrot v červnu 2016 (Bloomberg Law, Insurance Journal).

**Změněno v textu:**
- „odškodné přes 140 milionů“ → „140 milionů dolarů“ (podle NPR; přesný součet 115 + 25,1 mil. neověřen v plném zdroji);
- věta o vyrovnání rozšířena podle NPR (31 mil. v hotovosti + podíl z prodeje, vzdání se odvolání, stažení tří článků) s odkazem na NPR;
- zdůvodnění Thiela výslovně připsáno NYT („podle NYT“), doplněno, že podle NPR platil i další žaloby.
- Částka „zhruba deset milionů“ ponechána s atribucí deníku („podle deníku“), titulek ani perex na Gawkeru nestojí.

**Carole Cadwalladr:** jako vodítko nalezen její text „The dark lord of Silicon Valley: Peter Thiel enters the chat“ (Substack How to Survive the Broligarchy, 2. 6. 2025) a rozhovor pro Democracy Now (5. 6. 2025, vztah Thiel–Musk a Palantir). Kvůli limitu WebFetch nepřečteny; nic z nich nepřevzato, inline odkaz nedán.

**Zůstává otevřené (před publikací):** otevřít NYT rozhovor a op-ed v prohlížeči s předplatným a doplnit doslovné zdůvodnění a Thielův odhad částky; rozpad verdiktu (115 + 25,1 mil.) a datum bankrotu (10. 6. 2016) ověřit v plném zdroji (AP/Reuters nebo spis SDNY 16-11700); přečíst text Cadwalladr o Thielovi jako vodítko k dalším primárním dokladům.

## Zakonzervování k datu dílu (30. 11. 2026)

Datum dílu 19. 8. 2026. Fiskální rok 2026 končí 30. 9. 2026, celoroční součet 2,34 mld. USD je tedy po datu dílu.

- **Nový přepočet:** skript `_data_pipeline/usaspending_k_datu_dilu.py` (API USAspending, závazky podle data transakce 1. 10. 2025 – 18. 8. 2026, stav databáze 30. 11. 2026): FY 2026 do 18. 8. celkem 2 080,1 mil. USD, ministerstvo obrany 1 680,1 mil., ICE 143,5 mil. Srovnání: FY 2023 celý 380,8 mil. (poměr 5,46 → „víc než pětkrát“), FY 2024 ICE 20,4 mil. (poměr 7,0 → „sedmkrát“). Pozor: USAspending se zpětně doplňuje (ministerstvo obrany hlásí se zpožděním), čísla jsou dnešní stav databáze za období do 18. 8., ne to, co bylo vidět 19. 8.
- **Titulek:** „Thiel pochybuje o demokracii, americký stát dává jeho Palantiru šestkrát víc než v roce 2023“ → „Thiel pochybuje o demokracii, americký stát se jeho Palantiru za necelý rok zavázal zaplatit přes dvě miliardy dolarů“.
- **Perex:** „ve fiskálním roce 2026 … 2,34 miliardy dolarů, šestkrát víc než o tři roky dřív“ → „od října 2025 do poloviny srpna 2026 … 2,08 miliardy dolarů, víc než pětkrát tolik jako za celý rok 2023“.
- **Text:** úvodní odstavec a odstavec o růstu zakázek přepočteny k 18. 8. 2026; ICE 164 mil. / osmkrát → 144 mil. / sedmkrát (proti celému FY 2024).
- **Do poznámky Aktualizováno:** celoroční FY 2026 (2,34 mld., ICE 164 mil.), výsledek voleb do Kongresu, Musk jako největší známý dárce voleb 2026 (AP, říjen), Forbes k 28. 11. 2026 (34,1 mld., 68. místo, bydliště Buenos Aires). Mezititulek „Investor z Buenos Aires“ → „Muži z PayPalu“; „největší známý dárce … 2024 i 2026“ → „největší dárce republikánů ve volbách 2024“.
- **„Co zůstává otevřené“:** demokratická většina od ledna 2027 → podmíněně „pokud demokraté získají aspoň jednu komoru“.
- **Časová osa:** zastávka „září 2026 Rekordní rok Palantiru“ nahrazena „srpen 2026 Přes dvě miliardy pro Palantir“ (2,08 mld.).
- **Related:** odebrány kontext-2026-09-27-ai-agenti (27. 9.), volby-usa-2026-11-04, profil-elon-musk (díl 28. 9.); přidán profil-donald-trump (10. 8.).
