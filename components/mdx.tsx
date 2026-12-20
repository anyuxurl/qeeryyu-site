import Link from 'next/link';
import { evaluate } from '@mdx-js/mdx';
import type { JSX } from 'react';
import type { Compatible } from 'vfile';

import { mdxOptions } from '@/lib/compile';
import { Callout } from '@/components/callout';
import { Annotation } from '@/components/annotation';
import { ImageLightbox } from '@/components/image-lightbox';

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
  }: Omit<
    JSX.IntrinsicElements['img'],
    'srcSet' | 'ref' | 'placeholder'
  >) => (
    <ImageLightbox
      src={typeof src === 'string' ? src : undefined}
      alt={alt}
      title={title}
      width={width ? Number(width) : undefined}
      height={height ? Number(height) : undefined}
    />
  ),
  Annotation,
  Callout,
};

export const MDXContent = async ({ file }: { file: Compatible }) => {
  const { default: Content } = await evaluate(file, mdxOptions);
  return <Content components={mdxComponents} />;
};
