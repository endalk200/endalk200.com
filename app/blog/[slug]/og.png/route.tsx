import { ImageResponse } from "next/og";
import { generate as generateOGImage } from "fumadocs-ui/og";
import { getBlogPost, getPostMetadata, blog, getSlugFromPath } from "@/lib/source";

// Use edge runtime for optimal OG image generation
export const runtime = "edge";

// Cache forever for static generation
export const revalidate = false;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  const { title, description } = post;
  const meta = getPostMetadata(post);

  // Use Fumadocs UI's built-in OG image generator for consistent styling
  return new ImageResponse(
    generateOGImage({
      title,
      description,
      site: "Endalkachew Biruk",
      // Optional: Add primary color to match your theme
      primaryColor: "#5eead4",
      primaryTextColor: "#0a0a0a",
    }),
    {
      width: 1200,
      height: 630,
    }
  );
}

// Generate static params for all blog posts at build time
export function generateStaticParams() {
  if (!blog || !Array.isArray(blog)) {
    return [];
  }

  return (blog as any[])
    .filter((post) => post?.info?.path)
    .map((post) => ({
      slug: getSlugFromPath(post.info.path),
    }));
}
