import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

export function Card({ children, className = '', hover = false, glow = false, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, scale: 1.005 } : undefined}
      className={cn(
        'relative rounded-2xl border border-white/10 bg-navy-800/60 backdrop-blur-sm p-6',
        glow && 'shadow-lg shadow-emerald-500/5',
        hover && 'cursor-pointer transition-shadow duration-300 hover:shadow-xl hover:shadow-emerald-500/10',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function GlassCard({ children, className = '', ...props }) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function StatCard({ label, value, icon, trend, color = 'emerald' }) {
  const colors = {
    emerald: 'text-emerald-400 bg-emerald-400/10',
    gold: 'text-gold-400 bg-gold-400/10',
    blue: 'text-blue-400 bg-blue-400/10',
  }

  return (
    <Card hover glow>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 font-body">{label}</p>
          <p className="mt-1 text-2xl font-display font-semibold text-white">{value}</p>
          {trend && (
            <p className={cn('mt-1 text-xs', trend > 0 ? 'text-emerald-400' : 'text-red-400')}>
              {trend > 0 ? '+' : ''}{trend}% vs last week
            </p>
          )}
        </div>
        {icon && (
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xl', colors[color])}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}
