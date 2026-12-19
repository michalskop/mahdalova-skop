// app/videa/page.tsx – všechna videa rubriky „Data v pohybu“ (zdroj: lib/videa.ts)
import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { VIDEA, videoObject } from '@/lib/videa';
import { serializeJsonLd } from '@/lib/schema';
import art from '@/components/frontpage/art/art.module.css';
import VideoRada from '@/components/video/VideoRada';
import { BARVA_VIDEI } from '@/components/video/SectionVideo';

const description = 'Data v pohybu: krátká videa a animované mapy DataTimes.';

export const metadata: Metadata = {
  title: 'Data v pohybu',
  description,
  alternates: { canonical: '/videa' },
  openGraph: { title: 'Data v pohybu', description, url: '/videa', type: 'website' },
};

export default function VideaPage() {
  return (
    <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
      <section className={art.section} style={{ ['--rubrika' as string]: BARVA_VIDEI }}>
        <header className={`${art.head} ${art.headStred}`}>
          <h1 className={`${art.heading} ${art.verzalky}`}><span>Data v pohybu</span></h1>
        </header>
        <VideoRada videa={VIDEA} mrizka />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(VIDEA.map(videoObject)) }} />
    </Container>
  );
}
