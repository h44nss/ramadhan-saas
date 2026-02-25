import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, eachDayOfInterval, startOfMonth, endOfMonth, getDate } from 'date-fns'
import { useAuthStore } from '@/store/authStore'
import { useIbadahStore } from '@/store/ibadahStore'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/Badge'
import toast from 'react-hot-toast'

const IBADAH_ITEMS = [
  { field: 'fasting', label: 'Fasting', icon: '🌙', desc: 'Observed Sawm today', type: 'bool' },
  { field: 'fajr', label: 'Fajr', icon: '🌄', desc: 'Prayed Fajr', type: 'bool' },
  { field: 'dhuhr', label: 'Dhuhr', icon: '☀️', desc: 'Prayed Dhuhr', type: 'bool' },
  { field: 'asr', label: 'Asr', icon: '🌤', desc: 'Prayed Asr', type: 'bool' },
  { field: 'maghrib', label: 'Maghrib', icon: '🌇', desc: 'Prayed Maghrib', type: 'bool' },
  { field: 'isha', label: 'Isha', icon: '🌃', desc: 'Prayed Isha', type: 'bool' },
  { field: 'taraweeh', label: 'Taraweeh', icon: '🕌', desc: 'Prayed Taraweeh', type: 'bool' },
]

function CheckItem({ item, value, onToggle, loading }) {
  const checked = Boolean(value)
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      disabled={loading}
      className={`relative flex items-center gap-3 p-4 rounded-xl border text-left w-full transition-all duration-300 ${
        checked
          ? 'bg-emerald-500/10 border-emerald-500/30 shadow-md shadow-emerald-500/10'
          : 'bg-navy-700/50 border-white/10 hover:border-white/20'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
        checked ? 'bg-emerald-500/20' : 'bg-navy-600'
      }`}>
        {item.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold font-display text-sm ${checked ? 'text-emerald-400' : 'text-white'}`}>
          {item.label}
        </p>
        <p className="text-gray-500 text-xs truncate">{item.desc}</p>
      </div>
      <AnimatePresence mode="wait">
        {checked ? (
          <motion.div
            key="check"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs flex-shrink-0"
          >
            ✓
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="w-6 h-6 rounded-full border-2 border-white/20 flex-shrink-0"
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}

function Heatmap({ logs }) {
  const now = new Date()
  const days = eachDayOfInterval({
    start: startOfMonth(now),
    end: endOfMonth(now),
  })

  const logMap = {}
  logs.forEach(log => {
    logMap[log.date] = log
  })

  const getIntensity = (log) => {
    if (!log) return 0
    const fields = ['fasting', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'taraweeh']
    const done = fields.filter(f => log[f]).length
    return Math.ceil((done / fields.length) * 4)
  }

  const intensityColors = [
    'bg-navy-700 border-white/5',
    'bg-emerald-500/20 border-emerald-500/20',
    'bg-emerald-500/40 border-emerald-500/30',
    'bg-emerald-500/60 border-emerald-500/40',
    'bg-emerald-500 border-emerald-500/50',
  ]

  return (
    <div className="flex flex-wrap gap-1.5">
      {days.map(day => {
        const dateStr = format(day, 'yyyy-MM-dd')
        const log = logMap[dateStr]
        const intensity = getIntensity(log)
        const isToday = dateStr === format(now, 'yyyy-MM-dd')

        return (
          <div
            key={dateStr}
            title={`${format(day, 'MMM d')} — ${intensity > 0 ? `${Math.round(intensity * 25)}% complete` : 'No data'}`}
            className={`w-7 h-7 rounded-md border text-xs flex items-center justify-center text-gray-500 transition-all cursor-default
              ${intensityColors[intensity]} ${isToday ? 'ring-2 ring-emerald-400 ring-offset-1 ring-offset-navy-800' : ''}
            `}
          >
            {getDate(day)}
          </div>
        )
      })}
    </div>
  )
}

export default function IbadahPage() {
  const { user } = useAuthStore()
  const { todayLog, monthLogs, streak, saving, fetchTodayLog, fetchMonthLogs, toggleField, updateQuranPages, upsertLog, getCompletionScore } = useIbadahStore()
  const [quranInput, setQuranInput] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (!user) return
    fetchTodayLog(user.id)
    const now = new Date()
    fetchMonthLogs(user.id, now.getFullYear(), now.getMonth() + 1)
  }, [user])

  useEffect(() => {
    if (todayLog) {
      setQuranInput(todayLog.quran_pages || 0)
      setNotes(todayLog.notes || '')
    }
  }, [todayLog?.date])

  const handleToggle = async (field) => {
    if (!user) return
    await toggleField(user.id, field)
    toast.success(`${field} updated!`, { duration: 1500 })
  }

  const handleQuranSave = async () => {
    if (!user) return
    const pages = parseInt(quranInput) || 0
    await updateQuranPages(user.id, pages)
    toast.success(`Quran: ${pages} pages logged!`)
  }

  const handleNotesSave = async () => {
    if (!user) return
    await upsertLog(user.id, { ...todayLog, notes })
    toast.success('Notes saved!')
  }

  const score = getCompletionScore(todayLog)

  // Monthly stats
  const totalFasting = monthLogs.filter(l => l.fasting).length
  const totalPrayers = monthLogs.reduce((sum, l) => {
    return sum + ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].filter(p => l[p]).length
  }, 0)
  const totalQuranPages = monthLogs.reduce((sum, l) => sum + (l.quran_pages || 0), 0)

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-white">Ibadah Tracker</h1>
          <p className="text-gray-400 mt-1">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Today\'s Score', value: `${score}%`, icon: '⭐', color: 'text-gold-400' },
            { label: 'Fasting Streak', value: `${streak}d`, icon: '🔥', color: 'text-orange-400' },
            { label: 'Fasts This Month', value: `${totalFasting}/30`, icon: '🌙', color: 'text-emerald-400' },
            { label: 'Quran Pages', value: totalQuranPages, icon: '📖', color: 'text-blue-400' },
          ].map((stat, i) => (
            <Card key={i} className="text-center">
              <span className="text-2xl">{stat.icon}</span>
              <p className={`text-2xl font-bold font-display mt-1 ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
            </Card>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Daily Checklist */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold text-white">Today's Checklist</h2>
                {saving && <span className="text-xs text-emerald-400 animate-pulse">Saving...</span>}
              </div>

              <ProgressBar value={score} label="Completion" showPercent className="mb-4" />

              <div className="space-y-2">
                {IBADAH_ITEMS.map(item => (
                  <CheckItem
                    key={item.field}
                    item={item}
                    value={todayLog?.[item.field]}
                    onToggle={() => handleToggle(item.field)}
                    loading={saving}
                  />
                ))}
              </div>

              {/* Quran Pages */}
              <div className="mt-4 p-4 rounded-xl border border-white/10 bg-navy-700/30">
                <p className="text-sm text-gray-300 mb-3 font-body">📖 Quran Pages Read</p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    max="604"
                    value={quranInput}
                    onChange={e => setQuranInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg bg-navy-800 border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-500/50 font-body"
                    placeholder="0"
                  />
                  <Button variant="secondary" size="sm" onClick={handleQuranSave}>Save</Button>
                </div>
              </div>

              {/* Notes */}
              <div className="mt-3">
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  onBlur={handleNotesSave}
                  placeholder="Reflections, duas, reminders... (auto-saves on blur)"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-700/30 text-sm text-white placeholder-gray-600 resize-none focus:outline-none focus:border-emerald-500/30 font-body"
                />
              </div>
            </Card>
          </motion.div>

          {/* Heatmap & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="space-y-4"
          >
            <Card>
              <h2 className="font-display text-xl font-semibold text-white mb-4">Monthly Overview</h2>
              <p className="text-xs text-gray-500 mb-3 font-body">Tap a day to see details</p>
              <Heatmap logs={monthLogs} />
              <div className="flex items-center gap-3 mt-4 text-xs text-gray-500">
                <span>Less</span>
                {['bg-navy-700', 'bg-emerald-500/20', 'bg-emerald-500/40', 'bg-emerald-500/60', 'bg-emerald-500'].map(c => (
                  <div key={c} className={`w-4 h-4 rounded ${c}`} />
                ))}
                <span>More</span>
              </div>
            </Card>

            {/* Monthly breakdown */}
            <Card>
              <h3 className="font-display text-lg font-semibold text-white mb-4">Month Statistics</h3>
              <div className="space-y-3">
                <ProgressBar
                  value={totalFasting}
                  max={30}
                  label={`Fasting Days (${totalFasting}/30)`}
                  showPercent
                />
                <ProgressBar
                  value={totalPrayers}
                  max={monthLogs.length * 5}
                  label={`Prayers (${totalPrayers}/${monthLogs.length * 5})`}
                  showPercent
                  color="gold"
                />
                <div className="flex items-center justify-between p-3 rounded-lg bg-navy-700/30">
                  <span className="text-sm text-gray-400">Total Quran Pages</span>
                  <span className="text-emerald-400 font-bold font-display">{totalQuranPages} pages</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-navy-700/30">
                  <span className="text-sm text-gray-400">Days Logged</span>
                  <span className="text-emerald-400 font-bold font-display">{monthLogs.length} / 30</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  )
}
