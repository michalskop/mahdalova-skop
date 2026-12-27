# Redakční manuál DataTimes — kanonická verze

Jediný zdroj pravdy pro to, jak píšeme, ověřujeme a navrhujeme ve všem, co dělá dvojice Mahdalová & Škop. **Etika a srozumitelný styl platí závazně pro všechny naše analýzy bez ohledu na formát** — text, data, grafiku, audio i video — a napříč oběma značkami (mahdalova-skop.cz i datajournalism.studio) a všemi speciály. Žánry určují stavbu. Vzhled a lokální nuance doplňují projektové kapitoly.

*Umístění: `docs/redakcni-styl/REDAKCNI_MANUAL.md`. Tohle je kanonická
strojově i lidsky čitelná verze; čtenářský booklet (.docx) se z ní odvozuje.*

Tenhle soubor nahrazuje roztříštěnost pravidel mezi dokumenty. Hlubší rozbory zůstávají jako podřízené reference (viz [Registr](#registr-zdrojů-a-projektových-kapitol)); žádný z nich nesmí tenhle manuál oslabit ani vytvořit druhou „ústavu".

---

## 0. Jak manuál používat

### Pořadí závaznosti
1. **Pravda, bezpečnost a ověřitelnost** — nikdy je nepřebije styl ani projektová potřeba.
2. **Univerzální etika a styl** — platí pro všechny značky a formáty (Část I–II).
3. **Datový modul** — u datových a analytických textů má přednost před vyprávěcími nástroji (Část III).
4. **Pravidla žánru** — určují stavbu konkrétního útvaru (Část V).
5. **Projektová kapitola** — vzhled, komponenty, zdroje, lokální nuance (registr).
6. **Jednorázové zadání** — smí zpřesnit účel a rozsah, nesmí zrušit vyšší pravidlo.

### Rozhodovací test
Když si dva návody odporují, zeptej se: je rozpor **věcný, žánrový, nebo jen technický**? Věcná integrita má vždy přednost. Žánrové pravidlo má přednost před stylistickou inspirací. Projektové pravidlo platí jen uvnitř projektu.

### Co manuál není
Není sbírka zákazů bez vysvětlení. Není příkaz psát vše jedním hlasem. Není technická dokumentace každé komponenty. Nenahrazuje zdrojový audit ani editorský úsudek.

---

# ČÁST I — ETIKA A SMLOUVA SE ČTENÁŘEM

Platí pro každý formát. Čtenář, posluchač i divák musí vždy poznat, **co víme, odkud to víme, co z toho plyne a kde jsou hranice důkazu.**

## Pět nepřekročitelných závazků
1. **Nevymýšlíme** osoby, scény, citace, detaily ani čísla. Ilustrační člověk nesmí předstírat reportáž.
2. **Oddělujeme fakt, výpočet, interpretaci a názor.** Každý z nich potřebuje jiný druh opory.
3. **Opravy děláme viditelně.** Tam, kde chyba změnila smysl, ji nezamlčujeme tichou úpravou.
4. **Limity dat přiznáváme u tvrzení,** ne až v metodické patičce, kterou čtenář nemusí otevřít.
5. **Nezesilujeme zjištění hodnotícími přívlastky.** Sílu nese důkaz a srovnání.

## Odpovědnosti
- **Autor** — argument a čitelnost.
- **Datový autor** — výpočet, definice a reprodukovatelnost.
- **Editor** — proporcionalita, kontext, žánr a férovost.
- **Publikující** — metadata, zdroje, přístupnost a finální kontrola.

## Transparentnost: financování a nezávislost
- Grantové a jiné externí financování projektu **přiznáváme** v patičce nebo o-projektu (např. Nadační fond nezávislé žurnalistiky u DPBP). Zdroj peněz nesmí určovat závěr.
- Když píšeme o subjektu, k němuž máme vztah (zadavatel, partner, osobní vazba), **konflikt zájmů uvedeme** přímo u textu.
- **Právo na vyjádření**: u investigace a u každého vážného obvinění dáme dotčené straně možnost reagovat a její stanovisko podáme férově, i když ho nesdílíme.

## AI a odpovědnost
- AI je nástroj, ne autor. **Každý fakt, číslo a citaci z AI výstupu ověří člověk** proti primárnímu zdroji — AI text bez ověření nepublikujeme.
- Pokud AI vytvořila podstatnou část obsahu (např. generovaný obraz, hlas, shrnutí), přiznáme to.
- Pokyn pro AI vždy odkazuje na platnou verzi těchto pravidel; pravidlo uložené jen v chatu neplatí.

## Opravy a errata
- **Věcná oprava** (změněné číslo, jméno, tvrzení): u textu viditelná poznámka s datem a tím, co se opravilo. U audia/videa oprava v popisu epizody / v připnutém komentáři a v navazujícím díle.
- **Tichá úprava** je přípustná jen u překlepu nebo formatování, které nemění smysl.
- Chybu neututláváme smazáním; opravujeme a přiznáváme.

---

# ČÁST II — SPOLEČNÝ STYL

## Vysvětlující žurnalistika jako výchozí
Nekopírujeme jednoho autora. Z různých linií bereme funkční nástroje a spojujeme je s vlastní odpovědností:
- **Fisher & Klein** — konkrétní záhada nebo napětí → důkazy → vysvětlení mechanismu → význam pro čtenáře.
- **Carole Cadwalladr** — tah textu a jasně pojmenované sázky: o co jde, koho se to týká, kdo má moc to změnit.
- **Petr Třešňák a Tomáš Němeček** — lidské ukotvení, pozorovaný detail, čistá civilní čeština. Detail musí být reportovaný nebo transparentně odvozený z dat. (Podrobná metoda: [NAVOD_STYL_TRESNAK.md](NAVOD_STYL_TRESNAK.md).)
- **Daniel Prokop** — systémová diagnóza bez moralizování: příčiny, distribuce dopadů, realistický směr řešení.
- **Lenka Bobíková (Právo / Novinky.cz)** — poutavé vyprávění pevně ukotvené v konkrétu. Text otevírá přímým tvrzením nebo úderným detailem, ne rozjezdovou atmosférou, a každou myšlenku drží u země jménem, datem, místem a číslem (Dorota Kučerčina před nymburským soudem roku 1586; provoz nalezince začal 30. července 1789). Případ nebo jednotlivý osud nese širší dějinný argument — mikro a makro se střídají. Rytmus staví na proměnlivé délce vět: krátká oznamovací věta nese informaci a tempo příběhu, ne mechanický důraz (drž se pravidla „Rytmus vychází z myšlenky" níže — ne staccato šablona). Zdroje a doklady vplétá přímo do vyprávění, důvěryhodnost tvoří přesností detailu. Přístupné, neakademické, i když je látka odborná. **Doplňuje, nenahrazuje** Třešňáka a Prokopa — je to další hlas, z něhož čerpáme, ne náhrada.

Jména jsou zdroj nástrojů, ne pokyn napodobovat hlas. Výsledný rukopis musí být rozpoznatelně náš: **přesný, civilní, analytický a férový.**

## Jazyk bez berliček
**Fakta první.** U datového textu padne klíčový fakt nebo číslo zpravidla v prvním odstavci. Nezačínáme obecnou historií tématu, dokud čtenář neví, proč má číst dál. Číslo vždy dostane měřítko (časové, geografické, populační, rozpočtové). Podíl uvádíme s absolutním počtem a jmenovatelem, jsou-li dostupné.

**Přirozená čeština.** Přímá syntax bez rozjezdových vět a školometských přechodů.

**Slovosled: podmět a přísudek napřed.** Česká věta nejčastěji začíná podmětem, za ním přísudek. Nezačínáme předmětem, i když to volný slovosled dovolí: místo *Většinu nedala predikce žádnému bloku* píšeme *Predikce nedala většinu žádnému bloku*, místo *Netanjahuovu bloku přisuzovala 58 mandátů* píšeme *Netanjahuův blok měl podle ní 58 mandátů*. Předmět na začátku věty zní kostrbatě a přeloženě. Výjimkou je jen skutečný důraz nebo návaznost na předchozí větu, a i tehdy nejvýš občas. (Ponaučení z článku o izraelských volbách, 29. 10. 2026.)

**Rytmus vychází z myšlenky, ne z efektní šablony.** Nevršíme kousavé holé věty a jednoslovná oznámení ve vzorci „očekávání → krátké údery → závěrečná pointa“ (*Žádný plán. Žádná analýza. Jen číslo.*). Takový rytmus působí mechanicky, zvlášť když se opakuje napříč texty. Související fakt, výhradu a důsledek raději spojíme do přirozeného souvětí nebo plynulého odstavce. Krátká věta má smysl jen tam, kde odpovídá skutečnému tempu vyprávění a nese samostatnou informaci, ne jako automatický prostředek důrazu.

**Zakázané konstrukce a fráze:**
- protichůdné vzorce „není to jen A, je to B" a „X není A, je to B" — napiš rovnou B; negaci nech jen pro vyvrácení skutečně rozšířeného omylu, nejvýš jednou za text;
- klišé a vata: *fascinující, zajímavé, pozoruhodné, anatomie čehokoli, rentgen čehokoli, pod povrchem, za oponou, mechanismus* jako náhrada konkrétní kauzální věty, *v neposlední řadě, v tomto kontextu, jak jsme viděli, stojí za zmínku, je třeba podotknout*;
- anglické kalky: *není to o tom, na denní bázi, adresovat problém, dělat rozdíl, game changer / měnit hru, ikonický* jako univerzální pochvala, *narativ* tam, kde stačí příběh nebo výklad, *poznámka pod čarou* jako metafora bezvýznamnosti;
- novotvary ze jmen stran: *republikánštější, republikánštěji, demokratičtější* (ve smyslu „víc pro demokraty“) a podobné stupňování stranických přívlastků. Napiš víc „republikánský“ (s uvozovkami), nebo raději konkrétně, komu výsledek přeje, a vždy vysvětli proč (které hlasy se sčítají dřív, které státy chybějí). *(4. 11. 2026, predikce amerických voleb.)*

**Metafora** je dovolená, pokud něco přesně objasní a není klišé. Musí projít testem: dává obraz smysl i tomu, kdo větu slyší poprvé a nahlas? U datového tvrzení nesmí nahrazovat definici ani zvyšovat emoci. Pokud potřebuje dvojtečku s výčtem, aby fungovala, škrtni ji a napiš výčet rovnou. Jedna čerstvá metafora je silnější než řada obrazných přívlastků.

## Stavba textu
**Základní oblouk:** otvírák → nut graf (co zkoumáme, proč je to důležité, proč teď) → evidence (nejsilnější důkaz, pak vysvětlení, limity, alternativy) → mechanismus (jak a proč vzniká, kdo rozhoduje a kdo nese důsledky) → význam → konec (odpověď, nástroj pro čtenáře, návrat k otvíráku nebo realistický směr řešení — ne mechanické shrnutí).

**Povolené otvíráky:** překvapivý přesně zasazený fakt · skutečná reportovaná scéna · veřejný aktér a dohledatelný výrok · výslovně označený statistický nebo modelový případ · redakční datové pátrání (co jsme chtěli zjistit a jak) · konkrétní otázka nebo rozpor, na který text skutečně odpoví.

**Rámeček „Jak to počítáme“** má všude stejnou podobu: na prvním řádku tučný mezititulek bez tečky, bez dvojtečky a bez otazníku (`**Jak to počítáme**`, případně s dovětkem, např. `**Jak to počítáme a co z toho neplyne**`), pod ním prázdný řádek a teprve pak popis postupu. Ne `**Jak to počítáme.** Text…`, ne `Jak to počítáme: text…` a ne nadpis `###` uvnitř rámečku. (Sjednoceno ve všech článcích 29. 10. 2026.) **Znění nadpisu je vždy „Jak to počítáme“** – přítomný čas, oznamovací věta, s „to“; ne „Jak jsme počítali“, „Jak jsme to počítali“ ani „Jak počítáme“. Je kratší a sedí i na průběžně přepočítávané predikce. V rámečku je jen jednou. (Plošně opraveno 7. 11. 2026 na přání Kateřiny, opakovaná připomínka.)

**Zakázaný zkrat:** nikdy nevytváříme smyšleného „pana Marka", rodinu ani dialog jen proto, aby data působila lidsky. Bez reportáže sáhneme po čísle, veřejném výroku, vlastním pátrání nebo transparentním modelovém případu.

## Čísla, jednotky a formát
- **Tisíce** oddělujeme pevnou mezerou: 77 636, 1 280 000.
- **Desetinná čárka**, ne tečka: 1,28.
- **Procenta** s mezerou: 53 %. Procentní body zkracujeme „p. b." a nezaměňujeme s procenty.
- **Jednotky** píšeme s mezerou (24 TWh, 70 m², 5,5 s) a konzistentně v celém textu.
- **Rozsahy** en-dash bez mezer: 2020–2025, 15–18 eur.
- **Interpunkce**: en-dash (–) místo em-dash (—); spojovník (-) jen ve složených výrazech a spojení typu Praha-Vinohrady.
- **Zaokrouhlení** volíme podle přesnosti dat a držíme ho v celém textu; nepředstíráme přesnost, kterou zdroj nemá.
- **Měna a velké částky**: přepočet nebo lidské měřítko, kde to pomáhá pochopení.

## Jazyk a lokalizace
Výchozí je čeština (mahdalova-skop.cz). **Projekt určuje jazyk a lokalizaci:** datajournalism.studio je anglická, používá IBM Plex Sans pro nadpisy a IBM Plex Serif pro text, en-US formát data a čísel a nepřechyluje. Formát data v češtině cs-CZ, v angličtině en-US; nemíchat v rámci jednoho výstupu.

## Lidé, jména a citace
- **První zmínka**: celé jméno a role (Terezie Štyglerová, vedoucí oddělení demografické statistiky ČSÚ), dál příjmení.
- **Cizí ženská příjmení nepřechylujeme**, a to ani v pádech: Ursula von der Leyen, Angela Merkel, Kamala Harris, „vláda Goldy Meir“, „porazil Susan Collins“. Původní tvar zachováme i u jmen končících na -a (Mary Peltola, Fatou Bensouda, Irina Busygina). Skloňuje se jen křestní jméno. Když nesklonné příjmení znejasní, kdo je podmět, větu přestavíme („proč Kneissl tíhne k Rusku“, ne „proč Rusko Kneissl přitahuje“). Výjimky: data převzatá z oficiálního seznamu (např. seznamy vyznamenaných Hradu v grafech) necháváme v tvaru, v jakém je instituce zveřejnila (Margaret Thatcherová), ve vlastním textu ale píšeme původní tvar. Češky a Slovenky s cizím příjmením píšeme v jejich úředním tvaru (Pavlína Springerová, Eliška Wagnerová). Ženy, které se samy píšou přechýleně, píšeme jejich vlastním tvarem (Helena Shanaáhová, Milada Blekastadová). *(7. 11. 2026: plošná oprava ve 20 článcích, grafy vyznamenání ponechány podle Hradu.)*
- **Zájmena**: pokud je neznáme a nejsou uvedená, volíme neutrální formulaci; nedovozujeme je ze jména.
- **Historické názvy** (státy, instituce) ponecháváme v dobové podobě, nepřepisujeme mechanicky na dnešní hranice.
- **Citace**: přesná, editace bez změny smyslu; vsuvky do [hranatých závorek], vypuštění do výpustky. Necitujeme nikoho tak, aby to obrátilo jeho smysl.

## Fotografie a obraz
- **Kredit a popisek** u každé fotografie; popisek říká, co je na snímku a proč tu je, ne co je zřejmé.
- **Žádné zavádějící ořezy** ani úpravy měnící vyznění; ilustrační a montážní obraz označíme.
- **Licence** ověřená před publikací.
- **Alternativní text** shrnuje obsah, ne vzhled.
- **Fotka v textu = vždy komponenta `<Figure>`**, nikdy holé `![](…)` s kurzívou pod ním. Fotka je zmenšená po straně (48 % šíře, vyčuhuje do okraje), text ji obtéká, po kliknutí se zvětší a popisek se zobrazí i na zvětšené fotce (světlé písmo `#f8f6f0` na průsvitném ink-blue pruhu `#101432`). Zápis:
  `<Figure src="images/soubor.jpg" side="right" alt="Co je na snímku" caption="Popisek. Foto: [Autor](url)" />`
  - Popisek smí obsahovat odkazy `[text](url)`, **tučné** `**…**` a kurzívu `_…_`; rovné uvozovky `"` v něm nepoužívat (jen „české").
  - **Umístění:** na začátek textově bohatého odstavce, ke kterému fotka patří (ne před box, tabulku nebo graf) – obtékat ji musí aspoň 3–4 odstavce. Fotky se **střídají** vpravo/vlevo podle toku textu; SupportBanner je vlevo, boční InfoBox a „Napsali jsme" vpravo. Levou a pravou fotku nedávat do stejného krátkého úseku. Na výšku orientované portréty potřebují delší text vedle sebe; velmi vysoké vizuály lze dát `side="center"`.
  - **Výjimky (zůstávají přes celou šíři jako `![](…)`):** grafy, mapy, tabulky, screenshoty dokumentů a sociálních sítí, grafické karty s textem a úvodní ilustrační bannery – zmenšené by nebyly čitelné. Ucelenou sadu fotek dáváme jako fotogalerii (```` ```fotogalerie ````), ne jako řadu `<Figure>`.
- **Povinné vložené prvky v každém článku.** Každý článek má tyto tři prvky. Nejsou volitelné a nikdo je nemusí zvlášť zadávat. Kdo článek sází (redaktor i AI), vloží je sám:
  1. **Inline related** (boční „Napsali jsme": `<RelatedArticles preset="sidebar" position="right" heading="🔻🔻🔻" … />`): **v první čtvrtině článku**, vpravo.
  2. **Inline SupportBanner** (`<SupportBanner float="left" />`): **v horní polovině článku**, vlevo, níž než inline related a v jiném úseku textu.
  3. **Read-more box** pod článkem (`<RelatedArticles heading="🔻🔻🔻" />`, přes celou šíři) jako poslední prvek markdownu. **Pod ním** web sám přidá SupportBanner přes celou šíři. Ten se ručně nevkládá.
     - **Vždy plné řady, nikdy díra.** Karty jdou po třech vedle sebe (na mobilu pod sebou), proto box ukazuje **aspoň 6 článků** a vždy násobek tří (3 + 1 osamocená karta je chyba). Web to hlídá sám: ruční seznam `slugs` doplní na násobek tří, nejméně na šest (`apps/web/components/clanek/ArticleRenderer.tsx`).
     - **Příbuznost se najde vždy.** Doplněné články jsou ty s nejvíc společnými tagy s aktuálním článkem (řazení poolu v `apps/web/lib/articles.ts`), při shodě novější dřív. Když přímo příbuzný článek není, stačí volnější vazba přes téma, rubriku nebo region („přes koleno") – prázdné místo nikdy.
     - Do `slugs` dáváme na začátek ty nejbližší články ručně; zbytek do plné řady dopočítá web.

     *Pravidlo platí od 2026-10-14 (čtyři karty = řada tří a jedna osamocená pod článkem o mapě okrsků; řešilo se už dřív). Vlastník: Kateřina Mahdalová.*
  - **Kam boční prvky patří:** jen tam, kde je obteče dost souvislého textu, aby sazba působila celistvě, ne „rozbitě" nebo „děravě". Prvek dáme na začátek textově bohatého odstavce (nebo do jeho první věty) a vedle něj musí následovat aspoň 3–4 běžné odstavce bez mezititulku, boxu, grafu, tabulky, fotky přes celou šíři, citace nebo seznamu. Text musí prvek obtéct celý a pokračovat i pod ním.
  - **Kam ne:** do úvodního odstavce (perexu) ani hned pod něj, těsně před mezititulek nebo za něj, vedle krátkých odstavců, do stejného úseku jako jiný boční prvek (fotka, InfoBox) a nikdy tak, aby se levý a pravý prvek potkaly vedle sebe.
  - **Když místo není:** krátký text (zprávička, číslo dne) nebo text složený hlavně z grafů a boxů nemusí mít vhodný úsek. Pak boční prvek nevnucujeme: inline related vynecháme a SupportBanner dáme bez `float` přes celou šíři mezi dva odstavce v horní polovině. Read-more box dole je povinný vždy.
  - Na mobilu (≤ 768 px) se boční prvky samy roztáhnou přes celou šíři a text pokračuje pod nimi. Jejich okraje a přesah řeší sdílené CSS (`--dt-bleed-*` v `apps/web/app/globals.css`), v článku se neupravují.

  *Pravidlo platí od 2026-09-24. Nahrazuje dřívější „má obsahovat" (SupportBanner uprostřed článku jen doporučený) a platí pro všechny žánry na mahdalova-skop.cz. Vlastník: Kateřina Mahdalová.*
- **Vlajky zemí vždy jako SVG, nikdy jako emoji.** Windows a Chrome (na Windows) emoji vlajek nevykreslují — místo vlajky se čtenáři ukáže jen kód země (např. „DE" místo 🇩🇪). Vlaječky proto sázíme sdílenou komponentou `Flag` (`@repo/ui`) ze sad *square-flags* / *circle-flags*; technické detaily a galerie viz [design systém](../../packages/ui/DESIGN.md#flag). Sdíleno napříč mahdalova-skop.cz i datajournalism.studio.

---

# ČÁST III — DATOVÁ ŽURNALISTIKA (závazný modul)

U datových a analytických textů má tenhle modul přednost před vyprávěcími doporučeními všude, kde si odporují. Lidský detail a metafora smějí pomoci porozumění, nikdy však odsunout klíčový fakt, změnit význam dat nebo vytvořit dramatizaci. (Rozšířená verze s příklady: [STYL_DATOVA_ZURNALISTIKA.md](STYL_DATOVA_ZURNALISTIKA.md).)

## Nejdřív čti data, ne příběh
Před prvním slovem odpověz na tři otázky:
- **Co graf skutečně říká?** Ne co tvrdí titulek zdroje nebo tisková zpráva — co ukazují čísla, osy, měřítka, jednotky a časový rozsah.
- **Co graf neříká?** Jaký kontext chybí: jiné země, historická řada, absolutní čísla za podíly, struktura populace, nejistota, změna metodiky.
- **Co je překvapivé?** Překvapení je rozdíl proti rozumnému očekávání, ne dramatický přívlastek. Pokud žádné není, nemusí v datech být samostatný příběh.

## Nejdřív napiš pracovní větu
Ještě před titulkem napiš jednou větou, co data dokazují: subjekt, změna nebo rozdíl, měřítko a srovnávací bod. Když ji nejde napsat bez slov „zajímavý", „dramatický" nebo „výrazný", vrať se k datům.

## Jak vystavět datový příběh
- **Začni překvapením, ne kontextem.** Špatně: „Česká republika se dlouhodobě potýká s otázkou dostupnosti bydlení. Podle Eurostatu…" Správně: „Necelá polovina českých domácností zůstává po zaplacení bydlení s reálným příjmem nižším než v roce 2021." Definice, příčiny a historie přicházejí, až když čtenář ví, proč jsou důležité.
- **Kotvi čísla v kontextu.** Každé klíčové číslo potřebuje aspoň jeden záchytný bod. Špatně: „Úhrnná plodnost je 1,28." Správně: „…klesla na 1,28 — pod nejpesimističtější scénář, s nímž ČSÚ vstupoval do projekcí pro 2023."
- **Střídej makro a mikro.** Po systému nabídni konkrétní dopad nebo přepočet na lidské měřítko; po lidském příkladu se vrať k datům. Mikro nesmí být smyšlená osoba — reportovaný případ, veřejný dokument nebo označený statistický model.

## Mezititulky, titulek a konec
- **Mezititulek nese informaci, ne štítek.** Test: odstraň ho — pokud text neztratí žádnou tezi ani orientační bod, byl to štítek. Špatně: „Situace v Česku". Správně: „Česko zaostává za polskými regiony i v počtu STEM absolventů".
- **Mezititulek-zjištění musí být i logicky korektní.** Formulace nesmí naznačovat mechanismus, který data nedokládají, ani vydávat triviální souvislost za objev. Příklad: u tetování fotbalistů je „Starší hráči se více tetují" špatně — tetování je trvalé, starší hráči ho prostě **nasbírali za delší život**; korektní zjištění zní „Starší hráči stihli nasbírat víc tetování" nebo se mezititulek postaví na skutečném překvapení v datech (rozdíl mezi konfederacemi). Před publikací se u každého mezititulku ptej: *plyne tahle formulace z mechanismu, který data opravdu ukazují — a není to jen artefakt času, velikosti skupiny nebo složení vzorku?*
- **Titulek je falsifikovatelná teze.** Říká, co text dokazuje; má být možné se s ním na základě důkazů přít. Neslibuje kauzalitu, kterou text neprokazuje. Spojka „aneb" je v titulcích zakázaná; v sérii neopakujeme jeden šablonovitý formát.
- **Konec není rekapitulace.** Dokončí myšlenku novým faktem, významem nebo přesně vymezeným směrem řešení — nebo skončí, když je řečeno vše podstatné.

## Zakázané u dat
- **Klišé a vycpávky** (viz Část II) a navíc *rekordní / bezprecedentní* bez vymezení souboru, období a metriky a bez ověření historické řady.
- **Hodnotící přívlastky u čísel**: *pouhých, jen, pouze, dokonce* před číslem; *dramatický propad, alarmující nárůst, závratný růst*. Je-li hodnota malá, velká nebo neobvyklá, ukaž to srovnáním — přívlastek není důkaz.

## Zdroje a odkazy
- Odkaz musí říkat, co čtenář otevře: popisný název („Projekce obyvatelstva ČR 2023–2100, ČSÚ"), ne holé URL ani „zde" nebo jen „ČSÚ".
- Odkazujeme na konkrétní dataset, tabulku, metodiku nebo dokument, ne na domovskou stránku instituce.
- U lokálního souboru zaznamenáme cestu, verzi a datum stažení.
- Zdroj uvádíme na místě, kde z něj čerpáme: popisným odkazem v příslušné větě, u citace nebo přímo u grafu. Souhrnné odstavce „Zdroje:“ na konci článku nepoužíváme; oddělují důkaz od tvrzení a čtenáři neříkají, který pramen dokládá kterou pasáž. Rozsáhlejší výpočet či aparát patří do samostatné metodiky. Neodkazujeme přes dočasnou adresu chatu, existuje-li veřejný zdroj.

## Graf je argument, ne ilustrace
Graf má přinést informaci, kterou text sám nepředá stejně dobře: rozsah, trend, distribuci, vztah, srovnání. Pokud jen opakuje jednu hodnotu z věty, zvaž jednodušší formu.

**Tři vrstvy textu ke grafu:** co vidíme (osa, rozsah, jednotka, období, klíčová hodnota — bez výkladu) · co to znamená (proč je hodnota relevantní a s čím ji srovnáváme) · co to neznamená (nejpravděpodobnější chybná interpretace). Ne každý popisek potřebuje tři odstavce, ale autor musí vědět, kterou vrstvu vypouští a proč.

**Titulek grafu je tvrzení.** Anotace zvýrazní bod, který tvrzení podpírá, nekomentuje vše. Zdroj a metodika jsou u grafu. Klíčová hodnota je čitelná bez hoveru.

**Čtyři pasti vizualizací:** zkrácená osa Y (u sloupců zpravidla od nuly; u čar jen viditelně a odůvodněně) · absolutní vs. relativní (mění-li přepnutí závěr, ukaž obě) · průměr vs. medián vs. distribuce (u příjmů, cen, čekacích dob zvaž medián a rozptyl) · korelace vs. kauzalita (kauzální větu jen s odpovídajícím důkazem).

## Čeho se vyvarovat celkově
Moralizování místo diagnózy („systém trestá rodiče s nízkými příjmy" je diagnóza; „je ostudné, že…" patří jen do komentáře) · dramatizace místo věcnosti · fakta bez kotvení · neoznačená extrapolace (trend pěti let není předpověď na dvacet; scénář označ a ukaž nejistotu) · strach jako argument (riziko popisujeme pravděpodobností, rozsahem a podmínkami).

---

# ČÁST IV — AUDIO A VIDEO

Etika a styl z Částí I–II platí beze změny. Formát mění jen řemeslo podání.

## Audio a podcast
Píšeme pro ucho, i když píšeme pro oko.
- **Jedna myšlenka na větu.** Ucho nezvládne vsuvky, výčty a dvojité zápory, které oko přeskočí.
- **Intro nejdřív vyslovit, pak zapsat** — psané intro převedené do řeči zní jako čtený referát.
- **Signposty vyslovujeme** („to ale nebyl jediný problém…"); posluchač se očima nevrátí zpět.
- **Zvuk vypráví za text.** Kde je silná atmosféra, škrtni popis. Při nahrávání mikrofon blízko zdroje.
- **Data v audiu:** číslo řekni s jeho kotvou a nech ho doznít; neodříkávej tabulky. Nanejvýš dvě tři čísla na segment.
- **Čtení nahlas je povinná brána** — kde se zadrhne jazyk, tam se zadrhne posluchač.

## Video
- **Točíme v sekvencích** (five-shot: detail rukou → tvář → celek → přes rameno → neobvyklý úhel). Sekvence dává střihu stavební kameny.
- **Poměr záběrů** orientačně ~50 % detailů, zbytek polocelky a celky — video žije z detailu a emoce.
- **Kompozice:** třetiny, přiměřený headroom, noseroom ve směru pohledu, čisté pozadí.
- **Příběh vede konkrétní člověk**, ne mluvící hlava s obecnými tvrzeními.
- **Data na obrazovce** (titulky, popisky) musí být čitelná a krátká; graf ve videu drží stejná pravidla jako v textu.
- **Žádné inscenované „ilustrační" scény** vydávané za realitu; archivní a rekonstruovaný záběr označíme.

---

# ČÁST V — NAŠE ŽÁNRY

Nejdřív urči žánr, potom piš. Žánr určuje hlavní otázku, povinné rozlišení i typický rozsah. Rozsahy jsou orientační, ne limit.

| Žánr | Hlavní otázka | Povinné rozlišení | Rozsah |
|---|---|---|---|
| Zpráva | Co se stalo? | Ověřená nová informace, kontext, dopad; názor autora do textu nepatří | 300–800 sl. |
| **Číslo dne** | Které jedno číslo dnes něco mění? | Rychlá zpráva s přesahem — jeden úderný aktuální údaj + kontext + „a proč na tom záleží" | 300–700 sl. |
| **Kontext** | Co se doopravdy děje a proč? | Vysvětlující text s jasným úhlem: aktuální podnět → mechanismus → sázky | 500–1400 sl. |
| Explainer | Jak to funguje / kdo je kdo? | Rozložit složitou věc do kroků bez falešného zjednodušení | viz níže |
| Datová analýza | Co data ukazují a proč? | Definice, metoda, srovnání, mechanismus, limity, význam | 500–1500 sl. |
| Investigace | Co bylo skryté a kdo odpovídá? | Původní zjištění, dokumentace, právo na vyjádření, vysoký důkazní standard | dle věci |
| Reportáž | Jak to vypadá pro skutečné lidi? | Pozorování, scény a citace získané reportováním; širší kontext | dle věci |
| Rozhovor | Co ví nebo tvrdí konkrétní člověk? | Přesná citace, kontext, editace bez změny smyslu, férové otázky | dle věci |
| Komentář | Jak autor hodnotí známá fakta? | Jasně označený názor, transparentní argument, poctivě podaný protinázor | 400–1000 sl. |
| Komparace / řešení | Co jinde fungovalo a co lze přenést? | Intervence, měřitelný výsledek, náklady, podmínky a limity přenosu | 500–1200 sl. |

Série mají navíc vlastní logiku: **volby** (cr/německo/usa/…) — predikce, výsledky, přesuny voličů; **mandáty / modely** — přepočet hlasů na mandáty, přiznaná nejistota modelu; **podcast** — viz Část IV.

## Číslo dne — náš specifický útvar
Rychlá zpráva s přesahem. Stojí na **jednom aktuálním, úderném čísle**, které buď překvapí, nebo obrací zažité očekávání — a text ho v pár odstavcích zasadí do kontextu a řekne, proč na něm záleží.
- **Otvírák = to číslo**, hned a s kotvou. (Vzory z webu: „75 % úmrtí způsobených horkem v Mexiku připadá na lidi mladší 35 let"; „Číslo dne: 20 milionů dolarů (nestačilo)".)
- **Přesah, ne jen údaj**: co číslo mění na tom, co jsme si mysleli; koho se týká.
- Krátké, jeden zdroj nebo dva, žádná rozbíhavá struktura. Když téma unese víc, je to spíš Kontext nebo Analýza.

## Explainer a long-read (průvodce)
Explainer má u nás **dvě měřítka** a je důležité je nezaměnit:

**Krátký koncept-explainer (~400–600 slov)** — vysvětlí jeden pojem nebo ukazatel (co je úhrnná plodnost, co je DRG, co je obstrukce). Typický v datových speciálech. Jeden koncept, žádná odbočka.

**Dlouhý explainer / průvodce (long-read, ~1000–2600 slov)** — pro složité, vyvíjející se kauzy, kde čtenář potřebuje provést celou věcí (naše články o CNN, BBC, ČT v sekci Svobodná média jsou právě tohle, ne krátké explainery). Osvědčená kostra, kterou lze skládat podle potřeby:
1. **Otvírák** — kde věc právě teď stojí a proč to má číst.
2. **Kdo je kdo** — aktéři a jejich zájmy, přehledně.
3. **Časová osa** — jak jsme se sem dostali (komponenta Timeline, nebo její vlnitá varianta RouteTimeline – viz níže).

**Časová osa „vlnovka" (RouteTimeline).** Pro příběhové časové osy (do ~12 zastávek, každá s vlastním odstavcem) je výchozí volbou vlnovka: karty střídavě vlevo a vpravo, mezi nimi se scrollem kreslí tenká, nepravidelně vinutá linka, na ní kolečka s logem DataTimes. Kolečko se rozsvítí a jednou otočí, když k němu linka dorazí; **každé kolečko se po najetí myší otočí o 360°**; linka končí v závěrečném kolečku, které se po příjezdu linky rozsvítí a samo otočí. V článku: `<RouteTimeline yamlFile="timeline.yaml" />` (stejný YAML jako Timeline). Vinutí linky jde přizpůsobit tématu klíčem `winding` v YAML (`seed` = jiný tvar, `amplitude` = šířka vln, `wavelength` = jejich rozestup; 1 = výchozí); tloušťku a tempo neměníme. Klasickou Timeline necháváme pro husté přehledy s filtry a sbalováním let (kalendáře, desítky událostí). Linku nikdy nekreslíme ručně ani roztaženým SVG – vždy přes sdílenou komponentu (technicky: `packages/ui/DESIGN.md` → *RouteTimeline*).
4. **Co to fakticky znamená** — jádro výkladu, mechanismus a sázky.
5. **Co se (za)tím nestalo / co je otevřené** — poctivé hranice: co ještě nevíme.

Long-read není „delší zpráva". Drží tah (Cadwalladr) a jasně pojmenované sázky; každý oddíl posouvá porozumění, ne délku. Pokud oddíl jen přidává slova, škrtni ho.

---

# ČÁST VI — FACT-CHECKING

## Čtyři vrstvy kontroly
1. **Zdroj** — je primární, aktuální a dohledatelný? Nezaměňujeme tiskovou zprávu za původní data?
2. **Definice** — měří ukazatel to, co tvrdí věta? Nezměnila se metodika nebo jmenovatel?
3. **Výpočet** — lze číslo reprodukovat? Jsou jednotky, období, ceny a zaokrouhlení konzistentní?
4. **Interpretace** — připouští důkaz naši sílu tvrzení? Existuje jiné rozumné vysvětlení?

## Zdrojová hierarchie
Primární data a dokumenty instituce → metodika, metadata a revize → odborné studie a transparentní analýzy → sekundární média pro kontext → databáze a agregátory jako vodítko, ne automatická autorita.

## Povinný záznam ke každému číslu
Přesný název zdroje, vydavatel, datum, odkaz nebo soubor · použitá tabulka, proměnná, filtr a období · výpočet nebo transformační krok · datum stažení a verze dat · známé limity, chybějící hodnoty a metodické zlomy. Nejisté číslo se nehádá: použije se doložený interval, nebo se tvrzení vypustí.

## Ověřit každou osobu a každé tvrzení, i to „samozřejmé“
Fact-checking je povinný krok u každého textu, ne doplněk. Platí pro lidi i pro AI.
- **Osoby:** u každé jmenované osoby ověříme k datu publikace aktuální funkci, stranickou příslušnost a roli z primárního zdroje (web strany či instituce, rejstřík, aktuální zpravodajství). Nespoléháme na paměť ani na starší kontext – politici mění strany a funkce (Mikuláš Peksa už dávno není v Pirátech, je ve Voltu).
- **Podnět není zdroj ani příběh:** výrok, komentář nebo „tip od stolu“, který nás k tématu přivedl, je jen inspirace. Ověříme ho daty a do textu ho dáváme, jen když je sám součástí příběhu (veřejný aktér, dohledatelný výrok, který text skutečně rozebírá). Jinak text stojí na zjištěních, ne na tom, kdo nás na téma navedl.
- **Neověřené se nepíše:** co nejde ověřit, z textu vypustíme, nebo výslovně označíme jako tvrzení konkrétního zdroje.
- **Číslo z průzkumu jen tak, jak ho zadavatel zveřejnil:** každé procento otevřeme ve zprávě nebo tiskové zprávě zadavatele a ověříme, že se týká přesně té otázky, o které píšeme. Když zadavatel zveřejní jen souhrnný údaj (např. „nejméně 40 % přisuzuje oběti spoluvinu“), nedopočítáváme ani nepřebíráme rozpad podle položek z médií. Navazující řadu z jiného průzkumu (jiná otázka, jiný sběr) uvedeme jako „podobně se ptal“, ne jako pokračování téže řady. *(25. 10. 2026: oprava článku o znásilnění, kde bylo „33 % (2022)“ ze sekundárního odkazu, které Amnesty nikdy nezveřejnila.)*

*Pravidlo platí od 2026-10-02 (po článku o počtu obcí, kde koncept uváděl neaktuální stranickou příslušnost a zbytečně stavěl na podnětu z diskuse). Vlastník: Kateřina Mahdalová.*

## Vlastní výpočet, model a screening dat
Když článek stojí na našem výpočtu (model, screening anomálií, přepočet mandátů), platí navíc:
- **Každé číslo v textu, v tabulce i v grafu se počítá z primárních dat jedním skriptem**, který leží u článku (`_data_pipeline/`). Čísla neopisujeme z pracovních výstupů, screenshotů ani z AI shrnutí. Před publikací porovnáme text s výstupem skriptu – rozpětí, podíly i součty.
- **Titulek a otvírák se opírají o nejsilnější vysvětlení, ne o nejatraktivnější.** Když data připouštějí víc hypotéz, uvedeme všechny a řekneme, kterou podporují nejvíc. Titulek nesmí stavět na hypotéze, kterou text sám označí za slabší.
- **Alternativa „hodnoty jsou skutečné“ patří mezi hypotézy vždy** (malý vzorek, místní vazba kandidáta, zvláštní okrsek). Ověříme ji, než napíšeme „chyba“.
- **Metodu vysvětlíme tak, aby ji pochopil laik** – jedním srozumitelným testem (např. „kolik hlasů voliči rozdali“), ne odkazem na „statistické modely“. Kde se dá, ukážeme kontrolu, která nepotřebuje model (dva lístky od týchž voličů).
- **Dopad na výsledek (mandáty, postup) spočítáme, ne odhadneme**, a postup ověříme na oficiálních výsledcích, než ho použijeme.
- **Dotčení dostanou možnost reagovat** (ČSÚ, obce, komise, kandidát), pokud text naznačuje jejich chybu.
- **Definice „zastupitel strany“ musí být v textu a pokrýt i výjimky.** Počítáme-li zastupitele podle navrhující strany, členové strany zvolení za místní sdružení nebo jinou stranu do čísla nespadají. Kde jich je dost na to, aby si jich čtenář všiml (článek o Motoristech: 20 navržených + 6 členů na kandidátkách sdružení, např. Černouček), uvedeme je v textu zvlášť a skript je vypíše (15. 10. 2026).
- **Pracovní nástroj není publikační výstup.** Screenshot vlastní pracovní mapy není cover ani obrázek do článku; interaktivní embed musí být v paletě, bez emoji a pracovních popisků („teaser“) a musí mít vysvětlení, jak ho číst.

*Pravidlo platí od 2026-10-13 (po konceptu o volebních anomáliích, kde se strany kandidátů, rozpětí podpory i zápis opravy lišily od dat ČSÚ, titulek stavěl na slabší hypotéze a cover byl screenshot pracovní mapy). Typ: univerzální, datový modul. Vlastník: Kateřina Mahdalová.*

## Počítání z oficiálních seznamů a registrů
Když článek stojí na seznamu, který vede instituce (vyznamenaní, jmenovaní, odsouzení, dotace), platí navíc:
- **Jasná jednotka a všude stejná.** Rozhodneme, co počítáme (udělená vyznamenání, nebo osoby), a stejně to píšeme v textu, titulcích grafů, tabulkách i na kartách pro sítě: „udělil 547 vyznamenání“, ne „vyznamenal 547 lidí“, když jeden člověk může být v datech víckrát. Společné záznamy (manželé s jednou medailí) a záznamy s neurčenou kategorií vysvětlíme v metodě a řekneme, ze kterého jmenovatele počítáme podíly.
- **Rok v seznamu není datum.** Když seznam uvádí jen rok, ověříme, kdo záznam skutečně provedl, hlavně v letech střídání ve funkci. Havel vyznamenával ještě v lednu 2003, Zeman k 1. lednu 2023. Rozdělení dohledáme v primárním zdroji (archiv webu instituce přes Internet Archive) a zapíšeme do skriptu.
- **Co do analýzy nepatří, vyřadíme a řekneme proč** (řády, které bývalému prezidentovi propůjčil parlament, ne prezident; letošní neúplný rok).
- **Než vyjde, porovnáme naše čísla s tím, co uvádějí média.** Agentury často počítají jinou věc (jen říjnovou ceremonii, ne celý rok se státními návštěvami). Rozdíl vysvětlíme v metodě konkrétními čísly („ČTK uvádí 394 osobností, v našich datech je 420 vyznamenání“). Jinak čtenář vedle zprávy ČTK uvidí chybu. Systematický rozdíl (každý rok o tři víc) je stopa k vysvětlení, ne šum.
- **Zdroj nemusí uvádět všechno.** Příznak „in memoriam“ u Hradu chybí například u Kryla nebo Kaplického. U zemřelých ho ověříme a doplníme ve skriptu s poznámkou.
- **Jména ze seznamu učešeme** pro čtenáře (Lucie Bílá místo „Hana Zaňáková Lucie Bílá“, Wałęsa místo Walesa) a stejně je píšeme v textu i v panelech grafů.
- **Špičky a propady v časové řadě vysvětlíme z dobových zdrojů** (výročí, státní návštěvy, poslední rok ve funkci, covid), než o nich něco napíšeme.
- **Panely a tooltipy kontrolujeme skriptem proti grafu:** počet jmen v každém panelu se rovná hodnotě ve sloupci.
- **Formulace srovnání podle toho, co graf porovnává:** podíl („třikrát menší podíl vyznamenání“), ne četnost („dával třikrát méně často“). „Skoro dvakrát“, „nejvíc“ nebo „pořadí“ přepočítáme. U řádů vyšel poměr žen skoro trojnásobný, a v pořadí oblastí byl sport před disentem.
- **Kontrolu kontrolujeme.** Připomínky externí kontroly (kolega, jiný model AI) ověřujeme u primárního zdroje stejně jako vlastní text. Při kontrole článku o vyznamenáních byly dvě připomínky mylné: SPD pro návrh na vyznamenání Zemana podle jmenovitého hlasování na psp.cz hlasovala. Hlasování parlamentu ověřujeme jmenovitě na psp.cz nebo senat.cz, ne podle zpráv.

*Pravidlo platí od 2026-10-28 (po analýze státních vyznamenání: rok 2003 byl celý připsaný Klausovi, čísla se lišila od ČTK bez vysvětlení, „lidé“ a „vyznamenání“ se míchaly a chyběla in memoriam). Typ: datový modul. Vlastník: Kateřina Mahdalová.*

## Kontrola grafu a vizuálního tvrzení
**Srovnání skupin musí být čitelné na první pohled:** kategorie na ose (pásma, roky) viditelně oddělit (podbarvení, mezery), hodnoty psát přímo ke značkám a změnu kolem nuly kreslit od zvýrazněné nulové osy; když dvojice svislých sloupců nic nesdělí, zkusit vodorovné pruhy po stranách (blok za každou stranu, doprava přibylo, doleva ubylo). Popisky os nesmí překrývat body na krajích (graf úspěšnosti: tečka na 0 % přes „Motoristé“). *(15. 10. 2026, graf podle velikosti obce v článku o SPD a Motoristech.)*

**Graf nikdy v rámečku a vždy zkontrolovaný na mobilu:** žádný obdélník kolem plochy grafu ani osové čáry, hodnoty přímo u pruhů (uvnitř, když se vejdou, jinak za pruhem), nic se nezalamuje ani neusekává (pevné mezery v číslech a datech, patička se zdrojem na jeden řádek). Závazný postup: `docs/design/DESIGN.md` §10 → *Before you send a chart*. *(28. 10. 2026, grafy v článku o zprávě komise OSN.)* **Rámeček nevzniká ani z mřížky:** svislé čáry mřížky na 0 % a 100 % spolu s osovou čárou obkreslí pruhy jako box. U pruhů na 100 % mřížku i osovou čáru vypnout (`grid: false, domain: false, ticks: false`), nechat jen popisky os a případnou referenční čáru (50 %). Do specu grafu vždy dát i `config: {view: {stroke: null}}`: web ho přidává sám, ale hub a další prohlížeče grafů bez něj kreslí šedý obdélník kolem plochy. Rámeček jen na výslovné přání. *(5. 11. 2026, graf koalic ve městech.)*

**Náhled v hubu = web (od 9. 11. 2026):** koncept v hubu (Preview i grafy, mapy a fotky v editoru po blocích) nevykresluje hub vlastním kódem, ale web přes stránku `/nahled/` (`apps/web/app/nahled`, `components/clanek/NahledKonceptu.tsx`) stejným kódem jako publikovaný článek (`lib/articleData.ts` sdílí načítání dat i pluginy s `lib/articles.ts`). Co je v hubu, to vyjde – grafy s logem, tooltipem a českými čísly, mapy, boxy. Nikdy do hubu nekopírovat kreslení grafů nebo komponent (vlastní verze se po první změně webu rozejde, tak vznikl graf bez loga a se značkou `{…|#de1743}` v titulku). Nová komponenta se v náhledu ukáže, až je na webu v `main`. Data grafů konceptu musí ležet ve složce článku v repu (hub je čte odtud). *(9. 11. 2026, graf cla na balíky v hubu.)*

Titulek je tvrzení, ne téma · osa, jednotka, období, populace a zdroj jsou viditelné · barva nese stabilní význam (stejná barva neznamená dvě věci) · klíčové hodnoty nejsou jen v tooltipu · mapa nenahrazuje přesnější seřazený graf, pokud by zkreslovala malé země či historické hranice · graf ukazuje nejistotu a kategorii „unknown", pokud ovlivňují čtení · alt text shrnuje zjištění, ne vzhled.

---

# ČÁST VII — PROVOZ

## Povinný začátek každého zadání
Urči projekt a žánr → načti tento manuál → načti projektovou kapitolu → vypiš hlavní tvrzení a potřebné důkazy → založ zdrojový záznam → teprve pak piš.

Platí pro každého autora i každý AI nástroj (Claude, Codex, Gemini, Cursor…): manuál se načítá **celý** před prvním slovem článku, ne až při korektuře. Pokyny pro AI v repu (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`) na něj odkazují jako na tvrdé pravidlo.

## Automatická kontrola článku (`check:articles`)
Měřitelnou část manuálu hlídá skript `apps/web/scripts/checkArticles.js`. Běží při commitu (git hook) i v buildu, takže **článek, který neprojde, se nedostane na web** – Cloudflare build skončí chybou. Kontroluje články se slugem od 13. 10. 2026: tvar slugu a shodu s datem, povinná metadata, sadu pěti coverů (a že cover není kopie obrázku z textu), OG do 300 kB, povinné vložené prvky (🔻🔻🔻 na konci, SupportBanner, existující cíle RelatedArticles), zakázané fráze z Části II a III, em-dash, emoji v mezititulcích, souhrnné „Zdroje“ a pracovní slova. Ruční spuštění: `npm run check:articles --workspace=apps/web` (nebo s názvem složky článku jako argumentem).

Skript nenahrazuje úsudek: tezi titulku, ověření osob, čtení dat před příběhem a férovost hlídá autor a editor podle tohoto manuálu.

## Před založením článku: URL a rubrika (povinný dotaz)
**Žádný článek nevznikne, dokud redakce výslovně neurčí jeho URL (slug) a rubriku.** Platí pro lidi i pro AI (Claude, Codex): nejdřív se zeptat, pak zakládat složku. Totéž platí pro každé přejmenování existujícího článku. Slug nevymýšlet, nezkracovat a „nevylepšovat" podle titulku.

Ptáme se vždy na tři věci:
1. **URL / slug** – tvar `<rubrika>-<RRRR-MM-DD>-<popis>`, datum = `date` ve frontmatteru. Příklad: `/clanek/kontext-2026-08-02-novinar-nema-vyvazovat-ale-overovat`. Používané prefixy: `kontext`, `analyza`, `explainer`, `komentar`, `cislo-dne`, `podcast`, `europarlament`, `volby-<země>` (`volby-cr`, `volby-nemecko`…), `mandaty`. Slug bez prefixu a data (např. `/clanek/novinar-nema-vyvazovat-ale-overovat`) je chyba.
2. **Rubrika** – hodnota `filter` (`kontext`, `analýza`, `explainer`…) a případně speciál (`svobodná-média`, `klima`, `investigace`…), do kterého článek patří.
3. **Hlavní tagy** – pojítka rubriky/speciálu (např. u Svobodných médií vždy `média`, `svobodná média`, `nezávislá média`, `nezávislost médií`); první tag se zobrazuje v oválku na kartě.

**Změna URL publikovaného článku** = vždy 301 přesměrování ze staré URL v `apps/web/public/_redirects` (i s variantou se `/` a s `/clanek/_articles/<slug>/*` pro obrázky), oprava všech interních odkazů a `RelatedArticles`, přegenerování `sitemap.xml` a `llms.txt`. Starou URL, která už byla sdílená, nerušíme – jen přesměrováváme.

**Změna data = změna URL.** Datum ve slugu musí sedět s `date`, jinak `checkArticles` zastaví build a na Cloudflare se nenasadí nic, ani ostatní změny z `main`. Hub to zatím nehlídá: když v něm změníš datum, commit projde do `main`, ale web zůstane na starém stavu, dokud se složka nepřejmenuje (s 301 jako výše). *(3. 11. 2026, ženy a preferenční hlasy: datum 26. 10. z hubu se nepropsalo.)*

**Výjimka: řada Profily (od 29. 11. 2026).** Kritické nadčasové profily mocných mají URL bez data: `/clanek/profil-<jmeno-prijmeni>` (malá písmena, bez diakritiky, např. `profil-mirek-topolanek`), rubrika `kontext`, povinný tag `profily`. Profil se průběžně aktualizuje, adresa s datem by po aktualizaci tvrdila staré datum; datum vydání nese jen frontmatter `date` (Google ho čte z metadat článku). Jiné rubriky výjimku nemají. Hlídá `checkArticles.js` (`PROFIL_RE`). Starší přeložený text o Karin Kneissl (`kontext-2025-07-01-profil-karin-kneissl`) zůstává pod původní adresou; nový profil na něj odkazuje inline. *Rozhodla Kateřina Mahdalová.*

**Jak psát text profilu (Kateřina, 21. 12. 2026).** Profil je lidský příběh vyprávěný z pohledu člověka, ne soupis faktů: odkud vyšel, co chtěl, čemu nikdo nevěřil, jak se k tomu dostal a co to s ním a s ostatními udělalo. Začni dětstvím nebo zlomem, ne soudní síní; nit (např. Walliams: „moc nad publikem“) táhni až do konce. Každá věta musí být srozumitelná bez domýšlení: (1) vysvětli, proč se co stalo (seriál nestáhli „kvůli načerněným obličejům“, ale proto, že blackface je rasistická karikatura – napiš odkud a proč); (2) nepiš zkratkovité ani posměšné obraty („seriál plný převleků, břich a urážek“, „vlezl kluk bez sportovního odznaku do moře“) – popiš, co se dělo; (3) charitu, kampaně a velká gesta zasaď do souvislostí (čí to byla akce, kdo ji vysílal, co z ní člověk měl), nepodávej je jako nezištný čin osamělého jednotlivce; motivy ale nepřisuzuj, uveď doložené okolnosti a dopad; (4) drobná historka buď celá (jak se pes do vody dostal), nebo ven.

*Pravidlo platí od 2026-09-23 (po chybném přejmenování Steigerova profilu na slug bez rubriky a data). Vlastník: Kateřina Mahdalová.*

## Speciály na homepage
Texty speciálů – kapitoly a články **Dat pro budoucí premiérku**, **Jací jsme byli, jací jsme** a další stránky pod `/specialy/…` i díly řady **Profily** (tag `profily`, ač žijí pod `/clanek/`) – se na homepage **nemíchají do volných pásů** Volby, Výběr, Kontext ani Podcasty, i když mají tag `volby` nebo `filter: kontext`. Na homepage je ukazuje jen pás **Speciály** (karta speciálu), čtenář se k jednotlivým dílům dostane přes rozcestník speciálu. Hlídá to `isSpecialContent()` v `apps/web/components/common/getArticles.ts`, použité v `apps/web/app/page.tsx` pro všechny pásy; nový speciál, jehož díly žijí mimo `/specialy/`, tam musí dostat své poznávací znamení (tag). Výjimku (díl speciálu volně na homepage) jen na výslovný pokyn Kateřiny.

Rubrikové stránky (`/kontext`, `/analyzy`, `/vyber`, `/tag/…`) a RSS díly speciálů **ukazují dál** (kapitoly Jací jsme byli v Analýzách, DPBP a profily ve Výběru a pod štítky) – rozhodnutí Kateřiny 7. 12. 2026. **Výjimka: v rubrice Kontext se profily neukazují,** patří do speciálu `/specialy/profily` (rozhodnutí Kateřiny 26. 12. 2026; hlídá to `isProfile()` v `app/kontext/page.tsx`). Každá taková karta musí mít obrázek: díly DPBP berou `homepageImage`, jinak hotový `cover-homepage.png` z `public/specialy/dpbp/og/<kapitola>/<díl>/`, jinak obrázek speciálu (`getDpbpArticles.ts`), nikdy šedý zástupný obrázek. *(7. 12. 2026: na homepage se dostaly čtyři profily do pásu Kontext a článek DPBP o exekucích, který neměl obrázek na kartě, jako hlavní karta Voleb.)*

## Nejnovější články na homepage
Horní blok homepage odpovídá na otázku „Co je nového?“, rubriky pod ním na otázku „Co mě zajímá?“. Nikdo proto nemusí při vydání přemýšlet, kam článek zařadit, aby byl vidět: dostane správnou rubriku a homepage se postará o zbytek.

- **Prvních šest článků napříč rubrikami** (tedy i Volby a Kontext) má nahoře kartu s obrázkem: první hlavní, dva vedle něj, tři v řadě pod nimi. Rozhoduje `date` a skrytý `time`.
- **Dokud je článek v první šestici, v pásu Volby ani Kontext se neopakuje.** Pás se doplní staršími články. Na stránce rubriky je od vydání.
- **Od sedmého místa** je článek mezi titulky v Dalších článcích a zároveň s obrázkem ve své rubrice. Tohle dvojí zobrazení je záměr.
- Dva články se stejným hlavním štítkem vedle sebe se prohodí jen uvnitř šestice. Starší článek nikdy nevytlačí novější mezi titulky. Hlavní článek se nepřesouvá.
- **Speciály, Profily a podcasty** se do horního bloku nemíchají, mají vlastní pásy.
- **Data Journalism Studio** má stejný princip: i světlý vzhled: nahoře šest nejnovějších článků z obou rubrik, vedle nich *More articles*, sekce *Elections* a *Context* horní šestici neopakují.

Hlídá to `apps/web/app/page.tsx` a `TOP_CARDS` v `apps/web/components/frontpage/voxpot/TopVox.tsx`. *(26. 12. 2026: vánoční článek z 24. 12. v rubrice Kontext byl nejnovější, ale na homepage až dole v pásu Kontext.)*

## Vzhled rubrik a stránka Další články (`/vyber`)
Rozhodnutí Kateřiny 26. 12. 2026:

- **Výpisy rubrik mají vzhled nové homepage**, ne barevný pás: Kontext, Analýzy, Podcasty, štítky, stránky autorů a autorek a speciály Svobodná média, M & Š investigace, Data o klimatu a Komunální a senátní volby 2026. Obrázek se po najetí mírně přiblíží. Společná komponenta je `apps/web/components/frontpage/art/RubrikaArt.tsx`.
- **`/vyber` má záložky** v pořadí Analýzy a kontext, Volby, Data pro budoucí premiérku, Profily, Jací jsme byli, jací jsme, Svobodná média, M & Š investigace, Data o klimatu, Festival Karlovy Vary v datech, GIS Day. Po načtení je vždy otevřená první. Viditelný nadpis stránka nemá. Názvy speciálů jsou stejné jako na `/specialy`.
- V záložce **Analýzy a kontext** nejsou volby ani díly speciálů. Články k médiím, investigaci a klimatu jsou v ní i ve své záložce. Podcasty mají jen vlastní rubriku. Speciály na jiných webech (Sněmovna, Mandáty) záložku nemají.
- Data pro budoucí premiérku se ukazují jako seznam: datum, kapitola, titulek.

Nová záložka se přidává v `apps/web/components/vyber/zalozky.ts`, zařazení článků řeší `getVyber.ts` ve stejné složce.

## Skrytý čas publikace (`time`)
Vedle `date` nese frontmatter nepovinné pole `time: "HH:MM"` (pražský čas). **Nikde se nezobrazuje** – ani v článku, ani v JSON-LD, RSS, sitemapě či llms.txt; slouží jen k řazení článků ze stejného dne, a tím i k pořadí v horním bloku homepage (viz *Nejnovější články na homepage*).

Čas **doplňuje automaticky git hook** při prvním commitu nového `index.md` (`scripts/git-hooks/`); ručně ho píšeme jen u článku commitnutého dopředu a zveřejněného později. Existující `time` hook nepřepisuje, články s budoucím datem přeskakuje. Instalace na novém počítači (jednou): `git config core.hooksPath scripts/git-hooks`.

**Budoucí čas = článek živý jen na své URL, výpisy až od toho času.** Má-li článek dnešní `date` a `time` později než okamžik buildu, je po nasazení dostupný na své adrese (třeba ke kontrole), ale homepage, rubriky, štítky, RSS a boxy souvisejících článků ho vynechají. Do výpisů se dostane s prvním buildem po tom pražském čase, tedy až někdo po něm pushne do `main` (Cloudflare nestaví sám). Takhle se dá článek nasadit ke kontrole dopředu bez zdvojené URL s jiným datem. Mapa webu (`sitemap.xml`) a `llms.txt` čas ani datum nefiltrují. Hlídá to `packages/ui/src/lib/getArticles.ts` (`pragueWallToUtc`). *(3. 11. 2026, článek o poplatcích ČT a ČRo ke stávce: Michal ho schvaluje na živé URL, ve výpisech od 14:00.)*

**Budoucí datum = článek mimo homepage až do dalšího buildu.** `getArticles` vyřazuje články s `date` v budoucnosti z homepage a výpisů podle data sestavení webu. Stránka na URL po pushi funguje hned, do výpisů se ale dostane až s prvním buildem v den data (tedy až někdo ten den pushne). Když má článek vyjít hned, dát mu dnešní datum; když budoucí, pushnout ho až v ten den. *(25. 10. 2026, článek o poruchách příjmu potravy.)*

**Pozor při merge `main` do pracovní větve:** hook bere články, které merge přinesl, jako nové a doplní jim aktuální čas (15. 10. 2026 tak dostal včerejší článek o SPD čas 14:58 ze dne merge). Po každém merge zkontroluj `git diff origin/main HEAD -- '*/index.md'` a cizí `time` vrať (`git checkout origin/main -- <soubor>`).

## Revize kapitoly speciálu (Data pro budoucí premiérku)
Revize kapitoly není jen fact-checking čísel a textů. Týká se jednotlivých **článků** uvnitř kapitoly, ne kapitol jako celku (kapitol zůstává 15). U každé z 15 kapitol redakce zároveň posoudí, jestli není vychýlená k jednomu tématu, a **navrhne další články** (chybějící témata, vlastní výpočty, texty z webu jako dlaždice), a navrhne **vyškrtnutí či sloučení článků**, které k tématu nepatří, opakují se nebo jsou slabé. Návrh nové stavby se zapíše do `apps/web/app/specialy/data-pro-budouci-premierku/_audit/REVIZE-<číslo>-<kapitola>.md` (vzor: `REVIZE-01-DEMOGRAFIE.md`) a předloží Kateřině ke schválení dřív, než se přepisuje; bez jejího souhlasu se nic nemaže ani nepřesouvá. *Pravidlo platí od 2026-10-29. Vlastník: Kateřina Mahdalová.*

## Minimální brief
Pro koho text je a co má po přečtení vědět nebo umět · jedna hlavní otázka a pracovní odpověď · žánr a rozsah · primární zdroje a datová omezení · projekt, accent a komponenty · editor, termín, stav (research / draft / ready).

## Kontrola před publikací
- [ ] Otvírák je fakt nebo teze ze současnosti — ne obecný kontext, dávná historie ani vymyšlená anekdota
- [ ] Klíčové číslo je ukotveno ve srovnání; podíl má absolutní počet a jmenovatel
- [ ] Titulek je falsifikovatelná teze; mezititulky jsou teze, ne štítky
- [ ] Žádná vymyšlená osoba, scéna, citace, detail
- [ ] U každé jmenované osoby ověřena aktuální funkce a strana k datu publikace; podnět („tip od stolu“) v textu jen, je-li součástí příběhu
- [ ] Protinázor podán férově, limity dat přiznané u tvrzení
- [ ] Žádná klišé, anglické kalky, hodnotící přívlastky u čísel, protichůdné konstrukce
- [ ] Čísla, jednotky a rozsahy podle Části II; pomlčky en-dash
- [ ] Odkazy mají popisné názvy a vedou na konkrétní zdroj
- [ ] Graf nese vlastní informaci, titulek je tvrzení, barva má stabilní význam, hodnoty čitelné bez hoveru
- [ ] Žánr je z textu i označení jednoznačný
- [ ] Metadata, datum a autor sedí; zdroje jsou u konkrétních tvrzení, citací a grafů
- [ ] Text přečten nahlas (u audia/videa i test podání)
- [ ] Konec dokončuje myšlenku, ne rekapituluje
- [ ] U vlastního výpočtu: každé číslo v textu, tabulce a grafu sedí s výstupem skriptu u článku; titulek stojí na nejsilnější hypotéze; dotčení dostali možnost reagovat
- [ ] `npm run check:articles` prošel (běží i v buildu)
- [ ] Inline related v první čtvrtině, inline SupportBanner v horní polovině, oba obtečené dostatkem textu; read-more box `🔻🔻🔻` na konci s plnými řadami – aspoň 6 karet, žádná díra (viz Část II → Fotografie a obraz → Povinné vložené prvky)

## Od úpravy po publikaci: bezpečný postup (git)
Platí pro lidi i pro AI (Claude, Codex) při každé změně webu – článek, komponenta, oprava.

**Dvě věci, které je třeba vědět předem**
- **Repozitář `michalskop/mahdalova-skop` je na GitHubu veřejný.** Cokoli, co se na GitHub pushne (i do pracovní větve), si může kdokoli přečíst. Rozpracovaný článek pod embargem proto nepushujeme nikam, dokud nemá jít ven.
- **Web nemá stav „koncept".** Každý článek ve složce `_articles/`, který se dostane do `main`, se po nasazení objeví na webu. Nehotový článek do `main` nesmí.

**Fáze a co v nich je veřejné**

| # | Fáze | Kde změna je | Veřejné? |
|---|------|--------------|----------|
| 1 | Úprava souborů v pracovní kopii (worktree, větev `claude/…`) | jen disk | ne |
| 2 | Commit do pracovní větve | jen disk | ne |
| 3 | Kontrola: náhled na `localhost:3001` + `npm run build` projde | jen disk | ne |
| 4 | Sloučení do `main` (nejdřív `git fetch` a srovnání s aktuálním `main`) | jen disk | ne |
| 5 | **Push `main` na GitHub** | GitHub | **ano – bod, kdy se publikuje** |
| 6 | Cloudflare Pages sestaví a nasadí web (pár minut) | web | ano |
| 7 | Kontrola živé URL | web | – |
| 8 | Úklid | – | – |

**Závazná pravidla**
1. **Push do `main` = publikace.** AI ho provede jen na výslovný pokyn v daném chatu („publikuj", „pushni", „nasaď"). Před pushem vypíše, co odchází: seznam commitů a dotčené články/URL.
2. **Před pushem vždy projde `npm run build`.** Rozbitý build zastaví nasazení celého webu, ne jen jednoho článku.
3. **Historie `main` se nepřepisuje.** Žádný `git push --force`, `reset` ani `rebase` publikovaných commitů. Chyba na webu se opravuje novým commitem (`git revert` nebo oprava) a dalším pushem.
4. **Paralelní chaty:** víc chatů může pracovat současně. Před sloučením vždy stáhnout aktuální `main` (`git fetch`) a konflikty vyřešit, ne přepsat cizí práci.
5. **URL a rubrika** se určují před založením článku (viz výše); změna URL po publikaci = 301 přesměrování.

**„Ukliď po sobě" znamená jen tohle:** vše commitnuté a sloučené do `main` (pokud se má publikovat), smazaná pracovní větev lokálně i na GitHubu, odstraněný worktree, vypnuté dev servery, které AI sama spustila. **Nikdy to neznamená archivovat, mazat ani přesouvat chat (session)** – správa chatů je jen na výslovný pokyn.

**Rozpracovaný článek, který zatím nemá jít ven:** zůstává jen v pracovní větvi na disku, bez pushe. Úklid se u něj nedělá, dokud se nepublikuje nebo výslovně nezruší.

*Pravidlo platí od 2026-09-26 (po nechtěné archivaci chatu s volební kalkulačkou při „úklidu"). Typ: univerzální, provozní. Doplňuje dosavadní praxi „commit + push rovnou do main" o povinný pokyn k publikaci a o build před pushem. Vlastník: Kateřina Mahdalová.*

## Správa a verzování pravidel
Kanonická verze je tento soubor v repozitáři **mahdalova-skop**. Ostatní návody na něj odkazují a obsahují jen projektové dodatky nebo hloubkové rozbory. **Nesmí vzniknout** druhý „obecný" manuál, projektový návod tiše měnící společné standardy, pravidlo uložené jen v chatu, neoznačená kopie v jiném repu ani pokyn pro AI bez odkazu na platnou verzi.

Každá změna pravidel uvede: co se mění a proč · zda jde o univerzální, žánrové, nebo projektové pravidlo · které pravidlo nahrazuje · datum účinnosti a vlastníka · příklad před/po, mění-li se jazyk nebo komponenta.

---

# Registr zdrojů a projektových kapitol

**Projektové kapitoly** (vzhled, komponenty, zdroje, lokální nuance):
- Technický manuál speciálů — `../specialy/TECHNICKY_MANUAL.md`
- Data pro budoucí premiérku — `../specialy/data-pro-budouci-premierku/PSANI.md`
- Karlovy Vary v datech (KVIFF) — `../specialy/kviff/PSANI.md`
- Další speciály (mahdalova-skop.cz, datajournalism.studio, Sněmovna.DataTimes, Mandáty.cz…) — lokální pravidla se doplňují až z doložených podkladů, nevymýšlejí se.

**Vizuální systém:** `../design/DESIGN.md`.

**Hloubkové reference** (podřízené tomuto manuálu):
- Metoda vyprávěcího stylu — `NAVOD_STYL_TRESNAK.md`
- Datová žurnalistika s příklady — `STYL_DATOVA_ZURNALISTIKA.md`

**Čtenářská verze:** redakční booklet (DataTimes, .docx) — odvozený z tohoto zdroje.

---

*Píšeme tak, aby čtenář přesně věděl, co se stalo, jak to víme, proč na tom záleží a kde končí naše jistota.*
