// app/page.tsx – datatimes.org homepage, the same look as datatimes.cz

import { Container } from '@mantine/core';
import { getArticles, withLeadText, withReadingTime } from '@/components/common/getArticles';
import HeroTitle from '@/components/frontpage/HeroTitle';
import DayLine from '@/components/frontpage/DayLine';
import TopStories from '@/components/frontpage/top/TopStories';
import Section from '@/components/frontpage/section/Section';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

/** Tag that puts an article into the "Elections around the world" section. */
const ELECTIONS_TAG = 'elections';

export default async function HomePage() {
  // getArticles sorts newest first (date + hidden `time`).
  const all = (await getArticles(1000)).map(withReadingTime);
  const isElection = (a: (typeof all)[number]) => a.tags?.includes(ELECTIONS_TAG) ?? false;
  const elections = all.filter(isElection);
  const stories = all.filter((a) => !isElection(a));

  // Same split as datatimes.cz: elections have their own section, everything else goes to the top.
  // With six or more stories the top shows the row of three; with fewer it shows three cards.
  const cards = stories.slice(0, stories.length >= 6 ? 6 : 3).map((a, i) => (i === 0 ? withLeadText(a) : a));
  // Headlines in the beige column: remaining stories first, then elections as long as there are few stories.
  const headlines = [...stories.slice(cards.length), ...elections].slice(0, 10);

  return (
    <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
      <HeroTitle />
      <DayLine />
      <TopStories articles={cards} headlines={headlines} />
      <Section title="Elections around the world" href={`/tag/${ELECTIONS_TAG}`} color="brand.6"
        skipTag="election" articles={elections} />
    </Container>
  );
}
