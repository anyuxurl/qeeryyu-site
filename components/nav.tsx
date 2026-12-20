'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/posts', label: '文章' },
  { href: '/projects', label: '作品' },
  { href: '/tags', label: '标签' },
  { href: '/about', label: '关于' },
] as const;

export const NavLinks = () => {
  const pathname = usePathname();

  return (
    <>
      {navItems.map(({ href, label }) => {
        const isActive =
          pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            prefetch={false}
            aria-current={isActive ? 'page' : undefined}
            className={
              isActive
                ? 'font-semibold text-zinc-900 underline decoration-franklin decoration-2 underline-offset-6 dark:text-zinc-100 dark:decoration-blurple'
                : 'transition-colors hover:text-zinc-900 dark:hover:text-zinc-100'
            }
          >
            {label}
          </Link>
        );
      })}
    </>
  );
};
