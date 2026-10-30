const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const baseUrl = 'https://www.datatimes.org';
const articlesDir = path.join(__dirname, '../app/article/_articles');

// Kept in sync with EXCLUDED_SLUGS in app/article/[slug]/page.tsx (empty on datatimes.org).
const EXCLUDED_SLUGS = [];

function getArticleSlugs() {
  try {
    const items = fs.readdirSync(articlesDir, { withFileTypes: true });
    return items
      .filter(item => item.isDirectory() && !item.name.startsWith('zzz-') && !EXCLUDED_SLUGS.includes(item.name))
      .map(item => item.name);
  } catch (error) {
    console.error('Error reading articles directory:', error);
    return [];
  }
}

function getArticleMetadata(slug) {
  try {
    const indexPath = path.join(articlesDir, slug, 'index.md');
    const content = fs.readFileSync(indexPath, 'utf8');
    const { data } = matter(content);
    const parsedDate = data.date ? new Date(data.date) : null;

    return {
      slug,
      title: typeof data.title === 'string' ? data.title : slug,
      date: parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : new Date(0),
      tags: Array.isArray(data.tags)
        ? data.tags.filter(tag => typeof tag === 'string')
        : [],
    };
  } catch (error) {
    console.error(`Error reading metadata for ${slug}:`, error);
    return null;
  }
}

function generateLlmsTxt() {
  const slugs = getArticleSlugs();
  const articles = slugs
    .map(getArticleMetadata)
    .filter(a => a !== null)
    .sort((a, b) => b.date - a.date); // Sort by date, newest first
  
  // Build llms.txt content
  let content = `# DataTimes

> Independent data journalism from Central Europe: real-time election predictions, European comparisons and fact-checks. By Kateřina Mahdalová and Michal Škop. English edition of DataTimes (Czech edition: https://www.datatimes.cz).

## About

- Web: ${baseUrl}
- Authors: Kateřina Mahdalová, Michal Škop
- Focus: data journalism, election analysis and predictions, European comparisons, fact-checking
- [About DataTimes](${baseUrl}/about)
- [Elections around the world](${baseUrl}/tag/elections)

## Articles

`;

  articles.forEach(a => {
    content += `- [${a.title}](${baseUrl}/article/${a.slug})
`;
  });

  content += `
## Authors

- [Kateřina Mahdalová](${baseUrl}/author/katerina-mahdalova)
- [Michal Škop](${baseUrl}/author/michal-skop)
`;

  const outputPath = path.join(__dirname, '../public/llms.txt');
  fs.writeFileSync(outputPath, content, 'utf8');
  console.log(`llms.txt generated with ${articles.length} articles at ${outputPath}`);
}

generateLlmsTxt();
