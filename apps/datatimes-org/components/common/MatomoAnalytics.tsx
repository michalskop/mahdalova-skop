'use client';
import { MatomoAnalytics as _MatomoAnalytics } from '@repo/ui/components/MatomoAnalytics';

// TODO(Michal): siteId "2" is the Czech site (datatimes.cz). datatimes.org
// needs its own Matomo siteId; the component is disabled in app/layout.tsx.
export function MatomoAnalytics() {
  return <_MatomoAnalytics siteId="2" />;
}
