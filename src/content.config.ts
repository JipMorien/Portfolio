import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
        title: z.string(),
        summary: z.string(),
        tags: z.array(z.string()),
        year: z.number(),
        repos: z
            .array(z.object({ label: z.string(), url: z.string().url() }))
            .default([]),
        link: z.string().url().optional(),
        featured: z.boolean().default(false),
        order: z.number().default(99),
    }),
});

export const collections = { projects };