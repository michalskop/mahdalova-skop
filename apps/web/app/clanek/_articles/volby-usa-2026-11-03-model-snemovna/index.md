---
title: "Model podcenil demokraty o 24 křesel. Chyba byla v celostátních průzkumech"
date: "2026-11-03"
author: "Kateřina Mahdalová & Michal Škop"
excerpt: "Jednoduchý volební model z veřejných dat dával demokratům ráno v den voleb 89% šanci na většinu ve Sněmovně reprezentantů a 236 křesel. Získali jich 260. Model správně odhadl 402 ze 435 obvodů, minul se s celostátní náladou: průzkumy podcenily demokraty o šest bodů. Ukázka pro studenty, jak model postavit a jak ho ukázat."
coverImage: "https://media.datatimes.org/datatimes-cz/articles/2026/11/volby-usa-2026-11-03-model-snemovna/cover-homepage.png"
homepageImage: "https://media.datatimes.org/datatimes-cz/articles/2026/11/volby-usa-2026-11-03-model-snemovna/cover-web.png"
ogImage: "https://media.datatimes.org/datatimes-cz/articles/2026/11/volby-usa-2026-11-03-model-snemovna/cover-og.jpg"
squareImage: "https://media.datatimes.org/datatimes-cz/articles/2026/11/volby-usa-2026-11-03-model-snemovna/cover-square.png"
instagramImage: "https://media.datatimes.org/datatimes-cz/articles/2026/11/volby-usa-2026-11-03-model-snemovna/cover-instagram.png"
storyImage: "https://media.datatimes.org/datatimes-cz/articles/2026/11/volby-usa-2026-11-03-model-snemovna/cover-story.png"
coverTitulek: "Model podcenil<br>demokraty o 24 křesel"
coverPodtitulek: "Čekal jich 236, získali 260.<br>Průzkumy se spletly všude stejným směrem"
filter: ["analýza"]
tags: ["volby", "USA", "americké volby 2026", "Kongres", "volební predikce", "datová žurnalistika"]
---
Demokraté v listopadových volbách do Sněmovny reprezentantů získali 260 ze 435 křesel, republikáni 175. Poslední dvě křesla rozhodlo 12. prosince [druhé kolo v Louisianě](https://rollcall.com/2026/12/12/louisiana-republicans-runoff-elections-miguez-firment), obě vyhráli republikáni. Jednoduchý model, který jsme pro tuhle ukázku postavili z veřejných dat, přisuzoval demokratům ráno v den voleb medián 236 křesel a 89% šanci na většinu. Většinu tedy odhadl správně, velikost vítězství ne: skutečný výsledek padl mezi 11 % simulací nejpříznivějších pro demokraty.

Podobně dopadly i velké modely. [Model The Economist](https://www.economist.com/interactive/2026/us-midterms/prediction-model/house) dával demokratům 93% šanci a v průměru 234 křesel, [predikce DataTimes.cz](/clanek/volby-usa-2026-11-03-predikce) zhruba 240 křesel s 97% pravděpodobností. Všechny tři stály na stejném podkladu, na celostátních průzkumech, a ty se spletly stejným směrem.

<RelatedArticles preset="sidebar" position="right" slugs={["volby-usa-2026-11-03-predikce", "volby-usa-2024-11-06-volby-vyhraje-trump-a-nebude-to-tesne"]} heading="🔻🔻🔻" />

Článek je ukázka pro studenty datové žurnalistiky: jak z veřejných dat postavit volební model a jak ho ukázat čtenářům. Způsob zobrazení jsme si vypůjčili z modelu The Economist, tedy tečkový graf simulací, vývoj šancí v čase, mapu obvodů a rozklad jednoho souboje na jednotlivé vlivy. Data, výpočet i grafy jsou naše a skripty leží u článku.

Model počítá každý z 435 obvodů zvlášť a začíná indexem PVI (Cook Partisan Voting Index). Ten říká, o kolik bodů víc obvod dává demokratům, nebo republikánům, než celá země. Obvod v Iowě s indexem R+4 dával v posledních dvou prezidentských volbách republikánům v průměru o čtyři body víc než USA jako celek.

K tomu model přičte celostátní náladu. Bere ji z průzkumů, které se ptají, kterou stranu by lidé volili do Kongresu, a z nich počítá vážený průměr: nejnovější průzkum každé agentury za posledních 45 dní, čerstvější s vyšší vahou. Strana, jejíž poslanec obvod obhajuje, dostane navíc tři body náskoku. Součet je očekávaný výsledek v obvodu.

Pak model volby 20 000krát nasimuluje. V každé simulaci vylosuje jednu celostátní chybu průzkumů, společnou pro všechny obvody, a k ní vlastní odchylku každého obvodu. Společná chyba je to podstatné: když se průzkumy spletou, spletou se ve všech obvodech stejným směrem. Proto vycházejí simulace tak rozdílně, od méně než 200 křesel demokratů po víc než 280.

<HtmlEmbed file="simulace.html" title="Demokraté měli většinu v 89 % simulací, skutečný výsledek padl na jejich okraj" subtitle="Počet křesel demokratů ve 20 000 simulacích modelu ráno 3. 11. 2026, 1 tečka = 20 simulací" source="Vlastní model DataTimes, data: výsledky a Cook PVI podle Wikipedie, průzkumy podle Wikipedie" />

## Průzkumy podcenily demokraty o šest bodů

Ráno v den voleb vedli demokraté v průměru průzkumů o 8,4 bodu. Ve skutečnosti dostali 56,3 % hlasů a republikáni 42,1 %, náskok tedy činil 14,2 bodu ([výsledky voleb do Sněmovny 2026, Wikipedie](https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections)). Když započítáme jen dvě hlavní strany, mají demokraté 57,2 % a náskok 14,4 bodu, o šest bodů víc, než ukazovaly průzkumy.

<SupportBanner float="left" />

S takovou chybou model počítal, jen ji nečekal jako nejpravděpodobnější. Celostátní chybu průzkumů losuje se směrodatnou odchylkou čtyři body, takže chyba o šest a víc bodů ve prospěch demokratů vyjde zhruba v každé patnácté simulaci. Výsledek 260 a víc křesel pro demokraty vyšel v 11 % simulací.

Když do stejného modelu dosadíme místo průzkumů skutečnou celostátní náladu, vyjde demokratům medián 265 křesel a 80 % simulací skončí mezi 259 a 271. Skutečných 260 leží v tomhle rozpětí. Rozložení sil mezi obvody tedy model zachytil dobře a minul se jen s náladou v celé zemi.

Pro práci s volebními modely z toho plyne jednoduché pravidlo: u voleb, kde všechny obvody táhne jeden společný faktor, rozhoduje o přesnosti hlavně celostátní chyba průzkumů. Přesnější údaje o jednotlivých obvodech ji nevyváží, protože se projeví ve všech najednou.

Model během roku sledoval, jak se náskok demokratů v průzkumech zvětšoval. Na začátku března vedli o 4,9 bodu a model jim dával 61% šanci na většinu. Od září se náskok držel kolem osmi bodů a šance vystoupala k 89 %.

<HtmlEmbed file="vyvoj.html" title="Šance demokratů na většinu vzrostla od března z 61 na 89 %" subtitle="Medián a 80% rozpětí počtu křesel v simulacích, přepočítáno každý týden od 3. 3. do 3. 11. 2026" source="Vlastní model DataTimes, průzkumy podle Wikipedie" />

## Model trefil 402 ze 435 obvodů

V jednotlivých obvodech se model netrefil 33krát. Ve 32 případech vyhrál demokrat tam, kde model čekal republikána, jen jednou to bylo naopak: ve 2. obvodu v Maine porazil republikán Paul LePage demokrata Matthewa Dunlapa, kde model dával demokratům 52% šanci.

Demokraté získali všech 218 křesel, která jim model přisoudil jako jistá, velmi pravděpodobná nebo pravděpodobná. Navíc vzali 21 z 23 obvodů, které model označil za nejisté, 12 z 36 pravděpodobně republikánských a 9 z 80 velmi pravděpodobně republikánských. V žádném obvodu, který model považoval za jistě republikánský, nevyhráli.

<HtmlEmbed file="jistota.html" title="Demokraté získali 228 z 229 křesel, která jim model přisoudil" subtitle="Počet obvodů podle toho, jak jistě je model přisoudil jedné ze stran, a skutečný výsledek voleb" source="Vlastní model DataTimes, výsledky podle Wikipedie" />

Mapa ukazuje, kde model chyboval. Obvody, které demokraté vzali proti očekávání, leží ve 20 státech od Colorada po Pensylvánii. Nejvíc jich je v Severní Karolíně (sedm), po třech v Ohiu a Texasu.

<HtmlEmbed wide file="mapa.html" title="Demokraté brali křesla, kde je model nečekal, ve 20 státech" subtitle="Každá tečka je jeden obvod; přepínačem zobrazíte očekávání modelu, výsledek nebo jen obvody, kde se model spletl" source="Vlastní model DataTimes, data: výsledky a Cook PVI podle Wikipedie, poloha obvodů: US Census Bureau" />

## Souboj v Iowě: model dával demokratům 51 %, vyhráli o čtyři body

Druhý obvod v Iowě byl podle modelu nejvyrovnanější ze všech, kde známe výsledek v procentech. Republikánka Ashley Hinson ho neobhajovala, protože kandidovala do Senátu, takže bonus za obhajobu nedostal nikdo. Historie obvodu (index R+4) táhla výsledek k republikánům o čtyři body, celostátní nálada podle průzkumů k demokratům o 4,2 bodu. Model z toho vyvodil, že demokraté dostanou 50,2 % hlasů dvou hlavních kandidátů, a dal jim 51% šanci.

Za demokraty kandidovala Lindsay James, za republikány Joe Mitchell. Výsledek byl 49,5 % proti 45,5 % hlasů, mezi dvěma hlavními kandidáty tedy 52,1 % pro demokraty. Rozdíl proti očekávání odpovídá tomu, o kolik průzkumy podcenily demokraty v celé zemi. V grafu si můžete vybrat jakýkoli jiný obvod, nebo klepnout na tečku v mapě výše.

<HtmlEmbed file="souboj.html" title="Jak model viděl jednotlivé souboje" subtitle="Očekávaný podíl hlasů dvou hlavních kandidátů s 80% rozpětím od března do voleb a vlivy, ze kterých model vycházel" source="Vlastní model DataTimes, data: výsledky a Cook PVI podle Wikipedie, průzkumy podle Wikipedie" />

```infobox info
**Jak to počítáme**

Výsledky po obvodech, jména kandidátů a index Cook PVI (verze z 29. 7. 2026, pro nové hranice obvodů) jsme převzali z přehledu [volby do Sněmovny reprezentantů 2026 na Wikipedii](https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections), 554 průzkumů obecné volební otázky ze [seznamu průzkumů 2026 na Wikipedii](https://en.wikipedia.org/wiki/2026_United_States_elections_polling) (staženo 9. 12. 2026, výsledky druhého kola v Louisianě doplněny 20. 12. 2026). Wikipedie je pro výuku pohodlný a dohledatelný zdroj, v redakční praxi bychom výsledky ověřili u volebních úřadů jednotlivých států.

Očekávaný náskok demokrata v obvodu = 2 × PVI + průměr průzkumů + 3 body pro stranu obhajujícího poslance. Model pak 20 000krát losuje celostátní chybu průzkumů (směrodatná odchylka 4 body, s větší vzdáleností od voleb roste) a chybu každého obvodu (8 bodů). Obvody, kde nestojí proti sobě demokrat a republikán, jsou jisté. Model nezná kvalitu kandidátů, peníze na kampaň ani místní průzkumy, se kterými pracují velké modely.

Skripty jsou ve složce `_data_pipeline` u článku: `01_parse_districts.py` (výsledky a PVI), `02_parse_polls.py` (průzkumy), `03_model.py` (simulace), `04_map.mjs` (mapa), `06_cisla_do_textu.py` (čísla v textu).
```

<RelatedArticles heading="🔻🔻🔻" slugs={["volby-usa-2026-11-03-predikce", "volby-usa-2024-11-05-predikce-ktera-se-vam-nebude-libit", "volby-usa-2024-11-06-volby-vyhraje-trump-a-nebude-to-tesne"]} />
