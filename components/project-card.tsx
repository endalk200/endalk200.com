import Link from "next/link"

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  github: string
  website?: string
}

export function ProjectCard({ title, description, technologies, github, website }: ProjectCardProps) {
  return (
    <div className="bg-card border border-border p-8 space-y-6 hover:border-primary transition-colors group">
      {/* Title */}
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{title}</h3>
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed">{description}</p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech, index) => (
          <span key={index} className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded">
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4 pt-4">
        <Link
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary font-semibold hover:underline transition-all"
        >
          GitHub
          <span className="text-lg">→</span>
        </Link>
        {website && (
          <Link
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline transition-all"
          >
            Live Site
            <span className="text-lg">→</span>
          </Link>
        )}
      </div>
    </div>
  )
}
