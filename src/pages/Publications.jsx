import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PublicationCard from '../components/PublicationCard'
import FilterBar from '../components/FilterBar'
import data from '../data/data.json'

export default function Publications() {
  const { publications } = data
  const [search, setSearch] = useState('')
  const [activeYear, setActiveYear] = useState(null)
  const [activeKeyword, setActiveKeyword] = useState(null)

  const years = useMemo(() =>
    [...new Set(publications.map(p => p.year))].sort((a, b) => b - a),
    []
  )

  const allKeywords = useMemo(() =>
    [...new Set(publications.flatMap(p => p.keywords))].sort(),
    []
  )

  const filtered = useMemo(() => {
    return publications
      .filter(p => {
        const q = search.toLowerCase()
        const matchSearch = !search ||
          p.title.toLowerCase().includes(q) ||
          p.authors.some(a => a.toLowerCase().includes(q)) ||
          p.keywords.some(k => k.toLowerCase().includes(q)) ||
          p.venue.toLowerCase().includes(q)
        const matchYear = !activeYear || p.year === activeYear
        const matchKeyword = !activeKeyword || p.keywords.includes(activeKeyword)
        return matchSearch && matchYear && matchKeyword
      })
      .sort((a, b) => b.year - a.year)
  }, [search, activeYear, activeKeyword])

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
              <div className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center">
                <BookOpen size={20} className="text-primary-400" />
              </div>
              <span className="text-xs font-mono tracking-widest uppercase text-primary-400">Research Output</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
              Publications
            </h1>
            <p className="text-gray-400 max-w-2xl">
              Peer-reviewed research in brain-computer interfaces, deep learning architectures, and remote sensing.
              Sorted by year (latest first).
            </p>
          </motion.div>

          <div className="flex gap-4 mt-6">
            <div className="text-center px-4 py-2 bg-glass rounded-lg">
              <p className="text-xl font-bold text-primary-400">{publications.length}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
            <div className="text-center px-4 py-2 bg-glass rounded-lg">
              <p className="text-xl font-bold text-amber-400">{publications.filter(p => p.selected).length}</p>
              <p className="text-xs text-gray-500">Featured</p>
            </div>
            <div className="text-center px-4 py-2 bg-glass rounded-lg">
              <p className="text-xl font-bold text-cyan-400">{[...new Set(publications.map(p => p.venue))].length}</p>
              <p className="text-xs text-gray-500">Venues</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-glass rounded-2xl p-5 mb-8">
          <FilterBar
            search={search}
            onSearch={setSearch}
            activeYear={activeYear}
            years={years}
            onYearChange={setActiveYear}
            activeKeyword={activeKeyword}
            keywords={allKeywords}
            onKeywordChange={setActiveKeyword}
          />
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            Showing <span className="text-white font-medium">{filtered.length}</span> of{' '}
            <span className="text-white font-medium">{publications.length}</span> publications
          </p>
        </div>

        {/* Publication list */}
        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((pub, i) => (
              <PublicationCard key={pub.id} pub={pub} index={i} />
            ))
          ) : (
            <div className="text-center py-16 text-gray-500">
              <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
              <p>No publications match your filters.</p>
              <button
                onClick={() => { setSearch(''); setActiveYear(null); setActiveKeyword(null) }}
                className="mt-3 text-primary-400 text-sm hover:text-primary-300 transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
