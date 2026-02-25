import { create } from 'zustand'
import { prayerService } from '@/services/prayerService'

export const usePrayerStore = create((set, get) => ({
  timings: null,
  hijriDate: null,
  city: 'Jakarta',
  country: 'ID',
  loading: false,
  error: null,
  lastFetched: null,

  setCity: (city, country = 'ID') => {
    set({ city, country })
    get().fetchPrayerTimes()
  },

  fetchPrayerTimes: async () => {
    const { city, country } = get()
    set({ loading: true, error: null })

    try {
      const data = await prayerService.getTimingsByCity(city, country)
      set({
        timings: data.timings,
        hijriDate: data.date?.hijri,
        loading: false,
        lastFetched: Date.now(),
      })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  fetchByCoords: async (lat, lng) => {
    set({ loading: true, error: null })
    try {
      const data = await prayerService.getTimingsByCoords(lat, lng)
      set({
        timings: data.timings,
        hijriDate: data.date?.hijri,
        loading: false,
        lastFetched: Date.now(),
      })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  getCurrentPrayer: () => {
    const { timings } = get()
    if (!timings) return null

    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()

    let current = 'Isha'
    for (const prayer of prayers) {
      const time = timings[prayer]
      if (!time) continue
      const [hours, minutes] = time.split(':').map(Number)
      const prayerMinutes = hours * 60 + minutes
      if (nowMinutes >= prayerMinutes) {
        current = prayer
      }
    }
    return current
  },

  getNextPrayer: () => {
    const { timings } = get()
    if (!timings) return null

    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()

    for (const prayer of prayers) {
      const time = timings[prayer]
      if (!time) continue
      const [hours, minutes] = time.split(':').map(Number)
      const prayerMinutes = hours * 60 + minutes
      if (nowMinutes < prayerMinutes) {
        return { name: prayer, time, minutes: prayerMinutes - nowMinutes }
      }
    }
    // Next is Fajr tomorrow
    const fajrTime = timings['Fajr']
    const [fh, fm] = fajrTime.split(':').map(Number)
    const fajrMins = fh * 60 + fm + 1440
    return { name: 'Fajr', time: fajrTime, minutes: fajrMins - nowMinutes }
  },
}))
