import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SkillCard from '@/components/SkillCard'
import GlassCard from '@/components/GlassCard'
import { skills } from '@/data/skills'

export const metadata = {
  title: 'Skills - Rey Gerald Timaan',
  description: 'Technical skills, tools, and areas of expertise',
}

export default function SkillsPage() {
  const certifications = [
    {
      title: 'Web Development Fundamentals',
      issuer: 'Tech Training Institute',
    },
    {
      title: 'React.js Advanced Patterns',
      issuer: 'Online Learning Platform',
    },
    {
      title: 'Full Stack Development',
      issuer: 'Professional Development Course',
    },
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="gradient-text">Skills</span>
            </h1>
            <p className="text-xl text-foreground/60 max-w-2xl">
              A comprehensive overview of my technical expertise, tools, and competencies across different domains.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8">Technical Expertise</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skillGroup, index) => (
                <SkillCard
                  key={index}
                  category={skillGroup.category}
                  items={skillGroup.items}
                />
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8">
              <span className="gradient-text">Certifications</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <GlassCard key={index} className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2">{cert.title}</h3>
                  <p className="text-foreground/60">{cert.issuer}</p>
                </GlassCard>
              ))}
            </div>
          </div>


        </div>
      </main>
      <Footer />
    </>
  )
}
