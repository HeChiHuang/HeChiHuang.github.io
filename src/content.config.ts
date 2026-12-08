import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 文章：src/content/posts 下的所有 .md 文件，文件名即网址（hello-world.md -> /hello-world/）
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // 首页列表里的一句话摘要，不写也行（会没有摘要那一段）
    summary: z.string().default(''),
    // 草稿：为 true 的文章不参与构建，线上不会出现
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
