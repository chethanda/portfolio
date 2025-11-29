"use client"

import { useState } from "react"

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      "React.js",
      "React Native",
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Java (Spring Boot)",
      "REST APIs",
      "Express.js",
      "Hibernate",
      "JSP",
      "Servlets",
      "JWT Authentication",
    ],
    color: "from-blue-500 to-purple-500",
  },
  {
    name: "Database",
    skills: ["MySQL", "MongoDB", "SQLite", "Data Modeling", "Query Optimization", "RLS Policies"],
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Tools & DevOps",
    skills: ["Git", "Postman", "JIRA", "Webpack", "SVN", "Render", "Netlify", "Docker Basics", "CI/CD"],
    color: "from-pink-500 to-red-500",
  },
]

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit built through real-world projects and continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              onMouseEnter={() => setHoveredCategory(category.name)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="group relative bg-card border border-border rounded-xl p-8 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              ></div>

              <div className="relative z-10">
                <h3
                  className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                >
                  {category.name}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-4 py-2 bg-muted rounded-lg text-sm font-medium transition-all duration-300 ${
                        hoveredCategory === category.name
                          ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/50"
                          : "text-foreground hover:bg-muted/80"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Summary */}
        <div className="mt-16 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 border border-cyan-400/20 rounded-xl p-8">
          <h3 className="text-lg font-semibold mb-4">Specializations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex gap-2">
              <span className="text-cyan-400">→</span>
              <p>Full-Stack Web Development with React.js and Node.js/Java backends</p>
            </div>
            <div className="flex gap-2">
              <span className="text-cyan-400">→</span>
              <p>Cross-Platform Mobile Development with React Native for Android & iOS</p>
            </div>
            <div className="flex gap-2">
              <span className="text-cyan-400">→</span>
              <p>Document Management & OCR Integration for enterprise solutions</p>
            </div>
            <div className="flex gap-2">
              <span className="text-cyan-400">→</span>
              <p>Offline-First Mobile Architecture with background sync capabilities</p>
            </div>
            <div className="flex gap-2">
              <span className="text-cyan-400">→</span>
              <p>Responsive UI Design with accessibility best practices</p>
            </div>
            <div className="flex gap-2">
              <span className="text-cyan-400">→</span>
              <p>Performance Optimization for high-volume data handling (30K+ records)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
