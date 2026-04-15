

import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-28 border-t border-border/50">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left Side */}
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-xs text-foreground/50 uppercase tracking-widest font-medium">About Me</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                I am <span className="text-primary">Mariyam</span> —<br />
                <span className="text-3xl sm:text-4xl">Full Stack Developer</span>
              </h2>
            </div>

            <p className="text-lg text-foreground/70">
              Building modern websites and exploring <span className="text-primary font-medium">AI & automation</span>
            </p>

            {/* Image Cards */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="relative aspect-square rounded-2xl border border-border/50 overflow-hidden bg-card/30">
                <Image
                  src="/images/about-1.png"
                  alt="Mariyam at night"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl border border-border/50 overflow-hidden bg-card/30">
                <Image
                  src="/images/about-2.png"
                  alt="Mariyam selfie"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-8 lg:pt-16">
            <p className="text-lg text-foreground/70 leading-relaxed">
              I am Mariyam, a passionate Full Stack Developer with expertise in{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">HTML</span>,{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">CSS</span>,{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">JavaScript</span>,{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">TypeScript</span>,{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">Python</span>,{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">React.js</span>, and{" "}
              <span className="text-primary font-semibold border-b border-primary/30 hover:border-primary transition-colors">Next.js</span>.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              I have built <span className="text-primary font-semibold">70+ websites</span>, focusing on clean design, 
              performance, and real-world functionality. My experience in both front-end and back-end 
              development allows me to create complete and scalable web solutions.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Now, I am expanding into <span className="text-primary font-semibold">AI and automation</span>, building 
              smart systems like a WhatsApp AI assistant. I am driven by continuous learning and the 
              goal of creating innovative digital solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
