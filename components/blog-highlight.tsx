"use client"

import Link from "next/link"
import { useState } from "react"

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  slug: string
  date: string
  readTime: string
}

interface BlogHighlightProps {
  blogs: BlogPost[]
}

export function BlogHighlight({ blogs }: BlogHighlightProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  if (!blogs || blogs.length === 0) return null

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Latest Articles</h2>
        <div className="h-1 w-16 bg-primary" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.slug}`}>
            <div
              onMouseEnter={() => setHoveredId(blog.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="h-full bg-card border border-border p-6 hover:border-primary transition-all duration-300 group cursor-pointer"
            >
              <div className="space-y-4 h-full flex flex-col">
                <div className="flex-1">
                  <h3
                    className={`text-xl font-semibold leading-tight transition-colors duration-300 ${
                      hoveredId === blog.id ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {blog.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{blog.excerpt}</p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">{blog.date}</span>
                  <span className="text-xs text-primary font-medium">{blog.readTime}</span>
                </div>

                <div
                  className={`flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${
                    hoveredId === blog.id ? "text-primary translate-x-1" : "text-muted-foreground"
                  }`}
                >
                  Read Article
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center pt-8">
        <Link
          href="/blog"
          className="inline-block px-8 py-3 border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Read All Articles
        </Link>
      </div>
    </section>
  )
}
