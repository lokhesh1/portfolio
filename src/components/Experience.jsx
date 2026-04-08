import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import SectionHeader from './SectionHeader'
import data from '../data/data.json'

const issuerColors = {
  'Coursera × Google': 'text-cyan-400',
  'Coursera × Duke University': 'text-blue-400',
  'Oracle': 'text-red-400',
  'Coursera × IBM': 'text-violet-400',
}

export default function Experience() {
  const { achievements } = data

  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <SectionHeader
          label="Certifications"
          title="Continuous Learning"
          subtitle="Industry certifications across cloud computing, data engineering, and AI foundations."
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {achievements.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex items-start gap-4 bg-glass rounded-xl p-5 hover:border-primary-500/20 border border-transparent transition-all duration-300 hover:glow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                <Award size={18} className="text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-white text-sm leading-snug mb-1 group-hover:text-primary-200 transition-colors">
                  {cert.title}
                </h4>
                <p className={`text-xs font-medium ${issuerColors[cert.issuer] || 'text-gray-400'}`}>
                  {cert.issuer}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">{cert.year}</p>
              </div>
              <ExternalLink size={14} className="text-gray-700 group-hover:text-gray-500 transition-colors flex-shrink-0 mt-0.5" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
