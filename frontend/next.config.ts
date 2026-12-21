import type { NextConfig } from 'next';

// GITHUB_PAGES=true builds a static copy of the site (no server, built-in brochure content) for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is the folder the site lives in there, e.g. /stomfarm.
const githubPages = process.env.GITHUB_PAGES === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = githubPages
  ? {
      poweredByHeader: false,
      output: 'export',
      trailingSlash: true,
      basePath,
      images: { unoptimized: true },
    }
  : {
      poweredByHeader: false,
      output: 'standalone',
    };

export default nextConfig;
