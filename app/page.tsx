import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { IconArrowUpRight } from '@tabler/icons-react';

import { getFeaturedPostsMetadata } from '@/lib/content';
import { JsonLd } from '@/components/json-ld';
import { PostList } from '@/components/post-list';
import { WechatCopy } from '@/components/wechat-copy';
import { projects } from '@/data/projects';
import siteConfig from '@/site.config';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
  },
};

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: 'zh-CN',
      publisher: { '@id': `${siteConfig.url}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${siteConfig.url}/#person`,
      name: siteConfig.author.name,
      url: siteConfig.url,
      image: `${siteConfig.url}${siteConfig.author.avatar}`,
      description: siteConfig.description,
      sameAs: Object.values(siteConfig.links),
    },
  ],
};

export default async function HomePage() {
  const featuredPosts = await getFeaturedPostsMetadata();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="mx-auto max-w-prose space-y-14">
      <JsonLd data={homeJsonLd} />
      {/* 个人名片区 */}
      <section aria-label="简介" className="space-y-5">
        <div className="flex items-center justify-between gap-6 max-[520px]:flex-col-reverse max-[520px]:items-start max-[520px]:gap-4">
          <div className="min-w-0 flex-1 space-y-3">
            <h1 className="text-2xl font-black tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-zinc-100">
              <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
                {siteConfig.tagline}
              </span>
            </h1>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              一个喜欢折腾 Vibe Coding
              的高中生。对产品和设计有不少想法，闲余时刻会做一些小项目，也在这里断断续续地记录代码与生活。
            </p>
          </div>

          <Image
            src={siteConfig.author.avatar}
            alt={siteConfig.author.name}
            width={112}
            height={112}
            priority
            className="h-24 w-24 shrink-0 object-contain select-none sm:h-28 sm:w-28 dark:invert dark:opacity-90"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900 dark:decoration-zinc-700 dark:hover:text-zinc-100 dark:hover:decoration-zinc-100"
          >
            GitHub
          </a>
          <a
            href={siteConfig.links.twitter}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900 dark:decoration-zinc-700 dark:hover:text-zinc-100 dark:hover:decoration-zinc-100"
          >
            X
          </a>
          <a
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900 dark:decoration-zinc-700 dark:hover:text-zinc-100 dark:hover:decoration-zinc-100"
          >
            Telegram
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900 dark:decoration-zinc-700 dark:hover:text-zinc-100 dark:hover:decoration-zinc-100"
          >
            邮箱
          </a>
          <WechatCopy variant="inline" label="微信" />
        </div>
      </section>

      {/* 精选文章 */}
      <section aria-labelledby="featured-posts-heading" className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-2 dark:border-zinc-800">
          <h2
            id="featured-posts-heading"
            className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400"
          >
            精选文章
          </h2>
          <Link
            href="/posts"
            prefetch={false}
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            全部文章 →
          </Link>
        </div>

        <PostList posts={featuredPosts} />
      </section>

      {/* 精选作品 */}
      <section aria-labelledby="featured-projects-heading" className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-2 dark:border-zinc-800">
          <h2
            id="featured-projects-heading"
            className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400"
          >
            精选作品
          </h2>
          <Link
            href="/projects"
            prefetch={false}
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            全部作品与实用网站 →
          </Link>
        </div>

        <ul className="space-y-3">
          {featuredProjects.map((project) => (
            <li key={project.name}>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-100/90 dark:hover:bg-zinc-800/60"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="inline-flex items-center gap-1 font-semibold text-zinc-900 dark:text-zinc-100">
                    {project.name}
                    <IconArrowUpRight
                      size={15}
                      className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="shrink-0 font-fira-code text-xs text-zinc-400 dark:text-zinc-500">
                    {project.tags.join(' · ')}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
