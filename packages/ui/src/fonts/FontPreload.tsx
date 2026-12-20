// Preloads the Latin and Latin Extended (Czech diacritics) files used on every page,
// so text does not flash in the fallback font. Other scripts load on demand.
const files = [
  new URL('./ibm-plex-sans-variable-latin.woff2', import.meta.url),
  new URL('./ibm-plex-sans-variable-latin-ext.woff2', import.meta.url),
  new URL('./ibm-plex-serif-400-latin.woff2', import.meta.url),
  new URL('./ibm-plex-serif-400-latin-ext.woff2', import.meta.url),
  new URL('./ibm-plex-serif-500-latin.woff2', import.meta.url),
  new URL('./ibm-plex-serif-500-latin-ext.woff2', import.meta.url),
  new URL('./ibm-plex-serif-600-latin.woff2', import.meta.url),
  new URL('./ibm-plex-serif-600-latin-ext.woff2', import.meta.url),
  new URL('./ibm-plex-serif-700-latin.woff2', import.meta.url),
  new URL('./ibm-plex-serif-700-latin-ext.woff2', import.meta.url),
  new URL('./roboto-slab-variable-latin.woff2', import.meta.url),
  new URL('./roboto-condensed-variable-latin.woff2', import.meta.url),
];

export default function FontPreload() {
  return (
    <>
      {files.map((url) => (
        <link key={String(url)} rel="preload" as="font" type="font/woff2" crossOrigin="" href={String(url)} />
      ))}
    </>
  );
}
