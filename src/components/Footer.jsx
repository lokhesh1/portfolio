import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'
import data from '../data/data.json'

export default function Footer() {
  const { contact, personal_info } = data
  return (
    <footer className="border-t border-white/5 bg-dark-800/50">
      <div className="container-max px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center text-white font-bold text-sm">
              L
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{personal_info.name}</p>
              <p className="text-xs text-gray-500">{personal_info.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-gray-300 transition-colors px-2">Home</Link>
            <Link to="/publications" className="hover:text-gray-300 transition-colors px-2">Publications</Link>
            <Link to="/patents" className="hover:text-gray-300 transition-colors px-2">Patents</Link>
          </div>

          <div className="flex items-center gap-3">
            <a href={contact.github} target="_blank" rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
              <Github size={18} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${contact.email}`}
              className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} {personal_info.name}. Built with React + Tailwind + Framer Motion.
        </div>
      </div>
    </footer>
  )
}
