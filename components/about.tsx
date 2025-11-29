export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">About Me</h2>
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                I'm a passionate Full-Stack Developer with hands-on experience in building web and mobile applications
                that solve real-world problems. My journey in tech has been driven by a love for creating elegant
                solutions to complex challenges.
              </p>
              <p className="leading-relaxed">
                At Vishvin Technologies, I've had the opportunity to work on diverse projects ranging from Document
                Management Systems with OCR capabilities to mobile survey apps handling 30K+ records. Each project has
                deepened my understanding of both frontend aesthetics and backend reliability.
              </p>
              <p className="leading-relaxed">
                I thrive in dynamic team environments, leveraging Agile methodologies and best practices to deliver
                production-ready solutions. My focus is always on creating user-centric experiences backed by robust,
                scalable infrastructure.
              </p>
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-3">Currently Exploring:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Advanced TypeScript patterns and type systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Cloud deployment and DevOps practices
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  AI/ML integration in web applications
                </li>
              </ul>
            </div>
          </div>

          {/* Right - Stats Card */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Education</p>
                <h3 className="text-xl font-semibold">Bachelor of Engineering</h3>
                <p className="text-sm text-muted-foreground">East West College of Engineering | 2022</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Fellowship</p>
                <h3 className="text-lg font-semibold">Crio Fellowship in Software Development</h3>
                <p className="text-sm text-muted-foreground">June 2023 - August 2024</p>
                <p className="text-sm text-foreground mt-2">
                  Intensive hands-on program focused on full-stack development, REST APIs, and Agile methodologies
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Location & Contact</p>
                <p className="text-sm font-semibold">India</p>
                <p className="text-sm text-cyan-400">coolchethan18@gmail.com</p>
                <p className="text-sm text-cyan-400">+91 8618395091</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
