import type { Metadata } from 'next';
import Link from 'next/link';

import { getPostsMetadata } from '@/lib/content';

export const metadata: Metadata = {
  title: '标签',
  description: '按标签归档的文章',
  alternates: {
    canonical: '/tags',
  },
  openGraph: {
    url: '/tags',
  },
};

export default async function TagsPage() {
  const posts = await getPostsMetadata();

  const tagMap = posts.reduce<
    Record<string, { title: string; slug: string; date: string }[]>
  >((acc, { slug, frontmatter: { title, date, tags } }) => {
    tags.forEach((tag) => {
      if (!acc[tag]) {
        acc[tag] = [];
      }
      acc[tag].push({ slug, title, date });
    });
    return acc;
  }, {});

  const sortedTags = Object.entries(tagMap).sort(
    (a, b) => b[1].length - a[1].length,
  );

  return (
    <article className="prose prose-zinc dark:prose-invert prose-headings:font-black mx-auto max-w-prose">
      <h1>
        <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
          标签
        </span>
      </h1>

      <div className="not-prose mt-4 mb-10 flex flex-wrap gap-2 font-fira-code text-xs">
        {sortedTags.map(([tag, taggedPosts]) => (
          <a
            key={tag}
            href={`#${encodeURIComponent(tag)}`}
            className="rounded-md bg-zinc-100 px-2.5 py-1 text-zinc-600 transition-colors hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            #{tag} <span className="text-zinc-400">({taggedPosts.length})</span>
          </a>
        ))}
      </div>

      {sortedTags.map(([tag, taggedPosts]) => (
        <section key={tag} id={encodeURIComponent(tag)} className="scroll-mt-8">
          <h2>{tag}</h2>
          <ul className="not-prose space-y-2.5">
            {taggedPosts.map(({ title, slug, date }) => (
              <li
                className="flex items-baseline gap-x-4 max-[400px]:flex-col"
                key={slug}
              >
                <time
                  className="shrink-0 grow-0 font-fira-code text-sm text-zinc-500 lining-nums tabular-nums dark:text-zinc-400"
                  dateTime={date}
                >
                  {date}
                </time>
                <Link
                  className="text-base text-zinc-900 decoration-zinc-400 underline-offset-4 hover:underline dark:text-zinc-100"
                  href={`/posts/${slug}`}
                  prefetch={false}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
