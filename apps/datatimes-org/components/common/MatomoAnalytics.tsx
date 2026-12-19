'use client';
import { usePathname } from 'next/navigation';
import { MatomoAnalytics as _MatomoAnalytics } from '@repo/ui/components/MatomoAnalytics';

// TODO(Michal): siteId "2" is the Czech site (datatimes.cz). datatimes.org
// needs its own Matomo siteId; the component is disabled in app/layout.tsx.
export function MatomoAnalytics() {
  // Náhled konceptu z hubu (/nahled/) není čtení článku – do statistik nepatří.
  const pathname = usePathname();
  if (pathname?.startsWith('/nahled')) return null;
  return <_MatomoAnalytics siteId="2" />;
}
