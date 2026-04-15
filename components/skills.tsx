import { Code, Brain, Layout, Server, BookOpen } from "lucide-react"

const mainSkills = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 92 },
  { name: "JavaScript", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Python", level: 80 },
]

const skillCategories = [
  {
    icon: Code,
    title: "Core Technical Skills",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "React.js", "Next.js"],
  },
  {
    icon: Brain,
    title: "AI & Advanced Skills",
    skills: ["AI Agent Development", "Agent Builder & AI Agent SDKs", "Multi-Agent Systems", "AI Workflow Integration"],
  },
  {
    icon: Layout,
    title: "Frontend Development",
    skills: ["Responsive Web Design", "Modern UI/UX Design", "Interactive Web Apps"],
  },
  {
    icon: Server,
    title: "Backend & Tools",
    skills: ["Full-Stack Development", "GitHub (Version Control)", "Vercel (Deployment)"],
  },
  {
    icon: BookOpen,
    title: "Learning / Upcoming",
    skills: ["OpenClaw AI Employ", "Rust", "Docker", "Kubernetes", "Cloud-Native Development"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <span className="text-xs text-foreground/50 uppercase tracking-widest font-medium">Skills</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Technologies I work with
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            A focused set of tools and technologies I use to build modern, scalable web solutions.
          </p>
        </div>

        {/* Main Skills - Highlighted */}
        <div className="mb-16">
          <h3 className="text-sm font-medium text-primary mb-8 uppercase tracking-widest">Core Expertise</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {mainSkills.map((skill, index) => (
              <div
                key={index}
                className="group relative bg-card/50 p-6 rounded-2xl border border-border/50 hover:border-primary/40 hover:bg-card/80 transition-all duration-300 text-center"
              >
                <div className="text-3xl font-bold text-primary mb-2">{skill.name}</div>
                <div className="w-full h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <div className="text-xs text-foreground/50 mt-2">{skill.level}% proficiency</div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-card/50 p-7 rounded-2xl border border-border/50 hover:border-primary/40 hover:bg-card/80 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-primary">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className="px-3 py-1.5 text-sm text-foreground/70 bg-secondary/30 rounded-lg border border-border/30 hover:border-primary/30 hover:text-foreground transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
