"use client"

import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from "lucide-react"
import Link from "next/link"
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're looking for a full-stack developer, have a project in mind, or just want to chat about tech,
            I'd love to hear from you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Link
            href="mailto:coolchethan18@gmail.com"
            className="bg-card border border-border rounded-xl p-6 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-cyan-400/10 group-hover:bg-cyan-400/20 mb-4">
              <Mail className="text-cyan-400" size={24} />
            </div>
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-sm text-muted-foreground">coolchethan18@gmail.com</p>
          </Link>

          <Link
            href="tel:+918618395091"
            className="bg-card border border-border rounded-xl p-6 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 mb-4">
              <Phone className="text-blue-500" size={24} />
            </div>
            <h3 className="font-semibold mb-2">Phone</h3>
            <p className="text-sm text-muted-foreground">+91 8618395091</p>
          </Link>

          <div className="bg-card border border-border rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300 group">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 mb-4">
              <MapPin className="text-purple-500" size={24} />
            </div>
            <h3 className="font-semibold mb-2">Location</h3>
            <p className="text-sm text-muted-foreground">India</p>
          </div>
        </div>

        {/* Contact Form */}
        {/* <div className="bg-card border border-border rounded-xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6">Send me a message</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
            <textarea
              placeholder="Your message..."
              rows={5}
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-background font-semibold py-2.5 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div> */}

        {/* Social Links */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">Connect with me on social media</p>
          <div className="flex justify-center gap-6">
            <Link
              href="https://github.com/chethanda"
              target="_blank"
              className="h-12 w-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 group"
            >
              <Github size={20} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/chethan-d-a-58a12b237/"
              target="_blank"
              className="h-12 w-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 group"
            >
              <Linkedin size={20} />
            </Link>
          <Link
  href="https://wa.me/918618395091"
  target="_blank"
  className="h-12 w-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-green-500 hover:text-green-500 transition-all duration-300 group"
>
  <FaWhatsapp size={22} />
</Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border mt-16 pt-8">
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2025 Chethan D A. All rights reserved. Built with React.js & Tailwind CSS</p>
        </div>
      </div>
    </section>
  )
}
