import './fonts.css';

// Self-hosted webfonts shared by all apps (see README.md). The objects have the same shape
// as next/font ones (`variable`, `style.fontFamily`), so components use them the same way.
const font = (slug: string, family: string) => ({
  /** Class that defines the CSS variable --font-<slug>. */
  variable: `dt-font-${slug}`,
  style: { fontFamily: `'${family}', '${family} Fallback'` },
});

export const robotoSlab = font('roboto-slab', 'DT Roboto Slab');
export const robotoCondensed = font('roboto-condensed', 'DT Roboto Condensed');
export const ibmPlexSerif = font('ibm-plex-serif', 'DT IBM Plex Serif');
export const ibmPlexSans = font('ibm-plex-sans', 'DT IBM Plex Sans');
