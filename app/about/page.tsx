import type { Metadata } from 'next';

import { Comments } from '@/components/comments';
import { WechatCopy } from '@/components/wechat-copy';
import { techStack } from '@/data/projects';
import siteConfig from '@/site.config';

const title = '关于';

export const metadata: Metadata = {
  title,
  description: '关于 qeeryyu 与这个网站',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <article className="prose prose-zinc dark:prose-invert prose-headings:font-black mx-auto max-w-prose">
        <h1>
          <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
            关于我
          </span>
        </h1>

        <p>
          你好，我是 <strong>{siteConfig.author.name}</strong>，一个喜欢折腾
          Vibe Coding 的高中生。
        </p>
        <p>
          我对产品和设计有不少想法，在闲余时刻会做一些小项目，可以来试试我的作品，也非常欢迎提出建议或者一起交流。
        </p>

        <h2>常用工具</h2>
        <div className="not-prose flex flex-wrap gap-2 font-fira-code text-xs">
          {techStack.map((item) => (
            <span
              key={item}
              className="rounded-md border border-zinc-200 bg-zinc-100/70 px-2.5 py-1 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>

        <h2>关于这个网站</h2>
        <p>
          最初的博客建于 2023 年，中间断断续续折腾过几个 Hexo
          主题，一直没能好好安顿下来。2026
          年把个人主页和博客统一合并到了这里，使用 Next.js + Tailwind CSS + MDX
          构建，部署在 Cloudflare Pages，希望它足够轻盈克制，能陪着我一直写下去。
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          视觉排版深受{' '}
          <a
            href="https://github.com/imtsuki/tsuki-blog"
            target="_blank"
            rel="noreferrer"
          >
            tsuki-blog
          </a>{' '}
          启发，在此致谢。
        </p>

        <h2>联系我</h2>
        <ul>
          <li>
            GitHub：
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
            >
              anyuxurl
            </a>
          </li>
          <li>
            X：
            <a
              href={siteConfig.links.twitter}
              target="_blank"
              rel="noreferrer"
            >
              @qeeryyu_atopos
            </a>
          </li>
          <li>
            Telegram：
            <a
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noreferrer"
            >
              @qeeryyuz
            </a>
          </li>
          <li>
            Bilibili：
            <a
              href={siteConfig.links.bilibili}
              target="_blank"
              rel="noreferrer"
            >
              qeeryyu
            </a>
          </li>
          <li>
            Email：
            <a href={`mailto:${siteConfig.author.email}`}>
              {siteConfig.author.email}
            </a>
          </li>
          <li>
            <WechatCopy variant="inline" label="微信" />
          </li>
        </ul>
      </article>
      <Comments term="About" />
    </>
  );
}
