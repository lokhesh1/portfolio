import { motion } from 'framer-motion'

// Splits "Word1 Word2 Word3" → "Word1 Word2 " plain + "Word3" gradient
function GradientTitle({ title }) {
  const words = title.split(' ')
  if (words.length <= 1) return <>{title}</>
  const last = words[words.length - 1]
  const rest = words.slice(0, -1).join(' ') + ' '
  return (
    <>
      {rest}
      <span className="text-gradient">{last}</span>
    </>
  )
}

export default function SectionHeader({ label, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col gap-3 mb-12 ${alignClass}`}
    >
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-mono font-medium tracking-widest uppercase text-primary-400">
          <span className="w-6 h-px bg-primary-500" />
          {label}
          <span className="w-6 h-px bg-primary-500" />
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
        <GradientTitle title={title} />
      </h2>
      {subtitle && (
        <p className="text-gray-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
