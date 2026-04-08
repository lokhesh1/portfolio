import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import data from '../data/data.json'

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    getValue: (c) => c.email,
    getHref: (c) => `mailto:${c.email}`,
    color: 'text-primary-400',
    bg: 'bg-primary-500/10',
  },
  {
    icon: Github,
    label: 'GitHub',
    getValue: (c) => 'github.com/lokhesh1',
    getHref: (c) => c.github,
    color: 'text-white',
    bg: 'bg-white/5',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    getValue: (c) => 'Lokhesh-I-L',
    getHref: (c) => c.linkedin,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: Phone,
    label: 'Phone',
    getValue: (c) => c.phone,
    getHref: (c) => `tel:${c.phone}`,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
]

export default function Contact() {
  const { contact } = data

  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <SectionHeader
          label="Contact"
          title="Let's Connect"
          subtitle="Open to research collaborations, internship opportunities, and interesting conversations about AI."
          align="center"
        />

        <div className="max-w-2xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {contactItems.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={item.label}
                  href={item.getHref(contact)}
                  target={item.label !== 'Email' && item.label !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center gap-4 bg-glass rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-200"
                >
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} className={item.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
                    <p className="text-sm text-white font-medium truncate">{item.getValue(contact)}</p>
                  </div>
                  <ArrowUpRight size={14} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
                </motion.a>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center p-6 bg-glass rounded-2xl border border-primary-500/10"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <MapPin size={16} className="text-primary-400" />
              <span className="text-sm text-gray-400">{contact.location}</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Currently seeking research internships in AI/ML. Available for remote collaborations worldwide.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
