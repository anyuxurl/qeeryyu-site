import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  agentRules: false,
  reactStrictMode: true,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
