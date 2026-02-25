import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { useAuthStore } from '@/store/authStore'
import { useIbadahStore } from '@/store/ibadahStore'
import { usePrayerStore } from '@/store/prayerStore'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, GlassCard } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/Badge'
import { formatTime, getRamadanDay } from '@/utils/helpers'
import { useCountdown } from '@/hooks'

const QUICK_STATS = [
  { label: 'Fasting', icon: '🌙', field: 'fasting' },
  { label: 'Fajr', icon: '🌅', field: 'fajr' },
  { label: 'Taraweeh', icon: '🕌', field: 'taraweeh' },
  { label: 'Quran', icon: '📖', field: 'quran_pages' },
]

export default function DashboardPage() {
  const { user, profile } = useAuthStore()
  const { todayLog, streak, fetchTodayLog, monthLogs, fetchMonthLogs, getCompletionScore } = useIbadahStore()
  const { timings, hijriDate, fetchPrayerTimes, getCurrentPrayer, getNextPrayer, city } = usePrayerStore()
  const nextPrayer = getNextPrayer()
  const countdown = useCountdown(nextPrayer?.time)
  const score = getCompletionScore(todayLog)

  useEffect(() => {
    if (user) {
      fetchTodayLog(user.id)
      const now = new Date()
      fetchMonthLogs(user.id, now.getFullYear(), now.getMonth() + 1)
    }
    fetchPrayerTimes()
  }, [user])

  const today = format(new Date(), 'EEEE, MMMM d')
  const ramadanDay = getRamadanDay()
  const greeting = profile?.full_name?.split(' ')[0] || 'Friend'

  const prayers = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
  const currentPrayer = getCurrentPrayer()

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <p className="text-gold-400 font-display italic text-sm mb-1">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
            <h1 className="font-display text-3xl font-bold text-white">
              Ramadan Kareem, {greeting} 🌙
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              {today} · Day {ramadanDay} of Ramadan
              {hijriDate && ` · ${hijriDate.day} ${hijriDate.month.en} ${hijriDate.year}H`}
            </p>
          </motion.div>

          {streak > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500/10 border border-gold-500/20"
            >
              <span className="text-xl">🔥</span>
              <div>
                <p className="text-gold-400 font-bold font-display">{streak} day streak</p>
                <p className="text-gold-600 text-xs">Keep it up!</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's Ibadah Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-xl font-semibold text-white">Today's Ibadah</h2>
                  <p className="text-gray-500 text-sm">{format(new Date(), 'EEEE, MMM d')}</p>
                </div>
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" fill="none" stroke="#1a2d55" strokeWidth="3" />
                    <circle
                      cx="18" cy="18" r="15" fill="none"
                      stroke="#10b981" strokeWidth="3"
                      strokeDasharray={`${score * 0.942} 94.2`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-emerald-400">{score}%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {QUICK_STATS.map(stat => {
                  const value = todayLog?.[stat.field]
                  const isChecked = typeof value === 'boolean' ? value : value > 0
                  return (
                    <div
                      key={stat.field}
                      className={`p-3 rounded-xl border text-center transition-all duration-300 ${
                        isChecked
                          ? 'bg-emerald-500/10 border-emerald-500/30'
                          : 'bg-navy-700/50 border-white/5'
                      }`}
                    >
                      <span className="text-2xl">{stat.icon}</span>
                      <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                      {stat.field === 'quran_pages' ? (
                        <p className="text-emerald-400 text-sm font-bold">{value || 0}p</p>
                      ) : (
                        <p className={`text-xs font-semibold mt-0.5 ${isChecked ? 'text-emerald-400' : 'text-gray-600'}`}>
                          {isChecked ? '✓ Done' : '○ Pending'}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>

              <Link
                to="/ibadah"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all font-medium text-sm"
              >
                Open Ibadah Tracker →
              </Link>
            </Card>
          </motion.div>

          {/* Next Prayer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold text-white">Next Prayer</h2>
                <span className="text-xs text-gray-500 border border-white/10 rounded-lg px-2 py-1">{city}</span>
              </div>

              {nextPrayer && countdown ? (
                <div className="flex-1 flex flex-col items-center justify-center py-6">
                  <p className="text-gray-400 text-sm mb-2">{nextPrayer.name} in</p>
                  <div className="font-mono text-5xl font-bold text-white mb-1">
                    {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-2xl text-gray-500">
                    :{String(countdown.seconds).padStart(2, '0')}
                  </div>
                  <p className="text-emerald-400 text-sm mt-4">{formatTime(timings?.[nextPrayer.name])}</p>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-gray-500 text-sm">Loading...</p>
                </div>
              )}

              <div className="space-y-2">
                {prayers.filter(p => timings?.[p]).map(prayer => (
                  <div
                    key={prayer}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                      prayer === currentPrayer
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                        : 'text-gray-400'
                    }`}
                  >
                    <span>{prayer}</span>
                    <span className="font-mono">{formatTime(timings[prayer])}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/prayer"
                className="mt-4 text-center text-xs text-gray-500 hover:text-emerald-400 transition-colors"
              >
                View full schedule →
              </Link>
            </GlassCard>
          </motion.div>
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { to: '/prayer', label: 'Prayer Times', icon: '🕌', desc: 'Today\'s schedule' },
            { to: '/ibadah', label: 'Track Ibadah', icon: '📿', desc: 'Log your worship' },
            { to: '/articles', label: 'Articles', icon: '📖', desc: 'Islamic reading' },
            { to: '/donate', label: 'Donate', icon: '💝', desc: 'Give sadaqah' },
          ].map((item) => (
            <Link key={item.to} to={item.to}>
              <Card hover className="text-center h-full">
                <span className="text-3xl block mb-2">{item.icon}</span>
                <p className="font-display font-semibold text-white text-sm">{item.label}</p>
                <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
              </Card>
            </Link>
          ))}
        </motion.div>
      </div>
    </AppLayout>
  )
}
