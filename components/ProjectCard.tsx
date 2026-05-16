import Image from 'next/image'
import { Github, ExternalLink } from 'lucide-react'
import GlassCard from './GlassCard'

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags: string[]
  github: string
  demo: string
}

const ProjectCard = ({
  title,
  description,
  image,
  tags,
  github,
  demo,
}: ProjectCardProps) => {
  return (
    <GlassCard className="overflow-hidden flex flex-col h-full">
      {/* Image */}
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-foreground/70 text-sm mb-4 flex-grow">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4 border-t border-white/10">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg smooth-transition text-sm font-medium"
          >
            <Github size={16} />
            Code
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-accent/20 hover:bg-accent/30 text-accent rounded-lg smooth-transition text-sm font-medium"
          >
            <ExternalLink size={16} />
            Demo
          </a>
        </div>
      </div>
    </GlassCard>
  )
}

export default ProjectCard
