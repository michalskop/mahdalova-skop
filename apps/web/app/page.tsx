// app/page.tsx
// 'use client';

import { Container } from '@mantine/core';
import { getArticles, getPublishedAt, comparePublishedAt, withLeadText, withReadingTime, isSpecialContent } from '@/components/common/getArticles';
import SectionArt from '@/components/frontpage/art/SectionArt';
import TestimonialsArt from '@/components/frontpage/art/TestimonialsArt';

import { FACELIFT } from '@/lib/facelift';
import LeadK from '@/components/frontpage/kleanity/LeadK';
import SectionK from '@/components/frontpage/kleanity/SectionK';
import AboutK from '@/components/frontpage/kleanity/AboutK';
import QuotesK from '@/components/frontpage/kleanity/QuotesK';
import { Mast, TopNY, Row4NY, SplitNY } from '@/components/frontpage/newyorker/HomeNY';
import QuotesNY from '@/components/frontpage/newyorker/QuotesNY';
import TopVox, { TOP_CARDS } from '@/components/frontpage/voxpot/TopVox';
import ListaDne from '@/components/frontpage/ListaDne';
import SectionVideo from '@/components/video/SectionVideo';

// NÁHLED faceliftu (12/2026), přepínač v lib/facelift.ts:
//  'ct'       – bloky rubrik s nadpisem nahoře, karty bez rámečků (inspirace ČT Art)
//  'kleanity' – střídání bílých, šedých a tmavých bloků, hlavní článek s obrazem,
//               O nás s portréty, ohlasy v tmavém pásu (inspirace šablonou Kleanity)
//  'off'      – dosavadní barevné pásy (FeaturedHero / ArticlesSection)
const ART_PREVIEW = FACELIFT === 'ct';
// import { ArticlesGrid } from '@/components/common/ArticlesGrid';
import Testimonials from '@/components/common/Testimonials';
import HeroTitle from '@/components/frontpage/HeroTitle';
import SpecialsHero from '@/components/frontpage/SpecialsHero';
// import Citation from '@/components/frontpage/Citation';
// import SubscribeHH from '@/components/frontpage/SubscribeHH';
import SubscribeNewsletter from '@/components/common/SubscribeNewsletter';
import NewsletterSlideIn from '@/components/common/NewsletterSlideIn';
import { ArticlesSection } from '@/components/common/ArticlesSection';
import { FeaturedHero } from '@/components/frontpage/FeaturedHero';
import type { Metadata } from 'next';
// import { ContactsBlock } from '@/components/common/ContactsBlock';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  // Zásobník článků na sekci – adaptivní mřížka z nich zobrazí tolik,
  // aby vyplnily celé řádky podle šířky displeje (3 na běžném desktopu, více na širokém).
  // Volby: červený pás na homepage (styl The Nerve) – vše s tagem „volby".
  // Obsah speciálů (DPBP, kapitoly speciálů, řada Profily) se na homepage
  // nemíchá do žádného volného pásu – ukazuje ho jen pás Speciály nahoře
  // (isSpecialContent, pravidlo v REDAKCNI_MANUAL → Speciály na homepage).
  // Proto se bere větší zásobník a speciály se odfiltrují až potom.
  const notSpecial = <T extends Parameters<typeof isSpecialContent>[0]>(list: T[], n = 8) =>
    list.filter((a) => !isSpecialContent(a)).slice(0, n);
  const articles_elections = notSpecial(await getArticles(1000, undefined, false, "volby"));
  // Modrý „Výběr" pás = vše, co nepatří do Voleb (tag „volby"), Kontextu ani
  // Podcastů, čistě podle data od nejnovějšího (bez ručního `promoted`).
  const inRubric = (a: { filter?: string | string[] }, name: string) =>
    ([] as string[]).concat(a.filter ?? []).some((f) => f.toLowerCase() === name);
  // 16: lead + 2 beside it + row of 3 + 10 headlines for Další články (CSS shows those that fit)
  const articles = notSpecial(
    (await getArticles(1000)).filter(
      (a) => !a.tags?.includes("volby") && !inRubric(a, "kontext") && !inRubric(a, "podcast")
    ),
    16
  );
  const articles_contexts = notSpecial(await getArticles(1000, "kontext"));
  const articles_podcasts = notSpecial(await getArticles(1000, "podcast"));

  // Volby 🔴 × Výběr 🔵 se automaticky prohazují: pás s aktuálnějším nejnovějším
  // článkem jde hned pod Speciály, druhý pod newsletter. Rozhoduje den, při
  // stejném dni skrytá hodina (frontmatter `time`), když ji mají oba články;
  // při remíze zůstávají nahoře Volby. Statický export → pořadí se přepočítá
  // při každém buildu (= každém deployi nového článku).
  // Velká karta vlevo dostane navazující text z těla článku, aby perex
  // vyplnil celou výšku karty a nevznikla díra (viz FeaturedHero).
  const withLead = <T extends Parameters<typeof withLeadText>[0]>(list: T[]) =>
    list.map((a, i) => (i === 0 ? withLeadText(a) : a));
  const electionsHero = (
    <FeaturedHero
      articles={withLead(articles_elections)}
      themeColor="brand"
      moreLink="/tag/volby" />
  );
  const selectionHero = (
    <FeaturedHero
      articles={withLead(articles)}
      themeColor="#5e66d5"
      moreLink="/vyber" />
  );
  const selectionFirst =
    articles.length > 0 &&
    (articles_elections.length === 0 ||
      comparePublishedAt(getPublishedAt(articles[0]), getPublishedAt(articles_elections[0])) > 0);
  const art = (list: typeof articles) => list.map(withReadingTime);

  // Facelift 'datatimes' / 'voxpot': the top block answers "what is new", the sections below
  // "what interests me". The top block therefore takes the newest articles across all rubrics
  // (specials and podcasts keep their own strips). While an article is among the TOP_CARDS
  // picture cards, it is left out of Volby and Kontext; once newer articles push it down to
  // the Další články headlines, it also appears in its rubric section.
  const newestOnTop = FACELIFT === 'datatimes' || FACELIFT === 'voxpot';
  const newest = notSpecial((await getArticles(1000)).filter((a) => !inRubric(a, "podcast")), 16);
  const onTop = new Set(newestOnTop ? newest.slice(0, TOP_CARDS).map((a) => a.slug) : []);
  const belowTop = async (filter?: string, tag?: string) =>
    notSpecial((await getArticles(1000, filter, false, tag)).filter((a) => !onTop.has(a.slug)));
  const electionsBelow = await belowTop(undefined, "volby");
  const contextsBelow = await belowTop("kontext");

  const electionsArt = (
    <SectionArt title="Volby" subtitle="Predikce, výsledky a mapy českých i zahraničních voleb" href="/tag/volby" color="brand.6" skipTag="volby" moreLabel="Všechno o volbách" articles={art(electionsBelow)} stred={FACELIFT === 'datatimes'} />
  );
  const selectionArt = (
    <SectionArt title="Nejnovější" subtitle="Analýzy a vysvětlení postavená na datech" href="/vyber" color="brandRoyalBlue.5" moreLabel="Všechny články" articles={art(articles)} />
  );
  const [upperHero, lowerHero] = ART_PREVIEW
    ? (selectionFirst ? [selectionArt, electionsArt] : [electionsArt, selectionArt])
    : selectionFirst
      ? [selectionHero, electionsHero]
      : [electionsHero, selectionHero];

  if (FACELIFT === 'voxpot' || FACELIFT === 'datatimes') {
    // 'datatimes' = společný návrh: navíc celá hero hlavička a lišta dne, bez řádku témat.
    const dt = FACELIFT === 'datatimes';
    // Základ ČT Art; nahoře nejnovější bez nadpisu v členění podle Voxpotu, pod nimi Speciály
    // ve stylu New Yorkeru (nadpis mezi linkami, šipky, tečky, odkaz). Béžové pozadí.
    // Řádek témat = nejčastější hlavní témata článků, které jsou na titulce (Výběr, Volby, Kontext);
    // bez obecných štítků „volby“ a „data“ (kapitoly speciálů by jinak řádek ovládly).
    const recent = [...newest, ...electionsBelow, ...contextsBelow];
    const counts = new Map<string, number>();
    // jen hlavní téma článku (první štítek, ten na kartě) – řádek je pestřejší
    for (const a of recent) { const t = a.tags?.[0]; if (t) counts.set(t, (counts.get(t) ?? 0) + 1); }
    // Bez zdvojení: „Izrael“ a „Palestina“ vypadnou, když už je vybraný „Izrael-Palestina“, a naopak.
    const parts = (t: string) => t.toLowerCase().split(/[-\s]+/);
    const topics: string[] = [];
    for (const [t] of Array.from(counts.entries()).sort((x, y) => y[1] - x[1])) {
      if (['volby', 'data'].includes(t.toLowerCase())) continue;
      const p = parts(t);
      if (topics.some((u) => parts(u).some((w) => p.includes(w)))) continue;
      topics.push(t);
      if (topics.length === 6) break;
    }
    return (
      <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
        {dt ? <HeroTitle /> : null}
        {dt ? <ListaDne /> : null}
        <TopVox articles={withLead(art(newest))} topics={dt ? [] : topics}
          newsletterUrl={dt ? 'https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088' : undefined} />
        <SpecialsHero sectionLink="/specialy" variant="ny" />
        {dt ? <SectionVideo /> : null}
        {/* 'datatimes': newsletter je kompaktní karta v pravém sloupci nahoře, ne široký pás */}
        {dt ? null : <SubscribeNewsletter actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088'/>}
        {electionsArt}
        {/* 'datatimes': všechna záhlaví jako Speciály – nadpis s kostičkou uprostřed linky, bez podnadpisu a bez tlačítka pod blokem */}
        <SectionArt title="Kontext" subtitle="Vysvětlení a souvislosti k aktuálním událostem" href="/kontext" color="brandOrange.6" moreLabel="Celý Kontext" articles={art(contextsBelow)} stred={dt} />
        <SectionArt title="Podcasty" subtitle="Mahdalky a další podcasty" href="/podcasty" color="brandRoyalBlue.9" skipTag="podcast" moreLabel="Všechny díly" articles={art(articles_podcasts)} big={0} small={4} stred={dt} />
        <TestimonialsArt stred={dt} />
      </Container>
    );
  }

  if (FACELIFT === 'newyorker') {
    // Nejnovější článek z Výběru i Voleb je uprostřed úvodní mřížky; nikde se neopakuje.
    const lead = selectionFirst ? articles[0] : articles_elections[0];
    const restSelection = selectionFirst ? articles.slice(1) : articles;
    const restElections = selectionFirst ? articles_elections : articles_elections.slice(1);
    const newsletter = 'https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088';
    return (
      <Container size="lg" bg="#ffffff" maw="1200px" w="100%" p={0} m="0 auto">
        <Mast />
        {lead ? (
          <TopNY lead={lead} latest={restSelection.slice(0, 5)} side={restElections.slice(0, 3)}
            sideTitle="Volby" sideHref="/tag/volby" sideSkip="volby" />
        ) : null}
        <SpecialsHero sectionLink="/specialy" variant="ny" />
        <Row4NY title="Kontext" href="/kontext" articles={articles_contexts} more="Celý Kontext" />
        <SubscribeNewsletter actionUrl={newsletter} />
        <div style={{ height: 40 }} />
        <SplitNY title="Volby" href="/tag/volby" articles={restElections.slice(3)} more="Všechno o volbách" skip="volby" />
        <Row4NY title="Další analýzy" href="/vyber" articles={restSelection.slice(5)} more="Všechny články" />
        <Row4NY title="Podcasty" href="/podcasty" articles={articles_podcasts} more="Všechny díly" skip="podcast" />
        <QuotesNY />
      </Container>
    );
  }

  if (FACELIFT === 'kleanity') {
    // Nejnovější článek z Výběru i Voleb jde nahoru jako velký obraz; v bloku se pak neopakuje.
    const lead = selectionFirst ? articles[0] : articles_elections[0];
    const restSelection = selectionFirst ? articles.slice(1) : articles;
    const restElections = selectionFirst ? articles_elections : articles_elections.slice(1);
    const newsletter = 'https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088';
    // Rytmus bloků: šedá (obraz) → bílá → šedá → vínová → bílá → šedá s portréty → bílá → šedá → tmavá
    return (
      <Container size="lg" bg="#ffffff" maw="1200px" w="100%" p={0} m="0 auto">
        {lead ? <LeadK a={withReadingTime(lead)} /> : null}
        <SpecialsHero sectionLink="/specialy" variant="art" />
        <SectionK title="Nejnovější" desc="Analýzy a vysvětlení postavená na datech." href="/vyber"
          color="brandRoyalBlue.5" bg="gray" moreLabel="Všechny články" articles={art(restSelection)} />
        <SubscribeNewsletter actionUrl={newsletter} />
        <SectionK title="Volby" desc="Predikce, výsledky a mapy českých i zahraničních voleb." href="/tag/volby"
          color="brand.6" bg="white" skipTag="volby" moreLabel="Všechno o volbách" articles={art(restElections)} />
        <AboutK />
        <SectionK title="Kontext" desc="Vysvětlení a souvislosti k aktuálním událostem." href="/kontext"
          color="brandOrange.6" bg="white" moreLabel="Celý Kontext" articles={art(articles_contexts)} />
        <SectionK title="Podcasty" desc="Mahdalky a další podcasty." href="/podcasty"
          color="brandRoyalBlue.9" bg="gray" count={3} podcast skipTag="podcast" moreLabel="Všechny díly" articles={articles_podcasts} />
        <QuotesK />
      </Container>
    );
  }

  return (
    <Container 
      size="lg" 
      // py="xl"
      bg="background.2"
      maw="1200px"
      w="100%"
      p={0}
      m="0 auto"
    >
      <HeroTitle />

      {/* <Citation /> */}

      {/* <SubscribeHH /> */}

      <SpecialsHero sectionLink="/specialy" variant={ART_PREVIEW ? 'art' : 'band'} />

      {/* Volby (červená „brand", → /tag/volby) a Výběr (modrá, → /vyber; nedubluje
          Volby) – styl The Nerve: velký hlavní článek vlevo, 3 nejnovější vpravo.
          Pořadí obou pásů je automatické, viz selectionFirst výše. */}
      {upperHero}

      <SubscribeNewsletter actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088'/>

      {lowerHero}

      {ART_PREVIEW ? (
        <>
          <SectionArt title="Kontext" subtitle="Vysvětlení a souvislosti k aktuálním událostem" href="/kontext" color="brandOrange.6" moreLabel="Celý Kontext" articles={art(articles_contexts)} />
          <SectionArt title="Podcasty" subtitle="Mahdalky a další podcasty" href="/podcasty" color="brandRoyalBlue.9" skipTag="podcast" moreLabel="Všechny díly" articles={art(articles_podcasts)} big={0} small={4} />
        </>
      ) : (
        <>
        {/* Kontext: oranžový pás bez nadpisu (jako Volby / Výběr), 3+3 karty ve
            dvou řadách a dole „Více" → /kontext. */}
        <ArticlesSection
          sectionTitle="Kontext"
          sectionLink="/kontext"
          articles={articles_contexts}
          themeColor="brandOrange.4" variant="standard"
          adaptiveRows={2} moreBelow />

        <ArticlesSection
          sectionTitle="Podcasty"
          sectionLink="/podcasty"
          articles={articles_podcasts}
          themeColor="brandRoyalBlue.9" variant="standard" />
        </>
      )}

      {ART_PREVIEW ? <TestimonialsArt /> : <Testimonials />}

      {/* <ContactsBlock /> */}

      {/* Vysouvací newsletter jako v článku: ukáže se po scrollu, schová se u velkého boxu v textu. */}
      <NewsletterSlideIn actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088' />
    </Container>
  );
}
