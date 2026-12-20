import { Feed } from 'feed';

import { getPostsMetadata } from '@/lib/content';
import siteConfig from '@/site.config';

export const dynamic = 'force-static';

export const GET = async () => {
  const getPublicUrlBySlug = (slug: string) =>
    `${siteConfig.url}/posts/${slug}`;

  const posts = await getPostsMetadata();
  const updated = posts[0] ? new Date(posts[0].frontmatter.date) : new Date();

  const feed = new Feed({
    title: siteConfig.title,
    description: siteConfig.description,
    id: siteConfig.url,
    link: siteConfig.url,
    language: 'zh-CN',
    updated,
    image: `${siteConfig.url}/icon-512.png`,
    copyright: siteConfig.author.name,
    feedLinks: {
      rss2: `${siteConfig.url}/rss.xml`,
    },
    author: {
      name: siteConfig.author.name,
      email: siteConfig.author.email,
      link: siteConfig.url,
    },
  });

  posts.forEach(({ frontmatter, slug }) => {
    feed.addItem({
      title: frontmatter.title,
      description: frontmatter.description,
      id: getPublicUrlBySlug(slug),
      link: getPublicUrlBySlug(slug),
      date: new Date(frontmatter.date),
      category: frontmatter.tags.map((name) => ({ name })),
      author: [
        {
          name: siteConfig.author.name,
          email: siteConfig.author.email,
          link: siteConfig.url,
        },
      ],
    });
  });

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
