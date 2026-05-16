'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GlassCard from '@/components/GlassCard'
import { Mail, Linkedin, Github, MapPin } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'timaanreygerald@example.com',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=timaanreygerald@example.com'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: '/in/rey-gerald-timaan',
      href: 'https://linkedin.com',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '/reygeraldtimaan',
      href: 'https://github.com',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bohol, Philippines',
      href: '#',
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
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-foreground/60 max-w-2xl">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you. Reach out anytime!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-6">Send Me a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-100">
                  Thank you for your message! I&apos;ll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass rounded-lg bg-white/10 border border-white/20 focus:border-primary focus:outline-none focus:bg-white/15 smooth-transition"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass rounded-lg bg-white/10 border border-white/20 focus:border-primary focus:outline-none focus:bg-white/15 smooth-transition"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass rounded-lg bg-white/10 border border-white/20 focus:border-primary focus:outline-none focus:bg-white/15 smooth-transition"
                    placeholder="Project Collaboration"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 glass rounded-lg bg-white/10 border border-white/20 focus:border-primary focus:outline-none focus:bg-white/15 smooth-transition resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold smooth-transition hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </GlassCard>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              </div>

              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <GlassCard key={index} className="p-6">
                    <a
                      href={info.href}
                      className="flex items-start gap-4 group hover:scale-105 smooth-transition"
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 smooth-transition">
                        <Icon size={24} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{info.label}</h3>
                        <p className="text-foreground/60 group-hover:text-foreground smooth-transition">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  </GlassCard>
                )
              })}

              {/* Availability */}
              <GlassCard className="p-6 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border-blue-500/50">
                <h3 className="font-semibold text-foreground mb-2">Availability</h3>
                <p className="text-foreground/70">
                  Open for collaborations and freelance opportunities. Response time: 24-48 hours.
                </p>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
