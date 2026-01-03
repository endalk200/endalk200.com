import { Suspense } from "react";
import { getBlogPosts, getAllTags, getSlugFromPath, getPostMetadata } from "@/lib/source";
import { BlogListClient } from "./blog-list-client";

export const metadata = {
  title: "Blog - Endalkachew Biruk",
  description: "Thoughts on software engineering, DevOps, and more.",
};

export default function BlogPage() {
  const posts = getBlogPosts();
  
  const allPosts = posts.map((post) => {
    const slug = getSlugFromPath(post.info?.path || "");
    const meta = getPostMetadata(post);
    
    return {
      slug,
      title: post.title || "Untitled",
      description: post.description || "",
      date: meta.date,
      tags: meta.tags,
      url: `/blog/${slug}`,
    };
  });
  
  const allTags = getAllTags();

  return (
    <Suspense fallback={<BlogListFallback />}>
      <BlogListClient posts={allPosts} tags={allTags} />
    </Suspense>
  );
}

function BlogListFallback() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Thoughts on software engineering, DevOps, and the occasional deep dive into
            history and geopolitics.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>
        <div className="animate-pulse space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card border border-border p-6">
              <div className="h-4 bg-muted rounded w-1/4 mb-3" />
              <div className="h-6 bg-muted rounded w-3/4 mb-3" />
              <div className="h-4 bg-muted rounded w-full" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
