import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "BrainQuest",
    description: "BrainQuest Universe is a fully functional, multi-game website with an AI Agent, user profiles, achievements, rewards, blogs, and a modern, responsive UI. This project provides a complete gaming and educational experience with interactive features, persistent user data, and seamless navigation.",
    tags: ["HTML", "Typescript"],
    liveUrl: "https://brain-quest-universe-y73y.vercel.app/",
    githubUrl: "https://github.com/mariyamirfan?tab=repositories",
  },
  {
    title: "FrameFlow",
    description: "FrameFlow is my first completed project under the CodeAlpha Internship Program, created as part of the three assigned tasks. This project represents my dedication to clean design, strong functionality, and a responsive user experience. FrameFlow is a fully responsive image gallery platform built with a modern layout and smooth navigation.",
    tags: ["CSS", "HTML", "Javascript"],
    liveUrl: "https://code-alpha-frame-flow-gallery.vercel.app/",
    githubUrl: "https://github.com/mariyamirfan?tab=repositories",
  },
  {
    title: "Falcon-Food",
    description: "A fully responsive food delivery website made with HTML, CSS, JS & Bootstrap. 🔴 Red-themed | 50+ food items | Smooth cart & checkout | Built by Mariyam",
    tags: ["CSS", "Javascript", "HTML"],
    liveUrl: "https://mariyamirfan.github.io/Falcon-Food/index.html",
    githubUrl: "https://github.com/mariyamirfan?tab=repositories",
  },
  {
    title: "IceWorld",
    description: "IceWorld – your go-to place for delicious, creamy ice creams made with quality ingredients. 🍦 Enjoy a variety of flavors that bring sweetness and happiness to every scoop!",
    tags: ["HTML", "CSS", "Javascript"],
    liveUrl: "https://mariyamirfan.github.io/ice-cream-website/#menu",
    githubUrl: "https://github.com/mariyamirfan?tab=repositories",
  },
  {
    title: "Furni-Shop",
    description: "Level up your space with furni.shop 🛋️✨ Modern vibes, cozy feels, and aesthetic furniture that makes your room look straight out of Pinterest.",
    tags: ["HTML", "CSS", "Javascript"],
    liveUrl: "https://mariyamirfan.github.io/Furni-Shop/",
    githubUrl: "https://github.com/mariyamirfan?tab=repositories",
  },
  {
    title: "AI bestie 🤖",
    description: "Your smart AI bestie 🤖💬 Always ready to chat, help, and make things easier—just type and vibe.",
    tags: ["HTML", "CSS", "Javascript"],
    liveUrl: "https://mariyamirfan.github.io/mariyam-robot/",
    githubUrl: "https://github.com/mariyamirfan?tab=repositories"
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-28 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <span className="text-xs text-foreground/50 uppercase tracking-widest font-medium">Featured Projects</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            {"Things I've built."}
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-card/50 p-7 rounded-2xl border border-border/50 hover:border-primary/40 hover:bg-card/80 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                  <div className="flex items-center gap-4">
                    <Link
                      href={project.liveUrl}
                      className="text-xs text-foreground/50 hover:text-primary flex items-center gap-1.5 transition-colors duration-200"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      LIVE
                    </Link>
                    <Link
                      href={project.githubUrl}
                      className="text-xs text-foreground/50 hover:text-primary flex items-center gap-1.5 transition-colors duration-200"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GITHUB
                    </Link>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-foreground/60 mb-7 leading-relaxed line-clamp-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {(project.tags || []).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1.5 text-xs font-medium text-foreground/70 bg-secondary/50 rounded-lg border border-border/30 group-hover:border-primary/20 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
