import {
  IconBrandBilibili,
  IconBrandGithub,
  IconBrandTelegram,
  IconBrandX,
  IconMail,
  IconRss,
  type Icon as TablerIcon,
} from '@tabler/icons-react';

import siteConfig from '@/site.config';
import { WechatCopy } from '@/components/wechat-copy';

export type SocialProps = {
  href: string;
  title: string;
  Icon: TablerIcon;
};

export const Social = ({ href, title, Icon }: SocialProps) => {
  const isMail = href.startsWith('mailto:');
  return (
    <a
      href={href}
      title={title}
      aria-label={title}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noreferrer me'}
      className="inline-flex items-center justify-center rounded p-1 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
    >
      <Icon className="inline-block stroke-[1.6px]" size={17} />
    </a>
  );
};

export const SocialLinks = () => (
  <div className="flex items-center gap-x-1">
    <Social
      href={siteConfig.links.github}
      title="GitHub"
      Icon={IconBrandGithub}
    />
    <Social
      href={siteConfig.links.twitter}
      title="X (Twitter)"
      Icon={IconBrandX}
    />
    <Social
      href={siteConfig.links.telegram}
      title="Telegram"
      Icon={IconBrandTelegram}
    />
    <Social
      href={siteConfig.links.bilibili}
      title="Bilibili"
      Icon={IconBrandBilibili}
    />
    <Social
      href={`mailto:${siteConfig.author.email}`}
      title="Email"
      Icon={IconMail}
    />
    <WechatCopy variant="icon" />
    <Social href="/rss.xml" title="RSS 订阅" Icon={IconRss} />
  </div>
);
