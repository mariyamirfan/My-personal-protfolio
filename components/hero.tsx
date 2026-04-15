"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen pt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Single badge tag */}
            <div>
              <span className="inline-block px-4 py-2 text-xs font-medium bg-transparent text-primary rounded-full border border-primary/40 tracking-wide">
                FULL STACK DEVELOPER &bull; 70+ WEBSITES &bull; AI & AUTOMATION
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] text-balance">
                I turn ideas into powerful digital solutions
                <span className="inline-block ml-2">💡</span>
              </h1>
              <p className="text-base text-muted-foreground">
                Building the web, one pixel at a time.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                asChild 
                size="lg"
                className="bg-gradient-to-r from-primary to-amber-500 text-primary-foreground hover:from-primary/90 hover:to-amber-500/90 px-7 py-6 text-sm font-semibold rounded-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
              >
                <Link href="#projects">View Projects</Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                asChild 
                className="border border-border/60 bg-transparent hover:border-primary/50 hover:bg-primary/5 hover:text-white px-7 py-6 text-sm font-medium rounded-lg hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]"
              >
                <Link href="#contact">Get in Touch</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-12 pt-4">
              <div className="space-y-0.5">
                <div className="text-3xl font-bold text-primary">70+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Websites Built</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Skill Areas</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-3xl font-bold text-primary">AI</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">& Automation</div>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Glowing border container */}
              <div className="relative p-[2px] rounded-2xl bg-gradient-to-br from-primary/60 via-amber-500/40 to-primary/60 shadow-[0_0_40px_rgba(245,158,11,0.3)] group-hover:shadow-[0_0_60px_rgba(245,158,11,0.4)] transition-shadow duration-500 animate-float">
                {/* Profile Image Container */}
                <div className="relative w-72 h-80 sm:w-80 sm:h-96 bg-card rounded-2xl overflow-hidden">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
                  
                  {/* Profile Image */}
                  <Image
                    src="/images/mariyam-profile.jpeg"
                    alt="Mariyam - Full Stack Developer"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
              
              {/* Bottom Name Card */}
              <div className="absolute -bottom-6 left-3 right-3 bg-card/95 backdrop-blur-sm px-5 py-4 rounded-xl border border-border/50 shadow-xl z-10">
                <div className="text-lg font-bold text-foreground">Mariyam</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Full Stack Developer</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 text-muted-foreground animate-bounce" />
        </div>
      </div>
    </section>
  )
}
