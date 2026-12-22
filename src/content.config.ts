import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    category: z.string().default('Essay'),
    readingTime: z.string().default('4 min'),
    draft: z.boolean().default(false),
    bookTitle: z.string().optional(),
    bookAuthor: z.string().optional(),
    doubanBookUrl: z.string().optional(),
    goodreadsUrl: z.string().optional(),
    doubanSourceUrl: z.string().optional(),
  }),
});

export const collections = { writing };
