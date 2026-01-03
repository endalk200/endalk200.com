// source.config.ts
import {
  defineCollections,
  frontmatterSchema,
  defineConfig
} from "fumadocs-mdx/config";
import { z } from "zod";
var blogSchema = frontmatterSchema.extend({
  date: z.string().optional(),
  tags: z.array(z.string()).optional(),
  author: z.string().optional(),
  image: z.string().optional()
});
var blog = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: blogSchema,
  // Enable processed markdown for LLM support (.mdx routes)
  postprocess: {
    includeProcessedMarkdown: true
  }
});
var source_config_default = defineConfig({
  mdxOptions: {
    // Disable remark-image so markdown images stay as plain URLs (Fumadocs ImageZoom expects <img src="..."> props)
    remarkImageOptions: false
  }
});
export {
  blog,
  source_config_default as default
};
