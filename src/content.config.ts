import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().default(''),
      period: z.string().default(''),
      role: z.string().default(''),
      company: z.string().optional(),
      // Cover image, shown at the top of the home card and on the case study page.
      cover: image().optional(),
      coverAlt: z.string().default(''),
      compactCover: z.boolean().default(false),
      // Project area badges shown above the title, e.g. 백엔드, 프론트엔드.
      areas: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      order: z.number(),
      // Screens for the "제품 화면 보기" button on the home card (opens a modal).
      gallery: z.array(z.object({ src: image(), caption: z.string() })).default([]),
      live: z.url().optional(),
      repo: z.url().optional(),
      // Company project: screenshots are masked/abridged.
      confidential: z.boolean().default(false),
    }),
});

export const collections = { work };
