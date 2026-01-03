import { notFound } from "next/navigation";
import { getBlogPost, blog, getSlugFromPath, getPostMetadata } from "@/lib/source";
import { InlineTOC } from "fumadocs-ui/components/inline-toc";
import { getMDXComponents } from "@/mdx-components";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

// Use shared MDX components from mdx-components.tsx
// Includes CodeBlock with copy button, ImageZoom, Mermaid, etc.
const mdxComponents = getMDXComponents();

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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {};
  }

  const { title, description } = post;
  const meta = getPostMetadata(post);

  return {
    title: `${title} - Endalkachew Biruk`,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: meta.image ? [meta.image] : [`/blog/${slug}/og.png`],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: meta.image ? [meta.image] : [`/blog/${slug}/og.png`],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const { title, description, body: Mdx, toc } = post;
  const meta = getPostMetadata(post);

  return (
    <main className="min-h-screen bg-background">
      <article className="max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <header className="mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <time dateTime={meta.date}>
                {new Date(meta.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              {meta.author && (
                <>
                  <span>•</span>
                  <span>{meta.author}</span>
                </>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{title}</h1>
            {description && (
              <p className="text-xl text-muted-foreground leading-relaxed">{description}</p>
            )}
            <div className="h-1 w-20 bg-primary mt-6" />
          </div>

          {/* Tags */}
          {meta.tags && meta.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {meta.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-card border border-border text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Table of Contents - Using Fumadocs InlineTOC */}
        {toc && toc.length > 0 && (
          <div className="mb-12">
            <InlineTOC items={toc} defaultOpen>
              Table of Contents
            </InlineTOC>
          </div>
        )}

        {/* Content - Using Fumadocs prose styling */}
        <div className="prose min-w-0">
          <Mdx components={mdxComponents} />
        </div>
      </article>
    </main>
  );
}
