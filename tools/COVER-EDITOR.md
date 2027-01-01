# Covery a obrázky pro sociální sítě – jediné místo

**Tohle je jediný kanonický zdroj pravidel pro covery a obrázky na sítě – pro Kateřinu i Michala stejně.**
Leží v repu na GitHubu (`tools/COVER-EDITOR.md`), Claude a Codex ho načítají přes `CLAUDE.md` / `AGENTS.md`
automaticky; stačí mít stažený aktuální main (`git pull`).

| Co | Kde |
| --- | --- |
| Pravidla: sada 5 souborů, písma, štítek coveru, bezpečné zóny, kompozice, logo | tento soubor (sekce níže) |
| Zadání pro AI (vložit do Claude/Codexu, doplnit 3 řádky) | [PROMPT-COVER.md](PROMPT-COVER.md) |
| Jak vymyslet motiv a držet identitu (bez fotky, s fotkou, citlivá témata, vzory) | [COVER-VIZUALNI-IDENTITA.md](COVER-VIZUALNI-IDENTITA.md) |
| Grafický / datový cover (mapa, graf, číslo) | `tools/cover-generator.cjs` + `_cover_pipeline/cover.config.cjs` u článku |
| Fotografický cover | `poster-editor.html`, `npm run covers` (níže) |
| Graf → motiv coveru | [NAVOD-PRO-MICHALA.md](NAVOD-PRO-MICHALA.md) (chart-simplifier) |
| Doplňkové karty do vláken + texty vláken a captionů | [social-cards/](social-cards/README.md), `social-cards/prompts/` |
| Formáty a zvyklosti jednotlivých sítí | `docs/redakcni-styl/DISTRIBUCNI_FORMATY.md` |
| Hotové obrázky k článku | `apps/web/app/clanek/_articles/<slug>/images/` (`cover-og.jpg`, `cover-square.png`, `cover-instagram.png`, `cover-story.png`); na webu `https://www.mahdalova-skop.cz/clanek/_articles/<slug>/images/<soubor>` |

Při rozporu platí tento soubor; ostatní dokumenty na něj odkazují.

Nové covery (datové, grafické i fotografické) vznikají v `tools/cover-generator.cjs` z konfigurace u článku.
`poster-editor.html` s `npm run covers` zůstává pro ruční fotografické covery a starší projekty (kapitola
*Ruční a poloautomatická práce* níže).

| Soubor | Rozměry | Frontmatter |
| --- | --- | --- |
| cover-homepage.png/jpg | 1500 × 1200 (5:4) | homepageImage |
| cover-og.jpg | 1200 × 630 | ogImage |
| cover-square.png/jpg | 1080 × 1080 | squareImage |
| cover-instagram.png/jpg | 1080 × 1350 (4:5) | instagramImage |
| cover-story.png/jpg | 1080 × 1920 (9:16) | (jen soubor, nahrává se ručně) |

## Sada pro web a sociální sítě (od 12. 10. 2026)

Ke každému článku pět souborů. Důležitý text a logo vždy uvnitř bezpečné zóny,
okraje smí přesahovat jen dekorace (mapa, fotka).

| Soubor | Rozměry | Kde se použije | Bezpečná zóna (text, logo) |
| --- | --- | --- | --- |
| cover-homepage | 1500 × 1200 (5:4) | `homepageImage` + `coverImage`: všechny karty webu | x 180–1320, y 120–1080; **oblast x ≥ 950, y ≤ 280 prázdná** (štítek rubriky, delší až od x ≈ 760); text začíná na x 180 / y 120, logo pravý dolní roh zóny |
| cover-og (JPEG, **do 300 kB** – větší WhatsApp nenačte) | 1200 × 630 | `ogImage`: odkaz na Facebooku, X, LinkedInu, Bluesky, WhatsAppu | **celá šířka** (od 11. 12. 2026): text vlevo od x 70, motiv vpravo, okraj 48 px nahoře a dole; velké písmo, titulek na 2–3 řádky |
| cover-square | 1080 × 1080 | `squareImage`: ruční sdílení obrázku (Bluesky, WhatsApp) | okraj 70 px |
| cover-instagram | 1080 × 1350 (4:5) | Instagram feed (nahrává se ručně) | nic důležitého v horních a dolních 80 px (mřížka profilu ořízne na 3:4) |
| cover-story | 1080 × 1920 (9:16) | Instagram stories (nahrává se ručně) | horních 250 px a dolních 340 px překrývá rozhraní aplikace |

Všechny karty webu včetně tří postranních u hlavního článku drží náhled přesně 5:4 (od 12. 10. 2026;
dřív se postranní karty ořezávaly až na čtverec, proto mají starší covery text posunutý doprostřed –
Bolsonaro). Na každou kartu web vkládá vpravo nahoře štítek rubriky: v malých kartách (boční 230 px,
mobilní seznam) zakryje na coveru oblast x ≥ 950, y ≤ 280. Ikony a odznaky coveru patří pod ni.
Stejné kotvy (text od x 180 / y 120, logo vpravo dole) drží covery v řadě vedle sebe zarovnané. Odkaz na síti vždy přebírá jeden `ogImage`; web nepozná, kam se sdílí
(statický web na Cloudflare Pages), OG se skládá pro Facebook, X, Bluesky a LinkedIn, které ukazují celý obdélník.
Bezpečný střední čtverec pro WhatsApp a Signal je od 11. 12. 2026 zrušený (Kateřina). Jak OG skládat, říká kapitola *Kompozice podle formátu* níže.

**Písma (tvrdé pravidlo, od 12. 10. 2026):** patkový IBM Plex Serif Bold jen titulek a nápis loga „DataTimes.cz“;
všechno ostatní (štítek, nadtitulek, podtitulek, legenda, nápisy v ikonách) IBM Plex Sans.
**Štítek coveru:** verzálky Plex Sans s prostrkáním, první část karmínově (#de1743) s podtržením končícím v půlce
posledního písmene, pak „•“ a zbytek bíle (VOLEBNÍ KALKULAČKA • KOMUNÁLNÍ A SENÁTNÍ VOLBY 2026); vpravo zarovnaný zrcadlově.

## Názvy částí coveru (zavedená terminologie)

Používáme zavedené anglické názvy z redakčního a grafického designu, nevymýšlíme vlastní. Česky v závorce, jak
tomu říkáme v textu; v kódu (`cover.config.cjs`) mají části vlastní klíče.

![Anatomie coveru: všech pět formátů s bezpečnými zónami a popsanými částmi](cover-anatomie.png)

Nákres kreslí `tools/cover-anatomie.cjs` z rozměrů v generátoru (při změně formátů ho spustit znovu).

| Termín | Česky | Co to je | Klíč v konfiguraci | Příklad |
| --- | --- | --- | --- | --- |
| **Kicker** (též eyebrow) | štítek | krátký řádek verzálkami nad titulkem: druh textu a téma | `kicker` | ANALÝZA • REFERENDA O VĚTRNÍCÍCH |
| **Strapline** (strap) | nadtitulek | volitelný krátký řádek mezi kickerem a headlinem | `nad` | Po 45 minutách bylo jasno |
| **Headline** (hed) | titulek | hlavní sdělení, největší písmo (Plex Serif Bold) | `titulek`, frontmatter `coverTitulek` | Větrníky odmítlo 20 z 21 obcí |
| **Dek** (též subhead, v Británii standfirst) | podtitulek | jedna dvě věty pod headlinem, upřesnění | `pod`, frontmatter `coverPodtitulek` | Jen Dětřichov na Svitavsku řekl v referendu ano, o osm hlasů |
| **Key visual** (též hero visual) | motiv | obraz, který nese sdělení: mapa, tečky, graf, fotka | `motiv` | tečková mapa s větrníky |
| **Legend** (též key) | legenda | vysvětlení barev a značek key visualu | `legenda` | Obec větrníky: ● odmítla ● podpořila |
| **Annotation** (též data label, callout label) | popisek | nápis přímo u místa nebo bodu v grafu | `popisek` u bodu | Dětřichov |
| **Stat callout** (big number) | velké číslo | samostatně zvýrazněné číslo u motivu | – (ruční editor) | 3× víc |
| **Logo** (wordmark + logomark) | logo | nápis DataTimes.cz a kolečko | `logo` | |
| **Section tag / category badge** | štítek rubriky | karmínový oválek, který web dokreslí do karty (v obrázku není) | – | Analýza |
| **Safe zone** (safe area) | bezpečná zóna | plocha, kam smí text a logo | `FORMATY.box` | |
| **Bleed** | spadávka / přesah | motiv, který přetéká až k okraji nebo za něj | – | mapa do boků OG |
| **UI overlay** | rozhraní aplikace | pruhy, které aplikace (Instagram) kreslí přes obrázek | – | horních 250 px story |
| **Header** (masthead) | hlavička | horní pruh speciálu: logo speciálu s názvem a štítek | – (DPBP `covery.cjs`) | ANALÝZA / 01 DEMOGRAFIE |

**Claim** v tomhle smyslu není. Je to marketingový výraz (hlavně v češtině a němčině) pro slogan značky, anglicky
*tagline*. Titulku na coveru se claim neříká. V ručním editoru (`poster-editor.html`) se tak historicky jmenuje pole pro
stat callout nebo krátké tvrzení u motivu.

## Kompozice podle formátu (od 29. 10. 2026)

Shrnutí všeho, co jsme se na coverech naučili. Každý formát je **samostatné rozvržení téhož sdělení**, ne výřez
ani zmenšenina jedné šablony. Kompozice se řídí motivem konkrétního článku: jednotný vzor za každou cenu je chyba
(Kateřina 29. 10.: „ten mustr nemá být takhle jednotný za každou cenu, mapy se chovají jinak“).

### Obecné zásady

1. **Nejdřív sdělení a motiv, pak text.** Jednou větou: co má čtenář pochopit za tři sekundy, a který prvek to
   nese (motiv, titulek, nebo fotka). Ten dostane nejvíc místa a nejlepší polohu.
2. **Motiv velký.** Mapa, disk, medaile nebo fotka vyplní plochu, ne malý ostrůvek v rohu nebo uprostřed prázdné
   navy. Na výšku zabere většinu plochy mezi textem a logem.
3. **Texty jsou bloky kolem motivu.** Štítek s titulkem, podtitulek, legenda a logo se rozmístí do klidných míst
   kolem motivu (prázdné kouty mapy, místa, kde motiv nic nenese), ne automaticky do jednoho sloupce vlevo nahoře.
   Bloky mají společné svislice: levé bloky lícují vlevo na jedné linii, pravé vpravo.
4. **Vůle od okrajů.** Text nikdy nesedí přímo na hraně formátu ani na hraně výřezu (čtverec OG, mřížka Instagramu).
   Vlevo stejná vůle jako vpravo.
5. **Čitelnost, ne dotyk.** Text smí ležet přes motiv tam, kde motiv nic podstatného nenese (u větrníků jižní Čechy
   a jižní Morava, kde se nehlasovalo; mapa republiky jako podkres). Vadí jen světlé nebo rušné místo pod písmem
   a zakrytá data. Pod velký titulek nikdy tmavý blok, nanejvýš stín kolem písmen. Podtitulek má jen jemný stín
   kolem písmen, žádný rozpitý ovál (Kateřina 29. 10.: „humpolácký“); měkký podklad dostane drobný text jen nad
   světlou částí motivu (generátor to dělá sám, viz *Automatické pojistky*).
6. **Zalomení.** Titulek má ve všech formátech stejné řádky (ruční `<br>`), podtitulek a legendu lze pro jeden
   formát zalomit jinak, když to rozvržení potřebuje (`pro: { og: { pod: '…' } }`). Nikdy jednopísmenná předložka
   nebo spojka na konci řádku, číslo nikdy odtržené od jednotky.
7. **Logo** v klidném rohu, kde nezanikne (u mapy ČR vlevo dole pod Šumavou). Když se dole tlačí vedle titulku,
   smí nahoru nad štítek. Na homepage vždy dole (pravý horní roh patří štítku rubriky).
8. **Mezery vyjadřují vztahy.** Podtitulek nemá lepit na titulek: na výšku (čtverec, 4:5, story) ho odsaď o řádek
   níž (`format: { square: { podDolu: 1 } }`) a motiv posuň výš k němu, ať podtitulek patří k mapě, kterou popisuje
   (větrníky, Kateřina 29. 10.). Prázdný pás nemá vzniknout ani pod titulkem, ani pod motivem.
9. **Podkladová tečková mapa musí být vidět.** Tečky republiky aspoň brandNavy.7 `#4c4f8e`, ne o odstín tmavší
   brandNavy.8 (republika se ztrácela v pozadí).
10. **Mezera mezi titulkem a podtitulkem je zřetelná**, asi 0,4 výšky písma titulku (u Demografie bylo 0,22 a
   podtitulek se lepil). Dlouhý titulek (přes 50 znaků) o něco menším písmem (asi 92 %) a s volnějším řádkováním
   (asi 1,17), ať nepůsobí jako hutný blok.
11. **Graf v coveru je kompaktní.** Graf zabere jen místo, které jeho data potřebují, a blok grafu se usadí
   do volné plochy s vyváženou mezerou nad i pod ním. Nikdy ho mechanicky neroztahovat přes celou výšku ani
   nezmenšovat celý obrázek grafu: řádky (pruhy, hantle) k sobě, legenda vedle sebe v jednom řádku nad grafem,
   hodnoty vně značek, graf přes celou šířku textového bloku. Spojnicový graf zjednodušit na to, co nese sdělení:
   jen výchozí, zlomový a poslední bod popsat, málo nebo žádné mřížky, poměr stran podle volné plochy, ne podle
   grafu v článku. Když ani tak kompaktní není, zvolit jiný tvar téhož sdělení (hantle, dva sloupce, tečky).
   Ponaučení z coverů Demografie (Data pro budoucí premiérku, 28.–29. 10. 2026), viz
   `specialy/data-pro-budouci-premierku/_cover_pipeline/covery.cjs`.

### Legenda

- **Popsat jen to, co je zvýrazněné.** Když jsou kategorie dvě, druhou nepopisovat („ostatní obce“ je zřejmé).
  Formulace srozumitelná bez článku: „malé obce, kde volby stojí přes 100 Kč na voliče“, ne „komise přes 100 Kč“.
- **Společné slovo vytknout jako nadpis:** „Obec větrníky“ a pod ním puntík „odmítla“, puntík „podpořila“
  (v konfiguraci položka bez barvy: `[null, 'Obec větrníky']`).
- Legenda patří k motivu, který vysvětluje, a má stejné znění ve všech formátech.
- Dlouhou položku zalomit (`<br>`), ať nenarazí do loga ani do motivu.

### Formáty

| Formát | Jak skládat |
| --- | --- |
| **homepage** 1500×1200 | text vlevo od x 180, motiv vpravo a velký, logo dole, pravý horní roh (x ≥ 950, y ≤ 280) prázdný pro štítek rubriky |
| **OG** 1200×630 | přes celou šířku: text vlevo od x 70 (zóna x 70–1130, y 48–584), titulek na 2–3 řádky, motiv vpravo nebo kolem textu tak, aby nesl sdělení; žádný bezpečný čtverec |
| **čtverec** 1080×1080 | text nahoře, motiv dole a velký, okraj 70 px |
| **Instagram** 1080×1350 | jako čtverec, motiv využije výšku; nic důležitého v horních a dolních 80 px (mřížka profilu 3:4) |
| **story** 1080×1920 | text → motiv → logo pod sebou, obsah mezi horními 250 a dolními 340 px, žádný prázdný pás |

**OG podrobněji** (nejvíc chyb jsme dělali tady):
- **Bezpečný čtverec zrušen (11. 12. 2026, Kateřina).** WhatsApp, Signal a Messenger ořezávají náhled na střední
  čtverec, ale kvůli nim jsme titulek tlačili do úzkého sloupce na pět řádků a široký náhled na Facebooku, X
  a Bluesky vypadal hůř. Teď platí plná šířka: titulek vlevo na 2–3 řádky (`pro: { og: { titulek } }` s vlastním
  zalomením, stejná slova jako `coverTitulek`), motiv vpravo. Ořez v messengerech bereme – pod náhledem stejně
  stojí titulek článku jako text. Vzor: osadníci (`analyza-2026-10-31-osadnici-na-zapadnim-brehu`).
- **Nevycentrovat text přes motiv.** Text uprostřed přes ztlumenou mapu (Miliarda za volby, větrníky) a motiv
  rozdělený do krajů (dva disky slunečnice na okrajích) nefungovaly: motiv ztratil sdělení, data nebyla vidět.
- **Ani zmenšený čtverec s prázdnými boky** („čtverec s ušima“) není cíl: motiv je malý a boky nic nenesou.
  Generátor ho od 11. 12. 2026 dělá jen na výslovné `og: 'ucha'`; výchozí je široké OG. Starší covery zůstávají,
  jak jsou; při přegenerování starého článku OG vždy zkontroluj očima (box se posunul z x 285 na x 70).
- **Rozložení podle motivu**, vzory z 29. 10. 2026 (Kateřina: „zatím nejlepší výsledek“):
  - *Miliarda za volby* (`volby-cr-2026-10-21-kolik-stoji-volby`): mapa ČR přes střed, titulek vlevo nahoře nad
    Krušnými horami, podtitulek vpravo nahoře, logo vlevo dole pod Šumavou. Mapa je podkres, okraj republiky
    smí do textu zasahovat.
  - *Slunečnice* (`analyza-2026-10-25-poruchy-prijmu-potravy`): jeden disk blízko středu, mírně zmenšený, texty
    a legenda ve sloupci vlevo, logo vlevo dole.
  - *Větrníky* (`analyza-2026-10-23-referenda-vetrne-elektrarny`): mapa přes střed, titulek dole přes jih, kde se
    nehlasovalo, legenda vlevo nahoře, podtitulek vpravo nahoře, logo nad štítkem.
- **Technicky:** `og: 'siroky', ogScrim: false` a textové bloky v `rozlozeni: { og: [{ prvky: ['kicker', 'titulek'],
  x: 320, y: 48 }, { prvky: ['pod'], x: 880, y: 100, vpravo: true }, { prvky: ['logo'], x: 320, y: 584, dole: true }] }`.
  Prvky: kicker, nad, titulek, pod, legenda, logo; `vpravo` zarovná blok k pravé svislici, `dole` ukotví spodní
  hranu, `sirka: 600` dá bloku pevnou šířku – titulek se v ní zalomí sám a vyváženě (`text-wrap: balance`,
  bez ručních `<br>`; řada Profily). Motiv do středu posune jeho plocha v `motiv.cjs` (např. `og: [1200, 630, [215, 200, 985, 615]]`).
  Velikost titulku jen pro OG: `format: { og: { t: 54 } }`.

### Animace a GIF

- Animace přebírá rozvržení coveru daného formátu; **text a logo stojí po celou dobu na místě**, hýbe se jen motiv.
  Rozvržení se ladí na nejrozsáhlejším snímku (plný stav), ať motiv v žádném snímku nenaráží do textu.
- **První i poslední snímek = hlavní sdělení** (stav „dnes“): je to náhled a statický fallback.
- Homepage GIF má pravidla homepage coveru (logo dole, roh štítku rubriky volný); GIF pro sítě má logo nahoře.
- Podrobnosti (MP4 × GIF, délky, velikosti, LFS): COVER-VIZUALNI-IDENTITA.md → *8. Balík výstupů*.

### Kontrola: vidět, ne předpokládat

Technicky platný render není hotový cover. Hotový je až zkontrolovaný.
1. Vyrenderovat všech pět formátů (zkušebně `--vystup <složka>`, ostře bez něj).
2. Kontaktní arch (`tools/kontaktni-arch.cjs`): všech pět formátů, karty webu, **OG s čárkovaným středním
   čtvercem a jeho ořez ve skutečné velikosti** (ověřit, že žádnému textu nechybí písmena a že má vůli od okraje).
3. Prohlédnout každý formát ve velkém náhledu, pojmenovat konkrétní problém („podtitulek naráží do severních
   větrníků“), změnit jednu vlastnost (polohu bloku, zalomení, plochu motivu, velikost titulku), znovu vyrenderovat
   a porovnat. Neměnit při každé opravě celé rozvržení.
4. Teprve pak ukázat Kateřině: kontaktní arch a samotné soubory homepage, OG a story.

## Generátor, povinná kontrola a ponaučení

**Generátor:** `tools/cover-generator.cjs` + `_cover_pipeline/cover.config.cjs` u článku vyrobí všech pět formátů
(`PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <config>`). Vzory konfigurací: predikce,
výsledky predikce, kalkulačka (tečková mapa ČR + ikona), Bolsonaro (obrázek jako motiv).

**Logo anglického webu (od 30. 10. 2026):** covery pro `apps/datajournalism.studio` nesou nápis loga **DataTimes.org**
(kolečko zůstává). V `cover.config.cjs` článku stačí `logoText: 'DataTimes.org'`; bez pole generátor píše výchozí
„DataTimes.cz“, takže české covery se nemění (stejné HTML, razítka platí dál). Vlastní skripty coverů mimo generátor
(např. Die Linke `_cover_pipeline/cover.cjs`) mají nápis v šabloně a mění se tam. Podpis grafů na anglickém webu
(`apps/datajournalism.studio/components/charts/ChartSignature.tsx`) také „DataTimes.org“.

**Země v kickeru na nečeských mutacích (Kateřina, 31. 10. 2026):** na coverech pro jiné než české mutace (anglický
datajournalism.studio, budoucí datatimes.org a další) musí být u každého tématu s národním kontextem vidět, o kterou
zemi jde – zahraniční čtenář to jinak nepozná. Zemi píšeme do kickeru za druh textu, např. `kicker: { cervene: 'Analysis',
dal: 'Czech Republic &nbsp;•&nbsp; Fuel prices' }`, „Czech Senate elections 2026“, „Serbia election“, „Gaza • Genocide
and numbers“. Česko jako samostatný název „Czech Republic“, v přívlastku „Czech“. Platí i pro Slovensko, Srbsko, Rusko
atd. Na českém datatimes.cz se to nedělá (český kontext je samozřejmý).

**Kompozice a mezery – povinná kontrola před odesláním náhledů (od 27. 10. 2026, Kateřina: „málo se pracuje
s kompozicí a s mezerami, chyby se vrší“).** Platí pro každý cover, grafický i fotografický, a pro každý z pěti formátů:
1. **Motiv je celý.** Hlava, obličej ani postava nesmí být useknutá okrajem formátu, okrajem výřezu ani přechodem
   do navy. Výřez fotky začíná nad hlavou s rezervou (aspoň půl výšky hlavy). Přechod smí ztmavit jen pozadí
   (nebe, klenbu, prázdný kraj), nikdy hlavy, text v koláži ani podstatnou část motivu. Když už zdroj hlavu ořezává
   (screenshot, koláž), ořez ani přechod to nezhorší a Kateřina se to dozví.
2. **Výškové formáty využijí výšku.** Na 4:5 a story má motiv zabrat většinu plochy mezi textem a logem, ne úzký
   pás uprostřed prázdné navy. Když se motiv nevejde, zmenši titulek (`format.story.t`), ne motiv.
3. **Na výšku pořadí text → motiv → logo.** Logo stojí na volné navy ploše pod motivem, nikdy přes něj (halo loga
   přes nohy sochy působilo jako „záclona“).
4. **Story:** nic důležitého v horních 250 a dolních 340 px, obsah vycentrovaný mezi těmito pásy, pozadí čisté
   ink blue `#101432` bez záře.
5. **Text a motiv: rozhoduje čitelnost, ne dotyk** (upraveno 28. 10. 2026, Kateřina: „není potřeba ucukávat před
   každou čárkou v podkladu“). Text smí do motivu zasahovat, i celý, když leží na klidné tmavé části nebo na
   ztmaveném okraji motivu. Vadí jen světlé nebo rušné místo pod bílým textem. Pak pomůže měkký podklad pod drobným
   textem, stín kolem písmen titulku, užší zalomení nebo posun motivu. Nikdy ne tmavý blok pod velkým titulkem
   (viz Ponaučení 28. 10.). Zalomení je běžný nástroj: jednopísmenné předložky a spojky nikdy na konci řádku.
   Kontrolovat na největším náhledu, ne na zmenšenině.
6. **Zapečené prvky zdroje** (logo, datum „únor 2026“, popisky screenshotu) se odříznou výřezem, nepřetírají se.
7. **Kontaktní arch je pomůcka:** zóny jsou jen čárkované obrysy a v obrázku nejsou. Kateřině posílat i samotné
   soubory homepage, OG a story, ať nemusí rozlišovat kontrolní značky od obsahu.
8. **Převod hotového coveru** (Kateřina: „nech fotku i wording“) mění jen sazbu do formátů. Motiv, barvy a texty
   zůstávají, každý formát se ale kontroluje podle bodů 1–7 stejně jako nový cover.
9. **Fotka jako podkres = celá plocha, ne okno** (Kateřina 27. 10. 2026: „žádné divné oseklé fotky“). Když má fotka
   sloužit jako podkres (satelitní snímek, krajina, město), vyplní celý formát ve všech pěti velikostech včetně boků OG
   (`og: 'siroky'`). Čitelnost textu zajistí závoj v ink blue (celoplošně asi 0,3 a k textu přechod do ~0,6), text
   smí do fotky zasahovat. Nedělat z ní malý výřez, pás ani okno s měkkými okraji uprostřed prázdné navy. Body 2–3
   (motiv mezi textem a logem) platí pro motivy, které podkresem nejsou. Pro podkres volit spíš odzoomovaný záběr.
   Snímky se zapečenými popisky uvnitř (štítky čtvrtí, data) se na podkres nehodí: rozmazané popisky prosvítají jako
   šmouhy. Vybrat snímek bez nich, nebo popisek v rohu odříznout výřezem. Vzor:
   `kontext-2026-10-27-komise-osn-zlociny-proti-lidskosti-na-zapadnim-brehu/_cover_pipeline/cover.config.cjs`.

**Automatické pojistky (od 28. 10. 2026).** Body výše hlídá z velké části `tools/cover-generator.cjs` sám, takže
na oko zbývá motiv, sdělení a celkový dojem:
- **Text coveru z článku.** Schválený text coveru patří do frontmatteru článku: `coverTitulek` (zalomení přes `<br>`)
  a případně `coverPodtitulek`. Generátor ho vezme odtud; když konfigurace obsahuje jiný text, nevyrenderuje nic a
  ohlásí rozpor. Bez `coverTitulek` aspoň vypíše titulek článku vedle titulku coveru. Proč: cover k vyznamenáním
  zůstal se starým „dvakrát častěji“, i když se titulek článku změnil, protože text coveru byl ruční kopie.
- **Rozvrh a kontrola kompozice v každém formátu.** Generátor vyfotí motiv zvlášť bez textu a změří, jak světlé je
  místo pod každým textem. Na světlé části motivu dá drobnému textu (podtitulek, legenda) měkký podklad a titulku se
  štítkem stín kolem písmen. Když text leží na světlé ploše z velké části, zalomí ho užeji, aby skončil před motivem.
  Logo na světlém motivu zkusí přesunout do druhého dolního rohu. Za jednopísmenná slova dává nezlomitelnou mezeru.
  **Chybou** je jen to, co takhle opravit nejde, text mimo bezpečnou zónu (story: horních 250 a dolních 340 px) a
  OG nad 300 kB. **Upozorněním** je text nebo motiv v rohu štítku rubriky (homepage x ≥ 950, y ≤ 280) a prázdný pás
  přes výšku story a 4:5. Co generátor upravil, vypíše (↻), chyby a upozornění vyznačí do
  `_cover_pipeline/_kontrola-<formát>.png` (mimo git). Vědomou výjimku zapiš do konfigurace:
  `kontrola: { prekryv: true | ['legenda'] | { story: ['legenda'] }, duvod: '…' }`.
- **Razítko.** Generátor zapíše vedle konfigurace `<config>.razitko.json` (texty, titulek článku, otisky vstupů a
  obrázků, výsledek kontroly). Razítko patří do gitu. `apps/web/scripts/checkArticles.js` (před commitem i při buildu)
  podle něj zastaví cover, když se od renderu změnil titulek článku nebo `coverTitulek`, konfigurace či motiv bez
  nového renderu, obrázek mimo generátor, nebo když cover neprošel kontrolou. Covery bez razítka (starší, editor)
  se zatím nekontrolují.
- Zkušební render jinam, bez razítka: `node tools/cover-generator.cjs <config> --vystup <složka>`.

**Ponaučení z oprav (zapisovat sem, ať se chyby neopakují; co platí obecně, přenést do kapitoly *Kompozice podle
formátu*):**
- *31. 12. 2026 – mapy z hranic Eurostat GISCO: Tchaj-wan je součástí geometrie Číny.* Když se v mapě nebo glóbu obarví `CN`, obarví se i Tchaj-wan. Před obarvením ho oddělit do vlastní geometrie `TW` (skript `analyza-2026-12-23-kde-nejde-slavit-vanoce/_data_pipeline/oddel-tchajwan.cjs`).
- *27. 12. 2026 – Vánoce v Evropě: jedno slovo titulku barevně, otazník jako motiv.* Kateřina chtěla místo pestré mapy s girlandou tichý noční cover „Kam vlastně chodí Ježíšek?“: zlatý otazník nad Evropou, jehož tečkou je zářící Česko. Jedno slovo titulku se obarví přímo ve frontmatteru: `coverTitulek: "… <span style='color:#ffcf02'>Ježíšek?</span>"` (barva z palety). Kontrola textu i razítko značky ignorují a `title` zůstává bez značek. Motiv s mapou umístěný podle bodu (Česko na dané souřadnici a měřítko mapy, ne `fitExtent` rámce) se snáz skládá s textem. Pevnina v pravém horním rohu homepage generátor hlásí jako zásah do rohu štítku, i když jde jen o tichou mapu bez dat. Varování je v pořádku, pokud do rohu nezasahuje otazník ani hvězdičky. Při hromadném nahrávání na CDN s novou verzí jména (`-v4` → `-v5`) vytáhni číslo verze celým výrazem `s/.*-v([0-9])\.svg$/\1/`. Bez úvodního `.*` se do čísla dostalo celé jméno a na CDN vznikly soubory `-v0`/`-v-1`, které už nejde smazat.
- *29. 12. 2026 – Vánoce v Evropě: motiv nesmí působit jako útok, třpytky mimo linku.* Zkusili jsme místo otazníku hvězdu, která k Česku letí po stopě. I s hravou smyčkou ale připomínala dráhu střely s dopadem na střední Evropu, což v době válečných zpráv nejde. Kateřina se vrátila k otazníku. Pravidlo: motiv s pohybem k zemi (stopa, šipka, oblouk končící září) posuď i očima čtenáře zpráv. Když může vypadat jako útok, zvol klidný tvar. Titulek nemusí opakovat otazník, který už nese kresba („Kam vlastně chodí Ježíšek“ bez otazníku, otazník jen v motivu). Hvězdičky a třpytky kolem linky motivu do ní nesmí zasahovat ani svou září. Ověř to skriptem (nejmenší vzdálenost středu třpytky od bodů křivky > poloměr + rezerva), oko to v malém náhledu přehlédne. Barevný přechod přes mapu (Kateřina vybrala sytou karmínovou brand.7 `#c5143c` na západě → `brandNavy.8` na východě) svaž se zeměpisnou délkou (`x1/x2` = projekce 16° z. d. a 29° v. d.), ne se šířkou obrázku. Jinak je v širokých formátech, kde západ Evropy leží uprostřed plochy, červená vybledlá do fialova. Sytou barvu drž až zhruba po Francii (zastávka 0,3). U horního okraje přechod ztrať do tiché modré, aby nesplýval červený kicker „KONTEXT“. OG generátor ztmavuje levé ¾ pruhem pod textem. U plné barevné mapy ho vypni `ogScrim: false`, pokud text leží na tmavém moři.
- *26. 12. 2026 – hotová ilustrace s rámečky jako obrázek karty: okraj kvůli zvětšení při najetí (poslankyně ve Sněmovně).* Karty na webu při najetí myší obrázek zvětšují (`scale` 1,02–1,05 od středu, jinde až 1,1), takže ilustrace s rámečky těsně u kraje přišla o boční a spodní linku. Platí: ilustraci s rámečkem nebo důležitým okrajem zmenšit na 88 % a vycentrovat na plátno 1500 × 1200 v barvě jejího pozadí; před nasazením zkontrolovat simulací výřezu při zvětšení 1,1 (`analyza-2026-12-09-jak-snemovna-nasloucha-poslankynim`, `cover-web-ilustrace-v2.webp`).
- *21. 12. 2026 – volební mapa: barvy všech kandidátů, ne jen vítěze (Rumunsko 2024, cs i en).* Starý cover měl
  převzatou mapu s nápisem „ZRUŠENO“ přes ni (v angličtině nepoužitelný). Překreslena v
  `volby-rumunsko-2024-12-08-rumunsko-volby/_cover_pipeline/motiv.cjs` z hranic a vítězů obcí v SVG mapy z Wikimedia
  Commons (autor Cdrei, CC BY 4.0 → autor a licence v textu článku). Návrh „jen žlutá Georgescu × modrá ostatní“
  (rumunská vlajka) Kateřina odmítla: „proč máme jen dvě barvy“ – u volební mapy čtenář čeká všechny kandidáty.
  Platí: každý kandidát svou barvou z palety, nejbližší k barvě zdroje; legenda se jmény jako podtitulek
  (`inline-grid` dva sloupce); páska nesmí mít barvu žádného kandidáta (tady vínová brandDeepRed.8, karmín je Ciolacu).
  Varianty barev ukázat vedle sebe dřív, než se nasazuje. Anglická verze bere stejný motiv, mění jen slovo na pásce.
- *13. 12. 2026 – Profily F2.2: zrcadlit jen polohu, tahy neořezávat ani nedokreslovat (Dolly Parton).* Dolly kouká zleva doprava, ale text byl vlevo. Oprava: `zrcadlo: true` v `cover.config.cjs` (a `KRESBY_F22_ZRCADLO` pro hlavičku) přesune kresbu na druhou stranu a štítek, jméno a logo doprava; **kresba se nikdy nepřetáčí** („nepřetáčej ten profil“). Homepage: pravý horní roh patří štítku rubriky, jméno proto níž (y ≥ 290) a kresba menší (`f22Celek`). Když se pak pravý okraj obrázku ocitl uprostřed hlavičky, fialové tahy byly useknuté „podle pravítka“. První oprava (protažení posledního sloupce pixelů až ke kraji) byla špatně – Kateřina: „ne uměle dotahovat, ale neodsekávat“. Sítotisk F2.2 je kód v `DataTimes-F22-export.html` (funkce `bg`, tahy `mark()` mají vlastní zaoblené konce): vykreslit ho týmž kódem na širší plátno (Dolly 1620 px, tahy končí do 80 px za původním okrajem), levých 1500 px se musí shodovat na pixel. Svetr/portrét useknutý rámečkem exportu se nedokresluje. Vlastní barvy sítotisku jedné osobnosti = přepsat `inks[n]`/`shades[n]` při vykreslení, gradient na mřížce = radiální přechod od středu bloku; vrstvy pak do `f22Vrstvy` v konfiguraci coveru. **Od 13. 12. 2026 odpoledne platí sada F3.2 + portréty f5 – postup v `COVER-VIZUALNI-IDENTITA.md` → 10.2a; sítotisk vždy z nejnovějšího exportu beze změny, mění se jen portrét; ramena ze zdrojové kresby, nikdy z buňky exportu; náhledy před nasazením.** **Směr pohledu kontrolovat u všech kreseb najednou, ne jen u té, na kterou se přišlo** – Kateřina: „podle mě to nemáš nastavený nebo zkontrolovaný“ (Michelle Obama se dívala doprava a měla text vlevo). Kontaktní arch výřezů obličejů z `Profily/f22/portret/` + strana textu z `KRESBY_F22`; přehazovat jen jednoznačné případy (hlava i oči na jednu stranu), u pohledu zpříma nebo oči jinam než hlava se zeptat. Skript na širší vrstvy jedné osobnosti: `Profily/f22/skripty/siroky.py` (+ `render.cjs`, popis v README.txt) (vrstvy do `Profily/f22/{sitotisk,portret}/<slug>[-barvy]-siroky.png`, levých 1500 px se musí shodovat s původní vrstvou).
- *13. 12. 2026 – Profily F2.2: kompozice převzatá z návrhu nesedí na jiné rozvržení textu.* Export F2.2 měl kresbu na kraji kvůli jménu vedle ní; když jméno přešlo nahoru vlevo, Kateřina: „proč není vycentrovaný, zvětši ho až ke jménu“. Homepage a čtverec proto počítají celek z naměřeného okraje kresby (`people.json` → `portret`, `hlava_x`): hlava na střed formátu, temeno těsně pod jméno, kresba stojí na spodním okraji. Instagram 4:5: logo patří ke spodnímu okraji (y 1300) a portrét se sítotiskem nahoru (y 45), logo větší (54), mlha až pod rameny (150 px), jinak lidé „sesednou“ a nemají hrudník. Kresba useknutá už v exportu (Jackson bez krku) se skládá z celé původní kresby (`sloz-f22.py` → `ZVLAST`), krátké busty se doplní spodkem z exportu. Opravený webový obrázek jde na CDN pod novým jménem (`KRESBY_F22_SOUBOR`).
- *12. 12. 2026 – Profily: velikost a výška hlav měřením, pět motivů teček.* Kateřina z homepage: „Nečas je níž než Fiala
  a Pavel, Kováč má o třetinu větší hlavu než Jackson, Mečiar je utopený, není to bysta po ramena“ a „tvary teček jsou
  furt klon jednoho tvaru“. Příčiny: (1) kresby byly ukotvené spodkem a škálované šířkou, takže výška a velikost hlavy
  závisela na tom, jak je kdo nakreslený; (2) první rovný ořez řezal těsně pod rameny; (3) jeden recept skvrn pro všechny,
  tečky u okraje poloviční (useknutý okraj, kosočtverec podle mřížky), pod logem vyřezané obdélníkem. Oprava: ořez v2
  níž (`Profily/kresby/rovny-orez-v2.py`), oči a brada v `motivy.js → HLAVY`, generátor škáluje podle oko–brada
  a staví bradu do jedné výšky (`FACE`, `BRADA_OD_SPODU` v `profil-cover.cjs`); motivy nerve/kruh/mesic/pas/dvojice
  podle jména; okraj skvrny smoothstep k nule; kuličky u textu a loga se plynule zmenšují (`cover-generator.cjs`).
  Automatické měření hlavy podle šířky siluety selhává u dlouhých vlasů a OpenCV tu nemá detektor obličeje – oči
  a bradu odečíst z mřížky po 5 % ručně.
- *12. 12. 2026 – Profily: tečky podle The Nerve, jen jméno a logo, titulky jako příběh.* Vzor je portrét Stewarta
  Leeho na titulce thenerve.news (Kateřina: „pro portréty výrazně vhodnější“ než naše Svobodná média; „my to máme proti
  nim hrozně chudý“). `skvrnyKresby()` v `tools/profil-cover.cjs` (web: `skvrnyHlavicky()` v `sitotisk.ts`, stejný
  výpočet) kreslí čtyři skupiny teček: velké inkoustové od ramene k uchu na straně textu, drobné inkoustové nad hlavou
  na straně týlu, sloupec v **jasném odstínu barvy osobnosti** (`SVIT`, stejná škála palety, světlejší stupeň) z boku
  hlavy na sako a žluté #ffcf02 přes sako. Každá barva má jiný úhel mřížky (0°, 45°, 75°) jako skutečný sítotisk.
  Tvar **vždy ovál do ztracena** (Kateřina: „žádný hranatý překryvy“) – superelipsa a rovný předěl za/před kresbou
  vypadaly hranatě. Tečky smí přes vlasy a ramena, kolem obličeje je volný ovál, u něj se tečky plynule zmenší.
  Cover nese jen štítek, jméno a logo, **bez podtitulku na všech formátech** (`o.podtitulek: true` ho vrátí); postava
  je proto víc uprostřed (`KRESBA_ROVNE`), ať mají tečky místo z obou stran. Logo vždy **vlevo dole** na výšce konce
  límce košile u Babiše (čtverec 30 px nad spodkem, poměrně jinde; Instagram nad ořezem mřížky; story má logo pod
  jménem nahoře, dole by leželo přes obličej) – smí přes rameno, čitelné díky obrysu písmen (výjimka `prekryv: 'logo'`). Titulek článku je příběh,
  ne výsledek voleb na desetinná místa (Kateřina: „vyhrál o 0,5 % a propadl o 11 % je informace bezcenná“; vzor
  „Podle průzkumů by s přehledem porazila Trumpa. Do Bílého domu se ale vracet nechce“). Kresbu s chybou (pramen vlasů
  přes rameno u Michelle Obamy) neopravovat dokreslováním látky (vypadalo „prožrané od molů“): když chyba leží hlavně
  na průhledném pozadí, zmizí morfologickým otevřením masky vlasů (tenký pramen zmizí, masa vlasů zůstane) a linka
  ramene se o pár pixelů sníží pod jeho konec – žádný nový pixel; skript `Profily/kresby/michelle-obama-v2-pramen.py`,
  nová verze `michelle-obama-v2`.
- *12. 12. 2026 – Žádný rozpitý obdélník pod textem ani pod logem, cover pro web bez povídání.* Kateřina k Michelle
  Obamě: podtitulek přes vlasy s rozmazaným podkladem „vypadá jako poškozené vlasy“. Drobný text na motivu proto
  dostane **obrys kolem každého písmene** (`.obrys`: `-webkit-text-stroke` + `paint-order: stroke fill` v barvě pozadí –
  světlý pod tmavým písmem, tmavý pod světlým), nikdy blok `.halo`; logo nemá podklad vůbec, jen obrys písmen
  (`.logoObal`). Logo DataTimes.cz patří na každý obrázek (sdílení screenshotem). Cover pro náš web (homepage karta)
  profilu nese jen štítek, jméno a logo – krátký příběh je jen na OG a sítích. Postup: nejdřív portrét co největší,
  pak tečky, pak text. OG s rovným ořezem: text v celé volné polovině (sloupec 460 px od okraje), jméno na jeden řádek.
  Když náhodná strana pop teček padne do tmavých vlasů, zvolit rameno v oblečení: v configu `krk: 'vlevo'|'vpravo'`
  + `krkPosun`, ve webové hlavičce `pop` v `kresby.ts`. Hlavička profilu na webu (`ProfilHero`) je u všech profilů na
  béžovém papíře (#f8f6f0), busta sedí na spodní hraně, řada listů archivu je pod titulkem; kresby s rovným ořezem
  jsou na CDN v `shared/profily/kresby-rovne/`.
- *11. 12. 2026 – Profily: kresby s rovným ořezem, světlý papír a pop-art sítotisk.* Nová várka kreseb má celý hrudník
  useknutý rovně dole (`Desktop/Mahdalova & Skop/Profily/kresby/rovny-orez/<stejné jméno>.png`). `kresba()` v
  `tools/profil-cover.cjs` ji najde sama a pak kresba stojí spodkem na dolním okraji formátu (`KRESBA_ROVNE`, nic se
  nerozpouští), pozadí je náš světlý papír `#f8f6f0` s tmavým písmem a barva osobnosti žije jen v tečkách. Sítotisk
  (Kateřina: „žádný cikcak klikihák, tečky jsou fajn, využívej plochy, klidně z druhé strany hlavy a malinko do krku“):
  rastrová pole teček jen z palety – pole v barvě osobnosti u okraje za postavou, **svatozář** v barvě osobnosti za hlavou
  (drobné tečky u hlavy, ven větší, vykoukne z obou stran vlasů), žluté (akcent) tečky přes límec a rameno s
  `mix-blend-mode: multiply`, aby kresba prosvítala. Svatozář se na straně textu ořízne kousek za vlasy a ve story nad
  temenem, jinak leží pod písmem nebo pod logem; **kontrola generátoru překryv loga s tečkami ani s textem ve story
  nehlásí** – vždy zkontrolovat arch okem. Story s rovným ořezem: text nahoře, logo mezi textem a hlavou, postava
  (S 1250) přes celou šíři dole; větší postava tlačila logo do dlouhých podtitulků (Obama, Fischer, Gross). Kresba jen
  s hlavou bez ramen (Dolly Parton) se na rovný ořez nehodí – tečky „na krku“ padnou na bradu; její kopie je proto ve
  složce přejmenovaná a Dolly zůstává na staré kresbě. Postup: náhledy všech formátů přes `--vystup` (archy po formátech),
  teprve po schválení ostrý render, CDN pod novou verzí a URL ve frontmatteru.
- *26. 12. 2026 – Mapa cizí země má vždy podkres: moře, pobřeží a hranice sousedů (Izrael, Západní břeh, Gaza).* Samotné
  tečky obcí v prázdné ploše čtenář nezařadí. Kateřina: jemný podkres jako u osad na Západním břehu má být stejně i u voleb
  v Izraeli a u všeho kolem Gazy, na všech našich webech. Moře = pozadí coveru, souš `#2f325c` (krytí 0,7), hranice `#6267a3`,
  země, o které článek je, `#4c4f8e` s obrysem `#d2d8e9`, popisky zemí `#8f9dc9` s obrysem v barvě pozadí. Platí pro všech
  pět formátů i `cover-web`. Hranice z Natural Earth 1:10m, ořez skriptem do JSON. **Natural Earth kreslí Golany, farmy
  Šibáa a východní Jeruzalém jako Izrael, my ne:** Západní břeh podle obrysu OCHA, Golany čárkovaně s popiskem. Když je
  vidět okolí, kreslit všechny obce ve výřezu, neořezávat data dřív než mapu. Vzor (kód stejný pro češtinu i angličtinu):
  `analyza-2026-10-28-izraelske-volby-arabske-strany-rozhodnou/_cover_pipeline/motiv.cjs` + `_data_pipeline/podkres.py`.
- *26. 12. 2026 – Ve frontmatteru `coverImage` = `cover-web`, ne `cover-homepage`.* Vánoční článek vyšel s `coverImage` na
  `cover-homepage` (s titulkem), takže karty na webu měly titulek dvakrát a malou mapu. Kateřina: obrázek pro web je bez
  titulku, mapa co největší (okraje kontinentu se smějí oříznout). Na CDN proto patří i `cover-web` a do `coverImage` jde
  jeho URL; `cover-homepage` zůstává jen jako zdroj pro sítě. U motivu s mapou dát formátu `web` vlastní výřez
  (`motiv.soubory.web`) a `web: { celaPlocha: true }`. Popisky na mapě česky podle kategorií mapy v článku (Děda Mráz,
  Tři králové, Otec Vánoc), ne v původních jazycích.
- *11. 12. 2026 – Webový obrázek (cover-web) bez titulku, ale s logem.* Kateřina: na webu je titulek pod obrázkem, takže
  ho obrázek neopakuje; logo DataTimes.cz (kolečko + nápis) ale musí být na každém obrázku kvůli screenshotům – generátor
  ho dává vpravo dole (`web.bezLoga` jen výjimečně). Výchozí: legenda v řádku dole bez tmavého podkladu (halo dělalo na
  zářích „divný podkres“), motiv se sám zvětší do plochy nad ní. Kulatý nebo vysoký motiv (slunečnice, medaile, mřížka
  postav, SPD): `web: { legendaRadek: false, legendaXY: [960, 420], legendaSirka: 470 }` – legenda vpravo, motiv na celou
  výšku vlevo. Graf s drobnými popisky (genocida) potřebuje vlastní webovou vrstvu (`FORMATY.web` v `motiv.cjs`
  s větším písmem a osou) a `web.celaPlocha`. Záře jen pro web: `web.barvy` (poslankyně: úhlopříčka zleva zdola).
  Konfigurace bez `motiv.soubory` (motiv přímo v `motiv.svg`) bere pro web vrstvu homepage. Chybí-li `motiv-*.svg`
  (nejsou v gitu), nejdřív `node motiv.cjs` ve složce `_cover_pipeline`.
- *12. 12. 2026 – Webový obrázek se čte na malé kartě.* Na homepage je cover-web asi 4× menší, takže písmo 38–40 px
  je nečitelné (Kateřina: clo, Gaza, genocida). Legendu webu zjednoduš na 2–3 krátké položky bez přepočtů typu
  „1 balíček = 100 000 položek“ a dej jí `web.legendaPismo` kolem 58–60 px (tečky legendy rostou s písmem); popisky
  grafu ve vlastní webové vrstvě kolem 60 px, bez vedlejších řádků. Fotky před/po potřebují velké štítky s datem
  (Gaza: `extra` ve `foto.cjs`, data ze scrollytelling.yaml). Když vrstva homepage motiv na okraji usekne (půlkruh
  Sněmovny vpravo), nedělej to přes zvětšení – přidej formát `web` do `motiv.cjs` s motivem uprostřed a `web.celaPlocha`.
  Konfigurace jen se `svg` vrstvami (Gaza) se renderuje jen `… cover.config.cjs web`; celé přerenderování přepíše
  publikované covery – nejdřív zálohovat a porovnat.
- *11. 12. 2026 – Pozor na výchozí OG u starších článků.* Kdo přerenderuje celou sadu staršího článku, který spoléhal na
  tehdejší výchozí „čtverec s ušima“, dostane široké OG – u genocidy by usekl graf. Před uložením porovnej OG s
  publikovaným; když nesedí, dej do konfigurace `og: 'ucha'` (publikovaný vzhled zůstane). Změna konfigurace kvůli webu
  zneplatní razítko všech formátů – přerenderovat je a ověřit, že se liší jen o šum renderu.
- *11. 12. 2026 – Bezpečný čtverec OG zrušen, legenda webu v řádku.* Kateřina: titulek natlačený do středního čtverce
  (pět řádků, prázdné boky) kazil široký náhled na Facebooku, X a Bluesky kvůli ořezu ve WhatsAppu a Signalu – OG
  je teď přes celou šířku (FORMATY.og box x 70–1130, „uši“ jen na `og: 'ucha'`, legenda pod textem i bez
  `legendaOg`). Webový formát je naležato, šířku využít: `web: { legendaRadek: true, legendaXY, legendaSirka,
  legendaPismo }` dá položky legendy vedle sebe; motiv pak zmenšit tak, aby dole zbyl pruh (osadníci: mapa
  sc 700, legenda 34 px ve dvou řádcích). Jedna dlouhá položka legendy se nedělí do dvou položek (mezera mezi nimi
  vypadá jako chyba); radši menší písmo nebo širší pruh.
- *11. 12. 2026 – Webový náhled `cover-web.png` (formát `web`, 1500 × 1200) a OG uložené pod špatným jménem.* Kateřina: obrázky na webu (karty na homepage, v rubrikách, štítcích) mají být jen vizualizace bez titulku a loga, s legendou, aby dodávaly informaci, a mají vyplnit plochu. Generátor proto má formát `web` (`bezTextu`): motiv se změří a sám zvětší do největší volné plochy, legenda zůstává (`c.web.legenda` = zalomená verze, `c.web.legendaXY` = poloha, `c.web.celaPlocha` = motiv bez zmenšení, když motiv kreslí přes celý formát). Úzký tvar bez okolí (Západní břeh) v malé kartě nepoznáš („vypadá jako embryo“): u map přidat tlumené okolí s popisky (sousední státy z Natural Earth, výřez v `okoli.json`), ne zeměkouli se šipkou. Legenda musí říkat, co čtenář vidí: velká kolečka osad jsou města, proto „izraelská města a obce“, ne „osady“. Při té práci vyšla najevo chyba: OG „čtverec s ušima“ se ukládalo jako `cover-square.png` a čtverec ho hned přepsal, takže `cover-og.jpg` se neobnovil. Název souboru se teď bere vždy z vlastního formátu; u coverů vyrenderovaných mezi 28. 10. a 11. 12. 2026 s výchozím OG zkontrolovat, že `cover-og.jpg` odpovídá aktuálnímu textu.
- *10. 12. 2026 – Poslankyně ve Sněmovně: zvýraznění slov v podtitulku.* Kateřina chtěla „hluk v sále“ zvýraznit decentně. Funguje tenké podtržení v barvě motivu: ve frontmatteru `coverPodtitulek` obalit slova do `<span class="podtrzeni">…</span>` (barva přes `--zvyr`, výchozí #f76800). Nízký podkres (marker) pod písmem vypadal na tmavém pozadí ošklivě, proto ho generátor nemá. Razítko i kontrola textu značky ignorují.
- *7. 12. 2026 – Profily: roztřepený spodek bysty a story.* Kateřina: roztřepení ramen a hrudníku je „strašně ošklivý“ a moc nápadné. Kresba se proto v `tools/profil-cover.cjs` → `kresba()` od hrudníku dolů rozpouští do pozadí (svislá maska `ZTRACENI` 0,64–0,97 strany kresby × eliptická maska, která ztlumí i konce ramen; obličej zůstává plně viditelný). Story 9:16 má vlastní rozvržení: nahoře štítek, pod ním portrét přes celou šíři (`KRESBA_STORY`), do jeho rozpuštěného spodku velké jméno (108 px), pod ním příběh a logo; vše v bezpečné zóně 250–1580 px. Staré `uprava.story` se u kreseb už neuplatní (doladění story jde přes `upravaStory`, `storyNahore: false` vrátí staré rozvržení). Strana textu: hlava i oči zleva doprava → text vpravo; když se rozchází pohled a natočení těla, rozhoduje dominantní natočení těla (Pellegrini). Přegenerováno všech 42 kreslených profilů.
- *6. 12. 2026 – Profily: kresba v JPG s vykreslenou šachovnicí.* Kresba Michaela Jacksona přišla jako JPG; šedobílá šachovnice „průhlednosti“ byla nakreslená přímo v obrázku (JPG průhlednost neumí). Nestačí odstranit pozadí od okrajů: zůstanou kapsy šachovnice a bílého papíru mezi prameny vlasů a prohnou se i do bílé košile (Kateřina: „vypadá to špatně a neesteticky“). Postup: pozadí = světlé oblasti spojené s okrajem + uzavřené kapsy s plochou šedou šachovnice (tužka je zrnitá, šachovnice dokonale rovná), bílý papír zprůhlednit podle jasu jen v pásu u vnějšího obrysu, obličej, límec a košili nechat neprůhledné; pak kresbu **zesvětlit** na tón ostatních kreseb (černá ≈ 45, střední tóny výš), jinak je kontrastnější než zbytek řady. Výsledek vždy zkontrolovat na barvě karty vedle jiné kresby řady a ve zvětšeném výřezu vlasů a košile. Pozor na kresbu, která končí rovnou hranou těsně pod kravatou: v covery story a v hlavičce je spodek vidět jako díra (Kateřina: „dej toho víc pod kravatu“). Spodní pruh od hrudi se natáhne po celé šířce až k okraji a ukončí nepravidelně; zrcadlení řádků ani vodorovné vyblednutí nefungují (zrcadlo dělá souměrné artefakty, vyblednutí uřízne kravatu). Skript: `Desktop/Mahdalova & Skop/Profily/kresby/michael-jackson-odsach.py`. Kontrolní srovnání s jinou kresbou posílat vždy z FINÁLNÍHO souboru, ne z meziverze. Od kreslíře si příště říct o PNG se skutečnou průhledností a s rameny dost pod kravatu.
- *30. 11. 2026 – Profily: kreslené karty a hero bez zdvojení.* Řada přechází na tužkové kresby (transparentní PNG, zdroj `Desktop/Mahdalova & Skop/Profily/kresby/`). Cover = karta: `kresba()` v `tools/profil-cover.cjs`, jméno = `coverTitulek`, krátký příběh = `coverPodtitulek`, kresba bez masek, text tam, kam se kresba dívá. Na webu je hero hlavička profilu (`ProfilHero`) zároveň záhlavím článku: štítek + titulek článku jako jediný H1, pod ní se titulek neopakuje (`ArticleRenderer hideTitle`); krátký příběh do hlavičky nepatří, zdvojil by titulek (Kateřina: „dublují se nápisy“). Jméno se v hlavičce vynechá, když ho titulek obsahuje. Listy archivu profilů leží v řadě POD kresbou (kresba na nich stojí jako na polici), nikdy za obličejem v pozadí (Kateřina 1. 12. 2026). Text vpravo od kresby lícuje vpravo (štítek, jméno, příběh i logo zarovnané doprava), text vlevo lícuje vlevo. Rozhoduje natočení hlavy, ne jen zorničky: Kneissl a Pellegrini mají hlavu natočenou doleva, proto text vlevo (Kateřina 1. 12. 2026). Listy archivu mají vlastní světlý odstín škály pozadí (BARVY_LISTU v kresby.ts), ne akcent štítku a jména – jinak splývají (Kateřina 1. 12. 2026). Velikost kresby podle formátu (Kateřina 5. 12. 2026): homepage 5:4 (karta na webu a v přehledu řady) zůstává střídmá, hlava nahoře se stejným okrajem jako ostatní; čtverec, OG, 4:5 a story mají hlavu co největší a ramena smí uříznout spodní okraj (KRESBA v profil-cover.cjs). Text profilu leží vždy na čistém pozadí bez podkladu – když generátor hlásí „podklad pod textem“, posuň nebo zmenši kresbu (`uprava` v konfiguraci), podklad nenech. Kresba jen s hlavou bez ramen (Dolly Parton) potřebuje `uprava` pro každý formát. Barvy karet (Kateřina 5. 12. 2026): vedle osmi nejtmavších schémat je osm pestřejších středních odstínů z palety (losos, karmin, ruzova, purpur, oranzova, modra, tyrkys, zelena; BARVY v profil-cover.cjs = BARVY_PROFILU v kresby.ts); **barva karty se řídí stranickou příslušností** (Kateřina 5. 12. 2026): ODS, SDKÚ-DS, HZDS, DÚ, Demokraté a FPÖ modré, ČSSD oranžová (Paroubek losos, Gross oranzova, Sobotka cihlova, Špidla oranzova), Gašparovič červená (karmin); odstín nemusí být totožný – strany samy odstíny měnily, bereme různé modré z palety (modra, modra2, navy, navy2, navy3, kralovska, teal, tyrkys, oceanska). Bez strany (Dolly, Kneissl) nebo s nedoloženou barvou strany (Schuster, SOP) volná barva z palety. Stranu a barvu ověřit u zdroje (wiki infobox, logo). Řadu dělá poznatelnou stejná kompozice, štítek PROFILY a kresba, ne jedna barva. Kresbu lze vyměnit (Topolánek z doby konce funkce, ne nemocný) – na CDN vždy pod novým jménem (`-v2`). OG profilů (Kateřina 5. 12. 2026: „není bezpečně na středu“): nestačí, že text a logo leží v x 320–880 – ve středním čtverci 630 (ořez WhatsApp/Signal) musí být vidět i **celý obličej**. Kresba proto v OG sedí u středu (S 660, obličej kolem x ≈ 770 při textu vlevo) a text je úzký sloupec (šířka 250) v druhé půlce čtverce. Kontrola: arch OG s vyznačeným čtvercem a výřezem pro všechny profily. Pozor: hlášení generátoru (↻ podklad, ⚠) se vypisuje až ZA řádkem formátu, kterého se týká.
- *30. 11. 2026 – Profily: text tam, kam se dívá portrét; fotky co největší.* Kateřina: portréty v řadě Profily
  byly zbytečně malé, Kneissl měla uříznutou hlavu, Thiel byl zbytečně oříznutý a Moravčík, Tošovský, Trump
  a Nečas se dívali z coveru ven. Pravidla: (1) obličej nese cover – hlava (temeno → brada) má na homepage
  ~600 px z 1200, temeno vždy uvnitř plátna; titulek nikdy přes oči a obočí (čelo a vlasy smějí), jméno přes
  hrudník, logo nikdy přes tvář. (2) Kdo se dívá nebo má obličej natočený doprava (z pohledu diváka), má portrét
  vlevo a štítek s titulkem vpravo; přímý pohled a pohled doleva = text vlevo. Fotku nikdy nezrcadlit, zrcadlí se
  rozložení. Titulek vpravo zarovnaný doleva (zkoušeno na Trumpovi: zarovnání doprava dělá zubatý levý okraj
  u obličeje) a na homepage začíná pod rohem štítku rubriky (y ≥ 290); logo pak v pravém dolním rohu, jméno vlevo
  přes hrudník. (3) Kompozice je pro celou řadu jedna, v `tools/profil-cover.cjs`: konfigurace profilu jen popíše
  fotku (`hlava: { x, temeno, brada }` v podílech fotky, z nich se počítá zvětšení ve všech formátech), barvu
  a `const STRANA = 'vlevo' | 'vpravo'`; titulek se bere z `coverTitulek` a zalamuje se sám do pevné šířky
  sloupce (generátor: `rozlozeni[].sirka` → `text-wrap: balance`), velikost písma podle délky – nový titulek stačí
  znovu vyrenderovat. Neklidné nebo světlé pozadí schová `vineta` (elipsa kolem hlavy a ramen), lidi okolo
  `okno`; nápis za hlavou (Kneissl) odřízne `okno` a vlasy nad ním ukáže `vrsek` (elipsa kolem temene). Ve story
  fotka dole mizí nad logem (`dolu`), jinak logo padne na světlou košili.
- *17. 11. 2026 – barva pozadí podle tématu (clo na balíky z Číny).* Záře pozadí nejsou automaticky karmínová ×
  navy: na homepage jich pak bylo moc a u Číny červeno-modrá nesedí. Barvu záře volit podle tématu z palety, ne
  podle vlajky (Čína: tyrkysová brandTeal.6 `#0e839e` × brandTeal.8 `#044d5e`, podtitulek brandTeal.1). Akcent
  motivu ladit s pozadím: karmínové balíčky na tyrkysové Kateřina vzápětí vrátila, zůstaly žluté brandYellow.6
  `#ffcf02` s obrysy brandTeal.5 `#1a9fbd` (páska brandYellow.9). Před renderem se podívat, jaké barvy mají
  covery sousedních článků na homepage.
- *1. 11. 2026 – první covery na CDN (osadníci na Západním břehu).* Covery se do gitu necommitují
  (`docs/technicke/media-cdn.md`): generátor je vyrobí do `images/` u článku, `.gitignore` článku tu složku
  i vykreslené motivy (`_cover_pipeline/*.svg`, `*.png`) vynechá, pět souborů se nahraje
  `scripts/upload_media.py` do `datatimes-cz/articles/RRRR/MM/<slug>/` a frontmatter odkazuje na URL
  (`coverImage`, `homepageImage`, `ogImage`, `squareImage`, `instagramImage` a nově `storyImage`).
  `checkArticles.js` u adres `https://media.datatimes.org/` nehledá soubor, ale žádá všech pět polí a OG v JPEG.
  Na Windows tři pasti: (1) klíče musí ležet v `%USERPROFILE%\.datatimes-media.env` – Poznámkový blok přidá
  `.txt` a skript je pak nenajde; (2) v Git Bash spouštět s `MSYS_NO_PATHCONV=1` a cestu `--target` mít
  v proměnné ověřené předem – prázdná proměnná udělala z `/cover-og.jpg` klíč `C:/Program Files/Git/cover-og.jpg`;
  (3) `.webp` nahraný z Windows dostal typ `application/octet-stream` (Python ho na Windows nezná).
  Opraveno týž den ve skriptu: má vlastní tabulku typů (`.webp` → `image/webp`, `.svg`, `.avif`, `.mp4` …),
  takže WebP z Windows už jde, a `--target` prázdný, s lomítkem na začátku nebo s dvojtečkou (`C:/…`, URL)
  odmítne chybou místo nahrání. Ve výpisu kontrolovat `content_type` a `edge_content_type`. Square, Instagram
  a story dál PNG – Instagram WebP nebere.
  Hlídání binárek (nově přidaný obrázek či video v commitu = odmítnuto) běží v obou nastaveních
  `core.hooksPath`: `scripts/git-hooks/pre-commit` volá `.githooks/pre-commit`. Doporučené je
  `scripts/git-hooks` (jen tam běží i čas publikace, `checkArticles` a LFS pre-push). Výjimka:
  `ALLOW_MEDIA_COMMIT=1 git commit …`, ne `--no-verify` (ten vypne i kontrolu článků). Podrobně
  `docs/technicke/media-cdn.md`, kapitola 6.
- *30. 10. 2026 – anglické covery DJS s logem DataTimes.org.* Delší nápis loga (o znak) stačí k tomu, aby logo
  sáhlo na motiv: u Žen na radnicích leželo logo přes řádek hejtmanů (ve čtverci a tím i v OG „čtverec s ušima“),
  opraveno posunem řádků výš. Po změně loga projít všechny formáty, nejen homepage. Převod českého coveru s koláží
  (matky předškoláků): koláž vyříznout jen z čisté plochy bez textu (`_cover_pipeline/kolaz.jpg`) a vložit jako
  `<image>` do SVG motivu (`motiv.typ: 'svg'`), texty a pruhy přes `rozlozeni` vedle koláže.
- *29. 10. 2026 – OG naležato u tří datových coverů (Miliarda za volby, slunečnice, větrníky).* Staré OG měly text
  na středu přes ztlumený motiv, nebo motiv rozdělený do krajů; výchozí „čtverec s ušima“ zase nechal motiv malý
  a boky prázdné. Přeskládáno: motiv do středu, texty jako bloky kolem, vše ve čtverci s vůlí 35 px (první verze
  měla text přesně na hraně čtverce, ve WhatsApp ořezu pak písmena seděla na okraji). Legendy zjednodušeny (jen
  zvýrazněná kategorie; společné slovo jako nadpis). Pravidla jsou v kapitole *Kompozice podle formátu*.
- *29. 10. 2026 – volební mapa Srbska (Kosovo) a barvy uskupení.* **Sporná území v mapách voleb:** když volební komise vykazuje hlasy i za území, jehož příslušnost nepřebíráme (Kosovo u srbských voleb, Krym u ruských), hlasy zakreslit, ale území odlišit: vlastní čárkovaná hranice, bez stínu státu, poloprůhledné značky a popisek se šipkou. Šipka musí končit uvnitř území, ne u sousedních značek (ve story u Srbska nejdřív mířila na Preševo). Ověřit, kde se fyzicky volilo: voliči z Kosova hlasovali ve Vranji, Rašce, Kuršumliji a Tutinu, kolečko proto stojí v obci zápisu a text to říká. **Barvy uskupení:** zjistit jejich dominantní barvu (oficiální web, logo) a vzít nejbližší odstín naší palety; trikolory podobné ruské nedávat v sytých vlajkových odstínech vedle sebe (studenti brandDeepRed, SNS brandRoyalBlue; motiv `volby-srbsko-2026-10-26-studenti/_cover_pipeline/motiv.cjs`).
- *28. 10. 2026 – medaile z teček (státní vyznamenání, ženy a „Komu prezidenti dávají medaile“).* **Využít prostor:** motiv nenechávat v pravém dolním rohu, posunout ho výš a blíž k textu a zvětšit, dokud stuha/okraj nenarazí do titulku, legendy, loga nebo zóny štítku rubriky. Dlouhý podtitulek rozdělit na dva řádky (`<br>`), aby se uvolnilo místo. Rozložení ladit **zvlášť pro každý článek**, když se liší délka titulku nebo legendy (třířádkový titulek → medaile níž; delší legenda ve story → medaile níž, logo nesmí ležet na motivu). Po každé změně zkontrolovat všech pět formátů na kontaktním archu, ne jen homepage. **Legenda patří jen k motivu, který vysvětluje:** „uprostřed Havel, na okraji Pavel“ ke cover s barvami prezidentů, ne ke coveru žen; údaje (1995–2025) psát v obou sesterských coverech stejně. **Barvy pohlaví bez stereotypu:** ženy světle béžová (background.2) na modré medaili mužů (brandRoyalBlue.6), obojí z trikolóry stuhy. Homepage GIF (pomalé problikávání žen, 45s cyklus, každá tečka jednou) vzniká z `animace.config.cjs` přes `medaile()` z motiv.cjs; delší GIF než 8 s jen výjimečně (`gif.delka`), hlídat velikost (~5 MB).
- *28. 10. 2026 – automatické pojistky (vyznamenání, Brazílie).* Story k vyznamenáním: legenda přes bílý pruh stuhy,
  logo přes spodek medaile, starý text titulku. Kateřina: mírný přesah textu přes motiv je v pořádku, jen musí být
  čitelný (podklad, stín, lehký fading). Proto kontrola měří světlé místo pod textem, ne dotyk. Záře pozadí se
  nepočítá: **bílý titulek na zlaté záři u Brazílie svítí a funguje**, kdežto pokus dát pod titulek „Proč vyhrál
  Lula“ tmavý ink blue blok vypadal ošklivě a nefungoval. Pod velký titulek nikdy tmavý obdélník, nanejvýš stín
  kolem písmen. U Brazílie lze příště vyzkoušet slabší podbarvení podtitulku uprostřed mapy (podklad je tam
  tmavý přechod ze žluté do modré).
- *28. 10. 2026 – covery kapitoly Demografie (speciál Data pro budoucí premiérku), systém bez fotek.* Generátor je `apps/web/app/specialy/data-pro-budouci-premierku/_cover_pipeline/covery.cjs` (zadání deseti coverů v `DEF`, motivy v `MOTIVY`): nahoře velké logo speciálu (hlava s tečkami) + „Data pro budoucí premiérku“, vpravo nahoře štítek „Analýza • Kapitola 1 Demografie“, pak velký titulek (hlavní sdělení), podtitulek **bez tečky** (je to statement, ne věta), jeden motiv z čísla článku, dole logo DataTimes.cz. Barva dat = barva kapitoly z `dpbpChapters.json` (kapitola 1 vivid red `#de1743`), pozadí ink blue se zářemi. Popisky motivů musí být srozumitelné bez čtení článku („dnes: 128 dětí na 100 žen“, ne „chybí do 210“), titulek ukazuje souvislost s Českem. Dlaždice kapitoly berou obrázek z `image` v `_meta.json` (má přednost před `coverImage` ve frontmatteru, který je OG ke sdílení); staré `pout-*` covery se už pro dlaždice nepoužívají. Starší pokusy (fotky z mobilu pod oponou, kontura hlavy přes celou výšku, tečkové postavičky) Kateřina zamítla: přeplácané, bez jasného sdělení.
- *27. 10. 2026 – převod pěti starších coverů k Izraeli/Gaze do formátů a cover článku o komisi OSN.* Opakované
  chyby, ze kterých vznikla kontrola výše: titulek přes obrys mapy ve čtverci a OG (komise OSN, opraveno menším
  titulkem a posunem mapy); story se sochou Spravedlnosti, kde socha končila u dolního okraje a logo leželo přes
  nohy; pás satelitního snímku Gazy s viditelným zapečeným štítkem „únor 2026“; koláž s přechodem nahoře, který
  ztmavil hlavy dětí, a výřezem, který usekl tweet; story s malým pásem fotky a prázdnou navy plochou. Kateřina navíc
  četla vínové výplně zón v kontaktním archu jako součást obrázku, proto `tools/kontaktni-arch.cjs` kreslí zóny jen
  čárkovaně. Koláž ze screenshotů: prvky zapečené v jedné fotce (výstřížek Guardianu ve fotce BBC) přesunout nejde,
  pod nimi nejsou pixely. Zachovat původní rozložení koláže a vzít ji celou (i s přečnívajícím tweetem), mimopaletový
  podklad zdroje zakrýt ink blue; zvětšený výřez tweetu přes roh zakryl titulek BBC „warning“ (vzor `maska()` v
  `kontext-2025-05-22-bezpodminecna-podpora-izraele-poskozuje-nasi-bezpecnost/_cover_pipeline/cover.config.cjs`).
  Vzor fotky v pásu s přechody: `_cover_pipeline/foto.cjs` u článku
  `analyza-2026-08-25-evropske-soudy-a-nenavist-palestinci-izraelci` (story: výřez nad závojem, socha nad logem).
- *26. 10. 2026 – článek speciálu Data pro budoucí premiérku bez obrázku v rubrice Volby.* Články speciálu
  (`_content/*/articles/*.mdx`) mají jako `coverImage` jen poutač speciálu 1200×630; do homepage a rubrik je
  `components/common/getDpbpArticles.ts` dřív posílal bez obrázku. Teď bere `homepageImage` (absolutní cesta).
  Sada pěti formátů se generuje do `_articles/data-pro-budouci-premierku-02-demografie/images/cover-<slug>/`
  (vzor `_cover_pipeline/15-volicska-zakladna.config.cjs`) a do mdx se doplní `homepageImage`,
  `squareImage`, `instagramImage`.
- *26. 10. 2026 – fotky politiků (Merz, Putin, billboard): kompozice ve všech formátech.* Každý formát kontroluj
  zvlášť ve velkém náhledu (homepage, čtverec, 4:5, story vedle sebe ve výšce 960 px), ne na malém archu.
  - Fotku ukotvi na obličej: `podkres(…, { bod: { fx, fy, X, Y, sirka, pomer } })` posadí bod obličeje na (X, Y).
    Hlava nikdy pod textem, logem ani přechodem. Titulek s pruhem patří na úroveň hrudníku, ne přes hlavu.
    Logo nikdy přes tváře nebo krky („šála“): pás fotky pod titulkem a logo pod ním.
  - Ve story dej text nad fotku, nebo fotku nad text. Nikdy přes sebe.
  - Titulek raději na méně řádků menším písmem (`pro.story.titulek` + `format.story.t`) než tři řádky přes motiv.
  - Barvu nese pruh titulku → pozadí čisté ink blue bez záře (záře zhoršila čitelnost karmínového štítku).
  - Široké OG (`og: 'siroky'`, `ogScrim: false`): text ve středním čtverci, postava zasahuje do čtverce zprava.
    Text smí na rameno, nikdy na obličej. Stejné mezery mezi štítkem, nadtitulkem, pruhem a podtitulkem:
    `mezery: { og: [a, b, c] }` (px). Logo na úrovni spodního okraje fotky.
  - Zdrojová fotka může mít hlavu uříznutou už sama (Merz: temeno v horní řadě pixelů). Pak pomůže jen
    neořezaná fotka; nedomalovávat.
  - Štítek na světlé fotce: `kickPodklad: '#101432e6'`.
  - Když se Kateřině líbí původní cover (Die Linke), nepřepracovávat. Jen ho převést do chybějících formátů
    stejným skriptem (`_cover_pipeline/cover.cjs`). Před převodem ověř, který cover myslí: u kalkulačky „míří
    do obcí“ chtěla už hotovou verzi s mapou, ne původní logo.
- *26. 10. 2026 – dva sousední články se stejným motivem (STOP s dlaní × STOP s rukama).* Než motiv navrhneš,
  podívej se na covery článků se stejnými tagy (zvlášť ty, které se ukážou v related boxu vedle sebe). Stejný
  nápad dvakrát v řadě karet působí jako duplikát. Starší článek o znásilnění dostal tečkovou slunečnici
  (100 teček, 11 karmínových = oběti, které šly na policii), vzor
  `analyza-2026-10-08-znasilneni-nahlasovani-objasnenost-a-tresty/_cover_pipeline/motiv.cjs`.
- *26. 10. 2026 – OG s mapou (Brazílie, proč vyhrál Lula).* Vycentrovaný OG s mapou jako slabým pozadím nestačil:
  text zarovnat doleva od levého okraje středního čtverce a mapu dát do jeho pravé části, **celou uvnitř čtverce
  285–915 px**, jinak messengery ořežou nejdůležitější body (velká města na východním pobřeží). V configu
  `format: { og: { stred: false, box: [285, 50, 915, 580] } }` a mapa přes `mapaPozice.og` (od 29. 10. text s vůlí
  od x 320, viz *Kompozice podle formátu*; vzor
  `volby-brazilie-2026-10-26-proc-vyhral-lula/_cover_pipeline/`).
  Když motiv vpravo dole zakrývá logo (jih Brazílie), `logoPodLegendou: true` dá logo vlevo dolů a legendu o dva
  řádky výš nad něj (ve všech formátech). Barvy bodů na mapě cizí země mohou nést její vlajku (Brazílie: žlutá
  brandYellow.6 × zelená brandEmeraldMint.6 na modrém podkladu).
  Jemné posuny v jednom formátu: `format: { square: { podDolu: 2, legNahoru: 2 } }` posune podtitulek o 2 řádky
  níž a legendu o 2 řádky výš (vyplní volnou plochu vlevo). Mapu jako podkres zvětšovat tahem za roh proti
  nejdůležitějším bodům (u Brazílie levý horní roh, pravý okraj drží města na pobřeží), klidně až k titulku.
- *25. 10. 2026 – fotka jako motiv pod navy závojem (bingo, STOP s dlaní místo „O“).* Podkladová fotka nesmí mít
  viditelný rámeček: okraje maskovat obdélníkem s Gaussovým rozmazáním (`motiv.typ: 'svg'`, vzor
  `analyza-2026-10-21-bingo-domaci-a-sexualni-nasili/_cover_pipeline/motiv.cjs`) a pod světlé partie u okraje
  (tričko, čelo) dát navy přechod. Kontrolovat výřezem se zesíleným kontrastem ve všech formátech. Ruční obrys
  (lasso) ruky ve fotce nesedí podél prstů ani po přichycení na hrany. Pozadí za rukou tlumit jen měkkým přechodem
  bez obrysu. Zvýšený kontrast a teplý tón fotky se neosvědčily, ruka zůstává v přirozené barvě. Písmena motivu
  v karmínové #de1743. Písmena motivu (bez dlaně) centrovat svisle na střed mezi spodní okraj podtitulku a horní okraj
  kolečka loga (měří `zmer.cjs`), dlaň zůstává na svém místě. Konečky prstů nesmí zasahovat pod podtitulek, jeho halo je usekne.
- *24. 10. 2026 – jméno místa patří přímo na mapu (Mariánské Lázně, kupování hlasů).* Když cover stojí na jednom
  zvýrazněném místě, Kateřina chce jeho název u tečky, ne jen ve štítku nebo v legendě v rohu. Generátor umí
  `popisek` u bodu (`motiv.body: [{ lon, lat, k, popisek: 'Mariánské Lázně' }]`): Plex Sans s obrysem v barvě pozadí,
  vpravo od tečky, v OG pod ní (jinak naráží do titulku uprostřed). Téma kauzy (např. „Podezření na kupování hlasů“)
  patří do štítku coveru.
- *24. 10. 2026 – v OG coveru zmizela mapa ČR (referenda o větrnících).* Generátor i vzorové `motiv.cjs` u OG
  tečkovou mapu tlumí (tečky 0,35, `opacityOg` 0,45), takže zůstaly jen značky obcí a obrázek nedával smysl.
  Když motiv stojí na tvaru republiky (body obcí, ikony v místech), musí být mapa čitelná i v OG: tečky plně,
  `opacityOg: 1`. Čitelnost textu drží halo generátoru. OG kontrolovat vedle homepage, ne jen samotný.
  (Rozvržení OG s textem na středu bylo 29. 10. nahrazeno, viz *Kompozice podle formátu* → OG.)
- *23. 10. 2026 – cover kapitoly Demografie (speciál Data pro budoucí premiérku).* U karet speciálu je štítek rubriky na dlaždici vpravo na úrovni titulku (`DpbpArticleCard`), ne jako červený oválek přes obrázek, takže zóna x ≥ 950, y ≤ 280 zde odpadá. Cover kapitoly: nahoře zleva logo speciálu (hlava s tečkami, otočená doprava) a „Data pro budoucí premiérku“ v jednom řádku, pod tím „Kapitola 1 • Demografie“, pak velký titulek; krémové pozadí jako na webu. Dětský graf plodnosti (děti na bodech grafu) je zdroj `plodnost-3.webp` z karty článku, ne SVG náhled (ten se v prohlížeči nenačte). Dlaždice kapitoly umí vlastní `image` + `imageAspect` a `showOpener` v `_meta.json` (úvodní článek jako první dlaždice).
- *16. 10. 2026 – titulek se v každém formátu lámal jinak (ODS a Piráti).* Titulek coveru má mít ve všech pěti
  formátech stejné zalomení. Řádky určit ručně přes `<br>` a kde se řádek do užšího formátu nevejde (typicky
  story), zmenšit jen jeho titulek přes `format: { story: { t: 88 } }` v `cover.config.cjs`. (Podtitulek a legenda
  se smějí v jednom formátu zalomit jinak, když to rozvržení potřebuje, viz *Kompozice podle formátu*.) Na kontrolním listu
  projít všechny formáty vedle sebe. Rivalské strany (ODS × Piráti) v titulku nesčítat do jedné věty, každá dostane
  vlastní údaj („ODS ztratila / čtvrtinu zastupitelů, / Piráti rovněž“).
- *15. 10. 2026 – „v“ na konci řádku v titulku karty na sítě.* Karty a dlaždice vykreslované mimo web (Playwright
  šablony v `_cover_pipeline/`, např. `karty.cjs`) nejdou přes `fixCzechTypography`. Titulky a podtitulky v nich
  proto prohnat vlastní funkcí, která za jednopísmenné předložky a spojky (v, k, s, z, o, u, a, i) dá nezlomitelnou
  mezeru, a v kontrolním listu projít zlomy řádků ve všech formátech.
- *14. 10. 2026 – useknutý titulek v boční kartě titulky („Kdo zůstal doma“).* Cover byl v pořádku; chyba byla
  v kartě, která se u dlouhého titulku protáhla a náhled ořízla na střed. Opraveno v komponentě (boční karty
  cover 5:4 nikdy neořezávají, viz `packages/ui/DESIGN.md` → *Hero side cards*). Při podobné chybě nejdřív
  porovnat soubor v repu s webem a změřit rámeček karty, teprve pak sahat na cover.
- *14. 10. 2026 – ikona přes štítek a titulek (kalkulačka, čtverec/IG/story).* U dlouhého titulku generátor
  nehlídá kolizi ikony s textem. V kontrolním listu projít **všech pět formátů**, nejen homepage, a kolizi
  řešit přes `ikonaPozice` v cover.config.cjs. (Kalkulačka zatím neopravena – čeká na revizi coverů v UKOLY.md.)
- *14. 10. 2026 – obrázek v kartě nejde otevřít v nové kartě.* Obrázek karty patří do `<img>`, ne do CSS
  `background-image`, a vrstvy nad ním (gradient, titulek) mají `pointer-events: none`; karta zůstává odkazem.
  Platí pro karty článků (`ArticleCard`) i speciálů (`SpecialsHero`).
- *14. 10. 2026 – OG obrázky speciálů.* Sítě a messengery SVG neumějí (klima, KVIFF, Svobodná média měly SVG,
  investigace odkaz na neexistující JPG, DPBP žádný). OG speciálu = obrázek jeho karty na titulce, vyrobený
  `tools/specials-og.cjs` do `public/images/specials/og/<název>.jpg`; po změně obrázku karty skript spustit znovu.
  Boky 1200×630 jsou **gradient od barvy kraje do nejtmavšího odstínu téže škály palety** – nikdy rozmazaná ani
  protažená kopie obrázku (působí zdvojeně a rušivě, Kateřina).
- *14. 10. 2026 – karta speciálu Volby 2026.* Logo DataTimes.cz samotné jako kolečko, bez dlaždice, obrysu
  i stínu; za ním tři světla v barvách jeho částí (červené, bílé, modré).
- *14. 10. 2026 – nový obrázek „není vidět“ ani po refreshi.* Web posílá obrázky s cache 4 hodiny
  (`max-age=14400`), takže obrázek přepsaný pod **stejným jménem** prohlížeč dál bere z cache. Při výměně
  obrázku karty/coveru buď nové jméno souboru, nebo verze v odkazu (`volby-2026.svg?v=2026-10-14`). Ověřit:
  `curl -s <URL> | grep <něco z nové verze>` – když server vrací novou verzi, chyba je jen v cache.

Původní vzor generátoru pro grafické (ne fotografické) covery a kontrolní list ořezů:
`apps/web/app/clanek/_articles/volby-cr-2026-10-10-senat-komunalni-2026-predikce-vysledky/_cover_pipeline/`
(`cover.cjs`, `nahledy.cjs`). Hotový prompt pro zadání coveru AI: [PROMPT-COVER.md](PROMPT-COVER.md).
Barvy coverů jen přesně ze závazné palety v `packages/ui/DESIGN.md`.

## Ruční a poloautomatická práce

Písmo coverů je pevně dané: titulek, podtitulek a claim používají **IBM Plex
Serif (patkové)**; kicker a horní tagy **IBM Plex Sans (bezpatkové)**.
Platí to pro editor i automat. Při otevření staršího projektu se jeho písma
sjednotí s tímto pravidlem. Logotypy si zachovávají vlastní značkovou podobu.

### Co dodat a co publikovat

- **Vstup:** původní fotografie či ilustrace bez dodatečného titulku a loga,
  krátký titulek, případný kicker a claim, zdroj fotografie a informace o právu
  k použití. Důležitý motiv označ, pokud nemusí být zřejmý. Stačí dodat jednou.
- **Kvalita zdroje:** originál v nejvyšším dostupném rozlišení, ideálně alespoň
  2400 px na delší straně. Je to pracovní doporučení, nikoli záruka: rozhoduje
  také ostrost a rozlišení po ořezu. Neposílej screenshot či soubor opakovaně
  komprimovaný messengerem, je-li dostupný originál. Menší obrázek nezvětšuj
  předem; editor umí upozornit na nedostatečné rozlišení konkrétního ořezu.
- **Automat:** z jednoho zadání vytvoří čtyři kompletní soubory a editovatelný
  `cover-project.json`. Text a logo přidává společný renderer, ne AI obrazem.
- **Ruční zásah:** jen když kontrola odhalí špatný ořez, zalomení či kompozici.
  Otevři projekt, oprav konkrétní variantu a ulož projekt i nové exporty.
- **Publikace:** JPEG/PNG s celou kompozicí včetně textů a značek. Samotná
  fotografie je zdroj, nikoli náhrada hotového coveru. Zdroj a projekt ponech
  zvlášť pro další úpravy. Po změně projektu je potřeba znovu exportovat obrázky.

Pro Codex i Claude použij stejný uložený projekt a tento postup. Běžná výroba
má být deterministické spuštění rendereru; AI řeší krátké zadání a vizuální
kontrolu, ne pokaždé nový generátor ani ruční skládání všech variant.
Pokud dodáš hotovou grafiku s již vloženým textem, přilož také její editovatelný
zdroj nebo tento projekt. Zploštěný JPEG neumožní samostatně přemístit titulek.

U obrázků uvnitř článku zachovej původní motiv bez coverových titulků a log;
přidej popisek, zdroj a alternativní text. Grafy uchovávej i v editovatelném
zdroji (data + specifikace/SVG); export pro sociální sítě je samostatná varianta.

### Ovládání editoru

1. Spusť `npm run dev --workspace web` a otevři
   `http://localhost:3001/tools/poster-editor.html`.
2. Vlož fotografii, napiš krátký titulek a případně doplňující text.
   Nebo otevři uložený `cover-project.json`.
3. Přepni varianty, zkontroluj sazbu a dolaď jednotlivé ořezy.
4. Stáhni ZIP se všemi variantami, projektem a `frontmatter.yaml`.
   Jednotlivý obrázek lze stáhnout zvlášť; tlačítko Instagram otevře portrétní
   obrázek v nové kartě pro kopírování či uložení.

Projekt obsahuje zdrojový obrázek, texty, barvy a samostatné úpravy každého
formátu. Ulož ho před zavřením editoru. Hotový zploštěný cover lze vložit přes
režim „Hotový cover“, ale tento režim neumí znovu vysázet text z fotografie.

Kicker má standardně rám podle délky textu. Po výběru textu lze zadat šířku
v pixelech nebo změnit šířku bočním úchytem. Tlačítko „Rám podle délky textu“
obnoví automatický rám kickeru. Enter v claimu vynutí nový řádek i po změně
šířky; uvnitř jednotlivých řádků se text může dále zalomit podle dostupného místa.

## Automat

```sh
npm run covers -- tools/cover-example.json ./cover-output
```

Z Pythonu lze spustit stejný postup:

```sh
python tools/render-covers.py tools/cover-example.json ./cover-output
```

Python je zde vstupní bod pro automatizaci: předá projekt společnému rendereru
a vrátí jeho výsledek i návratový kód. Potřebuje tedy také Node.js a níže uvedený
prohlížeč. Nevytváří další sazbu v Pillow. Výsledný `cover-project.json` otevři
v editoru, dolaď a ulož; příští automatický běh použije právě tento uložený projekt.

Vyžaduje Playwright Chromium (`npx playwright install chromium`), případně
nainstalovaný Edge: v PowerShellu nastav `$env:COVER_BROWSER_CHANNEL='msedge'`.
Stejně jako editor potřebuje přístup ke Google Fonts pro vložení fontů.

Jako vstup slouží projekt uložený editorem nebo stručný JSON podle příkladu.
Pro fotografii přidej do kořene JSON `"imageFile": "relativni/cesta/foto.jpg"`.
Cesta je relativní k JSON. Automat ji vloží do výsledného projektu, který
potom otevřeš v editoru bez dalších souborů. `imageFile` je zkratka pro CLI;
editor otevírá uložený projekt s již vloženým obrázkem.

Existující soubory automat nepřepíše bez `--force`. Fotografie exportuje do
JPEG, čistou grafiku do PNG; ruční volba v projektu má přednost.

## Zapojení na web

Obrázky patří do `images/` u článku. Přenes pole z `frontmatter.yaml` do
`index.md`. `homepageImage` určuje náhled karty. `ogImage` určuje Open Graph,
Twitter a obrázek JSON-LD; rozměry a MIME se čtou ze skutečného souboru.
`instagramImage` je jen záznam sady coverů; v kartě se nezobrazuje (odkaz „Instagram ↗“ zrušen 25. 10. 2026, viz `packages/ui/DESIGN.md`).
Kliknutí na hlavní obrázek nadále vede na článek a jeho nativní nabídka
„Otevřít obrázek“ nadále otevírá zobrazený webový obrázek.

`squareImage` je připravený soubor pro přímé sdílení; neurčuje automaticky
náhled WhatsAppu. Jeden odkaz nabízí společný hlavní OG obrázek. Podle
[Open Graph](https://ogp.me/#array) má při více obrázcích přednost první;
protokol neurčuje samostatné pole pro WhatsApp. Základní OG sazba proto drží
text a značky v centrálním čtverci. Náhledy ořezů jsou kontrolní pomůcka,
nikoli garance konkrétní aplikace.

Starší články bez nových polí si zachovají `coverImage` a dosavadní chování
ořezu. `photo-cover.py` je starší samostatný fotografický generátor;
zůstává kvůli reprodukci starých coverů. Pro nové články používej společný
projekt a `npm run covers`. Generátor `social-cards/` slouží dalším kartám
a carouselům, nikoli této sadě coverů.

Před publikací zkontroluj všech pět souborů: čitelnost, ořez hlavního
motivu, loga a velikost (postup v kapitole *Kompozice podle formátu* → *Kontrola*). Cíl pro OG je přibližně 150–500 kB. Automatická
sazba nenahrazuje redakční kontrolu fotografie ani délky titulku.

## Ověření

```sh
node tools/test-cover-geometry.cjs
node tools/test-cover-text.cjs
node tools/test-cover-project.cjs
npx tsc --noEmit --incremental false -p apps/web/tsconfig.json
```
