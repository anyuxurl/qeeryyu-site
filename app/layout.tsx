import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Fira_Code, Noto_Serif_SC } from 'next/font/google';

import { Logo } from '@/components/logo';
import { SocialLinks } from '@/components/social';
import { ThemeToggle } from '@/components/theme-toggle';

import { globalMetadata, globalViewport } from './metadata';
import siteConfig from '@/site.config';

import './globals.css';

export const viewport: Viewport = globalViewport;
export const metadata: Metadata = globalMetadata;

const notoSerif = Noto_Serif_SC({
  display: 'swap',
  variable: '--google-font-noto-serif-sc',
  adjustFontFallback: false,
  preload: false,
  subsets: ['latin'],
});

const firaCode = Fira_Code({
  display: 'swap',
  variable: '--google-font-fira-code',
  adjustFontFallback: false,
  subsets: ['latin'],
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored === 'dark' || (stored !== 'light' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

const currentYear = new Date().getFullYear();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className="bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-900 dark:text-zinc-100"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <div
          className={`mx-auto flex min-h-screen max-w-[700px] min-w-[320px] flex-col px-5 ${notoSerif.variable} ${firaCode.variable} font-noto-serif`}
        >
          <header className="mx-auto mt-8 mb-12 flex w-full max-w-prose items-center justify-between gap-4">
            <Link href="/" prefetch={false} aria-label={`首页 | ${siteConfig.title}`}>
              <Logo />
            </Link>
            <nav
              aria-label="主导航"
              className="flex items-center gap-x-4 text-sm text-zinc-600 dark:text-zinc-400"
            >
              <Link
                href="/posts"
                prefetch={false}
                className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                文章
              </Link>
              <Link
                href="/projects"
                prefetch={false}
                className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                作品
              </Link>
              <Link
                href="/tags"
                prefetch={false}
                className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                标签
              </Link>
              <Link
                href="/about"
                prefetch={false}
                className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                关于
              </Link>
              <a
                href="/rss.xml"
                target="_blank"
                rel="noreferrer"
                className="hidden transition-colors hover:text-zinc-900 min-[420px]:inline dark:hover:text-zinc-100"
              >
                RSS
              </a>
              <ThemeToggle />
            </nav>
          </header>

          <main className="mx-auto w-full flex-1">{children}</main>

          <footer className="mx-auto mt-20 mb-12 flex w-full max-w-prose items-center justify-between border-t border-zinc-200/70 pt-6 text-zinc-500 max-[480px]:flex-col max-[480px]:gap-y-3 dark:border-zinc-800 dark:text-zinc-400">
            <small className="text-xs">
              © {currentYear} {siteConfig.author.name}.
            </small>
            <SocialLinks />
          </footer>
        </div>
      </body>
    </html>
  );
}
