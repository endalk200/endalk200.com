import { blog } from "@/.source/server";

// Type for blog post based on actual structure
interface BlogPost {
  body: any;
  toc: any[];
  structuredData: any;
  title: string;
  description?: string;
  // Frontmatter data
  date?: string;
  tags?: string[];
  author?: string;
  image?: string;
  info: {
    path: string;
  };
  getText?: (mode?: "processed" | "raw") => string | Promise<string>;
}

// Helper to get slug from path
function getSlugFromPath(path: string): string {
  return path.replace(/^content\/blog\//, "").replace(/\.mdx?$/, "");
}

// Helper to get metadata from post
function getPostMetadata(post: any) {
  return {
    date: post?.date || new Date().toISOString(),
    tags: post?.tags || [],
    author: post?.author || "Endalkachew Biruk",
    image: post?.image,
  };
}

// Get all blog posts sorted by date
export function getBlogPosts() {
  if (!blog || !Array.isArray(blog)) {
    return [];
  }

  return [...blog]
    .map((item) => item as any as BlogPost)
    .filter((post) => post && post.info?.path)
    .sort((a, b) => {
      const metaA = getPostMetadata(a);
      const metaB = getPostMetadata(b);
      const dateA = new Date(metaA.date);
      const dateB = new Date(metaB.date);
      return dateB.getTime() - dateA.getTime();
    });
}

// Get a single blog post by slug
export function getBlogPost(slug: string) {
  if (!blog || !Array.isArray(blog)) {
    return undefined;
  }

  return (blog as any[]).find((post) => {
    const postSlug = getSlugFromPath(post.info?.path || "");
    return postSlug === slug;
  }) as BlogPost | undefined;
}

// Helper to get all unique tags
export function getAllTags(): string[] {
  if (!blog || !Array.isArray(blog)) {
    return [];
  }

  const tagsSet = new Set<string>();
  (blog as any[]).forEach((post) => {
    const meta = getPostMetadata(post);
    if (meta.tags && Array.isArray(meta.tags)) {
      meta.tags.forEach((tag: string) => tagsSet.add(tag));
    }
  });
  return Array.from(tagsSet).sort();
}

// Helper to get posts by tag
export function getPostsByTag(tag: string) {
  const posts = getBlogPosts();
  return posts.filter((post) => {
    const meta = getPostMetadata(post);
    return meta.tags && Array.isArray(meta.tags) && meta.tags.includes(tag);
  });
}

// Export helpers
export { getSlugFromPath, getPostMetadata };

// Export raw blog for static generation
export { blog };
