export default function Tag({ children, variant = 'default', size = 'sm' }) {
  const variants = {
    default: 'bg-primary-500/10 text-primary-300 border border-primary-500/20',
    violet: 'bg-violet-500/10 text-violet-300 border border-violet-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-300 border border-amber-500/20',
    gray: 'bg-white/5 text-gray-400 border border-white/10',
  }

  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  }

  return (
    <span className={`inline-flex items-center rounded-md font-medium ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  )
}
