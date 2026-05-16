import Link from 'next/link'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GlassCard from '@/components/GlassCard'
import { projects } from '@/data/projects'

export default function Home() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Rey Gerald Timaan</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 mb-8">
              Computer Science Student | Full Stack Developer | Problem Solver
            </p>
            <p className="text-lg text-foreground/60 mb-12 max-w-2xl mx-auto">
              Building innovative solutions with modern web technologies. Passionate about creating elegant, scalable applications that make a difference.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold smooth-transition hover:scale-105"
              >
                View My Work
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 glass hover:bg-white/10 rounded-lg font-semibold smooth-transition"
              >
                Get In Touch
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 glass flex items-center justify-center hover:bg-primary/20 smooth-transition"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 glass flex items-center justify-center hover:bg-primary/20 smooth-transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:rey@example.com"
                className="w-12 h-12 glass flex items-center justify-center hover:bg-primary/20 smooth-transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="max-w-6xl mx-auto px-4 py-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-foreground/60">
              A selection of my recent work and side projects
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {featuredProjects.map((project) => (
              <GlassCard
                key={project.id}
                className="p-6 group cursor-pointer hover:shadow-2xl"
              >
                <div className="mb-4 text-4xl">📊</div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-foreground/60 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs bg-primary/20 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-primary hover:text-accent smooth-transition font-semibold"
          >
            View All Projects
            <ArrowRight size={20} />
          </Link>
        </section>

        {/* About Preview */}
        <section className="max-w-6xl mx-auto px-4 py-20">
          <GlassCard className="p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              I&apos;m a Computer Science student with a passion for building beautiful, functional web applications. With expertise in modern web technologies and a strong foundation in computer science principles, I create solutions that are both elegant and practical.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, or collaborating with teams on innovative solutions.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg smooth-transition font-semibold"
            >
              Learn More About Me
              <ArrowRight size={18} />
            </Link>
          </GlassCard>
        </section>
      </main>
      <Footer />
    </>
  )
}
