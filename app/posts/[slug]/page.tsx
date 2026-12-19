import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconTag } from '@tabler/icons-react';

import { getPost, getPostsMetadata } from '@/lib/content';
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
  const { frontmatter } = await getPost(slug);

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
    frontmatter: { title, date, description, tags },
    file,
  } = post;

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
        <MDXContent file={file} />
      </article>

      <div className="mx-auto mt-12 max-w-prose border-t border-zinc-200/80 pt-6 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <Link
          href="/posts"
          prefetch={false}
          className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          ← 返回文章列表
        </Link>
      </div>

      <Comments term={title} />
    </>
  );
}
