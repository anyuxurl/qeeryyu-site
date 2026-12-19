import type { MetadataRoute } from 'next';

import { getPostsMetadata } from '@/lib/content';
import siteConfig from '@/site.config';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const postsMetadata = await getPostsMetadata();
  const latestPostDate = postsMetadata[0]
    ? new Date(postsMetadata[0].frontmatter.date)
    : undefined;

  const routes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/posts`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/projects`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/tags`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  const posts: MetadataRoute.Sitemap = postsMetadata.map(
    ({ slug, frontmatter }) => ({
      url: `${siteConfig.url}/posts/${slug}`,
      lastModified: new Date(frontmatter.date),
      changeFrequency: 'monthly',
      priority: 0.8,
    }),
  );

  return [...routes, ...posts];
}
