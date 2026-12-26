// app/layout.tsx
import "@mantine/core/styles.css";
import "./charts.css";
import "./globals.css";
import { ColorSchemeScript } from '@mantine/core';
import Layout from '@/components/Layout';
import { ThemeProvider } from './providers/ThemeProvider';
import type { Metadata } from 'next';
// import { MatomoAnalytics } from '@/components/common/MatomoAnalytics';
// import { Suspense } from 'react';
import { robotoCondensed, robotoSlab } from './fonts';
import FontPreload from '@repo/ui/fonts/FontPreload';
import { EntityGraphJsonLd } from '@/components/seo/EntityGraphJsonLd';

const SITE_NAME = 'DataTimes';
const SITE_DESCRIPTION =
  'Independent data journalism from Central Europe: real-time election predictions, European comparisons and fact-checks.';

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: '%s | DataTimes',
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [{ url: '/favicon.svg' }],
    apple: [{ url: '/favicon.svg' }],
  },
  metadataBase: new URL('https://www.datatimes.org/'),
  alternates: {
    languages: {
      cs: 'https://www.datatimes.cz/',
    },
  },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: 'https://www.datatimes.org/',
    siteName: SITE_NAME,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ['/images/twitter-image.png'],
    creator: '@data_zurnalist',
  },
  robots: {
    index: true,
    follow: true,
    // Google Discover shows a large image only with max-image-preview:large.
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
    <html lang="en">
      <head>
        <FontPreload />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="DataTimes"
          href="/rss.xml"
        />
        {/* Matomo disabled for now: datatimes.org needs its own siteId (from
            Michal). Re-enable here once components/common/MatomoAnalytics.tsx
            has the new siteId.
        <Suspense fallback={null}>
          <MatomoAnalytics />
        </Suspense> */}
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body className={`${robotoSlab.variable} ${robotoCondensed.variable}`} style={{ backgroundColor: '#fdfbf7' }}>
        <EntityGraphJsonLd />
        <ThemeProvider>
          <Layout>
            {children}
          </Layout>
        </ThemeProvider>
      </body>
    </html>
  );
}
