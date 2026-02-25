import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { usePrayerStore } from '@/store/prayerStore'
import { useAuthStore } from '@/store/authStore'
import { formatTime } from '@/utils/helpers'
import { useCountdown } from '@/hooks'

export function Topbar({ toggleMobile }) {
  const { timings, getNextPrayer } = usePrayerStore()
  const { profile } = useAuthStore()
  const nextPrayer = getNextPrayer()
  const countdown = useCountdown(nextPrayer?.time)

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'صباح الخير'
    if (h < 17) return 'مساء الخير'
    return 'مساء النور'
  }

  return (
    <header className="h-16 bg-navy-900/80 backdrop-blur-sm border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Mobile menu button */}
      <button
        className="lg:hidden text-gray-400 hover:text-white transition-colors"
        onClick={toggleMobile}
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="hidden lg:flex items-center gap-2">
        <span className="text-gray-400 text-sm font-body">Ramadan Kareem — </span>
        <span className="text-gold-400 text-sm font-display italic">{greeting()}</span>
      </div>

      {/* Next prayer countdown */}
      {nextPrayer && countdown && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-xs text-emerald-400 font-body">Next: {nextPrayer.name}</span>
          <span className="text-sm font-mono font-bold text-white">
            {String(countdown.hours).padStart(2, '0')}:
            {String(countdown.minutes).padStart(2, '0')}:
            {String(countdown.seconds).padStart(2, '0')}
          </span>
        </div>
      )}

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <NavLink
          to="/profile"
          className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-sm font-bold text-emerald-400 hover:bg-emerald-500/30 transition-colors font-display"
        >
          {profile?.full_name?.[0]?.toUpperCase() || '?'}
        </NavLink>
      </div>
    </header>
  )
}
