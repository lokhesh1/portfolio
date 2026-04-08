import { motion } from 'framer-motion'
import { Github, ArrowUpRight, FlaskConical } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Tag from './Tag'
import data from '../data/data.json'

const statusConfig = {
  ongoing: { label: 'Ongoing', class: 'bg-amber-500/15 text-amber-400 border border-amber-500/25' },
  published: { label: 'Published', class: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25' },
  completed: { label: 'Completed', class: 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25' },
}

export default function Projects() {
  const { projects } = data

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <SectionHeader
          label="Research Projects"
          title="What I'm Building"
          subtitle="Applied deep learning research across EEG brain signals and remote sensing."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const status = statusConfig[project.status] || statusConfig.completed
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                className="group bg-glass rounded-2xl p-6 border border-white/5 hover:border-primary-500/30 hover:glow-sm transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <FlaskConical size={20} className="text-primary-400" />
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.class}`}>
                    {status.label}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-white text-lg leading-snug mb-1 group-hover:text-primary-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-gray-500 mb-3 font-mono">{project.subtitle}</p>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {project.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-gray-500">
                      <span className="w-1 h-1 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map(tag => (
                    <Tag key={tag} variant="gray" size="xs">{tag}</Tag>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {project.status === 'published' && (
                    <a
                      href="/publications"
                      className="flex items-center gap-1.5 text-xs text-primary-400 hover:text-primary-300 transition-colors ml-auto"
                    >
                      View Paper <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
