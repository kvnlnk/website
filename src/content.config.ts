import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects shown in the carousel. One markdown file per project in
 * src/content/projects/; the file name becomes the entry id.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			/** Path relative to the markdown file, e.g. ../../assets/projects/foo.svg */
			image: image(),
			link: z.url(),
			tags: z.array(z.string()).default([]),
			/** Position in the carousel, ascending; entries without one go last */
			order: z.number().optional(),
			/** Hide a project without deleting its file */
			draft: z.boolean().default(false)
		})
});

export const collections = { projects };
