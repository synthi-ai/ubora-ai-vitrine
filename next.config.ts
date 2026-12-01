import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export (HTML/CSS/JS) for GitHub Pages hosting.
  output: 'export',
  // GitHub Pages serves static files: each route becomes a folder/index.html.
  trailingSlash: true,
  images: {
    // Next's image optimizer needs a server; disable it for the static export.
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.simpleicons.org' },
      { protocol: 'https', hostname: 'cdn.jsdelivr.net' },
    ],
  },
};

export default nextConfig;
