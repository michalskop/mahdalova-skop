// app/specialy/profily/page.tsx – řada Profily: kritické nadčasové profily mocných.
// Nahoře interaktivní karta „archiv profilů“ (ProfilyKarta), pod ní hotové díly.
// Díly se berou podle odkazů v components/specialy/profily/profily.ts (starší díly nemají jednotný tag).
import { Box, Container, Text, Title } from '@mantine/core';
import type { Metadata } from 'next';
import { getArticles } from '@/components/common/getArticles';
import { ArticlesSection } from '@/components/common/ArticlesSection';
import SupportBanner from '@/components/common/SupportBanner';
import ProfilyKarta from '@/components/specialy/profily/ProfilyKarta';
import { PROFILY } from '@/components/specialy/profily/profily';

const POPIS = 'Kritické profily mocných: jak politici, podnikatelé a další vlivné osobnosti získávali moc a jak s ní zacházeli.';

export const metadata: Metadata = {
  title: 'Profily',
  description: POPIS,
  alternates: { canonical: '/specialy/profily' },
  openGraph: { title: 'Profily', description: POPIS, url: '/specialy/profily', type: 'website' },
};

export default async function ProfilyPage() {
  const slugy = PROFILY.filter((p) => p.href).map((p) => p.href!.replace('/clanek/', ''));
  const vse = await getArticles(1000);
  const dily = slugy.map((s) => vse.find((a) => a.slug === s)).filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
      <Box bg="#351040" px="md" py={28}>
        <Box maw={760} mx="auto">
          <Title order={1} c="#faf5fc" style={{ fontFamily: "'Roboto Slab', Georgia, serif", fontWeight: 500 }}>
            Profily
          </Title>
          <Text c="#e0c8ee" mt={6} mb={18} ff="var(--mantine-font-family-headings)">
            {POPIS} Každá linka je jedna osobnost. Najeďte na ni myší, nebo na ni klepněte.
          </Text>
          <Box style={{ position: 'relative', aspectRatio: '1 / 1', maxWidth: 600, margin: '0 auto', borderRadius: 12, overflow: 'hidden' }}>
            <ProfilyKarta />
          </Box>
        </Box>
      </Box>
      {dily.length > 0 && <ArticlesSection sectionTitle="Profily" articles={dily} themeColor="#351040" />}
      <SupportBanner />
    </Container>
  );
}
