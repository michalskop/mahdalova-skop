// app/page.tsx – datatimes.org homepage

import { Container } from '@mantine/core';
import { getArticles, withLeadText } from '@/components/common/getArticles';
import HeroTitle from '@/components/frontpage/HeroTitle';
import { FeaturedHero } from '@/components/frontpage/FeaturedHero';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

/** Tag that puts an article into the "Elections around the world" band. */
const ELECTIONS_TAG = 'elections';

export default async function HomePage() {
  // getArticles sorts newest first (date + hidden `time`).
  const all = await getArticles(1000);
  const elections = all.filter((a) => a.tags?.includes(ELECTIONS_TAG)).slice(0, 8);
  // Each band shows one large card and three small ones. Articles that did not
  // fit into the elections band top up "Europe in data", so it never has a gap.
  const shownElections = new Set(elections.slice(0, 4).map((a) => a.slug));
  const europe = [
    ...all.filter((a) => !a.tags?.includes(ELECTIONS_TAG)),
    ...all.filter((a) => a.tags?.includes(ELECTIONS_TAG) && !shownElections.has(a.slug)),
  ].slice(0, 4);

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

      {elections.length > 0 ? (
        <FeaturedHero
          title="Elections around the world"
          articles={withLead(elections)}
          themeColor="brand"
          locale="en-GB"
          moreLink={`/tag/${ELECTIONS_TAG}`}
          moreLabel="More" />
      ) : null}

      {europe.length > 0 ? (
        <FeaturedHero
          title="Europe in data"
          articles={withLead(europe)}
          themeColor="#5e66d5"
          locale="en-GB"
          moreLink="/search"
          moreLabel="More" />
      ) : null}
    </Container>
  );
}
