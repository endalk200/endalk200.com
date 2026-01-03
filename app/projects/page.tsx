import { ProjectCard } from "@/components/project-card"

export const metadata = {
  title: "Projects - Endalkachew Biruk",
  description: "Explore my recent projects and open source contributions.",
}

const projects = [
  {
    title: "Example Project 1",
    description:
      "A modern full-stack application built with React and NestJS. Features real-time data synchronization and scalable architecture with Kubernetes deployment.",
    technologies: ["React", "NestJS", "PostgreSQL", "Kubernetes", "Docker"],
    github: "https://github.com",
    website: "https://example.com",
  },
  {
    title: "DevOps Pipeline Tool",
    description:
      "Automated deployment and monitoring solution using ArgoCD and Helm. Streamlines CI/CD workflows and provides observability for production systems.",
    technologies: ["Go", "Kubernetes", "ArgoCD", "Helm", "Prometheus"],
    github: "https://github.com",
  },
  {
    title: "Next.js Component Library",
    description:
      "A comprehensive, customizable component library built with Next.js and Tailwind CSS. Includes documentation, accessibility features, and extensive TypeScript support.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Storybook"],
    github: "https://github.com",
    website: "https://example.com",
  },
  {
    title: "API Rate Limiter",
    description:
      "High-performance rate limiting middleware for Node.js applications. Built with Redis for distributed systems and supports multiple limiting strategies.",
    technologies: ["Node.js", "Redis", "TypeScript", "Express"],
    github: "https://github.com",
  },
  {
    title: "Data Visualization Dashboard",
    description:
      "Interactive dashboard for real-time analytics and metrics visualization. Built with React and D3.js, featuring responsive design and dark mode support.",
    technologies: ["React", "D3.js", "Next.js", "PostgreSQL"],
    github: "https://github.com",
    website: "https://example.com",
  },
  {
    title: "Neovim Configuration",
    description:
      "Highly customized and optimized Neovim configuration with extensive plugin ecosystem. Includes LSP setup, keybindings, and tmux integration for seamless workflow.",
    technologies: ["Lua", "Neovim", "tmux"],
    github: "https://github.com",
  },
]

export default function Projects() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Projects</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A selection of projects I've built and contributed to. Each one represents a learning opportunity and a
            chance to solve interesting problems.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </main>
  )
}
