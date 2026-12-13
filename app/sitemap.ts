import type { MetadataRoute } from 'next';

import { getPostsMetadata } from '@/lib/content';
import siteConfig from '@/site.config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const postsMetadata = await getPostsMetadata();
  const latestPostDate = postsMetadata[0]
    ? new Date(postsMetadata[0].frontmatter.date)
    : undefined;

  const routes: MetadataRoute.Sitemap = [
    ...['', '/posts', '/tags', '/rss.xml'].map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: latestPostDate,
    })),
    { url: `${siteConfig.url}/projects` },
    { url: `${siteConfig.url}/about` },
  ];

  const posts = postsMetadata.map(({ slug, frontmatter }) => ({
    url: `${siteConfig.url}/posts/${slug}`,
    lastModified: new Date(frontmatter.date),
  }));

  return [...routes, ...posts];
}
