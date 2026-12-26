// app/vyber/page.tsx
import VyberZalozky from '@/components/vyber/VyberZalozky';
import { getVyber } from '@/components/vyber/getVyber';
import { Container, VisuallyHidden } from '@mantine/core';
import SubscribeNewsletter from '@/components/common/SubscribeNewsletter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Výběr',
  description: 'Výběr článků Mahdalová & Škop – všechno, co by vám nemělo uniknout.',
  icons: {
    icon: [{ url: '/favicon.svg' }],
    apple: [{ url: '/favicon.svg' }],
  },
  metadataBase: new URL('https://www.mahdalova-skop.cz/'),
  alternates: {
    canonical: '/vyber',
  },
  openGraph: {
    title: 'Výběr',
    description: 'Výběr článků Mahdalová & Škop – všechno, co by vám nemělo uniknout.',
    url: '/vyber',
    siteName: 'Mahdalová & Škop - výběr',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mahdalová & Škop',
      }
    ],
    locale: 'cs_CZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mahdalová & Škop',
    description: 'Příběhy ukryté v datech - unikátní datová a kontextová žurnalistika.',
    images: ['/images/twitter-image.png'],
    creator: '@data_zurnalist',
  },
  robots: {
    index: true,
    follow: true
  },
};


export default async function VyberPage() {
  const articles = await getVyber();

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
      {/* viditelný nadpis stránka nemá, začíná záložkami (Kateřina 26. 12. 2026) */}
      <VisuallyHidden component="h1">Články</VisuallyHidden>
      <VyberZalozky articles={articles} />

      <SubscribeNewsletter actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088'/>
    </Container>
  );
}
