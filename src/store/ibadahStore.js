import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'

const DEFAULT_LOG = {
  fasting: false,
  fajr: false,
  dhuhr: false,
  asr: false,
  maghrib: false,
  isha: false,
  taraweeh: false,
  quran_pages: 0,
  charity_amount: 0,
  notes: '',
}

export const useIbadahStore = create((set, get) => ({
  todayLog: null,
  monthLogs: [],
  loading: false,
  saving: false,
  streak: 0,

  // =============================
  // FETCH TODAY LOG
  // =============================
  fetchTodayLog: async (userId) => {
    if (!userId) return

    set({ loading: true })

    const today = format(new Date(), 'yyyy-MM-dd')

    try {
      const { data, error } = await supabase
        .from('ibadah_logs')
        .select('*')
        .eq('user_id', userId)
        .eq('date', today)
        .maybeSingle() // lebih aman dari single()

      if (error) throw error

      set({
        todayLog: data || { ...DEFAULT_LOG, date: today },
        loading: false,
      })
    } catch (err) {
      console.error('Fetch today error:', err.message)
      set({ loading: false })
    }
  },

  // =============================
  // FETCH MONTH LOGS
  // =============================
  fetchMonthLogs: async (userId, year, month) => {
    if (!userId) return

    set({ loading: true })

    try {
      // Hitung last day otomatis (fix bug 31)
      const lastDay = new Date(year, month, 0).getDate()

      const start = `${year}-${String(month).padStart(2, '0')}-01`
      const end = `${year}-${String(month).padStart(2, '0')}-${lastDay}`

      const { data, error } = await supabase
        .from('ibadah_logs')
        .select('*')
        .eq('user_id', userId)
        .gte('date', start)
        .lte('date', end)
        .order('date', { ascending: true })

      if (error) throw error

      set({
        monthLogs: data || [],
        loading: false,
      })

      get().calculateStreak(data || [])
    } catch (err) {
      console.error('Fetch month error:', err.message)
      set({ loading: false })
    }
  },

  // =============================
  // UPSERT LOG
  // =============================
  upsertLog: async (userId, updates) => {
    if (!userId) return

    set({ saving: true })

    const today = format(new Date(), 'yyyy-MM-dd')

    try {
      const { data, error } = await supabase
        .from('ibadah_logs')
        .upsert(
          {
            user_id: userId,
            date: today,
            ...updates,
          },
          { onConflict: 'user_id,date' }
        )
        .select()
        .single()

      if (error) throw error

      set({
        todayLog: data,
        saving: false,
      })

      return { data }
    } catch (err) {
      console.error('Upsert error:', err.message)
      set({ saving: false })
      return { error: err.message }
    }
  },

  // =============================
  // TOGGLE BOOLEAN FIELD
  // =============================
  toggleField: async (userId, field) => {
    const { todayLog, upsertLog } = get()
    const current = todayLog?.[field] ?? false

    await upsertLog(userId, {
      [field]: !current,
    })
  },

  // =============================
  // UPDATE QURAN PAGES
  // =============================
  updateQuranPages: async (userId, pages) => {
    await get().upsertLog(userId, {
      quran_pages: pages,
    })
  },

  // =============================
  // UPDATE CHARITY
  // =============================
  updateCharityAmount: async (userId, amount) => {
    await get().upsertLog(userId, {
      charity_amount: amount,
    })
  },

  // =============================
  // UPDATE NOTES
  // =============================
  updateNotes: async (userId, notes) => {
    await get().upsertLog(userId, {
      notes,
    })
  },

  // =============================
  // CALCULATE FASTING STREAK
  // =============================
  calculateStreak: (logs) => {
    if (!logs.length) {
      set({ streak: 0 })
      return
    }

    let streak = 0

    const sorted = [...logs].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )

    for (const log of sorted) {
      if (log.fasting) streak++
      else break
    }

    set({ streak })
  },

  // =============================
  // COMPLETION SCORE
  // =============================
  getCompletionScore: (log) => {
    if (!log) return 0

    const fields = [
      'fasting',
      'fajr',
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
      'taraweeh',
    ]

    const completed = fields.filter((f) => log[f]).length
    const quranBonus = log.quran_pages > 0 ? 1 : 0

    return Math.round(
      ((completed + quranBonus) / (fields.length + 1)) * 100
    )
  },
}))