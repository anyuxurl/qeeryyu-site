import type { Metadata, Viewport } from 'next';
import siteConfig from '@/site.config';

export const globalMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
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
