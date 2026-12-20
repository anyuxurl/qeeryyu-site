import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import * as runtime from 'react/jsx-runtime';

import type { EvaluateOptions } from '@mdx-js/mdx';

import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import rehypeKatex from 'rehype-katex';
import rehypeShiki from '@shikijs/rehype';
import rehypeUnwrapImages from 'rehype-unwrap-images';

import { visit } from 'unist-util-visit';
import type { Element, ElementContent, Root } from 'hast';
import type { VFile } from 'vfile';

import { imageSize } from 'image-size';

import { remarkTransformDirectives } from '@/lib/directives';
import { createHeadingIdGenerator } from '@/lib/headings';

const extractHastText = (nodes: ElementContent[]): string =>
  nodes
    .map((child) => {
      if (child.type === 'text') return child.value;
      if (child.type === 'element') return extractHastText(child.children);
      return '';
    })
    .join('');

const rehypeHeadingIds = () => (tree: Root) => {
  const nextId = createHeadingIdGenerator();
  visit(tree, 'element', (node: Element) => {
    if (node.tagName !== 'h2' && node.tagName !== 'h3') return;
    const text = extractHastText(node.children).trim();
    if (!text) return;

    const id = nextId(text);
    node.properties = { ...node.properties, id };
    node.children.push({
      type: 'element',
      tagName: 'a',
      properties: {
        href: `#${id}`,
        className: ['heading-anchor'],
        ariaLabel: `链接到「${text}」`,
      },
      children: [{ type: 'text', value: '#' }],
    });
  });
};

const injectImageSizeAttributes = (node: Element, file: VFile) => {
  if (!node.properties || !node.properties.src) {
    console.warn(`img node without src in ${file.path ?? '<unknown>'}`, node);
    return;
  }
  const src = String(node.properties.src);
  if (src.startsWith('/')) {
    const absPath = path.join(process.cwd(), 'public', src);
    if (!existsSync(absPath)) {
      console.warn(`Image ${src} not found on disk.`);
      return;
    }
    const buffer = readFileSync(absPath);
    const { width, height } = imageSize(buffer);
    if (width && height) {
      node.properties.width = width;
      node.properties.height = height;
    }
  }
};

const rehypeImageSize = () => (tree: Root, file: VFile) => {
  visit(tree, 'element', (node) => {
    if (node.tagName === 'img') {
      injectImageSizeAttributes(node, file);
    }
  });
};

export const mdxOptions = {
  ...runtime,
  remarkPlugins: [
    remarkGfm,
    remarkDirective,
    remarkTransformDirectives,
    remarkMath,
  ],
  rehypePlugins: [
    rehypeHeadingIds,
    rehypeUnwrapImages,
    rehypeImageSize,
    rehypeKatex,
    [
      rehypeShiki,
      {
        themes: {
          dark: 'aurora-x',
          light: 'one-light',
        },
        defaultColor: false,
      },
    ],
  ],
} satisfies EvaluateOptions;
