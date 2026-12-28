import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        edition: z.string().optional(),
        topics: z.array(z.string()).default([]),
        summary: z.array(z.string()).default([]),
        radar: z.string().optional(),
      }),
    }),
  }),
};
