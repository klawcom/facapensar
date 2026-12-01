import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    generatedTitle: z.boolean().default(false),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    bloggerPath: z.string(),
    kind: z.enum(['ensaio', 'pensamento']).default('pensamento'),
    tags: z.array(z.string()).default([]),
    excerpt: z.string().default(''),
    readingTime: z.number().default(1),
    draft: z.boolean().default(false),
    isAuthor: z.boolean().default(false),
    comments: z
      .array(
        z.object({
          author: z.string(),
          date: z.string(),
          body: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { posts };

