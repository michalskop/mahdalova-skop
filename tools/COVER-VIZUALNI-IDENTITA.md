# Vizuál coverů a balík výstupů: jak najít motiv a udržet naši identitu

Doplňkový manuál k [COVER-EDITOR.md](COVER-EDITOR.md). Ten určuje **technická pravidla** (pět formátů, bezpečné zóny, písma, štítek, logo, generátor) a při rozporu platí on. Tady je **tvůrčí část**: jak k článku vymyslet motiv, ať je cover na první pohled náš, jak pracovat s fotkou i bez ní a jaký **balík výstupů** (covery, carousel, animace) patří ke každé publikaci. Vychází z coverů, které Kateřina schválila nebo opravila (říjen 2026), a platí od 25. 10. 2026.

Zadání pro AI je v [PROMPT-COVER.md](PROMPT-COVER.md), paleta v `packages/ui/DESIGN.md`.

---

## 1. Co dělá cover naším

Pevné prvky, které drží řadu coverů pohromadě, ať je motiv jakýkoli:

- **Tmavé pozadí** brandNavy.9 `#101432` se zářemi tmavých odstínů palety (index 9: brandOrange.9 `#663200`, brandDeepRed.9 `#431320`, brandTeal.9 `#023440`…). Záře dává hloubku, nikdy neonový efekt.
- **Písma IBM Plex:** Serif Bold jen titulek a nápis loga, všechno ostatní Sans.
- **Štítek nad titulkem:** `ANALÝZA • TÉMA`, první část karmínová s podtržením.
- **Logo DataTimes.cz:** kolečko vlevo, nápis vpravo, volně a bez podkladu (žádná „pilulka“ ani kruh), v klidnějším dolním rohu.
- **Velký motiv**, který vyplní plochu. Texty jsou bloky kolem motivu v jeho klidných místech (kapitola 1.1); přes motiv smí jít tam, kde zůstanou čitelné a nezakryjí data.
- **Barvy jen z palety.** Motiv má 1–2 výrazné barvy, vedlejší vrstvy jsou tlumené odstíny téže škály.
- **Hravost:** v řadě karet na homepage má cover zaujmout a vypadat jako sourozenec ostatních. Technicky správný, ale nudný cover je špatný cover.

### 1.1 Kompozice: motiv první, texty kolem něj

Závazná pravidla po formátech jsou v COVER-EDITOR.md → *Kompozice podle formátu*. Tady jen princip a jak jsme k němu došli:

- **Každý formát se skládá zvlášť podle motivu**, ne jednou šablonou. Středové vrstvení textu přes ztlumený motiv ani pevné „text vlevo, motiv vpravo“ nejsou výchozí volby (Kateřina 26. 10. u Brazílie: „vycentrování na tomhle formátu není odůvodněné“; 29. 10.: „mustr nemá být jednotný za každou cenu“).
- **OG naležato (od 11. 12. 2026 přes celou šířku):** bezpečný střední čtverec pro WhatsApp je zrušený; text vlevo od x 70 na 2–3 řádky, motiv vpravo nebo kolem textu, celá plocha nese sdělení. Dřív (29. 10.–10. 12.) texty ve středním čtverci x 320–880. Vzory: Miliarda za volby, slunečnice, větrníky. „Čtverec s ušima“ (zmenšený čtvercový cover a prázdné boky) zůstává jen nouzově. Boky nikdy nenatahovat ani nerozmazávat z obrázku (švy a „rozpité skvrny“, 26. 10.).
- **Propojení přes ztmavený okraj (OG Brazílie, 26. 10.):** motiv smí dojet pod text, když jeho strana u textu plynule mizí do tmy (scrim v barvě pozadí); silnější přechod jen pro jeden formát: `pro.og.motiv.scrim`. Vzor `volby-brazilie-2026-10-25-druhe-kolo-vyhrava-lula`.
- **Homepage:** text vlevo od x 180, motiv vpravo a velký, pravý horní roh (x ≥ 950, y ≤ 280) volný pro štítek rubriky.
- **Kontrola:** rozhoduje čitelnost, ne dotyk (COVER-EDITOR.md, bod 5 kontroly). Na kontaktním archu se kontroluje i OG ořezaný na čtverec.

## 2. Nejdřív věta, pak obraz

Než začneš kreslit, napiš jednou větou, co má čtenář z coveru pochopit za tři sekundy. Většinou je to hlavní zjištění článku: „Dívek v léčbě je třikrát víc.“ Motiv pak má **tu větu ukázat**, ne ilustrovat téma obecně.

Test: zakryj titulek. Pozná čtenář z motivu aspoň směr zjištění (víc × míň, kde, kdo)? Když ne, motiv je jen dekorace.

**Titulek coveru má dát informaci, ne holé číslo** (Kateřina 26. 10., cover „Obce utratily 519 miliard korun“): samotná částka neřekne, jestli je to hodně, nebo málo. Číslo zasaď do srovnání („Obce hospodaří s pětinou toho, co utratí stát“) nebo ho nahraď zjištěním. Titulek ani podtitulek nesmí zbytečně zpochybňovat instituci, o které článek vysvětluje (u radnic ne „starostu si přímo nevolíme“). Štítek nad titulkem neopakuje titulek: u rozcestníku „Komunální volby 2026“ je ve štítku „Volby do obecních zastupitelstev“.

### 2.1 Cover musí říkat to, co článek (ponaučení z Data pro budoucí premiérku, 28. 10. 2026)

Cover je tvrzení o článku, a proto platí stejná pravidla jako pro text: každé číslo a každá věta na něm musí sedět s hotovým (revidovaným) článkem.

- **Cover se dělá až z posledního znění článku.** Titulek, podtitulek, čísla v grafu i popisky se kontrolují proti textu článku a proti skriptu v jeho `_data_pipeline/`. Kdo mění titulek nebo číslo v článku, přegeneruje i cover, než jde cokoli ven.
- **Kontrola před ukázkou:** (1) titulek coveru je tvrzení, které článek dokládá; (2) každé číslo na coveru najdu v článku nebo v jeho `_data_pipeline/` s odkazem na zdroj; (3) rok, jednotka a skupina (např. „lidé ve věku 15–64 let“, „děti do tří let“) jsou stejné jako v článku; (4) motiv ukazuje data z článku, ne jiná.
- **Odstrašující příklad (říjen 2026):** covery kapitoly Demografie vznikly dřív než revize textů. Po revizi nesedělo osm z deseti: jesle „5 % × 35 %“ (správně 7,9 % × 40,6 %), Švédsko „1,50 → 1,97, dnes 1,45“ (správně 1,54 → 1,98, 1,42), „v roce 2040 jen 1,8“ (správně 2,5; 1,8 je až rok 2060), Togo „16 mil.“ (správně 14,0 mil. v roce 2050).
- **Hlavička coveru speciálu** má pevně dva řádky vlevo i vpravo, oba bloky svisle vycentrované na společné ose: vlevo logo speciálu a název („Data pro budoucí / premiérku“), vpravo štítek „ANALÝZA“ a na novém řádku „01 DEMOGRAFIE“ (číslo a název části, bez slova „kapitola“ a bez odrážky, která štítek zalamuje).

## 3. Rozcestí: máme fotku?

| Situace | Cesta | Kapitola |
|---|---|---|
| Článek stojí na datech, fotka není nebo by nic nepřidala | datový motiv z čísel článku | 4 |
| Článek stojí na člověku, místě nebo události a máme fotku s právy | fotografický cover | 5 |
| Téma má dobrou vlastní fotku Kateřiny (ilustrační složka, série z mobilu) | vlastní fotka jako podkres pod datový motiv nebo titulek | 5.1 |
| Mediální kauza, spor o to, co kdo napsal | koláž výstřižků | 4.4 |
| Citlivé téma (zdraví, násilí, děti) | vždy abstraktní motiv, i když fotka existuje | 6 |

## 4. Bez fotky: motiv z dat

Motiv se kreslí ze **skutečných čísel článku**, ideálně ze stejného výstupu `_data_pipeline/`, ze kterého vychází text. Každé číslo na coveru musí být v článku.

**Styl není striktně předepsaný.** Vzory níže jsou osvědčené cesty, ne povinný katalog. I obyčejný graf, třeba spojnicový, může být velmi funkční cover, když má dobrý podkres (fotku, mapu, záři v barvě palety) a dobrou kompozici: velký přes plochu, s jasně zvýrazněnou změnou a s titulkem, který ji pojmenuje. Špatně je jen holý graf nebo samotné číslo na prázdné ploše, infografika z pár pruhů bez nápadu a cokoli, co by v řadě karet vedle ostatních coverů působilo jako pracovní výstup.

### 4.1 Tečková mapa ČR: když jde o místo

Volby, obce, kraje. Tečková mapa republiky přes celý cover, body obcí nebo okrsků zvětšené či obarvené podle hodnoty z článku. Jedno zvýrazněné místo dostane jméno přímo u tečky. Vzory: `analyza-2026-10-23-referenda-vetrne-elektrarny` (větrník v každé obci s referendem), `volby-cr-2026-10-24-marianske-lazne-kupovani-hlasu`, `volby-cr-2026-10-21-kolik-stoji-volby` (tečková mapa obcí). Rozvržení OG (mapa přes střed, texty kolem) a legendy: COVER-EDITOR.md → *Kompozice podle formátu*.

### 4.2 Tečková jednotka a „slunečnice“: když jde o počet a změnu

Vzor: `analyza-2026-10-25-poruchy-prijmu-potravy` (Kateřina: „sdělení je v tom nádherně vidět“).

- **Jedna tečka = pevný počet lidí** (tady 10 dívek). Legenda to říká přímo na coveru („1 tečka = 10 dívek“).
- **Tečky leží na Vogelově spirále** (zlatý úhel, poloměr `c·√i`), jako semínka ve slunečnici. Disk roste od středu, takže **plocha je přesně úměrná počtu**: trojnásobek je vidět bez čtení čísel.
- **Před a po v jednom tvaru:** vnitřek disku = výchozí rok v tlumeném odstínu (brandOrange.8), přírůstek = zářivá barva (brandOrange.6). Oko hned vidí, kolik přibylo.
- **Tvar s náznakem:** disk připomíná květinu. Motiv smí jemně evokovat téma (růst, dívky, živé), ale zůstává abstraktní a datový. Obraz má být poctivý graf a zároveň hezký tvar, ne doslovná ilustrace.
- **OG (1200×630):** jeden disk (stejný jako ve čtverci, vnitřek = výchozí rok) blízko středu, mírně zmenšený; texty a legenda ve sloupci vlevo ve středním čtverci. Dva disky v krajích (do 28. 10.) rozdělily srovnání a ve WhatsApp ořezu zmizely.
- Kód: `_cover_pipeline/motiv.cjs` u článku (konstanty z dat, `FORMATY` s polohou disku pro každý formát). Přepoužitelné na každé „X lidí → Y lidí“: počty pacientů, kandidátů, obcí, žádostí.

**Animace slunečnice** (Kateřina 25. 10. 2026: „úplně luxusní v těch třech odstínech“): disk roste rok po roku, **tři odstíny**: výchozí rok tlumeně (brandOrange.8), přírůstek zářivě (brandOrange.6) a tečky přibylé v právě ukazovaném roce světle (brandOrange.3), dokud nezačne další rok.

**Ponaučení z animace (25. 10. 2026), platí i pro statické covery:**
- **Jedno sdělení, žádné zbytečně přesné detaily.** Cover ani animace nejsou místo pro přesná čísla (1 199 → 3 858, počty za jednotlivé roky, popisek zlomového roku). Stačí titulek s hlavním sdělením a krátký dovětek („je dnes třikrát víc“ + „než v roce 2010“). Přesná čísla patří do článku a carouselu.
- **„Dnes“, ne rok dat.** Nejčerstvější data komunikujeme jako „dnes“: titulek „je dnes třikrát víc“, počítadlo animace na konci ukáže „dnes“ místo letopočtu. Nekomunikovat čísla z jiného roku, než je výchozí a dnešní.
- **Počítadlo jen s rokem**, bez počtu lidí, ať čtenář neřeší, proč se mluví zrovna o tom roce.
- **Křivky tečou plynule, nezastavují se na každém roce** (Kateřina 29. 10. 2026 u animace křivek obyvatel k explaineru o genocidě: „ať není trhaný, nech to téct plynule“). Čára se dokresluje spojitě celou dobu kresby, jemně zpomalí jen rozjezd a dojezd; kroky „rok – pauza – rok“ působí trhaně. GIF pak s 25 snímky za sekundu, ne s 15. Vzor: `explainer-2026-10-30-pocet-obyvatel-genocidu-nemeri/_cover_pipeline/animace.config.cjs`.
- **Legenda pod motivem**, ne v bloku textu: titulek nahoře, motiv o kus výš, pod ním legenda na střed motivu.
- **Jednotka („1 tečka = 10 dívek“) může stát svisle** u pravého okraje, otočená o −90°, nenápadně ztlumená. Je to informace „z boku“, nesoutěží s titulkem.
- **Animace začíná i končí stavem „dnes“.** První snímek je náhled videa a GIFu (a jediné, co ukáže poštovní program bez animací), proto na něm musí být hlavní sdělení: plný dnešní stav. Pak se motiv stáhne na výchozí rok, doroste zpátky do dneška a smyčka navazuje bez skoku.
- **Logo v animacích a kartách pro sítě nahoře** na řádku štítku (`logo: 'nahore'` v konfiguraci coveru): dole ho překrývá ovládání Instagramu, Reels a stories. Štítek se mu automaticky uhne, případně zmenší nebo zalomí.
- **Letopočet a „dnes“ lícují vlevo s titulkem** (stejná svislice jako „Dívek…“, „příjmu…“, „je…“). Zkoušeli jsme ho zarovnat těsně k okraji slunečnice; Kateřina chce jednu levou linku textu. Mezi letopočtem a motivem musí zůstat volné místo i u plného disku.
- **Logo nahoře zůstává** i v animacích a carouselu (Kateřina 25. 10.: „je to pěkné, necháme nahoře“). **Jen ve výstupech pro sítě** (`social/`): homepage cover pro web má logo vždy dole a pravý horní roh (x ≥ 950, y ≤ 280) prázdný, protože tam karty webu kreslí karmínový štítek rubriky. Při přenosu stylu animace na statické covery logo nahoru nedávat.

Varianty téže myšlenky: mřížka teček, tečky seskupené podle kategorií, víc disků vedle sebe pro srovnání skupin (vždy ve stejném měřítku).

**Sada tečkových motivů (`tools/cover-tecky.cjs`, od 26. 10. 2026).** Slunečnice je skvělá, ale nesmí se okoukat (Kateřina). Stejný princip (1 tečka = pevný počet, plná tečka = zpráva, prázdný kroužek = chybějící část) nesou i další tvary; v jedné dávce coverů je střídej:

| Motiv | Kdy | Vzor |
|---|---|---|
| slunečnice | počet a jeho změna „X → Y“ | `analyza-2026-10-25-poruchy-prijmu-potravy` |
| plástev (plný tečkový kruh / šestiúhelník) | počet, podíl rozptýlený v celku („každý druhý“ = rovnoměrně zvýrazněná každá druhá tečka) | `volby-cr-2026-09-01-komunalni-a-senatni-volby-2026-pruvodce` |
| tečkové sloupce | vývoj v čase (sloupec = rok), aktuální rok barevně | `volby-cr-2026-08-27-nejmene-kandidatu-do-obci-i-do-senatu` |
| mřížka (waffle) | procenta, srovnání skupin | – |
| hlasovací lístek | hlasy, křížky – **u voleb skutečné křížky, ne tečky** | `volby-cr-2026-09-02-jak-volit-do-zastupitelstva-obce` |
| prstenec („kormidlo“) | tečkový donut jako logo, tečky v mezerách sousední kružnice; schovaný pro témata, kde dává smysl kruh s výsečí – k účasti se nehodil | – |
| piktogramy | místo teček ikony: žena/muž (gender tvarem i barvou), osoba, kapka, srdce, větrník, domek; skládají se do všech tvarů | `volby-cr-2026-10-02-zeny-na-radnicich` |

Piktogramy potřebují víc místa než tečky: hrubší jednotka (1 postava = 5 %), nejvýš ~60 ikon na motiv. „Prázdný“ piktogram = plný tvar ztlumený na 40 %, obrysy drobných ikon splývají do řetízků. Rozesazení teček v kruhu má být těsné (každá tečka v mezeře mezi sousedy, jako dot-packing ve Flourishi), ne v rovných řadách s dírami.

### 4.3 Ikona série

Opakující se seriály (predikce, výsledky, kalkulačka) mají vlastní piktogram na stálém místě coveru. Vzory: `volby-cr-2026-10-10-senat-komunalni-2026-predikce-vysledky`, `volby-cr-2026-10-10-volebni-kalkulacka-73-mest-a-senat`.

### 4.4 Koláž výstřižků

U mediálních kauz: 6–8 výstřižků titulků (jen hlavička a titulek, bez fotek lidí a bez prvků rozhraní), natočených a překrývajících se, přes závoj v barvě z palety. Vzor: `kontext-2026-09-28-novinarske-remeslo-nestoji-jen-na-utrzcich-od-policie`. Na červeném podkladu je štítek žlutý, karmínová by zanikla. Když Kateřina chce koláž „natáhnout“, myslí zvětšit, ne posunout.

**Výstřižky v malém rozlišení → jen jejich text.** Když jsou výstřižky menší než asi 800 px (screenshoty z webu, náhledy videí), na coveru 1500 px se rozmazávají a rozbíjejí kompozici. Pak se z nich vezme jen text: tři až čtyři krátké citace titulků v původním znění, vysázené jednotně jako papírové proužky (IBM Plex Sans Bold, navy na papírové bílé, tenký karmínový okraj vlevo, pod citací drobně zdroj a datum), v jednom sloupci s mírným střídavým natočením ±1–2°. Pořadí podle časové osy případu. Proužky nesmějí zakrýt obličej podkresové fotky ani zónu štítku rubriky. Vzor: `analyza-2026-10-02-trest-smrti-jako-lidske-selhani` (Kateřina 25. 10.: socha Spravedlnosti jako podkres, výstřižky učesat, „případně jenom použít text z nich a dát tomu jednotnější kompozici“).

### 4.5 Obrázek jako motiv

Hotový ilustrační obrázek (mapa, schéma) jako velká plocha přes cover. Vzor: `volby-brazilie-2026-10-04-prvni-kolo-vyhrava-bolsonaro`.

## 5. S fotkou: fotka je hlavní

### 5.1 Vlastní fotky Kateřiny jako podkres

Kateřina má velký archiv vlastních autorských fotek, často ve velmi dobré kvalitě. Smějí se používat jako podkres coveru podle stejných pravidel jako jakákoli jiná fotka, takže **není potřeba hledat agenturní ilustrační snímky**, když vhodná vlastní fotka existuje. Kde hledat:

- `Desktop\Mahdalova & Skop\Ilustrační obrázky\`
- série z mobilu na ploše: `Desktop\Z mobilu\`, `Desktop\Z mobilu 2025\`, `Desktop\Z mobilu 26-09-2024\`

Pozor: v ilustrační složce leží i převzaté obrázky (portréty známých lidí, umělecká díla, screenshoty). Jako podkres se používají jen **Kateřininy vlastní fotky**. U nejistého původu se zeptej. Kredit: „Foto: Kateřina Mahdalová“. Fotku vyber, ukaž ji Kateřině spolu s návrhem coveru a originál nech ve složce, do článku jde jen hotová kompozice.

**Fotka musí ilustrovat, ne vyplňovat.** Podkres nikdy nevybírat náhodně ani jen proto, že je hezký nebo po ruce. Cover nese sdělení článku a fotka ho má podpořit:

- **Nejdřív se podívej, co na fotce opravdu je** (místo, lidé, předmět, situace), a napiš si jednou větou, jak to souvisí s větou coveru (kapitola 2). Když vazbu nejde napsat bez natahování, fotka se nehodí.
- **Ořez a zvětšení musí mít důvod:** ukázat to, co ilustruje téma (budovu, o které článek je, prázdnou třídu, ulici z reportáže). Nezvětšovat fotku na náhodný detail, texturu nebo rozmazanou plochu, ze které nikdo nepozná, co na ní je.
- **Motiv a fotka se doplňují:** datová vrstva (graf, tečky, mapa) leží tam, kde fotka nechává klidné místo, a nezakrývá to, kvůli čemu byla fotka vybraná.
- **Když vhodná fotka není, žádná se nepoužije.** Datový motiv na tmavém pozadí (kapitola 4) je vždy lepší než podkres, který nic neilustruje.
- Odstrašující příklad: první návrhy coverů pro Data pro budoucí premiérku (říjen 2026) vzaly fotky z archivu nahodile a přiblížily je na detaily, ze kterých nebylo poznat nic. Takový cover nenese sdělení článku.
- Návrh vždy ukaž Kateřině i s tím, proč je vybraná právě tahle fotka.

Vlastní fotka může být hlavním motivem (kapitola 5) i tlumeným podkresem pod datovým motivem (graf, tečky, mapa přes ztmavenou fotku). Pro podkres platí totéž co pro závoj: silnější tmavá vrstva z palety, aby motiv i text zůstaly čitelné.

### 5.2 Pravidla pro fotografický cover

- **Když je fotka hlavním motivem, nese cover sama.** Text je jen štítek, titulek a případně krátký citát v uvozovkách se jménem, bez čísel, legend a ikon. (Fotka jako tlumený podkres pod datovým motivem viz 5.1.)
- **Výběr:** originál v nejvyšším rozlišení (ideálně 2400 px a víc), jasný hlavní motiv, klidná plocha pro text. Vždy autor a právo k použití.
- **Čitelnost:** závoj a scrim v tmavé barvě palety (navy, případně brandDeepRed.9 a další tmavé odstíny), silnější pod textem. Text nikdy přes rušné místo (obličej, nápisy na fotce).
- **Barva:** závoj drží dominantní barvu série nebo karty. Do frontmatteru dej `coverBg` stejnou barvou, ať případné pruhy na kartě splynou.
- **Ořez:** každý formát se ořízne zvlášť a hlavní motiv (obličej, budova) musí zůstat ve všech pěti formátech. Kontrolovat na kontaktním archu.
- **Okraje fotky nikdy tvrdě:** podkres musí plynule mizet do pozadí (v `cover-generator.cjs` SVG vrstva s radiální maskou), žádný viditelný obdélník fotky ani pruh pozadí nad ní. Obličej nebo hlavní motiv drží mimo zónu štítku rubriky (homepage x ≥ 950, y ≤ 280).
- **Formát souborů:** fotografické covery ukládat jako JPEG (PNG z generátoru má u fotky 1–2 MB, JPEG kolem 200 kB); `tools/kontaktni-arch.cjs` bere PNG i JPEG.
- **Nástroj:** `tools/poster-editor.html` / `npm run covers` (viz COVER-EDITOR.md), nebo `cover-generator.cjs` s fotkou vloženou do SVG vrstvy motivu (vzor trest smrti). Vzor s citátem: `kontext-2026-10-05-vaclav-havel-odkaz-vyroci-90-let`.
- **Fotka je zdroj, ne cover:** publikuje se vždy hotová kompozice. Fotky uvnitř článku jsou bez titulků a log (komponenta `<Figure>`).

## 6. Citlivá témata

U zdraví, duševních nemocí, násilí, dětí a obětí:

- **Jen abstraktní motiv** (tečky, tvary, mapa). Žádná těla, siluety, obličeje dětí, jídlo, váhy, metry, zbraně ani krev.
- Nic, co by mohlo sloužit jako návod nebo spouštěč (u poruch příjmu potravy žádná čísla o váze a kaloriích).
- Barva zůstává klidná a důstojná: sytá barva z palety, žádný poplašný červený efekt.
- Genderové barvy platí i na coveru: ženy brandOrange.6 `#f76800`, muži brandTeal.7 `#06677d`, nikdy růžová × modrá.

## 7. Barvy

- Každá série má vlastní převládající barvu (predikce × výsledky × analýza), ať se covery v řadě neopakují.
- Záře a závoje v odstínech 8–9 téže škály jako motiv, podtitulek v odstínu 1–2 téže škály (u PPP brandOrange.1 `#ffe0c7`).
- Dvě srovnávané skupiny nikdy červená × zelená (barvoslepí).
- Hexy jen přesně z palety, žádné vlastní mezistupně.
- **Záře v pozadí střídat** (Kateřina 26. 10.: „hodně moc toho gradientu mezi oranžovou a modrou“). Dvojice tmavých odstínů 8–9, které spolu ladí: oranžová × vínová (`#663200` × `#431320`), zlatá × čokoládová (`#a47d03` × `#3b2414`), tyrkysová × tmavě fialová (`#044d5e` × `#522a7a`), tyrkysová × královská modř (`#044d5e` × `#272a59`), švestková × královská modř (`#351040` × `#272a59`), oranžová × švestková (`#663200` × `#351040`), mátová × královská modř (`#042319` × `#272a59`), vínová × navy (`#621d30` × `#2f325c`). Nikdy máta se světle fialovou (jedovaté) a oranžová se zelenou. Barva motivu ladí se září (u mátové záře mátové tečky, ne oranžové).
- **Volby v Česku – rozcestníky a speciál: trikolóra** jako karta speciálu (`public/images/specials/volby-2026.svg`): tři rozmazaná světla brand.6 `#de1743`, background.2 `#f8f6f0`, brandRoyalBlue.6 `#4a51ab` a kolečko loga v trikolóře. Na tomto podkladu je karmínová část štítku špatně čitelná → `barvy.kickCervena` světlejší brand.2 `#ff8099`. Vzor `volby-cr-2026-08-06-komunalni-volby-2026`; generátor umí třetí záři (`barvy.glowC`).

## 8. Balík výstupů ke každé publikaci

Platí pro všechno, co jde ven na web nebo na sociální sítě (článek, speciál, číslo dne, podcast). Nikdo to nemusí zvlášť zadávat: kdo připravuje publikaci, připraví i tento balík a ukáže ho Kateřině.

| Výstup | Kdy | Formát | Kam se ukládá |
|---|---|---|---|
| **Pět coverů** (homepage, OG, čtverec, Instagram, story) | vždy | podle COVER-EDITOR.md | `images/` článku |
| **Instagram carousel** | vždy, když článek má aspoň dvě samostatná zjištění (graf, mapa, číslo) | 1080×1350 PNG, 5–10 slidů | `social/carousel/` článku |
| **Animace** (mapa nebo graf, který se proměňuje, překlikávání stavů, růst „slunečnice“) | když článek ukazuje změnu v čase nebo srovnání míst a stavů | MP4 (hlavní) + GIF (odvozený), viz níže | `social/animace/` článku |
| **Reels / stories video** | u silných témat, poskládané z carouselu a animací | MP4 1080×1920 | `social/animace/` článku |

**Carousel se skládá z obsahu článku**, nic se nevymýšlí znovu:

1. Slide 1 = cover-instagram (hák: hlavní zjištění), nebo **otázka k tipování** („U kterého prezidenta mají ženy největší podíl?“), na kterou odpoví další slidy.
2. Slidy 2 až n−2 = po jednom zjištění na slide: graf nebo mapa z článku překreslené na výšku 4:5, velké popisky, titulek slidu je tvrzení (stejné jako titulek grafu v článku).
3. Předposlední slide = jak to počítáme a co data neříkají (jednou dvěma větami).
4. Poslední slide = **výzva k interakci** + „Celý článek na DataTimes.cz“ a odkaz v biu; u citlivých témat kontakt na pomoc (např. Linka Anabell).

### 8.1 Výzva k interakci: v každém carouselu (povinné)

Od 28. 10. 2026 má každý náš carousel výzvu, aby lidé odpověděli. Převzali jsme to od týmu Moravec.cz, se kterým jsme dělali carousel k vyznamenáním, a Kateřina chce tenhle způsob komunikace s publikem používat vždy. Carousel není jen shrnutí článku, je to rozhovor.

- **Tip na začátku:** úvodní slide položí otázku, na kterou si čtenář může tipnout, než se dozví odpověď („Který prezident rozdal nejvíc vyznamenání? Tipněte si.“). Odpověď přijde v dalších slidech.
- **Názor na konci:** předposlední slide (poslední slide obsahu) se ptá na postoj a zve do komentářů. Vzor: „Zatímco Václav Havel rozdával vyznamenání po desítkách, Václav Klaus počty držel na minimu. Jaký z těchto přístupů je vám bližší? Dejte nám vědět do komentářů a sledujte dál náš sváteční datový speciál.“
- **Pozvánka na další díl:** když vychází série výstupů (sváteční speciál, volby), výzva láká na pokračování („pro odpovědi dnes sledujte naše sítě“).
- **Otázka musí jít z dat zodpovědět** a nesmí podsouvat odpověď. Tip musí mít jednoznačné řešení: „nejvíce žen“ je podle počtu jiný prezident než podle podílu, proto ptát se přesně. Otázky na názor stojí na doložené věci (Klaus Havlovy počty sám kritizoval), ne na naší interpretaci.
- **Stejná výzva i v textu pod carouselem** (`carousel-caption.txt`): otázka + „napište nám do komentářů“.
- **Úplně poslední slide je vždy poděkování a výzva k podpoře** (Kateřina 29. 10. 2026, text změněn 31. 10. 2026): titulek na dva řádky bez teček „Moc si vážíme vaší podpory / Bez ní to nejde“, pod ním „DataTimes.cz může i nadále dělat poctivou nezávislou žurnalistiku díky lidem, jako jste vy.“; vše na střed, bez štítku rubriky (poděkování patří celé naší práci, ne jednomu článku), bez patičky, nahoře jen logo DataTimes.cz, celý blok posunutý níž, aby mezera pod logem a pod QR byla podobná; srdíčko v barvách loga (karmínová #de1743 → oranžová #f76800 → žlutá #ffcf02) v půli mezery mezi podtitulkem a QR kódem (vyvážená kompozice, ne nalepené na QR) a QR kód na podporu (Stripe odkaz ze `apps/web/components/common/SupportBanner.tsx`), bez popisku pod ním. Generátor ho přidá sám na konec každého carouselu, v konfiguraci se nepíše; vypnout jde jen výjimečně (`bezPodekovani: true`). QR je `tools/podpora-qr.svg`, vyrobený lokálně balíkem `segno` v barvách DataTimes. Když se změní odkaz v SupportBanneru, QR přegenerovat (`python -c "import segno; segno.make('<odkaz>', error='m').save('tools/podpora-qr.svg', kind='svg', dark='#101432', light='#f8f6f0', border=2, xmldecl=False, omitsize=True)"`) a ověřit, že se z hotového slidu načte (např. `zxing-cpp`).

### 8.2 Pravidla obsahu carouselu (ponaučení z vyznamenání, 28. 10. 2026)

- **Čísla přesně jako v článku a ve stejné jednotce:** „71 vyznamenání z 547 obdržely ženy“, ne „71 žen z 547 oceněných“, když jeden člověk mohl dostat víc vyznamenání. Na všech slidech série stejná formulace.
- **Stejné měřítko os** na všech slidech, které čtenář porovnává (sloupce prezidentů): stejné číslo = stejná výška.
- **Chronologické pořadí** (Havel → Klaus → Zeman → Pavel).
- **Přechodné roky popsat:** „2003 (leden)“ u odcházejícího prezidenta, aby součty seděly s článkem.
- **Žádná nehotová data:** ročník, který ještě neproběhl (ohlášený počet na večerní ceremonii), do grafu nepatří, nebo musí být výrazně odlišený.
- **Poznámka k metodě srozumitelně:** „Počítáme všechna vyznamenání roku, i ta udělená při státních návštěvách, ne jen 28. října.“
- **Titulky slidů jsou doložená tvrzení,** ne výklad („Nejvíc vyznamenání ročně od Havla“, ne „Návaznost na Havlovu linii“). „Historicky nejvyšší“ jen pro období, které máme spočítané („nejvíc za rok od roku 1995“).
- **Slova z analýzy:** „oblast / za jaké zásluhy“, ne „profese“; „vyznamenání“, ne „metály“ či „ocenění“, když jde o řády i medaile.
- **Druhy vyznamenání v barvách kovů** (Kateřina 31. 10. 2026): podle příloh zákona 157/1994 Sb. jsou řády ze zlaceného stříbra (Bílý lev tmavé zlato #bd9103, TGM zlato #ffcf02), medaile Za hrdinství ze stříbra (#bcbcb0), Za zásluhy z pozlaceného stříbra (světlé zlato #ffe680); vše odstíny palety.
- **Dekorace nesmí vypadat jako data:** barevné výseče přes medaile čtenář čte jako koláčový graf. Červená se zelenou navíc barvoslepí nerozliší.
- **Co-branding:** logo partnera (Moravec) nepřesouváme ani nezmenšujeme bez domluvy s partnerem.

Generátor: `tools/carousel-generator.cjs` + `_cover_pipeline/carousel.config.cjs` u článku:

```bash
PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <článek>/_cover_pipeline/carousel.config.cjs [čísla slidů]
```

Každý slide kreslí `cover-generator.cjs` (stejné pozadí, štítek, Plex, logo nahoře), obsah je SVG vrstva (graf překreslený na výšku, tečkový disk) nebo HTML blok (body, text, kontakt). Dole vlevo zdroj. **Čísla slidů („2 / 8“) do obrázků nedáváme** (Kateřina 31. 10. 2026): pořadí nesou jen názvy souborů 01.png, 02.png…, podle kterých se slidy nahrávají na sítě. Generátor sám hlídá, aby obsah nevjel do titulku ani patičky, a dává nezlomitelné mezery za jednopísmenná slova. Výstup `social/carousel/01.png …` a kontaktní arch `social/carousel-arch.png`; text pod carousel do `_cover_pipeline/carousel-caption.txt` (složka `social/` je mimo git, výstupy se vyrábějí znovu). Slide 1 je první snímek animace (stav „dnes“), pokud článek animaci má, jinak cover-instagram. Grafy: osa začíná nulou, popsat jen výchozí, zlomové a poslední hodnoty, blízké koncové popisky rozestoupit. Vzor: `analyza-2026-10-25-poruchy-prijmu-potravy`. Hotové SVG grafy pro slidy (čára, pruhy, dvojice, legenda) jsou v `tools/carousel-grafy.cjs`, vzor použití `analyza-2026-12-22-bile-vanoce`. Slide s vlastním `cover` bez `svg` si ponechá motiv coveru (např. tečkovou mapu ČR s otázkou k tipování); dřív zůstal prázdný (4. 11. 2026). **Animovaný graf jako slide uprostřed carouselu** (Kateřina 4. 11. 2026): hlavní cover a první slide zůstávají s motivem coveru, animovat se dá i graf z článku, např. Sankey „kdo s kým“: vlákna narostou zleva doprava a pak se postupně zvýrazní jednotlivé strany s počty partnerů. MP4 1080×1350 se nahraje na místo statického slidu (02.png zůstává jako záloha). Graf kreslí jeden sdílený modul pro slide i animaci (`_cover_pipeline/sankey.cjs` z dat skriptu článku). Vzor: `volby-cr-2026-11-04-ano-vladne-s-opozici`.

**Animovaný první slide carouselu** (Kateřina 31. 10. 2026): Instagram v jednom carouselu bere obrázky i videa, takže první položkou může být MP4 1080×1350 místo `01.png`. V `animace.config.cjs` přidat do `formaty` klíč `instagram` a přes `coverPro.instagram` mu dát titulek, tip a legendu prvního slidu (`require('./carousel.config.cjs').slidy[0].cover`, `logo: 'nahore'`), aby se statický a animovaný první slide nelišily. Spustit `node tools/animation-generator.cjs <animace.config.cjs> instagram` (GIF homepage se tím nepřepíše) → `social/animace/<nazev>-instagram.mp4`. Na Instagram nahrát MP4 jako první položku, pak `02.png …`. Vzor: `analyza-2026-10-28-statni-vyznamenani`.

**Animace na homepage webu:** animaci lze dát přímo do karty článku jako GIF ve formátu homepage 1500×1200 (formát `homepage` v `animace.config.cjs` s `coverPro.homepage.logo = 'vlevo'`, GIF šířka 1000 do `images/cover-homepage-animace.gif`, ve frontmatteru `homepageImage`). Karta ho vykreslí jako obyčejný obrázek. Platí pravidla homepage coveru: logo dole, pravý horní roh volný pro štítek rubriky, první snímek = hlavní sdělení. Čtvercový GIF ze sítí s logem nahoře na homepage nepatří. **Animace webu jsou v Git LFS** (od 25. 10. 2026): `*.gif`, `*.mp4` a `*-animace.webp` v `images/` článků se v gitu ukládají jen jako odkaz, soubor leží na LFS úložišti GitHubu; Cloudflare Pages je při buildu stáhne (ověřeno testem). Statické covery do LFS nedávat: každé nasazení stahuje LFS soubory znovu a počítá se to do měsíčního limitu stahování GitHubu. Animovaný WebP proto vždy pojmenovat `…-animace.webp`.

Všechna čísla jsou totožná s článkem (DISTRIBUCNI_FORMATY.md). Identita je stejná jako u coverů: tmavé pozadí, IBM Plex, paleta, logo, žádný barevný proužek nahoře. Text pod carouselem podle `tools/social-cards/prompts/instagram-caption.md`.

**MP4, nebo GIF?**

- **MP4 je hlavní formát.** Video H.264, 30 snímků za sekundu, bez zvuku (hudbu lze přidat až v aplikaci Instagramu). Instagram (Reels, stories, feed), Facebook, LinkedIn, X i Bluesky berou MP4. Instagram GIF nahrát neumí. Rozměry: 1080×1920 pro Reels a stories, 1080×1350 pro feed, 1200×675 nebo 1080×1080 pro X a Bluesky. Délka jedné animace 5–15 sekund, Reels poskládané z carouselu a animací 20–40 sekund.
- **GIF je odvozený formát** ze stejných snímků: pro newsletter a e-maily (poštovní programy video nepřehrají), messengery, Slack a prezentace. Šířka nejvýš 800 px, délka do 8 sekund, velikost do 5 MB. Naše ploché barvy z palety se do GIFu vejdou bez ztráty kvality.
- **Na webu v článku** je lepší krátké MP4 ve smyčce bez zvuku než GIF: je několikanásobně menší a ostřejší.
- Animace vzniká stejně jako cover: snímky se vykreslí z dat přes Playwright (stejné SVG a písma) a teprve pak se zakódují do MP4 a GIF. Kódování dělá ffmpeg z `tools/media/` (balíček `ffmpeg-static` 5.3.0, ffmpeg 6.1.1, H.264 i GIF paleta). Je záměrně mimo npm workspaces, aby ho Cloudflare při deployi neinstaloval a výpadek stahování nemohl shodit nasazení webu. V nové kopii repa (i v každém worktree) jednou spusť `npm install` ve složce `tools/media`; instalace sama ověří otisk SHA256 binárky proti GitHub releasu a při neshodě ji smaže. Cesta k programu v Node: `require('./tools/media/node_modules/ffmpeg-static')`. Společný generátor animací je `tools/animation-generator.cjs`:

```bash
PW_PATH=<repo>/node_modules/playwright node tools/animation-generator.cjs <článek>/_cover_pipeline/animace.config.cjs [formát…] [--nahledy <složka>]
```

Konfigurace článku (`_cover_pipeline/animace.config.cjs`) převezme štítek, barvy a logo z `cover.config.cjs` (texty smí zkrátit) a barvy a geometrii motivu z `motiv.cjs`; sama dodává jen funkci `snimek(t, formát)`, která vrátí SVG motivu v čase `t`. Pozadí, štítek, titulek a logo kreslí `cover-generator.cjs`, takže animace vypadá přesně jako cover. Výstup: `social/animace/<nazev>-{story,instagram,square}.mp4` a `<nazev>.gif` (ze čtverce, šířka 800). Složka `social/` se na web nekopíruje. Render trvá asi 3 minuty na formát; `--nahledy` uloží kontrolní snímky v časech `nahledy` z konfigurace. Čísla čte konfigurace přímo z `_data_pipeline/vystup.txt`, nikdy je nepřepisuje ručně. Vzor: slunečnice u `analyza-2026-10-25-poruchy-prijmu-potravy` (disk roste rok po roku, vlevo jen letopočet a na konci „dnes“, legenda pod diskem, jednotka svisle vpravo; viz 4.2).

## 9. Postup krok za krokem

1. Věta, kterou má cover ukázat (kapitola 2), a cesta podle rozcestí (kapitola 3).
2. Čísla z `_data_pipeline/` článku: zapsat je do `motiv.cjs` jako konstanty s odkazem na zdroj. Před kreslením zkontrolovat, že cover odpovídá poslednímu znění článku (kapitola 2.1).
3. `_cover_pipeline/motiv.cjs` vyrobí `motiv-<formát>.svg`, `cover.config.cjs` nastaví text, legendu, barvy a logo, `tools/cover-generator.cjs` vyrenderuje všech pět formátů.
4. Kontaktní arch: všech pět formátů, karty 5:4 se štítkem rubriky, mobilní seznam, náhled 120×96, OG a jeho čtvercový ořez, mřížka Instagramu, zóny stories.
5. Carousel a případné animace podle kapitoly 8.
6. **Ukázat Kateřině:** kontaktní arch, homepage, OG, carousel a animace poslat jako náhled, tedy soubory přímo do chatu, ne jen zmínku „hotovo“. Platí i pro výstupy od pomocného agenta. Na web a sítě až po jejím souhlasu nebo pokynu.

## 10. Profily osobností (řada Profily)

Řada Profily má vlastní, pevný vizuál. Nový profil se nekreslí „od nuly“, jen se do řady doplní podle těchto pravidel
(stav 12. 12. 2026, schválila Kateřina). Technické detaily a historie oprav: `tools/COVER-EDITOR.md` → *Ponaučení z oprav*.

### 10.1 Kresba
- Tužková kresba osobnosti, černobílá, transparentní PNG. Z původní kresby (`Profily/kresby/<jmeno>.png`) se dělá
  **rovný ořez v2** skriptem `Profily/kresby/rovny-orez-v2.py`: řez níž pod nejširším místem ramen (85 % cesty k
  dolnímu konci kresby), výsledek `Profily/kresby/rovny-orez-v2/<jmeno>.png` (mimo git). Busta je tak po ramena
  i pod ně; co přesahuje spodní okraj coveru, ořízne plátno rovně (Kateřina 12. 12. 2026: „bysta po ramena, klidně
  až pod ramena“). První rovný ořez (`rovny-orez/`, zip „45 skic“) byl těsně pod rameny a postavy „tonuly“.
- Do `motivy.js` → `HLAVY` zapsat výšku očí a brady (podíl šířky kresby od horního okraje; odečíst z mřížky po 5 %).
  Podle toho generátor srovná **velikost hlavy (oko–brada) a výšku brady** u všech profilů – nikdo není níž ani
  s větší hlavou než ostatní. Měřítko se doladí jen výjimečně (`meritko` v configu).
- Kresbu nikdy nezrcadlit. Opravená kresba dostane nové jméno (`-v2`), CDN je neměnné.
- Chybu v kresbě (odstávající pramen, díra v oblečení) neopravovat dokreslováním látky v Pythonu – vypadá to „prožrané
  od molů“. Buď kresbu nechat přegenerovat, nebo chybu odstranit bez nových pixelů (viz Michelle Obama v COVER-EDITOR).
- Kresba jen s hlavou bez ramen (Dolly Parton) se na řadu hodí jen nouzově – po ramena je potřeba nová kresba.

### 10.2 Sada F2.2 „Výrazný tah“ (13. 12. 2026 dopoledne; od odpoledne nahrazena F3.2 + f5, viz 10.2a)
- Sítotisk a kompozici navrhla Kateřina v exportu `Downloads/DataTimes-F22-export.html` (generátor v prohlížeči,
  45 osobností, plátno 1500 × 1200, vrstvy sítotisk / portrét / jméno; barvy z palety). Tečkové bloky, štětcový tah,
  kresba stojí na spodní hraně, text na straně, kam se dívá.
- Jméno z exportu (Roboto Slab) se **nepoužívá** – štítek, jméno a logo sází náš generátor v IBM Plex Serif.
- Portrét z exportu je zvětšený z buňky 608 px a je měkký; nahrazuje se **ostrou původní kresbou** dosazenou přesně
  na stejné místo (registrace na buňky spritu, skládání: vrstvy `Profily/f22/{sitotisk,portret,art}/<slug>.png`,
  strana v `Profily/f22/people.json`, mimo git). 11 kreseb existuje jen v 627 px (Sobotka, Gašparovič, Radičová,
  Paroubek, Moravčík, Harris, Kneissl, Ódor, Kováč, Schuster, Mečiar) – lepší kresby by bylo dobré dodat.
- Covery: `tools/profil-cover.cjs` → `kresbaF22()` (má přednost, když vrstvy existují; `f22: false` vrátí starší
  kompozici). Každý formát = celek 1500 × 1200 zmenšený a posunutý (`F22_CELEK`), text `F22_TEXT`, logo `F22_LOGO`;
  na homepage se sítotisk v pravém horním rohu (štítek rubriky) rozpustí, story má celek výš (brada nad lištou
  Instagramu) a spodek do ztracena. U kresby vlevo jde logo do pravého dolního rohu mimo sako.
- Text na coverech (Kateřina 13. 12. 2026): štítek **„PROFIL • ZEMĚ“** (jednotné číslo) a jméno a příjmení **na jednom
  řádku vždy vlevo nahoře**, logo **vždy vlevo dole** (jen ve story pod jménem – spodek zakrývá Instagram). Pod textem
  se sítotisk rozpustí. OG: celek zvětšený (`a` 0,75), kresba u pravého okraje – žádné prázdné místo.
- Web: hlavička profilu ukazuje stejný obrázek (`shared/profily/f22-v2/<slug>.webp`, `KRESBY_F22` v `kresby.ts`):
  štítek „Profil“ (odkaz na stránku všech profilů) a jméno na jednom řádku vlevo nahoře, pod nimi obrázek zvětšený
  o 20 % od strany kresby, logo vlevo dole, titulek vedle tak, aby se na něj kresba dívala (kresba vlevo → titulek vpravo, kresba vpravo → titulek vlevo; na mobilu pod obrázkem).
- Nová osobnost: dodat ji do exportu F2.2, vyexportovat vrstvy, dosadit ostrou kresbu, doplnit `KRESBY_F22`.

### 10.2a Sada F3.2 + portréty f5 (platí od 13. 12. 2026 odpoledne, schválila Kateřina)
Aktuální stav řady a **postup pro každý další portrét**. Sítotisk a portrét jsou dvě oddělené vrstvy a mění se zvlášť.

**Sítotisk (pop-art mřížky a tahy) = vrstva z exportu F3.2, nikdy se neupravuje ručně.**
- Zdroj: `Downloads/DataTimes-F32.html` (generátor Kateřiny, funkce `bg()`, barvy `inks`/`shades`). Tahy kreslí
  barvou s průhledností 27 % (pastelové cik-cak linie), dominantní barva je na silnější mřížce.
- Vždy vzít **nejnovější export** ve Stažených (podle času), ne starší F2.2 – Kateřina: „měnily se jenom portréty,
  neměnily se ty pop-art mřížky“. Když si nejsem jistá, která verze je poslední, zeptat se dřív, než cokoli skládám.
- Vrstva se vykreslí kódem exportu beze změny: `Profily/f22/skripty/render32.cjs` → `Profily/f22/sitotisk/<slug>-f32.png`
  (1500 × 1200). Barvy, tvary ani polohu mřížek neměnit; jiné barvy jen na výslovné přání, a to v kódu exportu
  (`inks`/`shades`), nikdy přebarvením pixelů.

**Portrét = nová kresba od Kateřiny (`Downloads/<slug>-f5.png`, 1500 × 1200, průhledné pozadí, temeno ≈ y 315).**
- Kresbu nikdy nepřekreslovat, nedokreslovat, nezrcadlit ani neořezávat. Ramena a tahy končí tam, kde je nakreslil
  zdroj – žádný podklad z buňky exportu, žádné šikmé ani svislé useknutí (Trump: „Neber mu ramena“).
- **Velikost podle obličeje, ne podle šířky hlavy s vlasy** (Kateřina 17. 12. 2026; vlasy zkreslily Dolly a Jacksona):
  temeno ke jménu (homepage y ≈ 285), obličej velký jako u sousedů a **ořez dole končí u uzlu kravaty** (smí se do něj
  lehce zaříznout). Přibližuje se na úkor spodku a ramen, nikdy hlavy. Sousedé ve výpisu mají mít uzel kravaty
  (u žen bradu) zhruba ve stejné výšce. Hodnoty `RUCNE` a `TEMENO` v `Profily/f22/skripty/f5.py`; výchozí je 420 / šířka hlavy.
- Vždy z původního `<slug>-f5.png`, v jednom kroku, nikdy z dřívějšího výstupu nebo coveru.
- Podklad, který končí hned pod límcem (Jackson, Zeman), nejde oddálit bez posunutí temene pod jméno → požádat
  Kateřinu o kresbu s rameny a kravatou.
- **Hlavičky v kroužcích landing page `/specialy/profily`** (Kateřina 22.–23. 12. 2026: „aby u každého byl vidět krk, nos zhruba uprostřed“): výřez z portrétu f5 skriptem `Profily/f22/skripty/hlavy-v3.py` – střed = nos (`hlava_x`, temeno + 385 px), polovina čtverce 470 px, takže je vidět celá hlava i krk. Hlavy otočené do strany (Ada Lovelace, Chanel, Woolf, Franklin, Mečiar…) posunout ručně v `stena-v3/rucne.json`. Kontrola: arch kroužků s křížkem uprostřed, nos musí ležet na křížku. Natěsno oříznuté v1 (polovina 330) uřezávaly temena i brady. Nová várka = CDN `shared/profily/stena-v<N>/hlavy/` pod novou verzí a `HLAVY` v `ProfilyStena.tsx`.
- Nová kresba od Kateřiny = vyměnit jen portrét, sítotisk nechat; napasovat na polohu hlavy předchozí kresby.

**Strana textu a zrcadlo.**
- Titulek je tam, kam se osobnost dívá. **Směr pohledu zkontrolovat u všech kreseb najednou** (arch výřezů obličejů
  proti `KRESBY_F22`), ne jen u té, na kterou se přišlo; přehazovat jen jednoznačné případy, u pohledu zpříma se zeptat.
- Když kompozice F2.2 dává kresbu vpravo, ale osobnost kouká doprava (Dolly Parton, Michelle Obama, Andrej Babiš),
  zrcadlí se **jen poloha**: kresba vlevo, štítek, jméno, titulek i logo vpravo a zarovnané doprava (`KRESBY_F22_ZRCADLO`,
  v configu coveru `zrcadlo: true`, `f22Vrstvy.sirka: 1620`, `f22Celek`). Kresba se nepřetáčí.
- Zrcadlové covery mají stejné měřítko i výšku jména jako ostatní: `f22Hlava: { x: 640, temeno: 285 }` (střed hlavy a temeno
  na homepage 1500 × 1200, čtverec se odvodí). Nikdy je nezmenšovat kvůli rohu pro štítek rubriky. Stejným klíčem se
  centruje kdokoli, komu by se rameno mačkalo na okraj (`x: 750`).
- Rozhoduje pohled, a když jde zpříma, natočení hlavy a těla (Nečas, Rusnok → jméno vpravo).
- **Nic se neusekává:** sítotisk i portrét jsou na společném plátně 2100 × 1200 (původní rám 1500 začíná na x = 300), aby tahy,
  mřížky i ramena končily vlastními konci. V hlavičce článku posouvá obrázek `KRESBY_F22_POSUN` (% rámu), aby se tah
  nezařízl o okraj.

**Výstupy a nasazení.**
- Web: `shared/profily/f22-v2/<slug>-f32-2100-logo-v2.webp` (1680 × 960) u všech, vyrábí `f22/skripty/logo-hlavicky.py`.
  **Logo je vpálené v obrázku** i s papírem `#f8f6f0` (Kateřina 17. 12. 2026: při kopírování obrázku musí jít logo s ním), vlevo dole
  v rámu, nikdy jako HTML vrstva a nikdy na oválném podkladu. Vždy s pevným obrysem u každého písmene: na tmavém saku bílé písmo
  s inkoustovým obrysem (i když konec nápisu přechází na košili), kde nápis začíná na světlém, tmavé písmo se světlým obrysem
  (Petr Pavel, Meloni, Babiš, Barack Obama…). Seznam, který určila Kateřina, je v `logo-hlavicky.py` → `BILE`; u nového portrétu
  ukázat náhled. Změna `KRESBY_F22_POSUN` = znovu vyrobit obrázek s logem. Změněný portrét = nové jméno souboru a přípona
  do `KRESBY_F22_VERZE` v `kresby.ts`. Nakloněnou kresbu (jedno rameno vysoko a rovně) narovnat v `f5.py` → `NATOCENI` (Gašparovič 5°).
  Covery: `tools/profil-cover.cjs` bere `sitotisk/<slug>-f32-2100.png`,
  `portret/<slug>-f5-2100.png` a `people-f5.json` automaticky, když existují.
- **Před nasazením vždy náhledy Kateřině** (arch všech profilů, pak covery po formátech) a nasadit až po „publikuj“.
  Covery na CDN pod novou verzí (`-vN+1`), URL do frontmatteru, build, push do `main`.
  **Push není nasazení:** build na Cloudflare může spadnout, i když lokálně prošel (6f94f83f, web zůstal 4 dny starý).
  „Hotovo“ hlásit až po kontrole `gh api repos/<repo>/commits/<sha>/check-runs` a verzí coverů na živém webu.
  Build na Cloudflare občas spadne náhodně (13. a 17. 12. 2026, lokálně prošel; přesný důvod je jen v logu na Cloudflare):
  spustit znovu tlačítkem Retry deployment v Cloudflare, nebo dalším commitem.
- Soubory na Desktopu (`Profily/f22/…`) se nepřepisují – nová verze = nové jméno.

**Další portrét krok za krokem:** (1) Kateřina dodá `<slug>-f5.png` a osobnost doplní do exportu F3.2;
(2) `render32.cjs` a `render32-2100.cjs` → vrstva sítotisku; (3) `f5.py <sítotisk> <art> <slug>` → portrét na plátně 2100,
přiblížení podle obličeje a uzlu kravaty; (4) kontrola pohledu a strany textu (`KRESBY_F22`, případně zrcadlo); (5) arch náhledu Kateřině; (6) po
schválení WebP na CDN, covery generátorem, nové verze do frontmatteru; (7) build, push na pokyn, úklid.

### 10.2c Stránka všech profilů `/specialy/profily` (nový návrh, Kateřina 20. 12. 2026)
- **Úvod:** celoplošná žlutá, velké „Profily“, jedna seriózní věta, krátká rukopisná poznámka se šipkou (Caveat) a slunečnice
  z portrétů. Poznámka říká něco o lidech, **nikdy nevysvětluje grafiku** („uprostřed nejnovější, na kraji nejstarší“ = zamítnuto).
- **Stěna portrétů:** jemné linky, krémový papír `#f8f6f0` a **sítotisk v původních barvách jako na coverech**. Dlaždice ani
  sítotisk se nepřebarvují (celoplošné barvy zamítnuty). Na mobilu se strany střídají podle pohledu portrétu (cikcak).
- Řazení vždy od nejnovějšího. `radky()` skládá plné řady; širokou dlaždici dostane jen ten, kdo má poznámku v `poznamky.ts`
  (údaj musí stát v článku; u obětí, obvinění a vyšetřování žádná poznámka).
- Obrázky vyrábí `Profily/f22/skripty/dlazdice.py <kresby.ts> <výstup>` → `shared/profily/stena-v1/{dlazdice,hlavy}/<slug>.webp`.
  Změněný portrét = nová verze složky. Náhled bez nahrání: `NEXT_PUBLIC_PROFILY_STENA_BASE` v `.env.local`.
- Nová osobnost: řádek v `profily.ts` a `kresby.ts`, článek, dlaždice a hlava, případně poznámka.
- Jméno delší než 20 znaků (Andrew Mountbatten-Windsor) se v hlavičce článku smí zalomit, jinak se uřízne o okraj.
- **Kartotéka „Všechny profily“** (Kateřina 25. 12. 2026, `ProfilyProchazet.tsx`): pod úvodem stránky i ve spodní části
  hlavičky každého profilu. Jen nadpis a linie: žádné počítadlo, karta s portrétem ani filtry podle zemí. Na stránce
  profilů je linie propojená s obláčkem (najetí na linii přiblíží hlavu ×2,6 se štítkem, najetí na hlavu rozsvítí linii);
  v článku se jméno ukáže v bublině nad linií. Linie jsou abecedně podle příjmení (panovníci podle jména, `KLIC`
  v `prochazeni.ts`). Štítek roste z tečky spolu s hlavou a je **vždy pod ní**; hlavy u spodního okraje obláčku se při
  přiblížení posunou nahoru (`--posun`), štítek se nikdy nepřeklápí nad hlavu. Tempo: přiblížení 0,7 s se zdržením 0,08 s.
- **Popisek osobnosti** = pole `popisek` v `profily.ts`: národnost + nejvyšší funkce („český premiér“, „britská královna“),
  u kontroverzních přesně, co je definuje („americký finančník odsouzený za sexuální delikty“, „bývalý britský princ“).
- **Strana textu na stěně i v hlavičce článku:** když se portrét dívá od textu, patří slug do `OBRACENE` v `kresby.ts` a jeho posun
  do `OBRACENE_POSUN` (vnější okraj kresby těsně k okraji hlavičky, titulek nesmí ležet v tečkách). Výpis i hlavička berou stranu
  z téhož `f22Kresba().strana`; coveru a kresby se to nedotýká. Kresby nikdy nezrcadlit. *Poučení 26. 12. 2026: strana se opravila
  jen na výpisu a 22 hlaviček zůstalo obráceně. Směr kontrolovat vždy na obou místech.*
- **Prolínání dlaždic na mobilu** jen v horním pásu se sítotiskem, nikdy přes tělo portrétu (vypadalo nepřirozeně).
- **Rukopisná šipka** musí na každé šířce mířit na hlavy: na úzkém displeji (≤640 px) je obláček pod textem, šipka se stáčí dolů.

### 10.2b Starší motivy (do 12. 12. 2026, záložní kompozice bez F2.2)
- Vzor: portrét Stewarta Leeho na titulce thenerve.news, dále risograf (přesazené kruhy) a Lichtensteinův rastr
  (přechod velikosti teček). Naše covery Svobodná média (retro televize) jsou jen vedlejší inspirace.
- Papír `#f8f6f0`, písmo navy `#101432`. Barvy teček **jen z palety**: inkoustová navy `#101432`, žlutá `#ffcf02`
  a jasný odstín barvy osobnosti (barva podle strany, viz 10.4; jasný stupeň téže škály, tabulka `SVIT`).
- Tvary nesmí být klon jednoho tvaru (Kateřina 12. 12. 2026). Každý profil dostane podle jména jeden z pěti motivů:
  **nerve** (sloupec barvy u týlu, inkoust u ramene a vedle hlavy, žlutá na saku), **kruh** (pop-art kotouč za hlavou),
  **mesic** (půlměsíc kolem týla), **pas** (diagonální pás s přechodem velikosti teček), **dvojice** (dva přesazené
  kruhy jako risograf). Motiv jde vynutit `motiv: '…'` v configu (a `sitotisk.motiv` v `kresby.ts`).
- Tvary jsou kulaté a **do ztracena**: tečky se k okraji zmenšují až na nulu, kolem textu a loga plynule mizí.
  Nikdy hranaté, useknuté ani „orlí péro“ rostoucí z temene. Motivy „za“ leží pod kresbou (vykouknou kolem siluety),
  „před“ smí přes vlasy a sako; obličej zůstává v čistém oválu. Každá barva má jinou mřížku.
- Jediný zdroj výpočtu: `apps/web/components/specialy/profily/motivy.js` (CommonJS) – používá ho generátor coverů
  (`tools/profil-cover.cjs`) i hlavička na webu (`sitotisk.ts` → `ProfilHero`), takže cover a web mají stejný motiv.

### 10.3 Cover: málo textu
- Na coveru jen **štítek** (PROFILY • země), **jméno** (`coverTitulek`) a **logo DataTimes.cz vlevo dole** (na výšce
  konce límce košile, ve čtverci 30 px nad spodkem; Instagram nad ořezem mřížky). Výjimka: ve story je logo pod
  jménem nahoře, protože spodních 340 px zakrývá rozhraní Instagramu a logo by leželo přes obličej.
  Žádný podtitulek ani „message“ – všechno podstatné nese titulek článku.
- Text tam, kam se kresba dívá (rozhoduje natočení hlavy). Postava stojí spodkem na dolním okraji, víc ke středu,
  aby měly tečky místo z obou stran. Brada je u všech ve stejné výšce (ve story nad lištou Instagramu).
- Všech pět formátů (homepage, OG, čtverec, Instagram 4:5, story) vyrábí generátor; před nasazením vždy plachta všech
  profilů po formátech jako náhled pro Kateřinu.

### 10.4 Barva osobnosti
- Řídí se stranou: ODS, SDKÚ-DS, HZDS, DÚ, Demokraté a FPÖ modré, ČSSD oranžová, Smer malinová atd.; bez strany volná
  barva z palety. Stranu a barvu ověřit u zdroje. Klíč barvy je v `BARVY` (`profil-cover.cjs`) a `BARVY_PROFILU`
  (`kresby.ts`).

### 10.5 Titulek: příběh, ne výpočet
- Titulek (`title` = `coverPodtitulek`) říká, jak dotyčný vládl nebo co se s ním stalo – dvě krátké věty, oblouk.
  Žádné volební skóre na desetinná místa („vyhrál o 0,5 bodu, propadl o 11“ je pro čtenáře bezcenné).
- Vzor: „Podle průzkumů by s přehledem porazila Trumpa. Do Bílého domu se ale vracet nechce“; „Vyhodil Babiše z vlády.
  Babiš pak volby vyhrál a ČSSD skončila šestá“.
- Každé tvrzení titulku musí stát v textu článku se zdrojem; když tam není, nejdřív doplnit článek.

### 10.6 Postup pro nový profil
1. Zeptat se na slug a rubriku (viz CLAUDE.md), napsat článek podle redakčního manuálu, titulek podle 10.5.
2. Kresbu oříznout `rovny-orez-v2.py <podíl> <jméno>` (10.1), do `motivy.js` → `HLAVY` zapsat oči a bradu,
   WebP 900 px nahrát na CDN `shared/profily/kresby-rovne-v2/<jméno>.webp`.
3. Do `kresby.ts` doplnit profil (`KRESBY`: kresba, barva, strana textu) a poměr stran do `KRESBY_ROVNE`.
4. `_cover_pipeline/cover.config.cjs` podle vzoru jiného profilu (`kresba()`, `strana`, `barva`, `zeme`).
5. Náhled: `node tools/cover-generator.cjs --vystup <složka> <config>`, plachta, schválení, pak ostrý render, covery
   na CDN pod novou verzí a URL do frontmatteru.
