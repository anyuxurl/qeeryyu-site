import type { Metadata, Viewport } from 'next';
import siteConfig from '@/site.config';

export const globalMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  keywords: ['qeeryyu', '个人主页', '博客', 'Vibe Coding', '开源项目'],
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,
  twitter: {
    card: 'summary',
    site: siteConfig.twitter.handle,
    creator: siteConfig.twitter.handle,
  },
  openGraph: {
    siteName: siteConfig.title,
    type: 'website',
    locale: 'zh_CN',
    images: ['/icon-512.png'],
  },
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
};

export const globalViewport: Viewport = {
  colorScheme: 'light dark',
};
