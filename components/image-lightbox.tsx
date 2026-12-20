'use client';

import { useEffect, useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { IconX } from '@tabler/icons-react';

export type ImageLightboxProps = {
  src?: string;
  alt?: string;
  title?: string;
  width?: number;
  height?: number;
};

const imgClassName =
  'mx-auto h-auto max-h-[75vh] w-auto max-w-full cursor-zoom-in rounded-md border border-zinc-200/80 object-contain transition-opacity hover:opacity-95 dark:border-zinc-800';

export const ImageLightbox = ({
  src,
  alt = '',
  title,
  width,
  height,
}: ImageLightboxProps) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!src) return null;

  const hasDimensions = Boolean(width && height);
  const isLocal = src.startsWith('/');

  return (
    <>
      <figure>
        {hasDimensions && isLocal ? (
          <Image
            title={title}
            src={src as ImageProps['src']}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className={imgClassName}
            onClick={() => setOpen(true)}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            title={title}
            src={src}
            alt={alt}
            loading="lazy"
            className={imgClassName}
            onClick={() => setOpen(true)}
          />
        )}
        {title && (
          <figcaption className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            {title}
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title || alt || '图片预览'}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-zinc-950/85 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            aria-label="关闭预览"
            className="fixed top-4 right-4 inline-flex cursor-pointer items-center justify-center rounded-full bg-zinc-900/80 p-2 text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white"
          >
            <IconX size={18} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] cursor-default rounded-md bg-white object-contain shadow-2xl dark:bg-zinc-900"
          />
          {title && (
            <p className="max-w-prose text-center text-xs text-zinc-300">
              {title}
            </p>
          )}
        </div>
      )}
    </>
  );
};
