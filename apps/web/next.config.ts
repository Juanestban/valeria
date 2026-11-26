import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  transpilePackages: ['@valeria/core', '@valeria/video'],
  cacheComponents: true,
  partialPrefetching: true,
};

export default createNextIntlPlugin('./src/i18n/request.ts')(nextConfig);
