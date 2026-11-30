import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title_en: z.string(),
    title_zh: z.string(),
    description_en: z.string(),
    description_zh: z.string(),
    body_en: z.string(),
    body_zh: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    heroImageIllustration: z.boolean().optional(),
    availableLocales: z.array(z.enum(['en', 'zh', 'vi'])).optional(),
  }),
});

export const collections = { blog };
