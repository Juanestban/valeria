import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@valeria/core', '@valeria/video'],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
