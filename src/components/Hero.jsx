import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, ExternalLink } from 'lucide-react'
import data from '../data/data.json'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function Hero() {
  const { personal_info, contact, publications, patents } = data

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-900/50 to-dark-900" />

      {/* Ambient glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-violet/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-900/20 rounded-full blur-3xl" />

      <div className="container-max relative z-10 px-4 sm:px-6 pt-24 pb-16">
        <div className="max-w-4xl flex flex-col lg:flex-row items-start lg:items-center gap-10">

          {/* Avatar */}
          {personal_info.avatar && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0 lg:order-last"
            >
              <div className="relative w-36 h-36 sm:w-44 sm:h-44">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-violet blur-xl opacity-40 animate-pulse-slow" />
                <img
                  src={personal_info.avatar}
                  alt={personal_info.name}
                  className="relative w-full h-full rounded-2xl object-cover border-2 border-primary-500/30"
                />
              </div>
            </motion.div>
          )}

          <div className="flex-1">
          {/* Status pill */}
          <motion.div
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to research internships
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-7xl font-extrabold leading-none tracking-tight mb-6"
          >
            <span className="text-white">{personal_info.name.split(' ')[0]} </span>
            <span className="text-gradient">{personal_info.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl sm:text-2xl text-gray-300 font-medium mb-4"
          >
            {personal_info.title}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base text-gray-500 max-w-2xl leading-relaxed mb-10 font-mono"
          >
            {personal_info.tagline}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-6 mb-10"
          >
            {[
              { value: publications.length, label: 'Publications', color: 'text-primary-400' },
              { value: patents.length, label: 'Patents Filed', color: 'text-accent-violet' },
              { value: data.projects.length, label: 'Research Projects', color: 'text-accent-cyan' },
              { value: '8.57', label: 'CGPA', color: 'text-accent-emerald' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col">
                <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
                <span className="text-xs text-gray-500 mt-0.5">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium text-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
            >
              <Mail size={16} /> Get in Touch
            </a>
            <a
              href={contact.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium text-sm border border-white/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="/publications"
              className="flex items-center gap-2 px-6 py-3 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 rounded-xl font-medium text-sm border border-violet-500/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              <ExternalLink size={16} /> View Research
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={fadeUp} initial="initial" animate="animate"
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center gap-4"
          >
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
              <Linkedin size={16} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <span className="text-gray-700">·</span>
            <span className="text-sm text-gray-600 font-mono">{contact.email}</span>
          </motion.div>
          </div>{/* end flex-1 */}
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
