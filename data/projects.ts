export type ProjectItem = {
  name: string;
  description: string;
  url: string;
  repo?: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  tags: string[];
  featured?: boolean;
};

export type SelfHostedSite = {
  name: string;
  description: string;
  url: string;
  repo?: string;
  note?: string;
};

export const techStack: string[] = [
  'Claude Code',
  'Codex',
  'ChatGPT',
  'Vibe Coding',
  'Cloudflare',
  'GitHub',
  'Figma',
];

export const projectsNotice = '本人已进入高三备考时期，所有作品暂缓更新。';

export const projects: ProjectItem[] = [
  {
    name: 'Sentence Flow 句流',
    description: 'AI 英语句子分析工具，解析语法结构、从句成分，并给出改进建议。',
    url: 'https://sf.134687.xyz/',
    image: '/images/shots/sentence-flow.jpeg',
    tags: ['React 19', 'TypeScript'],
    featured: true,
  },
  {
    name: 'RetroChat',
    description:
      '能在 iPhone 5s 等老设备流畅运行的 AI 聊天客户端。ES5 + jQuery、CRT 主题、PWA 离线可用。',
    url: 'https://retro.134687.xyz',
    repo: 'https://github.com/anyuxurl/retro-chat',
    image: '/images/shots/retro-chat.jpeg',
    imageFit: 'contain',
    tags: ['ES5', 'PWA'],
    featured: true,
  },
  {
    name: '好分数 NEXT',
    description:
      '基于开源项目改进成绩查询体验，优化加载与异常状态，并补充排名数据的兼容处理。',
    url: 'https://hfs.134687.xyz',
    repo: 'https://github.com/anyuxurl/HFS-NEXT',
    image: '/images/shots/haofenshu-next.jpeg',
    tags: ['Next.js', 'React'],
    featured: true,
  },
  {
    name: '锤子便签导出助手',
    description:
      '锤子便签云端批量导出油猴脚本，直读 IndexedDB，一键导出 ZIP / Markdown，零依赖不上传。',
    url: 'https://github.com/anyuxurl/smartisan-notes-export',
    repo: 'https://github.com/anyuxurl/smartisan-notes-export',
    image: '/images/shots/smartisan-notes.png',
    imageFit: 'contain',
    tags: ['Userscript', 'IndexedDB'],
    featured: true,
  },
  {
    name: 'MP Cover Forge',
    description:
      '公众号封面生成器，把 2.35:1 主图与 1:1 方图拼到同一高清画布，支持裁剪与模板。',
    url: 'https://cover.134687.xyz',
    repo: 'https://github.com/anyuxurl/mp-cover-forge',
    image: '/images/shots/mp-cover-forge.jpeg',
    tags: ['Next.js 16', 'React 19'],
  },
];

export const selfHostedSites: SelfHostedSite[] = [
  {
    name: 'Calcium',
    description: '功能丰富的在线计算器，支持函数绘图、进制与单位换算。',
    url: 'https://calc.qeeryyu.eu.org/',
    repo: 'https://github.com/nocpiun/calcium',
  },
  {
    name: '海棠诗社',
    description: '古诗词数字平台，支持多维度检索和赏析。',
    url: 'https://poem.qeeryyu.eu.org/',
    repo: 'https://github.com/javayhu/haitang',
  },
  {
    name: 'NextChat',
    description: '轻量级 AI 助手，支持多种大模型与多平台部署。',
    url: 'https://gpt.qeeryyu.eu.org/',
    repo: 'https://github.com/ChatGPTNextWeb/NextChat',
  },
  {
    name: 'IP 检测',
    description: '网络诊断工具箱，集成 IP 检测、连接测试与隐私检查。',
    url: 'https://ip.qeeryyu.eu.org/',
    repo: 'https://github.com/jason5ng32/MyIP',
  },
  {
    name: 'SPlayer',
    description: '跨平台在线音乐播放器，支持多源流媒体与歌词。',
    url: 'https://music.qeeryyu.eu.org/',
    repo: 'https://github.com/imsyy/SPlayer',
  },
  {
    name: 'Qwerty Learner',
    description: '英文打字学习工具，兼顾词汇记忆与键盘肌肉记忆。',
    url: 'https://qwerty.qeeryyu.eu.org/',
    repo: 'https://github.com/Kaiyiwing/qwerty-learner',
  },
  {
    name: 'LobeChat',
    note: '暂停维护',
    description: '开源 AI 智能体平台，支持创建与协作多个助手。',
    url: 'https://chat.qeeryyu.eu.org/',
    repo: 'https://github.com/lobehub/lobe-chat',
  },
];
