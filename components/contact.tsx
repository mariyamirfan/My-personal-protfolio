"use client"

import { useState } from "react"
import { Github, Linkedin, Twitter, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const email = "mariyamirfan110@gmail.com"

  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <span className="text-sm text-muted-foreground tracking-wider">MARIYAM</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side */}
          <div className="space-y-8">
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Contact</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
                {"Let's work together."}
              </h2>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Open to full-time roles, freelance projects, and interesting collaborations. 
              Drop me a message and {"I'll"} get back to you within 24 hours.
            </p>

            {/* Email */}
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">📧</span>
              <span className="text-muted-foreground">{email}</span>
              <button
                onClick={copyEmail}
                className="text-xs text-muted-foreground hover:text-primary ml-2"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
              <span className="text-xs text-muted-foreground">COPY</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <Link
                href="https://github.com/mariyamirfan?tab=repositories"
                className="p-2 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <Github className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/mariyam-babbar-35078231b/"
                className="p-2 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link
                href="https://x.com/mariyam_babbar"
                className="p-2 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <Twitter className="w-5 h-5 text-muted-foreground" />
              </Link>
            </div>
          </div>

          {/* Right Side - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full mt-2 px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full mt-2 px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full mt-2 px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Message
                </label>
                <div className="relative">
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full mt-2 px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary resize-none"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
