import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Le gabarit d'une critique : si un champ est mal rempli, le site refuse de se fabriquer.
// « nullish » = le champ peut rester vide.
const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    original_title: z.string().nullish(),
    french_title: z.string().nullish(),
    type: z.enum(['film', 'stage', 'live', 'exhibition', 'read-listen']),
    creator: z.string(),
    year: z.number(),
    cast: z.array(z.string()).nullish(),
    seen_on: z.coerce.date(),
    venue: z.string().nullish(),
    city: z.string().nullish(),
    price: z.union([z.string(), z.number()]).nullish(),
    attraction_before: z.number().min(1).max(5).nullish(),
    rating: z.number().min(0).max(5).nullish(),
    headline: z.string(),
    synopsis: z.string().nullish(),
    image: z.string().nullish(),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    public: z.boolean().default(false),
  }),
});

export const collections = { reviews };
