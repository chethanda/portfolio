"use client"

import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Document Management System (DMS)",
    description:
      "Full-featured DMS website with OCR technology, secure document storage, and role-based access control.",
    technologies: ["React.js", "Node.js", "Java", "MySQL", "OCR", "REST APIs"],
    highlights: [
      "OCR-based text extraction from PDF and image documents",
      "Secure document storage with role-based access control",
      "Dynamic search, filtering, and metadata tagging",
      "Comprehensive test documentation and API validation",
    ],
    image: "/document-management-dashboard.png",
    link: "#",
    github: "#",
  },
  {
    title: " Mobile Survey App",
    description:
      "Mobile survey solution for capturing consumer and asset data across field locations with offline-first architecture.",
    technologies: ["React Native", "SQLite", "REST APIs", "GPS", "Media Capture"],
    highlights: [
      "Offline-first architecture with automatic background sync",
      "Dynamic survey forms with conditional logic",
      "GPS and image capture for data authenticity",
      "Admin dashboards with real-time analytics",
    ],
    image: "/mobile-app-survey-interface.jpg",
    link: "#",
    github: "#",
  },
  {
    title: " Meter Installation App",
    description: "Enterprise-grade hybrid online/offline mobile app for meter installation with robust error handling.",
    technologies: ["React Native", "SQLite", "GPS", "Image Compression", "REST APIs"],
    highlights: [
      "Hybrid online/offline architecture with 3-min data sync",
      "GPS location capture and image compression",
      "Queue management and auto-sync mechanisms",
      "Comprehensive SRS and test case documentation",
    ],
    image: "/mobile-meter-reading-application.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "QKart E-commerce Platform",
    description:
      "Single-page e-commerce application with dynamic data loading, cart management, and address management.",
    technologies: ["React.js", "REST APIs", "Material UI", "Local Storage", "React Router"],
    highlights: [
      "Dynamic product loading and rendering",
      "Client-side CRUD operations for cart and addresses",
      "Debouncing and local storage for optimization",
      "Deployed on Netlify with responsive design",
    ],
    image: "/ecommerce-shopping-cart-interface.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "QTrip Travel Platform",
    description: "Interactive travel booking platform with responsive design and local storage persistence.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Fetch API", "Responsive Design"],
    highlights: [
      "Responsive design using Bootstrap",
      "Local storage for user preferences",
      "Reservation form submission via Fetch API",
      "DOM manipulation and event handling",
    ],
    image: "/travel-booking-website-interface.png",
    link: "#",
    github: "#",
  },
  {
    title: "QTify Music Streaming App",
    description: "Song-browsing app with genre-based filtering and seamless music discovery experience.",
    technologies: ["React.js", "Material UI", "Swiper Library", "REST APIs", "Module CSS"],
    highlights: [
      "Intuitive genre-based song filtering system",
      "Custom Material UI components",
      "REST API integration for dynamic content",
      "Deployed on Vercel with optimized performance",
    ],
    image: "/music-streaming-app.png",
    link: "#",
    github: "#",
  },
]

export default function Projects() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcasing production-ready applications across web and mobile platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10"
            >
              {/* Project Image */}
              <div className="relative h-40 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-cyan-400/10 text-cyan-400 text-xs font-medium rounded border border-cyan-400/20"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Highlights */}
                <div className="py-3 border-t border-border">
                  <ul className="space-y-1">
                    {project.highlights.slice(0, 2).map((highlight, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex gap-2">
                        <span className="text-cyan-400 flex-shrink-0">→</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4">
                  <Link
                    href={project.link}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 rounded-lg transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    View
                  </Link>
                  <Link
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-border hover:border-cyan-400 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
