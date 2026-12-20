import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';

import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

import { extractHeadings, type HeadingItem } from '@/lib/headings';

declare module 'vfile' {
  interface DataMap {
    matter?: Record<string, unknown>;
  }
}

const POSTS_ROOT = path.join(process.cwd(), 'posts');

export type Frontmatter = {
  title: string;
  date: string;
  description?: string;
  tags: string[];
  featured?: boolean;
  featuredOrder?: number;
};

export type PostMetadata = {
  slug: string;
  frontmatter: Frontmatter;
};

export type Post = PostMetadata & {
  file: VFile;
  wordCount: number;
  readingMinutes: number;
  headings: HeadingItem[];
  firstImage?: string;
};

const extractFirstImage = (raw: string): string | undefined => {
  const match = raw.match(/!\[[^\]]*\]\((\/[^)\s"]+)/);
  return match?.[1];
};

const computeReadingStats = (raw: string) => {
  const plain = raw
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?/g, ''))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[#>*_`~-]/g, ' ');

  const cjkCount = (plain.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) ?? []).length;
  const latinWordCount = (
    plain.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []
  ).length;
  const wordCount = cjkCount + latinWordCount;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 350));

  return { wordCount, readingMinutes };
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const normalizeDate = (raw: unknown, name: string): string => {
  if (raw instanceof Date) {
    return raw.toISOString().slice(0, 10);
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim().slice(0, 10);
    if (DATE_RE.test(trimmed)) {
      return trimmed;
    }
  }
  throw new Error(`Invalid frontmatter date for post "${name}"`);
};

const normalizeTags = (raw: unknown): string[] => {
  if (Array.isArray(raw)) {
    return raw.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof raw === 'string' && raw.trim()) {
    return [raw.trim()];
  }
  return [];
};

const readPostFile = async (filePath: string, strip = false) => {
  const value = await fs.promises.readFile(filePath, 'utf8');
  const file = new VFile({ path: filePath, value });
  matter(file, { strip });

  const data = file.data.matter ?? {};
  const label = file.stem ?? file.path;

  if (typeof data.title !== 'string' || !data.title.trim()) {
    throw new Error(`Missing frontmatter title for post "${label}"`);
  }

  const frontmatter: Frontmatter = {
    title: data.title.trim(),
    date: normalizeDate(data.date, label),
    description:
      typeof data.description === 'string' ? data.description.trim() : undefined,
    tags: normalizeTags(data.tags),
    featured: data.featured === true,
    featuredOrder:
      typeof data.featuredOrder === 'number' ? data.featuredOrder : undefined,
  };

  return { frontmatter, file };
};

const getPostFilePaths = cache(async () => {
  const entries = await fs.promises.readdir(POSTS_ROOT);
  return new Map(
    entries
      .filter((entry) => /\.mdx?$/.test(entry))
      .sort((a, b) => Number(a.endsWith('.mdx')) - Number(b.endsWith('.mdx')))
      .flatMap((entry) => {
        const file = new VFile({ path: path.join(POSTS_ROOT, entry) });
        return file.stem ? [[file.stem, file.path] as const] : [];
      }),
  );
});

export const getPostsMetadata = cache(async (): Promise<PostMetadata[]> => {
  const filePaths = await getPostFilePaths();
  const posts = await Promise.all(
    [...filePaths.entries()].map(async ([slug, filePath]) => {
      const { frontmatter } = await readPostFile(filePath);
      return { slug, frontmatter };
    }),
  );
  return posts.sort((a, b) =>
    b.frontmatter.date.localeCompare(a.frontmatter.date),
  );
});

export const getFeaturedPostsMetadata = cache(
  async (): Promise<PostMetadata[]> => {
    const posts = await getPostsMetadata();
    return posts
      .filter((post) => post.frontmatter.featured)
      .sort((a, b) => {
        const orderA = a.frontmatter.featuredOrder ?? Number.POSITIVE_INFINITY;
        const orderB = b.frontmatter.featuredOrder ?? Number.POSITIVE_INFINITY;
        if (orderA !== orderB) return orderA - orderB;
        return b.frontmatter.date.localeCompare(a.frontmatter.date);
      });
  },
);

export const getPost = cache(async (slug: string): Promise<Post> => {
  const filePaths = await getPostFilePaths();
  const filePath = filePaths.get(slug);
  if (!filePath) {
    throw new Error(`Post not found for slug "${slug}"`);
  }
  const { frontmatter, file } = await readPostFile(filePath, true);
  const rawContent = String(file.value);
  const { wordCount, readingMinutes } = computeReadingStats(rawContent);
  const headings = extractHeadings(rawContent);
  const firstImage = extractFirstImage(rawContent);
  return {
    slug,
    frontmatter,
    file,
    wordCount,
    readingMinutes,
    headings,
    firstImage,
  };
});

export const getAdjacentPosts = cache(async (slug: string) => {
  const posts = await getPostsMetadata();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { newer: null, older: null };
  }
  return {
    newer: index > 0 ? posts[index - 1] : null,
    older: index < posts.length - 1 ? posts[index + 1] : null,
  };
});
