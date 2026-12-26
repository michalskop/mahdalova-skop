// app/page.tsx – Data Journalism Studio homepage, laid out like DataTimes.cz:
// hero, then FeaturedHero bands (large lead card on the left, the next three
// as compact cards on the right, "More" → section listing).

import { Container } from '@mantine/core';
import { getArticles, withLeadText } from '@/components/common/getArticles';
import Testimonials from '@/components/common/Testimonials';
import HeroTitle from '@/components/frontpage/HeroTitle';
import { FeaturedHero } from '@/components/frontpage/FeaturedHero';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

/** FeaturedHero shows one lead card and three compact ones. */
const LATEST_CARDS = 4;

export default async function HomePage() {
  // getArticles sorts newest first (date + hidden `time`); explicit `promoted`
  // would keep the 2024 evergreen pages on top, so it stays off.
  // Same principle as DataTimes.cz: the top band shows the newest articles across
  // both rubrics ("what is new"); while an article is there, the rubric bands
  // below leave it out and fill up with older ones.
  const articles_latest = await getArticles(LATEST_CARDS, ['work', 'blog']);
  const onTop = new Set(articles_latest.map((a) => a.slug));
  const belowTop = async (filter: string) =>
    (await getArticles(1000, filter)).filter((a) => !onTop.has(a.slug)).slice(0, 8);
  const articles_elections = await belowTop('work');
  const articles_context = await belowTop('blog');

  // The large card on the left gets follow-on text from the article body so
  // the excerpt fills the card height (see FeaturedHero).
  const withLead = <T extends Parameters<typeof withLeadText>[0]>(list: T[]) =>
    list.map((a, i) => (i === 0 ? withLeadText(a) : a));

  return (
    <Container
      size="lg"
      bg="background.2"
      maw="1200px"
      w="100%"
      p={0}
      m="0 auto"
    >
      <HeroTitle />

      {articles_latest.length > 0 ? (
        <FeaturedHero
          title="Latest"
          articles={withLead(articles_latest)}
          articleBasePath="/a"
          themeColor="brandNavy.7"
          locale="en-GB"
          moreLink="/search"
          moreLabel="More" />
      ) : null}

      {articles_elections.length > 0 ? (
        <FeaturedHero
          title="Elections"
          articles={withLead(articles_elections)}
          articleBasePath="/a"
          themeColor="brand"
          locale="en-GB"
          moreLink="/elections"
          moreLabel="More" />
      ) : null}

      {articles_context.length > 0 ? (
        <FeaturedHero
          title="Context"
          articles={withLead(articles_context)}
          articleBasePath="/a"
          themeColor="#5e66d5"
          locale="en-GB"
          moreLink="/context"
          moreLabel="More" />
      ) : null}

      <Testimonials />
    </Container>
  );
}
