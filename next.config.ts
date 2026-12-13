import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      // 兼容旧 Hexo 博客的 abbrlink 链接，避免旧外链 404
      {
        source: '/posts/54123814',
        destination: '/posts/about-love',
        permanent: true,
      },
      {
        source: '/posts/457f8973',
        destination: '/posts/retro-chat',
        permanent: true,
      },
      {
        source: '/posts/698edcdf',
        destination: '/posts/restart',
        permanent: true,
      },
      {
        source: '/posts/5eb87a8b',
        destination: '/posts/start',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
