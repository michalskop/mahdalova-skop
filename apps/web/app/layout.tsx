// app/layout.tsx
import "@mantine/core/styles.css";
import "./charts.css";
import "./globals.css";
import { ColorSchemeScript } from '@mantine/core';
import Layout from '@/components/Layout';
import { ThemeProvider } from './providers/ThemeProvider';
import type { Metadata } from 'next';
import { MatomoAnalytics } from '@/components/common/MatomoAnalytics';
import { Suspense } from 'react';
import { robotoCondensed, robotoSlab } from './fonts';
import FontPreload from '@repo/ui/fonts/FontPreload';
import { EntityGraphJsonLd } from '@/components/seo/EntityGraphJsonLd';
import SupportPopup from '@/components/common/SupportPopup';

export const metadata: Metadata = {
  title: {
    default: 'Mahdalová & Škop',
    template: '%s | Mahdalová & Škop',
  },
  description: 'Příběhy ukryté v datech - unikátní datová a kontextová žurnalistika.',
  icons: {
    icon: [{ url: '/favicon.svg' }],
    apple: [{ url: '/favicon.svg' }],
  },
  metadataBase: new URL('https://www.mahdalova-skop.cz/'),
  openGraph: {
    title: 'Mahdalová & Škop',
    description: 'Příběhy ukryté v datech - unikátní datová a kontextová žurnalistika.',
    url: 'https://www.mahdalova-skop.cz/',
    siteName: 'Mahdalová & Škop',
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
    follow: true,
    // Google Discover ukazuje velký obrázek jen s max-image-preview:large.
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="cs">
      <head>
        <FontPreload />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="DataTimes.cz"
          href="/rss.xml"
        />
        <Suspense fallback={null}>
          <MatomoAnalytics />
        </Suspense>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body className={`${robotoSlab.variable} ${robotoCondensed.variable}`} style={{ backgroundColor: '#fdfbf7' }}>
        <EntityGraphJsonLd />
        <ThemeProvider>
          <Layout>
            {children}
          </Layout>
          <SupportPopup />
        </ThemeProvider>
      </body>
    </html>
  );
}
