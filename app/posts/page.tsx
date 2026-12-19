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

  return (
    <div className="mx-auto max-w-prose space-y-8">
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

      <PostList posts={posts} />
    </div>
  );
}
