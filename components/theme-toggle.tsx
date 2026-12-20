'use client';

import { useEffect } from 'react';
import { IconMoon, IconSun } from '@tabler/icons-react';

export const ThemeToggle = () => {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem('theme')) return;
      } catch {
        // ignore storage errors in private mode
      }
      document.documentElement.classList.toggle('dark', event.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains('dark');
    root.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors in private mode
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title="切换明暗主题"
      aria-label="切换明暗主题"
      className="inline-flex cursor-pointer items-center justify-center rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
    >
      <IconSun
        size={17}
        className="hidden stroke-[1.6px] dark:inline-block"
        aria-hidden="true"
      />
      <IconMoon
        size={17}
        className="inline-block stroke-[1.6px] dark:hidden"
        aria-hidden="true"
      />
    </button>
  );
};
