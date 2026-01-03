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

  return <BlogListClient posts={allPosts} tags={allTags} />;
}
