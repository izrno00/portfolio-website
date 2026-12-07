import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        category: z.enum(['Website', 'Custom software', 'SaaS']),
        eyebrow: z.string(), // card eyebrow, typed as shown, e.g. 'SAAS · PAYABLE'
        headline: z.string(), // outcome-focused title, on the card and the case study
        summary: z.string(), // card subtitle and meta description
        // The words the subtitle's first line ends with on wide cards, e.g. 'respond faster,'
        summaryBreakAfter: z.string().optional(),
        cover: image(), // full-length landing page screenshot, 1280px wide
        order: z.number(),
        // The case study page. Without it, the project has no page yet.
        caseStudy: z
          .object({
            url: z.url().optional(), // live website
            services: z.array(z.string()),
            hero: image(), // the large image at the top, at least 1500px wide
            heroAlt: z.string(),
            sections: z.array(
              z.object({ title: z.string(), text: z.string(), image: image(), alt: z.string() }),
            ),
          })
          .optional(),
      })
      .refine((d) => !d.summaryBreakAfter || d.summary.includes(d.summaryBreakAfter), {
        message: 'summaryBreakAfter must be text from summary',
        path: ['summaryBreakAfter'],
      }),
});

export const collections = { work };
