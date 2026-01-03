interface TimelineItem {
  company: string
  role: string
  period: string
  startDate?: { month: string; year: number }
  endDate?: { month: string; year: number }
  description: string
  technologies?: string[]
}

export function ExperienceTimeline({ items }: { items: TimelineItem[] }) {
  const formatDate = (date?: { month: string; year: number }) => {
    if (!date) return ""
    return `${date.month} ${date.year}`
  }

  return (
    <div className="space-y-8">
      {items.map((item, index) => (
        <div key={index} className="flex gap-6">
          {/* Timeline indicator */}
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-primary border-4 border-background ring-2 ring-primary" />
            {index !== items.length - 1 && <div className="w-1 h-16 bg-border mt-4" />}
          </div>

          {/* Content */}
          <div className="flex-1 pb-4">
            <div className="bg-card border border-border p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{item.role}</h3>
                  <p className="text-primary font-medium">{item.company}</p>
                </div>
                <div className="text-sm text-muted-foreground whitespace-nowrap">
                  {item.startDate && item.endDate ? (
                    <span>
                      {formatDate(item.startDate)} - {formatDate(item.endDate)}
                    </span>
                  ) : (
                    <span>{item.period}</span>
                  )}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{item.description}</p>

              {item.technologies && item.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.technologies.map((tech, i) => (
                    <span key={i} className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
