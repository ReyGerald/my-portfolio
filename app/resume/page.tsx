import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GlassCard from '@/components/GlassCard'
import { Download } from 'lucide-react'

export const metadata = {
  title: 'Resume - Rey Gerald Timaan',
  description: 'Professional resume and work experience',
}

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12 flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="gradient-text">Rey Gerald Timaan</span>
              </h1>
              <p className="text-xl text-foreground/60 mb-4">Computer Science Student | Programmer</p>
              <div className="flex flex-col text-foreground/70 text-sm">
                <p>Location: San Roque, Mabini, Bohol</p>
                <p>Facebook: Rey Gerald P. Timaan</p>
                <p>GitHub: timaanreygerald</p>
              </div>
            </div>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold smooth-transition whitespace-nowrap"
            >
              <Download size={18} />
              Download PDF
            </a>
          </div>

          {/* Professional Summary */}
          <GlassCard className="p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Professional Summary</h2>
            <p className="text-foreground/70 leading-relaxed">
              Dedicated Computer Science student with 3+ years of hands-on experience in full-stack web development. Proficient in modern technologies including React, Node.js, and databases. Strong problem-solving skills with a proven track record of delivering quality solutions. Passionate about continuous learning and collaborating with teams to create impactful applications.
            </p>
          </GlassCard>

          {/* Experience */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 gradient-text">Experience</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Sari - Sari Store ',
                  company: 'University Of Bohol ',
                  period: '3rd yr 2nd Sem',
                  description: [
                    'Developed web applications using HTML, CSS, PHP, and MySQL for school projects at University of Bohol (UB), Bohol',
                    'Implemented backend APIs using Node.js and Express in a local development environment for personal projects',
                    'Built and maintained features independently while following best practices and incorporating learning from online resources and suggestions',
                    'Improved code quality through self-review, debugging, and iterative refinement',
                    
                  ],
                },
                {
                  title: 'Boarding House System',
                  company: 'University Of Bohol  ',
                  period: '3rd yr 2nd Sem',
                  description: [
                    'Designed UI/UX for a Boarding House Management System using Figma for a university project at University of Bohol (UB), Bohol',
                    'Developed a Boarding House Management System as a student-built project at University of Bohol (UB), implementing core features and system functionality',
                    'Collaborated with classmates to gather requirements and improve system design based on feedback',
                    'Conducted testing and bug fixing to ensure system stability and usability',
                              ],
                },
              ].map((job, index) => (
                <GlassCard key={index} className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{job.title}</h3>
                      <p className="text-foreground/60">{job.company}</p>
                    </div>
                    <span className="text-primary font-semibold text-sm">{job.period}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-foreground/70">
                    {job.description.map((desc, i) => (
                      <li key={i}>• {desc}</li>
                    ))}
                  </ul>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 gradient-text">Key Skills</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  category: 'Frontend',
                  skills: 'CSS, HTML, CSS, JavaScript, React, Next.js, ',
                },
                {
                  category: 'Backend',
                  skills: 'Node.js, Python, PHP',
                },
                {
                  category: 'Database',
                  skills: 'MySQL, PostgreSQL, MongoDB, Firebase',
                },
                {
                  category: 'Tools',
                  skills: 'Git, GitHub, VS Code ',
                },
              ].map((skill, index) => (
                <GlassCard key={index} className="p-6">
                  <h3 className="font-bold text-foreground mb-2">{skill.category}</h3>
                  <p className="text-sm text-foreground/70">{skill.skills}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          
          {/* Projects Highlight */}
          <GlassCard className="p-8 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border-blue-500/50">
            <h2 className="text-2xl font-bold mb-4">Notable Projects</h2>
            <ul className="space-y-3 text-foreground/70 text-sm">
              <li>
                <span className="font-semibold text-foreground">Sari-Sari Store Management System</span> - Web-based system with inventory management and backend API development using PHP, MySQL, Node.js, and Express
  </li>
              <li>
                <span className="font-semibold text-foreground">Boarding House Management System</span> - Web application with UI/UX design in Figma and full system development for boarding house operations and workflows
              </li>
              
            </ul>
          </GlassCard>
        </div>
      </main>
      <Footer />
    </>
  )
}
