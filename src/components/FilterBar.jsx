import { Search, X } from 'lucide-react'

export default function FilterBar({ search, onSearch, activeYear, years, onYearChange, activeKeyword, keywords, onKeywordChange }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search by title, author, keyword..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-dark-600 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:bg-dark-700 transition-all"
        />
        {search && (
          <button onClick={() => onSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Year Filter */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs text-gray-500 font-medium mr-1">Year:</span>
        <button
          onClick={() => onYearChange(null)}
          className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
            activeYear === null
              ? 'bg-primary-500 text-white'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          All
        </button>
        {years.map(year => (
          <button
            key={year}
            onClick={() => onYearChange(year)}
            className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
              activeYear === year
                ? 'bg-primary-500 text-white'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      {/* Keyword Filter */}
      {keywords && keywords.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-gray-500 font-medium mr-1">Topic:</span>
          <button
            onClick={() => onKeywordChange(null)}
            className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
              activeKeyword === null
                ? 'bg-violet-500 text-white'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            All
          </button>
          {keywords.map(kw => (
            <button
              key={kw}
              onClick={() => onKeywordChange(kw)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                activeKeyword === kw
                  ? 'bg-violet-500 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {kw}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
