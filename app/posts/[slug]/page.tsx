import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconTag } from '@tabler/icons-react';

import { getPost, getPostsMetadata } from '@/lib/content';
import { Comments } from '@/components/comments';
import { MDXContent } from '@/components/mdx';
import { globalMetadata } from '@/app/metadata';

import 'katex/dist/katex.min.css';

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const { frontmatter } = await getPost(slug);

  const title = frontmatter.title;
  const description = frontmatter.description ?? title;

  return {
    title,
    description,
    openGraph: {
      ...globalMetadata.openGraph,
      type: 'article',
      publishedTime: frontmatter.date,
    },
  };
};

export const generateStaticParams = async () => {
  const posts = await getPostsMetadata();
  return posts.map(({ slug }) => ({ slug }));
};

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  let post;
  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

  const {
    frontmatter: { title, date, tags },
    file,
  } = post;

  return (
    <>
      <article className="prose prose-zinc dark:prose-invert prose-headings:font-black mx-auto max-w-prose">
        <header className="mb-8">
          <h1>
            <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
              {title}
            </span>
          </h1>
          <div className="not-prose mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
            <time
              dateTime={date}
              className="font-fira-code lining-nums tabular-nums"
            >
              {date}
            </time>
            {tags.length > 0 && (
              <ul className="flex flex-wrap items-baseline gap-x-2.5 font-fira-code text-xs">
                {tags.map((tag) => (
                  <li key={tag} className="inline-flex items-baseline">
                    <Link
                      href={`/tags#${encodeURIComponent(tag)}`}
                      className="inline-flex items-center transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      <IconTag
                        aria-hidden="true"
                        className="mr-0.5 self-center"
                        size="1em"
                      />
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>
        <MDXContent file={file} />
      </article>

      <div className="mx-auto mt-12 max-w-prose border-t border-zinc-200/80 pt-6 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <Link
          href="/posts"
          className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          ← 返回文章列表
        </Link>
      </div>

      <Comments term={title} />
    </>
  );
}
