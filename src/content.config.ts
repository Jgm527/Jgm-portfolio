import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      groups: z.array(z.enum(['projects', 'talks'])),
      types: z.array(z.enum(['Project', 'Competition', 'Talk', 'Workshop'])),
      year: z.number(),
      oneLiner: z.string(),
      hook: z.string(),
      role: z.string(),
      team: z.string().optional(),
      timeline: z.string(),
      stack: z.array(z.string()).default([]),
      status: z.string(),
      recognition: z.string().optional(),
      facts: z
        .array(z.object({ label: z.string(), value: z.string() }))
        .default([]),
      links: z
        .array(z.object({ label: z.string(), url: z.url() }))
        .default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      video: z.string().optional(),
      draft: z.boolean().default(false),
      editorNote: z.string().optional(),
    }),
});

export const collections = { work };
