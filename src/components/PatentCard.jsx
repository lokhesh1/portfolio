import { motion } from 'framer-motion'
import { ExternalLink, Shield, Hash, Users, Calendar } from 'lucide-react'

const statusConfig = {
  published: {
    label: 'Filed & Published',
    class: 'badge-published',
    dot: 'bg-emerald-400',
  },
  filed: {
    label: 'Filed',
    class: 'badge-filed',
    dot: 'bg-amber-400',
  },
  granted: {
    label: 'Granted',
    class: 'badge-granted',
    dot: 'bg-cyan-400',
  },
}

export default function PatentCard({ patent, index }) {
  const status = statusConfig[patent.status] || statusConfig.filed

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -3 }}
      className="group bg-glass rounded-2xl p-6 border border-white/5 hover:border-violet-500/20 hover:glow-sm transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
          <Shield size={20} className="text-violet-400" />
        </div>
        <span className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${status.class}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot} animate-pulse`} />
          {status.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-bold text-white text-lg leading-snug mb-4 group-hover:text-violet-200 transition-colors">
        {patent.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-400 leading-relaxed mb-5">
        {patent.description}
      </p>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="flex items-start gap-2">
          <Hash size={13} className="text-gray-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600 mb-0.5">Patent No.</p>
            <p className="text-xs text-white font-mono font-medium">{patent.patent_number}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Calendar size={13} className="text-gray-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600 mb-0.5">Filed</p>
            <p className="text-xs text-white font-medium">{patent.year}</p>
          </div>
        </div>
        <div className="flex items-start gap-2 col-span-2">
          <Users size={13} className="text-gray-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600 mb-0.5">Inventors</p>
            <p className="text-xs text-white">{patent.inventors.join(', ')}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      {patent.link && (
        <div className="pt-4 border-t border-white/5">
          <a
            href={patent.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
          >
            View Patent <ExternalLink size={12} />
          </a>
        </div>
      )}
    </motion.article>
  )
}
