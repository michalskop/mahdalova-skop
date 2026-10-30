// English edition: Czech typography rules (non-breaking space after one-letter
// prepositions etc.) must NOT run on English text. These no-op stand-ins keep
// the imports of components shared with the Czech site working.
// (The Czech implementation lives in @repo/ui/lib/remark-czech-typography.)

/** No-op: returns the text unchanged. */
export function fixCzechTypography(text) {
  return text;
}

/** No-op remark plugin. */
export function remarkCzechTypography() {
  return () => {};
}
