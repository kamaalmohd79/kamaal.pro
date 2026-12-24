import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    company: z.string(),
    categories: z.array(z.enum(["user-guides", "developer-api-docs"])).min(1),
    role: z.string().nullable().optional(),
    toolsUsed: z.array(z.string()).default([]),
    summary: z.string(),
    image: z.string().nullable().optional(),
    liveLinks: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .default([]),
    featured: z.boolean().default(false),
    order: z.number().default(999),
  }),
});

export const collections = { projects };
