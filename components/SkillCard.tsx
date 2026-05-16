import GlassCard from './GlassCard'

interface SkillCardProps {
  category: string
  items: string[]
}

const SkillCard = ({ category, items }: SkillCardProps) => {
  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-bold gradient-text mb-4">{category}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-4 py-2 text-sm font-medium bg-white/5 border border-white/10 rounded-lg text-foreground/90 hover:bg-primary/20 hover:border-primary/50 smooth-transition"
          >
            {item}
          </span>
        ))}
      </div>
    </GlassCard>
  )
}

export default SkillCard
