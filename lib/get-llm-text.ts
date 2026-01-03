import { getBlogPost, getPostMetadata } from "./source";

/**
 * Convert a blog post to LLM-friendly text format.
 * Following Fumadocs recommended pattern for AI/LLM optimization.
 */
export async function getLLMText(post: ReturnType<typeof getBlogPost>): Promise<string> {
  if (!post) return "";

  const { title, description } = post;
  const meta = getPostMetadata(post);

  // Try to get processed markdown content
  let content = "";
  try {
    if (post.getText) {
      const textResult = post.getText("processed");
      content = textResult instanceof Promise ? await textResult : textResult;
    }
  } catch {
    content = description || "";
  }

  // Build frontmatter
  const frontmatter = [
    "---",
    `title: "${title}"`,
    description ? `description: "${description}"` : null,
    meta.date ? `date: "${meta.date}"` : null,
    meta.tags?.length
      ? `tags: [${meta.tags.map((t: string) => `"${t}"`).join(", ")}]`
      : null,
    meta.author ? `author: "${meta.author}"` : null,
    "---",
  ]
    .filter(Boolean)
    .join("\n");

  return `${frontmatter}\n\n${content}`;
}

/**
 * Get a simple text representation of a blog post for llms.txt
 */
export function getSimpleLLMEntry(
  slug: string,
  title: string,
  description?: string
): string {
  return `- [${title}](/blog/${slug}): ${description || "No description"}`;
}
