"use client"

const toolsData = [
  {
    name: "Neovim",
    category: "Editor",
    description:
      "My primary code editor. Heavily customized with plugins, keybindings, and configurations that make me feel like a hacker from the 90s. LSP integration, fuzzy finding, and terminal capabilities built-in.",
  },
  {
    name: "Tmux",
    category: "Terminal Multiplexer",
    description:
      "The backbone of my workflow. Window and pane management that feels like second nature. Easily switch between projects, split windows, and maintain sessions across terminal instances.",
  },
  {
    name: "OpenCode",
    category: "Version Control",
    description:
      "For when I need a more visual approach to code reviews and collaboration. Integrates beautifully with my Git workflow and makes merging and reviewing changes a breeze.",
  },
  {
    name: "Ghosty",
    category: "Terminal",
    description:
      "A modern terminal emulator that brings style and functionality together. Smooth animations, excellent color support, and a clean aesthetic that makes coding a pleasure.",
  },
  {
    name: "Excalidraw",
    category: "Design & Diagramming",
    description:
      "My go-to tool for sketching out ideas, designing system architectures, and whiteboarding collaboratively. The hand-drawn aesthetic makes technical diagrams feel less intimidating.",
  },
]

const hardwareData = [
  {
    name: 'MacBook Air 15" M3 24GB RAM',
    category: "Laptop",
    description:
      'My powerhouse in a sleek package, the MacBook Air 15" with the M3 chip and 24GB of RAM is my trusty sidekick, handling everything from intense coding sessions to spontaneous Netflix marathons with grace and speed.',
    icon: "💻",
  },
  {
    name: 'LG 27" 4K Monitor',
    category: "Display",
    description:
      "This gorgeous 27\" 4k LG monitor brings my projects to life with stunning clarity. It's like having a front-row seat to my own digital symphony.",
    icon: "🖥️",
  },
  {
    name: "MX Master 3S",
    category: "Mouse",
    description:
      "The MX Master 3s is my precision tool, seamlessly gliding through code, graphics, and everything in between. It's ergonomic, efficient, and downright magical.",
    icon: "🖱️",
  },
  {
    name: "Logitech MX Keys Mini",
    category: "Keyboard",
    description:
      "Compact yet mighty, the Logitech MX Keys Mini offers a typing experience that's both satisfying and efficient. It's my keyboard of choice for getting things done with style.",
    icon: "⌨️",
  },
]

export default function UsesClient() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Uses</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A comprehensive breakdown of the tools, software, and hardware I use to build, create, and stay productive.
          </p>
          <div className="h-1 w-20 bg-primary" />
        </div>

        {/* Tools Section */}
        <section className="mb-24">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Software & Tools</h2>
            <p className="text-muted-foreground">The software stack that powers my daily development</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {toolsData.map((tool) => (
              <div
                key={tool.name}
                className="bg-card border border-border p-6 hover:border-primary transition-all duration-300 group"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {tool.name}
                      </h3>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1">{tool.category}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{tool.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hardware Section */}
        <section className="border-t border-border pt-20">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Hardware</h2>
            <p className="text-muted-foreground">The physical tools that make it all possible</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {hardwareData.map((hardware) => (
              <div
                key={hardware.name}
                className="group border border-border p-8 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex items-start gap-4">
                  <span className="text-5xl">{hardware.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {hardware.name}
                    </h3>
                    <p className="text-xs font-medium text-primary mb-4">{hardware.category}</p>
                    <p className="text-muted-foreground leading-relaxed">{hardware.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
