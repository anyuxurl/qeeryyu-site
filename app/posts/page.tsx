import type { Metadata } from 'next';
import Link from 'next/link';

import { getPostsMetadata } from '@/lib/content';
import { PostList } from '@/components/post-list';

export const metadata: Metadata = {
  title: '文章',
  description: '所有文章归档',
  alternates: {
    canonical: '/posts',
  },
  openGraph: {
    url: '/posts',
  },
};

export default async function PostsPage() {
  const posts = await getPostsMetadata();

  const postsByYear = Array.from(
    posts.reduce((acc, post) => {
      const year = post.frontmatter.date.slice(0, 4);
      const list = acc.get(year) ?? [];
      list.push(post);
      acc.set(year, list);
      return acc;
    }, new Map<string, typeof posts>()),
  );

  return (
    <div className="mx-auto max-w-prose space-y-10">
      <header className="flex items-baseline justify-between">
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
          <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
            文章
          </span>
        </h1>
        <div className="flex items-center gap-x-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-fira-code tabular-nums">
            共 {posts.length} 篇
          </span>
          <Link
            href="/tags"
            prefetch={false}
            className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 dark:decoration-zinc-700 dark:hover:text-zinc-100"
          >
            按标签浏览
          </Link>
        </div>
      </header>

      <div className="space-y-10">
        {postsByYear.map(([year, yearPosts]) => (
          <section
            key={year}
            aria-labelledby={`year-${year}`}
            className="space-y-3"
          >
            <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-2 dark:border-zinc-800">
              <h2
                id={`year-${year}`}
                className="font-fira-code text-sm font-semibold text-zinc-500 tabular-nums dark:text-zinc-400"
              >
                {year}
              </h2>
              <span className="font-fira-code text-xs text-zinc-400 tabular-nums dark:text-zinc-500">
                {yearPosts.length} 篇
              </span>
            </div>
            <PostList posts={yearPosts} />
          </section>
        ))}
      </div>
    </div>
  );
}
