// app/about/page.tsx – renders app/about/about.md (edit that file for content)
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { Container, Paper } from '@mantine/core';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Who we are: DataTimes, independent data journalism from Central Europe by Kateřina Mahdalová and Michal Škop.',
  alternates: {
    canonical: '/about',
    languages: { cs: 'https://www.datatimes.cz/o-nas' },
  },
  openGraph: {
    title: 'About DataTimes',
    url: '/about',
    type: 'website',
  },
};

function readAbout(): string {
  return fs.readFileSync(path.join(process.cwd(), 'app/about/about.md'), 'utf8');
}

export default function AboutPage() {
  return (
    // Same reading column as article pages (800px, cream paper, article-links).
    <Container size="md" maw={800} pb="lg" className="article-links">
      <Paper shadow="0" p="md" pt="xl" c="brandNavy.9" bg="background.1" className="markdown-content about-content">
        <div className="article-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{readAbout()}</ReactMarkdown>
        </div>
      </Paper>
    </Container>
  );
}
