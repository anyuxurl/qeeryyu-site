import Link from 'next/link';
import type { PostMetadata } from '@/lib/content';

export const PostList = ({ posts }: { posts: PostMetadata[] }) => (
  <ul className="space-y-2.5">
    {posts.map((post) => (
      <li
        className="flex items-baseline gap-x-4 max-[400px]:flex-col max-[400px]:gap-y-0.5"
        key={post.slug}
      >
        <time
          className="shrink-0 grow-0 font-fira-code text-sm text-zinc-500 lining-nums tabular-nums dark:text-zinc-400"
          dateTime={post.frontmatter.date}
        >
          {post.frontmatter.date}
        </time>
        <Link
          className="text-base leading-snug text-zinc-900 decoration-zinc-400 decoration-from-font underline-offset-4 transition-colors hover:underline dark:text-zinc-100 dark:decoration-zinc-500"
          href={`/posts/${post.slug}`}
          prefetch={false}
        >
          {post.frontmatter.title}
        </Link>
      </li>
    ))}
  </ul>
);
