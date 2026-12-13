# qeeryyu-site

个人主页与博客一体化站点，基于 Next.js + Tailwind CSS v4 + MDX 构建，视觉与排版灵感参考 [imtsuki/tsuki-blog](https://github.com/imtsuki/tsuki-blog)。

## 本地开发

```bash
pnpm install
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可预览。

## 写作指南

在 `posts/` 目录下新建 `.md` 或 `.mdx` 文件，顶部 frontmatter 格式如下：

```yaml
---
title: 文章标题
date: '2026-12-13'
description: 可选简介（用于 SEO 与 RSS）
featured: true       # 可选：设为 true 才会展示在首页「精选文章」
featuredOrder: 1     # 可选：首页精选排序（数字越小越靠前，未填按日期倒序）
tags:
  - 标签一
  - 标签二
---
```

支持以下增强语法：

- **手绘标注（rough-notation）**：`:highlight[高亮文字]`、`:underline[下划线]`、`:box[方框]`、`:circle[圆圈]`
- **提示块（Callout）**：`:::note` / `:::info` / `:::tip` / `:::warning` / `:::danger` ... `:::`
- **代码高亮**：Shiki 双主题（亮色 `one-light` / 暗色 `aurora-x`）
- **数学公式**：KaTeX 行内 `$...$` 与块级 `$$...$$`

## 启用 Giscus 评论

1. 将本仓库推送到 GitHub，并在仓库 Settings 中开启 **Discussions**。
2. 前往 [giscus.app/zh-CN](https://giscus.app/zh-CN) 获取 `repoId` 和 `categoryId`。
3. 填入 `site.config.ts` 的 `giscus` 字段并将 `enabled` 设为 `true`。
