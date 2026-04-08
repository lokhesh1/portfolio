import { motion } from 'framer-motion'
import { Code2, Brain, BarChart2, Database, Wrench } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Tag from './Tag'
import data from '../data/data.json'

const iconMap = {
  code: Code2,
  brain: Brain,
  chart: BarChart2,
  database: Database,
  tools: Wrench,
}

const colorMap = [
  { bg: 'bg-primary-500/10', icon: 'text-primary-400', border: 'border-primary-500/20', tag: 'default' },
  { bg: 'bg-violet-500/10', icon: 'text-violet-400', border: 'border-violet-500/20', tag: 'violet' },
  { bg: 'bg-cyan-500/10', icon: 'text-cyan-400', border: 'border-cyan-500/20', tag: 'cyan' },
  { bg: 'bg-emerald-500/10', icon: 'text-emerald-400', border: 'border-emerald-500/20', tag: 'emerald' },
  { bg: 'bg-amber-500/10', icon: 'text-amber-400', border: 'border-amber-500/20', tag: 'amber' },
]

export default function Skills() {
  const { skills } = data

  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionHeader
          label="Technical Skills"
          title="Tools & Technologies"
          subtitle="A curated stack for AI research, data engineering, and production systems."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || Code2
            const color = colorMap[i % colorMap.length]

            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`bg-glass rounded-xl p-5 border ${color.border} hover:glow-sm transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-lg ${color.bg} flex items-center justify-center`}>
                    <Icon size={18} className={color.icon} />
                  </div>
                  <h3 className="font-semibold text-white text-sm">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <Tag key={item} variant={color.tag} size="sm">{item}</Tag>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
