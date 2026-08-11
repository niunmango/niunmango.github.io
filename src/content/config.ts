import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'IA Edge & Open Source',
      'Energías Renovables',
      'Educación & EduTech',
      'Software Libre & Comunidad',
      'Infraestructura'
    ]),
    tags: z.array(z.string()),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    githubUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
};
