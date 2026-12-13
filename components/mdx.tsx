import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';
import { evaluate } from '@mdx-js/mdx';
import type { JSX } from 'react';
import type { Compatible } from 'vfile';

import { mdxOptions } from '@/lib/compile';
import { Callout } from '@/components/callout';
import { Annotation } from '@/components/annotation';

export const mdxComponents = {
  a: ({ href, children, ...props }: JSX.IntrinsicElements['a']) => {
    if (href && href.startsWith('/')) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    if (href && !href.startsWith('#')) {
      return (
        <a href={href} target="_blank" rel="noreferrer" {...props}>
          {children}
        </a>
      );
    }
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },
  img: ({
    title,
    src,
    alt,
    width,
    height,
    ...props
  }: Omit<
    JSX.IntrinsicElements['img'],
    'srcSet' | 'ref' | 'placeholder'
  >) => {
    const hasDimensions = Boolean(width && height);
    return (
      <figure>
        {hasDimensions && typeof src === 'string' && src.startsWith('/') ? (
          <Image
            title={title}
            src={src as ImageProps['src']}
            alt={alt ?? ''}
            width={Number(width)}
            height={Number(height)}
            loading="lazy"
            className="mx-auto rounded-md"
            {...props}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            title={title}
            src={src}
            alt={alt ?? ''}
            loading="lazy"
            className="mx-auto rounded-md"
            {...props}
          />
        )}
        {title && (
          <figcaption className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            {title}
          </figcaption>
        )}
      </figure>
    );
  },
  Annotation,
  Callout,
};

export const MDXContent = async ({ file }: { file: Compatible }) => {
  const { default: Content } = await evaluate(file, mdxOptions);
  return <Content components={mdxComponents} />;
};
