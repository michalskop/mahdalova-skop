'use client';

import { Box, Button, useMantineTheme } from '@mantine/core';

/** Support DataTimes: subscriptions are handled on the Czech edition. */
export const SUPPORT_URL = 'https://www.datatimes.cz/podporte-nas';

/**
 * Yellow "Support DataTimes" button (header and in-page calls to action).
 * `compactOnMobile` = just "Support" on the narrowest screens (header).
 */
export function SupportMenuButton({ compactOnMobile = false }: { compactOnMobile?: boolean }) {
  const theme = useMantineTheme();

  return (
    <Button
      component="a"
      href={SUPPORT_URL}
      c={theme.colors.brandRoyalBlue[9]}
      color={theme.colors.brandYellow[6]}
      radius="md"
      style={{ flexShrink: 0 }}
      // Optical centring: the middle of the capitals sits 0.08em below the
      // label's middle in IBM Plex Serif, so lift the label by that much.
      styles={{ label: { position: 'relative', top: '-0.08em' } }}
    >
      {compactOnMobile ? (
        <>
          <Box component="span" hiddenFrom="xs">Support</Box>
          <Box component="span" visibleFrom="xs">Support DataTimes</Box>
        </>
      ) : (
        'Support DataTimes'
      )}
    </Button>
  );
}
