import type { GiscusProps } from '@giscus/react';

type GiscusConfig = Omit<GiscusProps, 'mapping' | 'term' | 'theme'> & {
  enabled: boolean;
};

const siteConfig = {
  title: 'qeeryyu',
  tagline: 'Think different.',
  description: 'qeeryyu 的个人主页与博客 — 写代码，做小作品，也记录生活。',
  url: 'https://qeeryyu.eu.org',
  author: {
    name: 'qeeryyu',
    email: 'qeeryyu@outlook.com',
    wechat: 'Gz114519',
    avatar: '/images/avatar.png',
  },
  links: {
    github: 'https://github.com/anyuxurl',
    twitter: 'https://x.com/qeeryyu_atopos',
    telegram: 'https://t.me/qeeryyuz',
    bilibili: 'https://space.bilibili.com/478146713',
  },
  twitter: {
    handle: '@qeeryyu_atopos',
  },
  /**
   * 推送到 GitHub 并开启仓库 Discussions 后，
   * 在 https://giscus.app/zh-CN 获取 repoId 和 categoryId，
   * 填入下方并将 enabled 改为 true 即可启用评论区。
   */
  giscus: {
    enabled: true,
    repo: 'anyuxurl/qeeryyu-site',
    repoId: 'R_kgDOWRgvsA',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWRgvsM4DN6K3',
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    lang: 'zh-CN',
  } satisfies GiscusConfig,
};

export default siteConfig;
