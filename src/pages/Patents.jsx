import { motion } from 'framer-motion'
import { Shield, ArrowLeft, FileCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import PatentCard from '../components/PatentCard'
import data from '../data/data.json'

const statusSummary = {
  published: 0,
  filed: 0,
  granted: 0,
}

export default function Patents() {
  const { patents } = data

  const counts = patents.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1
    return acc
  }, { ...statusSummary })

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container-max px-4 sm:px-6">
        {/* Page header */}
        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                <Shield size={20} className="text-violet-400" />
              </div>
              <span className="text-xs font-mono tracking-widest uppercase text-violet-400">Intellectual Property</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
              Patents
            </h1>
            <p className="text-gray-400 max-w-2xl">
              Filed and published patents in applied AI systems. Covering vision-language integration
              for real-world applications.
            </p>
          </motion.div>

          {/* Status summary */}
          <div className="flex gap-4 mt-6">
            <div className="text-center px-4 py-2 bg-glass rounded-lg">
              <p className="text-xl font-bold text-violet-400">{patents.length}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
            {counts.published > 0 && (
              <div className="text-center px-4 py-2 bg-glass rounded-lg">
                <p className="text-xl font-bold text-emerald-400">{counts.published}</p>
                <p className="text-xs text-gray-500">Published</p>
              </div>
            )}
            {counts.filed > 0 && (
              <div className="text-center px-4 py-2 bg-glass rounded-lg">
                <p className="text-xl font-bold text-amber-400">{counts.filed}</p>
                <p className="text-xs text-gray-500">Filed</p>
              </div>
            )}
            {counts.granted > 0 && (
              <div className="text-center px-4 py-2 bg-glass rounded-lg">
                <p className="text-xl font-bold text-cyan-400">{counts.granted}</p>
                <p className="text-xs text-gray-500">Granted</p>
              </div>
            )}
          </div>
        </div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3 p-4 bg-violet-500/5 border border-violet-500/15 rounded-xl mb-8"
        >
          <FileCheck size={18} className="text-violet-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-400">
            All patents filed with the Indian Patent Office. Patent numbers provided for verification.
            Status reflects the current stage in the patent lifecycle.
          </p>
        </motion.div>

        {/* Patent grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {patents.map((patent, i) => (
            <PatentCard key={patent.id} patent={patent} index={i} />
          ))}
        </div>

        {patents.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <Shield size={40} className="mx-auto mb-3 opacity-30" />
            <p>No patents to display yet.</p>
          </div>
        )}
      </div>
    </main>
  )
}
