// app/specialy/profily/page.tsx – řada Profily: kritické nadčasové profily mocných.
// Nahoře nízký pás „archiv profilů“ s pevným panelem a přepínačem dílů (ProfilyHlavicka, v2 28. 11. 2026),
// pod ním hotové díly. Díly se berou podle odkazů v components/specialy/profily/profily.ts
// (starší díly nemají jednotný tag); číslo dílu = pořadí podle data vydání.
import { Box, Container, Text, Title } from '@mantine/core';
import type { Metadata } from 'next';
import { getArticles } from '@/components/common/getArticles';
import { ArticlesSection } from '@/components/common/ArticlesSection';
import SupportBanner from '@/components/common/SupportBanner';
import ProfilyHlavicka from '@/components/specialy/profily/ProfilyHlavicka';
import { PROFILY } from '@/components/specialy/profily/profily';

const POPIS = 'Kritické profily mocných z politiky, byznysu, showbyznysu i dalších oborů: jak moc získali a jak s ní zacházeli.';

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
  const podleData = [...dily].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const hotove = dily.map((a) => ({ href: `/clanek/${a.slug}`, titulek: a.title, dil: podleData.indexOf(a) + 1 }));

  return (
    <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
      <Box bg="#351040" px="md" pt={18} pb={16}>
        <Box style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap', marginBottom: 10 }}>
          <Title order={1} c="#faf5fc" style={{ fontFamily: "'Roboto Slab', Georgia, serif", fontWeight: 500 }}>
            Profily
          </Title>
          <Text c="#e0c8ee" ff="var(--mantine-font-family-headings)" size="sm">
            {POPIS}
          </Text>
        </Box>
        <ProfilyHlavicka dily={hotove} />
      </Box>
      {/* karty bez štítku rubriky (Kateřina 13. 12. 2026: na landing page Profilů tag nechceme, jako v náhledech) */}
      {dily.length > 0 && <ArticlesSection sectionTitle="Profily" articles={dily.map((a) => ({ ...a, tags: [] }))} themeColor="#351040" />}
      <SupportBanner />
    </Container>
  );
}
