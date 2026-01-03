import { getBlogPost, getPostMetadata } from "@/lib/source";
import { NextResponse } from "next/server";

export const revalidate = false;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return new NextResponse("Not found", { status: 404 });
  }

  const { title, description } = post;
  const meta = getPostMetadata(post);

  // Get the processed text content for LLMs
  let content = "";
  try {
    if (post.getText) {
      // Use 'processed' to get the processed markdown content
      const textResult = post.getText("processed");
      // Handle both sync and async getText
      content = textResult instanceof Promise ? await textResult : textResult;
    }
  } catch {
    // If getText fails, use description as fallback
    content = description || "";
  }

  // Build the frontmatter string
  const frontmatterStr = [
    "---",
    `title: "${title}"`,
    description ? `description: "${description}"` : null,
    meta.date ? `date: "${meta.date}"` : null,
    meta.tags?.length ? `tags: [${meta.tags.map((t: string) => `"${t}"`).join(", ")}]` : null,
    meta.author ? `author: "${meta.author}"` : null,
    "---",
  ]
    .filter(Boolean)
    .join("\n");

  const mdxContent = `${frontmatterStr}\n\n${content}`;

  return new NextResponse(mdxContent, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
