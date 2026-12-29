import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { areas } from "./lib/areas";

const projects = defineCollection({
  loader: file("src/content/projects.yaml"),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    area: z.enum(areas).optional(),
    stack: z.array(z.string()).min(1).optional(),
    /** Position on the home page. Leave out to list it on /projects/ only. */
    featured: z.number().int().optional(),
    hidden: z.boolean().optional(),
  }),
});

const publications = defineCollection({
  loader: file("src/content/publications.yaml"),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    year: z.number().int(),
    pdf: z.url().optional(),
    doi: z.url().optional(),
    code: z.url().optional(),
  }),
});

export const collections = { projects, publications };
