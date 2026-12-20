# Revize kapitoly 13 (Oligarchizace a korupce): 19.–20. 12. 2026

Upraveno: intro (`_meta.json`), 9 textů, 3 karty, grafy `GRAF_07_MEDIA_OWNERSHIP` a `GRAF_07_LOBBY_FLOW`. Graf `GRAF_07_SUBSIDY_PYRAMID` je v pořádku, beze změny. Přepočty: `_content/13-oligarchizace-a-korupce/_data_pipeline/`. Zdroje: `Zdrojová data\Revize-kap13_2026-12-19\` (řádky pro ZDROJE.md v `_radky-ZDROJE.md`).

## 0. Pozor před publikací

`apps/web/dpbp-config.json` pořád obsahuje staré texty (40 % pro Česko a „14 miliard na investičních dotacích“). Skript `npm run sync:dpbp` z něj přepisuje `_meta.json`, karty i články, takže by opravy smazal. Soubor jsem neupravoval (mimo rozsah). Před publikací je potřeba ho opravit, nebo skript nespouštět.

## 1. Titulky

| Text | Byl | Je |
|---|---|---|
| intro kapitoly | Procento největších příjemců bere čtvrtinu zemědělských dotací. Pravidla psali ti, kdo z nich čerpají | Desetina příjemců bere v Česku přes dvě třetiny zemědělských dotací |
| 01-capture | Dotace na míru: jak si příjemci píšou pravidla rozpočtu | Zemědělské dotace míří hlavně k velkým. Pravidla pro jejich rozdělování se dají změnit |
| 02-media | Tři skupiny ovládají 81 % nákladu deníků. Kdo vlastní veřejnou debatu | Tři vydavatelé prodávají 80 % placených deníků. Komu patří média v Česku |
| 03-transparency | Kde končí lobbing a začíná psaní zákonů na míru | Jména lobbistů se do důvodových zpráv k novelám zákonů dostanou až od roku 2027 |
| 04-slovensko | Slovensko kleslo v indexu demokracie rychleji než kterákoli jiná země EU. Jak rychle se to může stát? | Slovensko od roku 2022 kleslo v indexu demokracie nejvíc z celé EU |
| 05-overili | Ověřili jsme: 40 % dotací pro procento příjemců platí v Nizozemsku. V Česku je to necelá čtvrtina | Ověřili jsme: v Česku bere procento příjemců 23 % zemědělských dotací, ne 40 % |
| 06-gruzie | Gruzie snížila drobnou korupci téměř na nulu během pár let. Jak prosadila tak radikální reformu? | Gruzie během pár let téměř vymýtila drobné úplatky. Trestala i měnila úřady |
| explainer | Přepsaná pravidla: proč je ovládnutí státu nebezpečnější než korupce | Ovládnutí státu: když si soukromý zájem upraví pravidla, ne jen jedno rozhodnutí |
| one-pager | Oligarchizace a korupce: jeden holding, 14 miliard dotací, tři skupiny a 81 % tisku | Dotace i deníky jsou v Česku soustředěné do mála rukou |
| svět | Maďarsko: koncentrace médií a veřejných zakázek v číslech | Maďarsko po Orbánovi: nové zákony, evropský žalobce a odmražené peníze |

## 2. Ověřené chyby

| Co | Bylo | Správně | Zdroj |
|---|---|---|---|
| Agrofert, „14,1 mld. Kč na investičních dotacích za sedm let“ (intro, one-pager) | investiční dotace | 14,07 mld. jsou všechny provozní i investiční dotace celé skupiny za **osm** let 2014–2021; investiční asi 3,5 mld. | výroční zprávy 2015–2021, `skript_agrofert-dotace.py` |
| Půda Agrofertu (01) | 141 tisíc ha | 158 tisíc ha (skupina, 2025 i 2024) | výroční zpráva 2025 |
| Karta STOPA | „0 povinných stop u pozměňovacích návrhů“ | Stopa existuje od 1. 7. 2025; u důvodových zpráv k novelám je odložená do 14. 1. 2027 | z. 168/2025, 169/2025, 222/2016, 223/2026 Sb. |
| Střet zájmů premiéra | kapitola ho vůbec nezmiňovala | SZIF (4/2026) svěřenský fond uznal, Komise (9/2026) ne; část plateb v 12/2026 uvolněna | ČT24, Seznam Zprávy, výroční zpráva, NSS přes Českou justici |
| Podíl tří vydavatelů (02, one-pager) | 81 % nákladu denního tisku | 80,3 % prodaných placených deníků (2025) | ABC ČR přes MediaGuru |
| Mafra (02, graf) | sektor „chemie / energetika“, Tykač vstoupil 2025 | napůl Kaprain a Tymeprax (Tykač), povoleno 1. 4. 2026 | ÚOHS |
| Pravidla dotací „píšou ti, kdo z nich čerpají“ (intro, 01) | tvrzeno jako fakt | nedoloženo, vypuštěno | |
| „V jednom programu bral holding přes 20 %“ (one-pager) | tvrzeno | zdroj nenalezen, vypuštěno | |
| 706 mld. „zhruba třetina rozpočtu“ | tvrzeno | 706 mld. je z více rozpočtů včetně evropských peněz, přirovnání vypuštěno | Hlídač státu |
| Index vnímání korupce (04, explainer) | CZ 56–59, SK 48–49, HU 41; explainer CPI 2023 | CPI 2025: CZ 59, SK 48, HU 40 | Advokátní deník, TI Slovensko, TI |
| Gruzie (06) | „hlavní nástroj: ne tresty“ | tresty byly součást reformy (nulová tolerance, zatýkání, dohody o vině) | Světová banka 2012 |
| Definice state capture (explainer) | „nepotřebuje úplatky, jednání je legální“ připsáno k definici SB | definice SB mluví o nedovolených výhodách pro činitele; širší pojetí teď přiznáváme jako naše | Hellman a Kaufmann, IMF 2001 |
| Maďarsko, žebříček svobody tisku | 2024: 67. místo, nejhorší v EU | 2026: 74. místo; Řecko 86. | RSF |
| Maďarsko, pozastavené peníze | 5,8 mld. eur z kohezních a zemědělských fondů, část uvolněna 2023 | 6,3 mld. eur z politiky soudržnosti (12/2022); mechanismus zrušen 10/2026, uvolněno 4,2 mld. | eucrim, Euronews |
| Redistributivní platba (05) | „patří k nejštědřejším v EU“ | bez zdroje, vypuštěno | |

Graf `LOBBY_FLOW` srovnával jednu neověřenou kauzu (Motol) s objemem veřejných nákupů a dotací. Nahradil jsem ho podílem zakázek s jedinou nabídkou (CZ 41 %, PL 53 %, HU 24 %, EU 27 %; 2025).

## 3. Co se nepodařilo ověřit

- Čísla o koncentraci dotací (23/69/83 %) jsou z analýzy Greenpeace; z dat SZIF jsme je nepřepočítali.
- Sloučení příjemců podle skutečných majitelů nikdo nespočítal; věta „vyšla by pravděpodobně vyšší“ je odhad.
- Podíl neotevřených zakázek v Maďarsku (10 % → 30 %, TI) a zmínka o OLAF: nedoloženo, vypuštěno.
- Umístění Maďarska v žebříčku RSF za rok 2010 (23.): jen z druhé ruky, vypuštěno.
- Jak se v roce 2026 v praxi uplatňuje legislativní stopa u pozměňovacích návrhů jednotlivých poslanců: zákon o lobbování (§ 12 odst. 5) povinnost ukládá, jednací řád ale odkazuje na ustanovení, které je u novel odložené. Plnění jsem nekontroloval. Před publikací stojí za dotaz na Ministerstvo spravedlnosti.
- Chystaná novela o zahraničním financování: stav podle Novinek k 6. 12. 2026. Zda šla před Vánoci do připomínek, nevím.
- Vlastnictví Czech News Center, Penty a PPF dokládá starší přehled MediaGuru (2020); novější změnu jsem nenašel.
- Graf vlastníků médií a oba upravené grafy jsem neviděl vykreslené (bez prohlížeče). Zkontrolovat popisky.
- Odkazy na IMF a transparency.sk šly otevřít jen přes WebFetch (curl dostává 403/466); dva PDF Evropské komise vrátily při kontrole 429 (limit), předtím se stáhly v pořádku.
- Autorská data článků a řádek `date` jsem neměnil.

## 4. Srovnání s PAQ Research

PAQ Research nemá práci o korupci, koncentraci dotací, lobbingu ani vlastnictví médií (viz `PAQ-MAPA-KAPITOLY-06-15.md`). Žádné číslo kapitoly se s ním proto nedá porovnat a žádný rozpor nevznikl. Doplňkově se nabízí jeho práce o majetkové nerovnosti, ta ale patří do kapitoly 6.

## 5. Návrhy na složení (nic jsem nepřidával ani nemazal)

- **01 a 05 se překrývají** (stejná čísla). 05 by stačilo jako krátký box u 01.
- **Chybí samostatný text o střetu zájmů premiéra.** Teď je to oddíl v 01; téma je větší (Komise, soudy, tisk 221) a rychle se mění.
- **Chybí veřejné zakázky** jako vlastní text: 41 % jediných nabídek je nejsilnější tvrdé číslo kapitoly.
- **Média veřejné služby:** zrušení poplatků si po schválení zaslouží vlastní text v 02 nebo v kapitole o médiích.
- **Karta STOPA** po 15. 1. 2027 zastará.

## 6. K rozhodnutí pro Kateřinu

1. Oslovit Agrofert a Úřad vlády o vyjádření? Text cituje dřívější veřejné reakce Babiše, naše vlastní dotazy neproběhly.
2. Ponechat v úvodu kapitoly jmenovitě Agrofert a premiéra? Jsou to doložená fakta, ale intro je nejviditelnější místo.
3. Opravit nebo vyřadit `dpbp-config.json` (bod 0).
4. Před publikací znovu zkontrolovat: sněmovní tisk 221 (na programu od 12. 1. 2027), druhé čtení zákona o poplatcích (kolem 15. 1. 2027), novelu o lobbování, účinnost 15. 1. 2027 (po ní přepsat titulek 03 a kartu STOPA do minulého času).
5. Vlastní přepočet koncentrace dotací ze seznamu příjemců SZIF se skupinami podle skutečných majitelů: stojí za to?
