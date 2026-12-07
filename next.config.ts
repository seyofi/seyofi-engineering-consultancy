import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static HTML only: no server, no database.
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // The root layout lives under [lang], so the 404 page has to be global.
    globalNotFound: true,
  },
};

export default nextConfig;
