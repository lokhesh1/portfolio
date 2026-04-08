import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ChevronDown, BookOpen, Star } from 'lucide-react'
import Tag from './Tag'

export default function PublicationCard({ pub, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className={`publication-card ${pub.selected ? 'selected' : ''} bg-glass rounded-xl p-5 transition-all duration-300`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <BookOpen size={12} />
            {pub.venue}
          </span>
          <span className="text-xs font-mono font-semibold text-primary-400 bg-primary-500/10 px-2 py-0.5 rounded">
            {pub.year}
          </span>
          {pub.selected && (
            <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              <Star size={10} className="fill-amber-400" /> Featured
            </span>
          )}
        </div>
        <a
          href={pub.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-primary-400 hover:text-primary-300 font-medium whitespace-nowrap transition-colors flex-shrink-0"
        >
          IEEE <ExternalLink size={11} />
        </a>
      </div>

      {/* Title */}
      <h3 className="font-bold text-white text-base leading-snug mb-2 hover:text-primary-200 transition-colors">
        {pub.title}
      </h3>

      {/* Authors */}
      <p className="text-sm text-gray-500 italic mb-3">
        {pub.authors.join(', ')}
      </p>

      {/* Keywords */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {pub.keywords.map(kw => (
          <Tag key={kw} variant="default" size="xs">{kw}</Tag>
        ))}
      </div>

      {/* Expandable abstract */}
      <div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
          {expanded ? 'Hide' : 'Show'} Abstract
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="text-sm text-gray-400 leading-relaxed mt-3 pt-3 border-t border-white/5">
                {pub.abstract}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DOI footer */}
      <div className="mt-3 pt-3 border-t border-white/5">
        <span className="text-xs text-gray-700 font-mono">doi: {pub.doi}</span>
      </div>
    </motion.article>
  )
}
