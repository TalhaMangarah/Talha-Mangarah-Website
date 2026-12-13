import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Frontmatter dates like "Jul 08 2023" are calendar dates: pin them to UTC midnight so the
// displayed day never shifts with the build machine's timezone.
const date = z.preprocess((v) => {
  if (typeof v !== "string" || /^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const d = new Date(v);
  return Number.isNaN(d.valueOf()) ? v : new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}, z.coerce.date());

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: date,
    updatedDate: date.optional(),
    // Public path, e.g. /assets/posts/... (kept in /public so old image URLs keep working)
    heroImage: z.string().optional(),
    // Comma separated in frontmatter ("self-hosted, docker") -> ["self-hosted", "docker"]
    categories: z
      .string()
      .optional()
      .transform((s) =>
        (s ?? "")
          .split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean),
      ),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
