import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, ArrowRight, Star, BookOpen } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Tag from './Tag'
import data from '../data/data.json'

export default function SelectedPublications() {
  const selected = data.publications.filter(p => p.selected)

  return (
    <section id="publications" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent pointer-events-none" />

      <div className="container-max relative">
        <SectionHeader
          label="Featured Research"
          title="Selected Publications"
          subtitle="Peer-reviewed work in brain-computer interface and remote sensing AI."
        />

        <div className="space-y-5 mb-10">
          {selected.map((pub, i) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="group relative bg-glass rounded-2xl p-6 border-l-4 border-l-primary-500 border-y border-r border-white/5 hover:border-y-primary-500/30 hover:border-r-primary-500/30 hover:glow-sm transition-all duration-300"
            >
              {/* Featured badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-0.5 bg-primary-500/10 rounded-full">
                <Star size={10} className="text-primary-400 fill-primary-400" />
                <span className="text-xs text-primary-400 font-medium">Featured</span>
              </div>

              {/* Authors & venue */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <BookOpen size={12} />
                  {pub.venue}
                </span>
                <span className="text-gray-700">·</span>
                <span className="text-xs font-mono font-medium text-primary-400">{pub.year}</span>
              </div>

              {/* Title */}
              <h3 className="font-bold text-white text-lg leading-snug mb-3 group-hover:text-primary-200 transition-colors pr-20">
                {pub.title}
              </h3>

              {/* Authors */}
              <p className="text-sm text-gray-500 mb-3 italic">
                {pub.authors.join(', ')}
              </p>

              {/* Abstract */}
              <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
                {pub.abstract}
              </p>

              {/* Keywords */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {pub.keywords.map(kw => (
                  <Tag key={kw} variant="default" size="xs">{kw}</Tag>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-xs text-gray-600 font-mono">DOI: {pub.doi}</span>
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-primary-400 hover:text-primary-300 font-medium transition-colors"
                >
                  Read Paper <ExternalLink size={12} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Link
            to="/publications"
            className="group flex items-center gap-2 px-6 py-3 bg-primary-500/10 hover:bg-primary-500/20 text-primary-300 rounded-xl border border-primary-500/20 hover:border-primary-500/40 text-sm font-medium transition-all duration-200"
          >
            View All Publications
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
