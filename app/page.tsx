"use client"

import Link from "next/link"
import { BlogHighlight, type BlogPost } from "@/components/blog-highlight"

const sampleBlogs: BlogPost[] = [
  {
    id: "1",
    title: "Building Scalable Backends with Go",
    excerpt:
      "Exploring the best practices for building high-performance backend systems using Go. Learn about concurrency, error handling, and deployment strategies.",
    slug: "building-scalable-backends-with-go",
    date: "Jan 15, 2024",
    readTime: "8 min read",
  },
  {
    id: "2",
    title: "Kubernetes in Production: Lessons Learned",
    excerpt:
      "Real-world insights from deploying and maintaining Kubernetes clusters at scale. What works, what doesn't, and how to avoid common pitfalls.",
    slug: "kubernetes-in-production",
    date: "Jan 8, 2024",
    readTime: "12 min read",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground">Endalkachew Biruk</h1>
            <p className="text-xl md:text-2xl text-primary font-semibold">Software Engineer</p>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            I build scalable backends with Go and NestJS, craft elegant frontends with React and Next.js, and
            orchestrate deployments with Kubernetes and ArgoCD. When I'm not coding, I'm probably tinkering with my
            Neovim config or exploring the quirks of history and geopolitics.
          </p>

          <div className="flex gap-4 justify-center pt-8 flex-wrap">
            <Link
              href="/about"
              className="px-8 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Learn More
            </Link>
            <Link
              href="/projects"
              className="px-8 py-3 border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View Projects
            </Link>
          </div>

          <div className="pt-12 text-sm text-muted-foreground">
            <p>Adventures in code and curiosity.</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full px-6 py-20">
        <BlogHighlight blogs={sampleBlogs} />
      </div>
    </main>
  )
}
