import {
  defineCollections,
  frontmatterSchema,
  defineConfig,
} from "fumadocs-mdx/config";
import { z } from "zod";

// Extended schema for blog posts - using simple string for date to avoid Zod version issues
const blogSchema = frontmatterSchema.extend({
  date: z.string().optional(),
  tags: z.array(z.string()).optional(),
  author: z.string().optional(),
  image: z.string().optional(),
});

// Define the blog collection with extended frontmatter schema
export const blog = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: blogSchema,
  // Enable processed markdown for LLM support (.mdx routes)
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

export default defineConfig({
  mdxOptions: {
    // Disable remark-image so markdown images stay as plain URLs (Fumadocs ImageZoom expects <img src="..."> props)
    remarkImageOptions: false,
  },
});
