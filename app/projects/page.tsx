import type { Metadata } from 'next';
import Image from 'next/image';
import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';

import {
  projects,
  projectsNotice,
  selfHostedSites,
} from '@/data/projects';

export const metadata: Metadata = {
  title: '作品',
  description: '个人作品与自部署实用网站',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    url: '/projects',
  },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-prose space-y-14">
      <header className="space-y-4">
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
          <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
            作品
          </span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          闲余时刻做的一些小产品与工具，欢迎试用、提建议或一起交流。
        </p>
        <p
          role="note"
          className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400"
        >
          {projectsNotice}
        </p>
      </header>

      {/* 个人作品 */}
      <section aria-labelledby="personal-projects-heading" className="space-y-6">
        <h2
          id="personal-projects-heading"
          className="border-b border-zinc-200/80 pb-2 text-sm font-semibold tracking-wide text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
        >
          个人作品
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, index) => {
            const isHero = index === 0;
            const showRepo = project.repo && project.repo !== project.url;

            return (
              <article
                key={project.name}
                className={`group flex flex-col overflow-hidden rounded-lg border border-zinc-200/90 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700 ${
                  isHero ? 'sm:col-span-2' : ''
                }`}
              >
                {project.image && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`访问 ${project.name}`}
                    className={`relative block w-full overflow-hidden border-b border-zinc-200/70 bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-800/50 ${
                      isHero ? 'aspect-[21/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes={isHero ? '(max-width: 640px) 100vw, 640px' : '(max-width: 640px) 100vw, 310px'}
                      className={`transition-transform duration-300 group-hover:scale-[1.02] ${
                        project.imageFit === 'contain'
                          ? 'object-contain p-3'
                          : 'object-cover object-top'
                      }`}
                    />
                  </a>
                )}

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-zinc-900 decoration-zinc-400 underline-offset-4 hover:underline dark:text-zinc-100"
                    >
                      {project.name}
                      <IconArrowUpRight
                        size={15}
                        className="shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    {showRepo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        title="查看源码"
                        aria-label={`${project.name} 源码`}
                        className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                      >
                        <IconBrandGithub size={16} className="stroke-[1.6px]" />
                      </a>
                    )}
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 pt-2 font-fira-code text-xs text-zinc-400 dark:text-zinc-500">
                    <span>{project.tags.join(' · ')}</span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-noto-serif text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      {project.url === project.repo ? '查看脚本' : '在线体验'} →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 自部署服务 */}
      <section aria-labelledby="selfhosted-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-zinc-200/80 pb-2 dark:border-zinc-800">
          <h2
            id="selfhosted-heading"
            className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400"
          >
            自部署服务
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            优秀开源项目的自部署镜像
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {selfHostedSites.map((site) => (
            <li
              key={site.name}
              className="group flex items-center justify-between gap-3 text-sm"
            >
              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                title={site.description}
                className="inline-flex min-w-0 items-center gap-1 text-zinc-600 decoration-zinc-400 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {site.name}
                <IconArrowUpRight
                  size={14}
                  className="shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <div className="flex shrink-0 items-center gap-1.5">
                {site.note && (
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {site.note}
                  </span>
                )}
                {site.repo && (
                  <a
                    href={site.repo}
                    target="_blank"
                    rel="noreferrer"
                    title="上游源码"
                    aria-label={`${site.name} 上游源码`}
                    className="text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    <IconBrandGithub size={15} className="stroke-[1.6px]" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
