"use client"

import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    role: "Full-Stack Developer (Web & Mobile)",
    company: "Vishvin Technologies Private Limited",
    period: "November-2024 - Present",
    description: "Developing and maintaining responsive websites and cross-platform mobile applications",
    responsibilities: [
      "Developed responsive websites using React.js, JavaScript (ES6+), HTML5, CSS3, and Bootstrap/Tailwind",
      "Built backend services in Java (Spring Boot, Hibernate) with MySQL for structured data storage",
      "Integrated RESTful APIs with JWT authentication for secure access",
      "Added advanced features like OCR-based text extraction and document preview",
      "Built cross-platform mobile apps with React Native for Android & iOS",
      "Implemented offline-first features using SQLite with background sync for large datasets (~30K+ records)",
    ],
    technologies: ["React.js", "React Native", "Java", "Spring Boot", "MySQL", "REST APIs", "SQLite"],
  },
  {
    role: "Crio Fellow in Software Development",
    company: "Crio",
    period: "June 2023 - August 2024",
    description: "Intensive hands-on fellowship focused on building production-ready full stack applications",
    responsibilities: [
      "Completed intensive hands-on program focused on building production-ready applications",
      "Developed multiple projects with React.js frontend and Node.js backend",
      "Integrated REST APIs and database operations across projects",
      "Gained practical experience in Agile software development and Git version control",
      "Enhanced problem-solving through component design and state management best practices",
      "Collaborated in code reviews and testing to ensure high-quality software delivery",
    ],
    technologies: ["React.js", "Node.js", "REST APIs", "MySQL", "MongoDB", "Git", "Agile"],
  },
]

export default function Experience() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Professional Experience</h2>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
          </div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Timeline Line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-32 bg-gradient-to-b from-cyan-400 to-transparent"></div>
              )}

              <div className="bg-card border border-border rounded-xl p-8 hover:border-cyan-400/50 transition-all duration-300">
                <div className="flex gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500">
                      <Briefcase size={24} className="text-background" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <p className="text-cyan-400 font-semibold">{exp.company}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Calendar size={16} />
                  <span>{exp.period}</span>
                </div>

                <p className="text-muted-foreground mb-4">{exp.description}</p>

                <div className="space-y-2 mb-6">
                  {exp.responsibilities.map((resp, i) => (
                    <div key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="text-cyan-400 flex-shrink-0 mt-1">•</span>
                      <p>{resp}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20"
                    >
                      {tech}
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
