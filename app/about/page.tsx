import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GlassCard from '@/components/GlassCard'
import Image from 'next/image'

export const metadata = {
  title: 'About - Rey Gerald Timaan',
  description: 'Learn more about my background and journey',
}

export default function AboutPage() {
  const achievements = [
    { title: 'Projects Completed', value: '10+' },
    { title: 'Years Coding', value: '3+' },
    { title: 'Tech Skills', value: '15+' },
    { title: 'Currently At', value: 'UB' },
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-foreground/60">
              Get to know my journey and passion for building great products
            </p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Bio */}
            <div className="md:col-span-2">
              <GlassCard className="p-8">
                <h2 className="text-3xl font-bold mb-6">Who I Am</h2>
                <div className="space-y-4 text-foreground/70 leading-relaxed">
                  <p>
                    I&apos;m Rey Gerald, a Computer Science student at University of Bohol. I started learning to code because I wanted to build things that actually work, and I haven&apos;t stopped since.
                  </p>
                  <p>
                    I spend a lot of time building web applications with React, Next.js, and Node.js. I like working on full-stack projects where I can touch both the frontend and backend, because understanding the whole picture helps me build better solutions.
                  </p>
                  <p>
                    When I&apos;m not coding, I&apos;m checking out what&apos;s new in tech or helping others learn. I believe in learning by doing, which is why most of my skills come from working on real projects rather than just courses.
                  </p>
                  <p>
                    My goal is to build products that solve real problems and make people&apos;s lives easier. That&apos;s what drives me every day.
                  </p>
                </div>
              </GlassCard>
            </div>

            {/* Profile & Stats */}
            <div className="space-y-4">
              <GlassCard className="p-6 flex flex-col items-center justify-center">
                <div className="relative w-40 h-40 mb-4">
                  <Image
                    src="/profile.jpg"
                    alt="Rey Gerald"
                    width={160}
                    height={170}
                    className="w-full h-full object-cover"
                    
                  />
                </div>
                <h3 className="text-xl font-bold text-center">Rey Gerald Timaan</h3>
                <p className="text-foreground/60 text-center text-sm">CS Student | Developer</p>
              </GlassCard>
              {achievements.map((achievement, index) => (
                <GlassCard key={index} className="p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {achievement.value}
                  </div>
                  <p className="text-foreground/70 text-sm">{achievement.title}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="text-3xl font-bold mb-8">
              What I <span className="gradient-text">Value</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Build Smart',
                  description: 'I focus on writing clean, thoughtful code that’s easy to read, maintain, and improve over time. Not just something that works today, but something built to last and grow with the project.',
                },
                {
                  title: 'Never Stop Learning',
                  description: 'Tech changes fast. I stay sharp by building projects, reading documentation, and learning from other developers.',
                },
                {
                  title: 'Work Well Together',
                  description: 'The best ideas come from working with smart people. I communicate clearly and listen to different perspectives.',
                },
              ].map((value, index) => (
                <GlassCard key={index} className="p-6">
                  <h3 className="text-xl font-bold mb-3 gradient-text">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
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
