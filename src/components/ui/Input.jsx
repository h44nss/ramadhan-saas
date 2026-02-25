import { cn } from '@/utils/helpers'

export function Input({ label, error, className = '', icon, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-gray-300 font-body">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            {icon}
          </div>
        )}
        <input
          className={cn(
            'w-full rounded-xl border bg-navy-800 px-4 py-3 text-sm text-white placeholder-gray-500 transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:border-transparent',
            error
              ? 'border-red-500/50 focus:ring-red-500/30'
              : 'border-white/10 focus:ring-emerald-500/30 hover:border-white/20',
            icon && 'pl-10',
            'font-body',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-red-400 font-body">{error}</p>
      )}
    </div>
  )
}

export function Textarea({ label, error, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-gray-300 font-body">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full rounded-xl border bg-navy-800 px-4 py-3 text-sm text-white placeholder-gray-500 transition-all duration-200 resize-none',
          'focus:outline-none focus:ring-2 focus:border-transparent',
          error
            ? 'border-red-500/50 focus:ring-red-500/30'
            : 'border-white/10 focus:ring-emerald-500/30 hover:border-white/20',
          'font-body',
          className
        )}
        rows={4}
        {...props}
      />
      {error && (
        <p className="text-xs text-red-400 font-body">{error}</p>
      )}
    </div>
  )
}

export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-gray-300 font-body">
          {label}
        </label>
      )}
      <select
        className={cn(
          'w-full rounded-xl border bg-navy-800 px-4 py-3 text-sm text-white transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:border-transparent',
          error
            ? 'border-red-500/50 focus:ring-red-500/30'
            : 'border-white/10 focus:ring-emerald-500/30',
          'font-body',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="text-xs text-red-400 font-body">{error}</p>
      )}
    </div>
  )
}
