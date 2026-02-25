import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { usePrayerStore } from '@/store/prayerStore'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { PrayerTimeSkeleton } from '@/components/ui/Skeleton'
import { formatTime, getHijriMonthName } from '@/utils/helpers'
import { useGeolocation, usePrayerRefresh } from '@/hooks'
import toast from 'react-hot-toast'

const PRAYER_ICONS = {
  Fajr: { icon: '🌄', label: 'Fajr', desc: 'Pre-dawn prayer' },
  Sunrise: { icon: '🌅', label: 'Sunrise', desc: 'Sun rises' },
  Dhuhr: { icon: '☀️', label: 'Dhuhr', desc: 'Midday prayer' },
  Asr: { icon: '🌤', label: 'Asr', desc: 'Afternoon prayer' },
  Maghrib: { icon: '🌇', label: 'Maghrib', desc: 'Sunset / Iftar' },
  Isha: { icon: '🌙', label: 'Isha', desc: 'Night prayer' },
}

const CITIES = [
  { city: 'Jakarta', country: 'ID' },
  { city: 'Mecca', country: 'SA' },
  { city: 'Medina', country: 'SA' },
  { city: 'Cairo', country: 'EG' },
  { city: 'Istanbul', country: 'TR' },
  { city: 'Dubai', country: 'AE' },
  { city: 'London', country: 'GB' },
  { city: 'New York', country: 'US' },
  { city: 'Kuala Lumpur', country: 'MY' },
]

export default function PrayerPage() {
  const { timings, hijriDate, loading, error, city, setCity, fetchPrayerTimes, fetchByCoords, getCurrentPrayer } = usePrayerStore()
  const { coords, loading: geoLoading, getPosition } = useGeolocation()
  const [cityInput, setCityInput] = useState('')
  const currentPrayer = getCurrentPrayer()

  usePrayerRefresh(useCallback(() => fetchPrayerTimes(), []), 60000)

  useEffect(() => {
    fetchPrayerTimes()
  }, [])

  useEffect(() => {
    if (coords) {
      fetchByCoords(coords.lat, coords.lng)
      toast.success('Using your location')
    }
  }, [coords])

  const handleCitySearch = (e) => {
    e.preventDefault()
    if (cityInput.trim()) {
      setCity(cityInput.trim(), 'ID')
      setCityInput('')
    }
  }

  const mainPrayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-white">Prayer Times</h1>
          {hijriDate && (
            <p className="text-emerald-400 mt-1 font-display italic">
              {hijriDate.day} {hijriDate.month.en} {hijriDate.year}H — {hijriDate.weekday.en}
            </p>
          )}
        </motion.div>

        {/* Location controls */}
        <Card>
          <div className="flex flex-wrap items-end gap-4">
            <form onSubmit={handleCitySearch} className="flex gap-2 flex-1 min-w-64">
              <div className="flex-1">
                <Input
                  label="Search City"
                  placeholder="e.g. Jakarta, London, Cairo"
                  value={cityInput}
                  onChange={e => setCityInput(e.target.value)}
                  icon={<span>🔍</span>}
                />
              </div>
              <div className="mt-7">
                <Button type="submit" variant="secondary">Search</Button>
              </div>
            </form>
            <div className="mt-7">
              <Button
                variant="glass"
                loading={geoLoading}
                onClick={getPosition}
                icon={<span>📍</span>}
              >
                My Location
              </Button>
            </div>
          </div>

          {/* Quick city buttons */}
          <div className="flex flex-wrap gap-2 mt-4">
            {CITIES.map(c => (
              <button
                key={c.city}
                onClick={() => setCity(c.city, c.country)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all duration-200 font-body ${
                  city === c.city
                    ? 'bg-emerald-500 text-white'
                    : 'bg-navy-700 text-gray-400 hover:bg-navy-600 hover:text-white border border-white/10'
                }`}
              >
                {c.city}
              </button>
            ))}
          </div>
        </Card>

        {/* Prayer Times Grid */}
        <div className="grid gap-4">
          {loading ? (
            <Card><PrayerTimeSkeleton /></Card>
          ) : error ? (
            <Card>
              <div className="text-center py-8">
                <p className="text-red-400 mb-4">⚠️ {error}</p>
                <Button onClick={fetchPrayerTimes} variant="secondary">Retry</Button>
              </div>
            </Card>
          ) : timings ? (
            <>
              {/* Iftar highlight */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative overflow-hidden rounded-2xl border border-gold-500/30 bg-gradient-to-r from-gold-500/10 to-gold-600/5 p-6"
              >
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gold-500/10 to-transparent pointer-events-none" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gold-400 text-sm font-body">🌙 Iftar Time — Maghrib</p>
                    <p className="font-display text-4xl font-bold text-white mt-1">
                      {formatTime(timings.Maghrib)}
                    </p>
                    <p className="text-gold-600 text-sm mt-1">رَبَّنَا تَقَبَّلْ مِنَّا</p>
                  </div>
                  <div className="text-6xl opacity-30">🌇</div>
                </div>
              </motion.div>

              {/* Main prayers */}
              <div className="grid sm:grid-cols-2 gap-3">
                {mainPrayers.map((prayer, i) => {
                  const info = PRAYER_ICONS[prayer]
                  const isActive = prayer === currentPrayer

                  return (
                    <motion.div
                      key={prayer}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`relative flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-emerald-500/10 border-emerald-500/30 shadow-lg shadow-emerald-500/10'
                          : 'bg-navy-800/60 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${
                          isActive ? 'bg-emerald-500/20' : 'bg-navy-700'
                        }`}>
                          {info.icon}
                        </div>
                        <div>
                          <p className={`font-display font-semibold ${isActive ? 'text-emerald-400' : 'text-white'}`}>
                            {info.label}
                          </p>
                          <p className="text-gray-500 text-xs">{info.desc}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-mono font-bold text-lg ${isActive ? 'text-emerald-400' : 'text-white'}`}>
                          {formatTime(timings[prayer])}
                        </p>
                        {isActive && (
                          <p className="text-emerald-400/60 text-xs">Current</p>
                        )}
                      </div>
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-500 rounded-full" />
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {/* All timings */}
              <Card>
                <h3 className="font-display font-semibold text-white mb-4">Complete Schedule</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['Imsak', 'Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Sunset', 'Maghrib', 'Isha', 'Midnight'].map(p => (
                    timings[p] ? (
                      <div key={p} className="flex items-center justify-between p-2.5 rounded-lg bg-navy-700/50 text-sm">
                        <span className="text-gray-400">{p}</span>
                        <span className="font-mono text-white font-medium">{formatTime(timings[p])}</span>
                      </div>
                    ) : null
                  ))}
                </div>
              </Card>
            </>
          ) : null}
        </div>
      </div>
    </AppLayout>
  )
}
