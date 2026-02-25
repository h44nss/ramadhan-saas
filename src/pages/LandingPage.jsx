import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useCountdown } from '@/hooks'
import { usePrayerStore } from '@/store/prayerStore'
import { formatTime } from '@/utils/helpers'

const FEATURES = [
  {
    icon: '🕌',
    title: 'Live Prayer Times',
    desc: 'Auto-detect your location for precise prayer schedules. Hijri calendar integrated.',
  },
  {
    icon: '📿',
    title: 'Ibadah Tracker',
    desc: 'Track your daily acts of worship with streaks, heatmaps, and progress analytics.',
  },
  {
    icon: '📖',
    title: 'Islamic Articles',
    desc: 'Curated Ramadan content to inspire and guide your spiritual journey.',
  },
  {
    icon: '💝',
    title: 'Easy Donations',
    desc: 'Give sadaqah seamlessly with a full donation history and impact tracking.',
  },
]

function LanternSVG({ className }) {
  return (
    <svg viewBox="0 0 80 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="0" x2="40" y2="15" stroke="#fbbf24" strokeWidth="2"/>
      <path d="M25 15 Q40 12 55 15 L60 25 H20 Z" fill="#d97706" opacity="0.9"/>
      <rect x="18" y="25" width="44" height="80" rx="4" fill="#92400e" opacity="0.8"/>
      <rect x="22" y="29" width="36" height="72" rx="2" fill="#fbbf24" opacity="0.15"/>
      <path d="M18 35 H62 M18 55 H62 M18 75 H62 M18 95 H62" stroke="#fbbf24" strokeWidth="0.5" opacity="0.4"/>
      <path d="M20 25 L18 35 M60 25 L62 35" stroke="#d97706" strokeWidth="1"/>
      <path d="M30 105 Q40 115 50 105 L55 125 H25 Z" fill="#d97706" opacity="0.9"/>
      <ellipse cx="40" cy="70" rx="12" ry="20" fill="#fcd34d" opacity="0.2"/>
      <ellipse cx="40" cy="65" rx="5" ry="8" fill="#fcd34d" opacity="0.6"/>
    </svg>
  )
}

export default function LandingPage() {
  const { timings, city, fetchPrayerTimes } = usePrayerStore()
  const maghribCountdown = useCountdown(timings?.Maghrib)
  const [stars, setStars] = useState([])

  useEffect(() => {
    fetchPrayerTimes()
    setStars(Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 60,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 4,
    })))
  }, [])

  return (
    <div className="min-h-screen bg-navy-950 font-body overflow-x-hidden">
      {/* Stars */}
      <div className="fixed inset-0 pointer-events-none">
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 3 + star.delay, repeat: Infinity, delay: star.delay }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-lg">☽</div>
          <span className="font-display font-bold text-white text-xl">NurPath</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/auth/login"
            className="text-gray-400 hover:text-white text-sm transition-colors px-4 py-2 rounded-xl hover:bg-white/5"
          >
            Sign In
          </Link>
          <Link
            to="/auth/register"
            className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm px-5 py-2 rounded-xl font-medium transition-all duration-200 shadow-lg shadow-emerald-500/25"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 md:px-12 py-20">
        {/* Background gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />
          <div className="absolute top-20 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
        </div>

        {/* Islamic geometric top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

        {/* Lanterns */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 left-8 hidden md:block"
        >
          <LanternSVG className="w-12 h-20 opacity-40" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-gold-400/10 rounded-full blur-xl" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-6 right-10 hidden md:block"
        >
          <LanternSVG className="w-10 h-16 opacity-30" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-gold-400/10 rounded-full blur-xl" />
        </motion.div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Ramadan tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 text-sm font-medium mb-8"
          >
            <span>✨</span>
            Ramadan Kareem 1447H
            <span>✨</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
          >
            Your Premium
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
              Ramadan
            </span>{' '}
            Companion
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Track your ibadah, follow prayer times, read curated Islamic content,
            and give sadaqah — all in one beautiful, modern dashboard.
          </motion.p>

          {/* Countdown to Maghrib */}
          {maghribCountdown && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45 }}
              className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-navy-800/80 border border-white/10 mb-10 backdrop-blur-sm"
            >
              <div className="text-left">
                <p className="text-xs text-gray-500 font-body mb-1">Iftar in ({city})</p>
                <div className="flex items-baseline gap-1">
                  {[
                    maghribCountdown.hours,
                    maghribCountdown.minutes,
                    maghribCountdown.seconds,
                  ].map((val, i) => (
                    <span key={i} className="flex items-baseline gap-1">
                      <span className="text-2xl font-mono font-bold text-emerald-400">
                        {String(val).padStart(2, '0')}
                      </span>
                      {i < 2 && <span className="text-gray-600 font-bold">:</span>}
                    </span>
                  ))}
                </div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-left">
                <p className="text-xs text-gray-500 mb-1">Maghrib</p>
                <p className="text-sm font-mono font-bold text-white">
                  {formatTime(timings?.Maghrib)}
                </p>
              </div>
            </motion.div>
          )}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <Link
              to="/auth/register"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40"
            >
              Begin Your Journey
              <span>→</span>
            </Link>
            <Link
              to="/auth/login"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white px-8 py-4 rounded-xl font-medium text-lg transition-all hover:bg-white/5 border border-white/10"
            >
              Sign In
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-12 py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/50 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-emerald-400 text-sm font-medium mb-3 tracking-widest uppercase">Features</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              Everything for a blessed Ramadan
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative p-6 rounded-2xl bg-navy-800/60 border border-white/10 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400 text-sm">
                  →
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-navy-800/60 backdrop-blur-sm p-12"
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
          </div>

          <p className="text-gold-400 font-display italic text-lg mb-4">
            "Whoever fasts during Ramadan out of sincere faith..."
          </p>
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Start your Ramadan journey today
          </h2>
          <p className="text-gray-400 mb-8">
            Join thousands of Muslims using NurPath to make the most of this blessed month.
          </p>
          <Link
            to="/auth/register"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-xl shadow-emerald-500/25"
          >
            Create Free Account ✨
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 md:px-12 py-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="text-xl">☽</span>
          <span className="font-display font-bold text-white">NurPath</span>
        </div>
        <p className="text-gray-600 text-sm">
          © 2025 NurPath. Built with love for the Ummah.
        </p>
        <p className="text-gold-400/60 text-xs mt-2 font-display italic">
          رَبَّنَا تَقَبَّلْ مِنَّا — O Lord, accept from us.
        </p>
      </footer>
    </div>
  )
}
