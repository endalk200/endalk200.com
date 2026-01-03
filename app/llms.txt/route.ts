import { getBlogPosts, getSlugFromPath, getPostMetadata } from "@/lib/source";
import { getSimpleLLMEntry } from "@/lib/get-llm-text";

// Cache forever for static generation
export const revalidate = false;

/**
 * Returns a simplified list of all blog posts for LLMs.
 * Format: llms.txt - a machine-readable index of content.
 * 
 * Following the llms.txt specification for AI-friendly content discovery.
 */
export async function GET() {
  const posts = getBlogPosts();

  const header = `# Endalkachew Biruk's Blog
URL: https://endalk200.com/blog

A collection of articles on software engineering, DevOps, Go, Kubernetes, and more.

## Blog Posts
`;

  const entries = posts.map((post) => {
    const slug = getSlugFromPath(post.info?.path || "");
    const meta = getPostMetadata(post);
    return getSimpleLLMEntry(slug, post.title || "Untitled", post.description);
  });

  const content = `${header}\n${entries.join("\n")}`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
