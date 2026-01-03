import { blog, getSlugFromPath, getPostMetadata } from "@/lib/source";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase() || "";

  if (!query || !blog || !Array.isArray(blog)) {
    return NextResponse.json({ results: [] });
  }

  const results = (blog as any[])
    .filter((post) => {
      const meta = getPostMetadata(post);
      const titleMatch = post.title?.toLowerCase().includes(query);
      const descMatch = post.description?.toLowerCase().includes(query);
      const tagMatch = meta.tags?.some((tag: string) =>
        tag.toLowerCase().includes(query)
      );
      return titleMatch || descMatch || tagMatch;
    })
    .map((post) => {
      const meta = getPostMetadata(post);
      return {
        title: post.title,
        description: post.description,
        url: `/blog/${getSlugFromPath(post.info?.path || "")}`,
        tags: meta.tags,
      };
    });

  return NextResponse.json({ results });
}
