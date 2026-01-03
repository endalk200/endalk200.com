import { ExperienceTimeline } from "@/components/experience-timeline"

export const metadata = {
  title: "About - Endalkachew Biruk",
  description: "Learn more about my background, experience, and passion for software engineering.",
}

const experienceItems = [
  {
    company: "Current",
    role: "Software Engineer",
    period: "Present",
    startDate: { month: "March", year: 2023 },
    endDate: { month: "Present", year: 2024 },
    description:
      "Building scalable systems and exploring the intersection of DevOps and software engineering. Passionate about Kubernetes, Helm, and ArgoCD.",
    technologies: ["Go", "NestJS", "React", "Next.js", "Kubernetes", "ArgoCD"],
  },
  {
    company: "Previous Company",
    role: "Full Stack Developer",
    period: "Earlier Experience",
    startDate: { month: "January", year: 2022 },
    endDate: { month: "February", year: 2023 },
    description:
      "Developed production-grade applications with modern tech stacks. Focused on creating performant backends and elegant user interfaces.",
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL"],
  },
]

const skillsData = [
  {
    category: "Backend Development",
    skills: [
      { name: "Go", level: "Advanced" },
      { name: "NestJS", level: "Advanced" },
      { name: "Node.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
    ],
  },
  {
    category: "DevOps & Infrastructure",
    skills: [
      { name: "Kubernetes", level: "Intermediate" },
      { name: "Helm", level: "Intermediate" },
      { name: "ArgoCD", level: "Intermediate" },
      { name: "Docker", level: "Advanced" },
    ],
  },
]

const educationData = [
  {
    school: "Your University Name",
    degree: "Bachelor of Science in Computer Science",
    period: "2016 - 2020",
    details: "Add details about your academic achievements, relevant coursework, or academic honors.",
  },
  {
    school: "Another University",
    degree: "Relevant Certification or Course",
    period: "2020 - 2021",
    details: "Add details about additional education, bootcamps, or specialized training.",
  },
]

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">About Me</h1>
          <div className="h-1 w-20 bg-primary" />
        </div>

        {/* Bio Section */}
        <section className="mb-20 space-y-6">
          <div className="prose prose-invert space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a <span className="text-primary font-semibold">Software Engineer</span> with a passion for building
              things that work like magic but run on pure logic. I thrive on solving puzzles, whether it's crafting
              scalable backends with Go and NestJS or building sleek, user-friendly interfaces with React and Next.js.
              If there's a tech stack that needs taming or a deployment pipeline that's gone rogue, I'm your person.
            </p>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">DevOps & Infrastructure</h3>
              <p className="text-muted-foreground leading-relaxed">
                When it comes to DevOps, I'm like a kid in a candy store. Kubernetes, Helm, and ArgoCD bring me joy. I
                love figuring out how to make deployments seamless, scalable, and just the right amount of fancy.
                Automation and efficiency are my bread and butter—I get a kick out of watching processes hum along
                smoothly without anyone needing to lift a finger.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Tools & Workflow</h3>
              <p className="text-muted-foreground leading-relaxed">
                My daily setup revolves around Neovim and tmux, which I've tweaked and customized to an almost obsessive
                degree. Every keybinding has a purpose, every plugin is curated, and my dotfiles are my pride and joy.
                If you're curious about tool optimization and setup, I'm always happy to geek out about configurations.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Beyond Code</h3>
              <p className="text-muted-foreground leading-relaxed">
                Outside of coding, I'm a history enthusiast. I love diving into the quirks of how geography, language,
                and geopolitics have shaped the world—and how they've made us all a little bit weird in our own special
                ways. History, for me, is like peeling back the layers of a complex, fascinating puzzle.
              </p>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="space-y-8 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Experience</h2>
            <div className="h-1 w-16 bg-primary" />
          </div>
          <ExperienceTimeline items={experienceItems} />
        </section>

        {/* Skills Section - CHANGE: Revamped with levels and better layout */}
        <section className="space-y-8 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Skills & Technologies</h2>
            <div className="h-1 w-16 bg-primary" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {skillsData.map((category) => (
              <div
                key={category.category}
                className="bg-card border border-border p-6 space-y-4 hover:border-primary transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground">{category.category}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">{skill.name}</span>
                        <span className="text-xs font-medium text-primary">{skill.level}</span>
                      </div>
                      <div className="h-1 bg-border w-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: skill.level === "Advanced" ? "100%" : skill.level === "Intermediate" ? "70%" : "50%",
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section - CHANGE: New section with timeline feel */}
        <section className="space-y-8 mb-20 border-t border-border pt-20">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Education</h2>
            <div className="h-1 w-16 bg-primary" />
          </div>

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-primary">
                <div className="absolute -left-3 top-0 w-4 h-4 bg-primary rounded-full border-4 border-background" />
                <div className="bg-card border border-border p-6 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                      <p className="text-muted-foreground">{edu.school}</p>
                    </div>
                    <span className="text-sm font-medium text-primary whitespace-nowrap">{edu.period}</span>
                  </div>
                  <p className="text-muted-foreground">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8 border-t border-border pt-20">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Get in Touch</h2>
            <div className="h-1 w-16 bg-primary" />
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            I'm always open to interesting conversations and opportunities. Feel free to reach out through any of the
            channels below.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary text-foreground hover:text-primary transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Email
            </a>

            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary text-foreground hover:text-primary transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary text-foreground hover:text-primary transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
              LinkedIn
            </a>

            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary text-foreground hover:text-primary transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
              Twitter
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
