import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
  }),
});



const gallery = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/gallery' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    cover: z.string(),
    date: z.coerce.date(),
    photos: z.array(z.object({
      url: z.string(),
      alt: z.string(),
    })).optional(),
  }),
});

export const collections = { blog, gallery };