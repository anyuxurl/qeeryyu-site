'use client';

import { useEffect, useState } from 'react';
import Giscus from '@giscus/react';

import siteConfig from '@/site.config';

export type CommentsProps = {
  term: string;
};

export const Comments = ({ term }: CommentsProps) => {
  const { enabled, ...giscusProps } = siteConfig.giscus;
  const [theme, setTheme] = useState<'light' | 'dark_dimmed'>('light');

  useEffect(() => {
    const sync = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark_dimmed' : 'light');
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  if (!enabled || !giscusProps.repoId || !giscusProps.categoryId) {
    return null;
  }

  return (
    <section
      aria-label="Comments"
      className="mx-auto mt-12 max-w-prose border-t border-zinc-200 pt-10 dark:border-zinc-800"
    >
      <Giscus
        {...giscusProps}
        theme={theme}
        mapping="specific"
        term={term}
      />
    </section>
  );
};
