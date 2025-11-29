"use client"

import { ArrowRight, Mail, Github, Linkedin } from "lucide-react"
import Link from "next/link"
import { FaWhatsapp } from "react-icons/fa";
interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section className="min-h-screen flex items-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Chethan D A
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Full-Stack Developer crafting beautiful, scalable web & mobile applications
              </p>
            </div>

            <p className="text-base text-muted-foreground leading-relaxed">
              Specialized in React.js, React Native, Java, and Node.js. I build production-ready applications with
              intuitive UIs and robust backends. From OCR systems to mobile apps with 30K+ records, I deliver end-to-end
              solutions.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => {
                  const element = document.getElementById("projects")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
                className="px-8 py-3 bg-cyan-400 text-background font-semibold rounded-full hover:bg-cyan-300 transition-colors flex items-center gap-2"
              >
                View My Work <ArrowRight size={20} />
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("contact")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
                className="px-8 py-3 border border-border rounded-full font-semibold hover:bg-muted/50 transition-colors"
              >
                Get In Touch
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-8">
              <Link
                href="https://github.com/chethanda"
                target="_blank"
                className="text-muted-foreground hover:text-cyan-400 transition-colors"
              >
                <Github size={24} />
              </Link>
              <Link
                href="https://www.linkedin.com/in/chethan-d-a-58a12b237/"
                target="_blank"
                className="text-muted-foreground hover:text-cyan-400 transition-colors"
              >
                <Linkedin size={24} />
              </Link>
              <Link
                href="mailto:coolchethan18@gmail.com"
                className="text-muted-foreground hover:text-cyan-400 transition-colors"
              >
                <Mail size={24} />
              </Link>
             <Link
  href="https://wa.me/918618395091"
  target="_blank"
  className="text-muted-foreground hover:text-green-500 transition-colors"
>
  <FaWhatsapp size={24} />
</Link>

            </div>
          </div>

          {/* Right - Profile Image Placeholder */}
          <div className="relative">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center overflow-hidden group">
              <div className="text-center space-y-4">
                <img
                  src="/professional-developer-portrait.jpg"
                  alt="Your profile"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-20 pt-20 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-cyan-400">5+</p>
            <p className="text-sm text-muted-foreground">Major Projects</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-cyan-400">1+</p>
            <p className="text-sm text-muted-foreground">Years Experience</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-cyan-400">10+</p>
            <p className="text-sm text-muted-foreground">Tech Stack</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">30K+</p>
            <p className="text-sm text-muted-foreground">Records Handled</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">Full-Stack</p>
            <p className="text-sm text-muted-foreground">Expertise</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">Mobile & Web</p>
            <p className="text-sm text-muted-foreground">Development</p>
          </div>
        </div>
      </div>
    </section>
  )
}
