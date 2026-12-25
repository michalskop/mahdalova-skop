// Article gate for datatimes.org (English edition). Lightweight on purpose:
// the Czech editorial rules (REDAKCNI_MANUAL.md, slug prefixes, banned Czech
// phrases, cover sets) are enforced only by apps/web/scripts/checkArticles.js.
// Runs in `prebuild`, so a failing article stops the deploy.
//
//   node scripts/checkArticles.js              – check all articles (exit 1 on error)
//   node scripts/checkArticles.js <slug> [...] – check the given articles only
//
// Checks:
//   1. frontmatter present: title, date, author, excerpt, coverImage
//   2. date is a valid YYYY-MM-DD date
//   3. every local image referenced (coverImage, ogImage, instagramImage,
//      markdown images, <Figure src>, gallery images) exists in the article folder
//
// TODO: cover-stamp (razítko) check – the Czech checker verifies that the cover
// was rendered from the current headline (cover render records). Add an English
// variant once the English cover workflow exists.
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const articlesDir = path.join(__dirname, '../app/article/_articles');
const REQUIRED = ['title', 'date', 'author', 'excerpt', 'coverImage'];

const errors = [];
const err = (slug, msg) => errors.push(`${slug}: ${msg}`);

const isRemote = (p) => /^(https?:)?\/\//.test(p) || p.startsWith('data:');

/** Resolves an image path as used in articles (relative to the article folder;
 * "images/x.jpg", "./images/x.jpg" or "x.jpg" for images/x.jpg). */
function imageExists(dir, ref) {
  const clean = ref.split(/[?#]/)[0].replace(/^\.\//, '');
  if (clean.startsWith('/')) {
    return fs.existsSync(path.join(__dirname, '../public', clean));
  }
  return [path.join(dir, clean), path.join(dir, 'images', clean.replace(/^images\//, ''))].some((p) =>
    fs.existsSync(p)
  );
}

function checkArticle(slug) {
  const dir = path.join(articlesDir, slug);
  const file = path.join(dir, 'index.md');
  if (!fs.existsSync(file)) return;
  const { data: fm, content } = matter(fs.readFileSync(file, 'utf8'));

  for (const k of REQUIRED) if (!fm[k]) err(slug, `missing frontmatter "${k}"`);
  if (fm.date && !/^\d{4}-\d{2}-\d{2}$/.test(String(fm.date))) {
    // gray-matter turns unquoted dates into Date objects
    const d = fm.date instanceof Date ? fm.date : new Date(fm.date);
    if (Number.isNaN(d.getTime())) err(slug, `invalid date "${fm.date}"`);
  }

  const refs = [];
  for (const k of ['coverImage', 'ogImage', 'instagramImage']) {
    if (typeof fm[k] === 'string' && fm[k]) refs.push([k, fm[k]]);
  }
  const body = content.replace(/```(?!fotogalerie|gallery)[\s\S]*?```/g, '');
  for (const m of body.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) refs.push(['markdown image', m[1]]);
  for (const m of body.matchAll(/<(?:Figure|img)\b[^>]*\bsrc="([^"]+)"/g)) refs.push(['image', m[1]]);

  for (const [where, ref] of refs) {
    if (isRemote(ref)) continue;
    if (!imageExists(dir, ref)) err(slug, `${where} not found: ${ref}`);
  }
}

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const slugs = args.length
  ? args
  : fs.existsSync(articlesDir)
    ? fs.readdirSync(articlesDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
    : [];

slugs.forEach(checkArticle);

if (errors.length) {
  console.error(`\n[checkArticles] ${errors.length} error(s):\n  - ${errors.join('\n  - ')}\n`);
  process.exit(1);
}
console.log(`[checkArticles] ${slugs.length} article(s) OK`);
