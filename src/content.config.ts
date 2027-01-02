import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx,mdoc}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Legacy content uses 'date'
			date: z.coerce.date(),
			// Hand-picked homepage highlight. Missing means not featured.
			featured: z.boolean().default(false),
			// Unpublished. Hidden from pages, RSS, search, and raw Markdown.
			draft: z.boolean().optional().default(false),
			pubDate: z.coerce.date().optional(),
			updatedDate: z.coerce.date().optional(),
			featuredImage: z.union([image(), z.string()]).optional(),
			heroImage: z.union([image(), z.string()]).optional(),
			heroImageAlt: z.string().optional(),
			image: z.union([image(), z.string()]).optional(),
			tags: z.array(z.string()).optional(),
			slug: z.string().optional(),
			template: z.string().optional(),
		}),
});

const thoughts = defineCollection({
	loader: glob({ base: './src/content/thoughts', pattern: '**/*.{md,mdx,yaml}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			content: z.string().max(500),
			image: image().optional(),
			imageAlt: z.string().optional(),
			publishedAt: z.coerce.date(),
		}),
});

export const collections = { blog, thoughts };
