import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconTag } from '@tabler/icons-react';

import { getAdjacentPosts, getPost, getPostsMetadata } from '@/lib/content';
import { BackToTop } from '@/components/back-to-top';
import { Comments } from '@/components/comments';
import { JsonLd } from '@/components/json-ld';
import { MDXContent } from '@/components/mdx';
import { globalMetadata } from '@/app/metadata';
import siteConfig from '@/site.config';

import 'katex/dist/katex.min.css';

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const { frontmatter, firstImage } = await getPost(slug);

  const title = frontmatter.title;
  const description = frontmatter.description ?? title;
  const canonicalPath = `/posts/${slug}`;

  return {
    title,
    description,
    keywords: frontmatter.tags,
    authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      ...globalMetadata.openGraph,
      type: 'article',
      url: canonicalPath,
      title,
      description,
      publishedTime: frontmatter.date,
      authors: [siteConfig.author.name],
      tags: frontmatter.tags,
      ...(firstImage ? { images: [firstImage] } : {}),
    },
    ...(firstImage
      ? {
          twitter: {
            ...globalMetadata.twitter,
            card: 'summary_large_image',
            images: [firstImage],
          },
        }
      : {}),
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
    frontmatter: { title, date, description, tags },
    file,
    wordCount,
    readingMinutes,
    headings,
    firstImage,
  } = post;
  const { newer, older } = await getAdjacentPosts(slug);
  const showToc = headings.filter((h) => h.level === 2).length >= 3;

  const postUrl = `${siteConfig.url}/posts/${slug}`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description ?? title,
    datePublished: date,
    dateModified: date,
    inLanguage: 'zh-CN',
    url: postUrl,
    ...(firstImage ? { image: `${siteConfig.url}${firstImage}` } : {}),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
    keywords: tags,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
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
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <span className="font-fira-code text-xs tabular-nums">
              {wordCount.toLocaleString('zh-CN')} 字 · 约 {readingMinutes} 分钟
            </span>
            {tags.length > 0 && (
              <ul className="flex flex-wrap items-baseline gap-x-2.5 font-fira-code text-xs">
                {tags.map((tag) => (
                  <li key={tag} className="inline-flex items-baseline">
                    <Link
                      href={`/tags#${encodeURIComponent(tag)}`}
                      prefetch={false}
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
        {showToc && (
          <details className="not-prose mb-8 rounded-lg border border-zinc-200/80 bg-zinc-100/50 px-4 py-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-800/40">
            <summary className="cursor-pointer font-medium text-zinc-600 select-none transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              目录
            </summary>
            <ol className="mt-2.5 space-y-1.5 border-t border-zinc-200/70 pt-2.5 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
              {headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? 'pl-4' : undefined}>
                  <a
                    href={`#${h.id}`}
                    className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 dark:hover:text-zinc-100"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}
        <MDXContent file={file} />
      </article>

      <nav
        aria-label="文章导航"
        className="mx-auto mt-12 max-w-prose space-y-6 border-t border-zinc-200/80 pt-6 text-sm dark:border-zinc-800"
      >
        {(newer || older) && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              {newer && (
                <Link
                  href={`/posts/${newer.slug}`}
                  prefetch={false}
                  className="group block space-y-1"
                >
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    ← 上一篇
                  </span>
                  <span className="block font-medium text-zinc-800 decoration-zinc-400 underline-offset-4 transition-colors group-hover:text-zinc-950 group-hover:underline dark:text-zinc-200 dark:group-hover:text-zinc-50">
                    {newer.frontmatter.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {older && (
                <Link
                  href={`/posts/${older.slug}`}
                  prefetch={false}
                  className="group block space-y-1"
                >
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    下一篇 →
                  </span>
                  <span className="block font-medium text-zinc-800 decoration-zinc-400 underline-offset-4 transition-colors group-hover:text-zinc-950 group-hover:underline dark:text-zinc-200 dark:group-hover:text-zinc-50">
                    {older.frontmatter.title}
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}

        <div>
          <Link
            href="/posts"
            prefetch={false}
            className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← 返回文章列表
          </Link>
        </div>
      </nav>

      <Comments term={title} />
      <BackToTop />
    </>
  );
}
