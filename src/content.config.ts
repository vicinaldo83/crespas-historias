import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const galeria = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/galeria" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      period: z.string(),
      category: z.string(),
      summary: z.string(),
      source: z.string().optional(),
      sourceUrl: z.string().url().optional(),
      image: image(),
      imageAlt: z.string(),
      order: z.number().default(0),
    }),
});

const planosDeAulas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/planos-de-aulas" }),
  schema: z.object({
    title: z.string(),
    targetAudience: z.string(),
    duration: z.string(),
    summary: z.string(),
    objectives: z.array(z.string()),
    materialUrl: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = {
  galeria,
  "planos-de-aulas": planosDeAulas,
};

