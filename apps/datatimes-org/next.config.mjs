// next.config.mjs
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// English edition: Czech typography (nbsp after one-letter prepositions etc.)
// must not run on English text. Shared @repo/ui components (KeyNumbers,
// RelatedArticles, ScrollyTelling, …) import it directly, so every import of
// remark-czech-typography is swapped for the local no-op in lib/.
const NO_CZECH_TYPOGRAPHY = path.join(__dirname, 'lib/remark-czech-typography.js');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Use static export for production builds; in development keep undefined so
  // notFound() routes render the 404 page instead of throwing missing param errors.
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  transpilePackages: ['@repo/ui'],
  experimental: {
    optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
    mdxRs: true,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { webpack }) => {
    config.optimization = {
      ...config.optimization,
      minimize: true,
    }
    config.resolve = {
      ...config.resolve,
      fallback: {
        ...config.resolve.fallback,
      },
      // vega-canvas optionally requires 'canvas' for server-side rendering;
      // we use the SVG renderer in the browser only, so stub it out.
      alias: {
        ...config.resolve.alias,
        canvas: false,
      },
    }
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/remark-czech-typography(\.js)?$/, (resource) => {
        resource.request = NO_CZECH_TYPOGRAPHY;
      })
    )
    return config
  },
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: './tsconfig.json'
  }
};

export default nextConfig;
