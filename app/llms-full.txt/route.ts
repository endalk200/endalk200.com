import { getBlogPosts, getSlugFromPath } from "@/lib/source";
import { getLLMText } from "@/lib/get-llm-text";

// Cache forever for static generation
export const revalidate = false;

/**
 * Returns the full content of all blog posts for LLMs.
 * This is the complete version with all content for AI consumption.
 * 
 * Following Fumadocs recommended pattern for AI/LLM optimization.
 */
export async function GET() {
  const posts = getBlogPosts();

  const header = `# Endalkachew Biruk's Blog - Full Content
URL: https://endalk200.com/blog

This document contains the complete content of all blog posts for AI/LLM consumption.

---

`;

  const contentPromises = posts.map(async (post) => {
    const slug = getSlugFromPath(post.info?.path || "");
    const llmText = await getLLMText(post);
    return `## ${post.title || "Untitled"} (/blog/${slug})\n\n${llmText}`;
  });

  const contents = await Promise.all(contentPromises);
  const fullContent = `${header}${contents.join("\n\n---\n\n")}`;

  return new Response(fullContent, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
