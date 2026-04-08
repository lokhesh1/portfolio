import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react'
import SectionHeader from './SectionHeader'
import data from '../data/data.json'

export default function About() {
  const { personal_info, education } = data
  const edu = education[0]

  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <SectionHeader
          label="About Me"
          title="Bridging research & engineering"
          subtitle={personal_info.summary}
        />

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
                <GraduationCap size={20} className="text-primary-400" />
              </div>
              <h3 className="font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-1">
              <p className="font-semibold text-white">{edu.institution}</p>
              <p className="text-primary-300 text-sm">{edu.degree}</p>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <MapPin size={12} /> {edu.location}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Calendar size={12} /> {edu.start} – {edu.end}
                </span>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                <span className="text-emerald-400 font-mono font-bold text-sm">{edu.cgpa}</span>
                <span className="text-xs text-gray-500">CGPA</span>
              </div>
            </div>
          </motion.div>

          {/* Research Focus Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                <BookOpen size={20} className="text-violet-400" />
              </div>
              <h3 className="font-semibold text-white">Research Focus</h3>
            </div>

            <div className="space-y-3">
              {[
                { area: 'Brain-Computer Interface (BCI)', desc: 'EEG signal decoding & classification' },
                { area: 'Remote Sensing & CV', desc: 'Satellite imagery change detection' },
                { area: 'Multimodal AI', desc: 'Vision-language models for real-world applications' },
                { area: 'Contrastive Learning', desc: 'Self-supervised representation learning' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                  <div>
                    <span className="text-sm text-white font-medium">{item.area}</span>
                    <span className="text-xs text-gray-500 ml-2">— {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
