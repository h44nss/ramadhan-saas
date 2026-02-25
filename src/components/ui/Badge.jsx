import { cn } from '@/utils/helpers'

const variants = {
  emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  gold: 'bg-gold-500/20 text-gold-400 border-gold-500/30',
  blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  red: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export function Badge({ children, variant = 'emerald', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border font-body',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

export function Tag({ children, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 font-body',
        active
          ? 'bg-emerald-500 text-white'
          : 'bg-navy-700 text-gray-400 hover:bg-navy-600 hover:text-white border border-white/10'
      )}
    >
      {children}
    </button>
  )
}

export function ProgressBar({ value, max = 100, color = 'emerald', label, showPercent = false }) {
  const percent = Math.min((value / max) * 100, 100)
  const colors = {
    emerald: 'bg-emerald-500',
    gold: 'bg-gold-500',
    blue: 'bg-blue-500',
  }

  return (
    <div className="space-y-1">
      {(label || showPercent) && (
        <div className="flex justify-between text-xs text-gray-400 font-body">
          {label && <span>{label}</span>}
          {showPercent && <span>{Math.round(percent)}%</span>}
        </div>
      )}
      <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', colors[color])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
