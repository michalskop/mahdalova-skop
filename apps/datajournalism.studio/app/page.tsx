// app/page.tsx – Data Journalism Studio homepage, same light layout as DataTimes.cz:
// hero, the newest articles across all rubrics, then Elections and Context.

import { Container } from '@mantine/core';
import { getArticles, withLeadText, withReadingTime } from '@/components/common/getArticles';
import HeroTitle from '@/components/frontpage/HeroTitle';
import SectionArt from '@/components/frontpage/art/SectionArt';
import TestimonialsArt from '@/components/frontpage/art/TestimonialsArt';
import TopVox, { TOP_CARDS } from '@/components/frontpage/top/TopVox';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  // The top block answers "what is new": the newest articles across both rubrics.
  // While an article is among its picture cards, the rubric sections below leave
  // it out and fill up with older ones. getArticles sorts newest first (date +
  // hidden `time`); `promoted` stays off, it would keep the 2024 evergreens on top.
  const newest = (await getArticles(TOP_CARDS + 14, ['work', 'blog'])).map(withReadingTime);
  const onTop = new Set(newest.slice(0, TOP_CARDS).map((a) => a.slug));
  const belowTop = async (filter: string) =>
    (await getArticles(1000, filter))
      .filter((a) => !onTop.has(a.slug))
      .slice(0, 6)
      .map(withReadingTime);
  const elections = await belowTop('work');
  const context = await belowTop('blog');

  return (
    <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
      <HeroTitle />
      <TopVox articles={newest.map((a, i) => (i === 0 ? withLeadText(a) : a))} />
      <SectionArt title="Elections" href="/elections" color="brand.6" skipTag="election" articles={elections} stred />
      <SectionArt title="Context" href="/context" color="brandOrange.6" articles={context} stred />
      <TestimonialsArt />
    </Container>
  );
}
