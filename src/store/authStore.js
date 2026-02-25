import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  session: null,
  loading: true,
  initialized: false,

  initialize: async () => {
    try {
      // 🔹 Get current session
      const { data: { session } } = await supabase.auth.getSession()

      if (session?.user) {
        set({ session, user: session.user })
        await get().fetchProfile(session.user.id)
      }
    } catch (error) {
      console.error('Auth init error:', error)
    } finally {
      set({ loading: false, initialized: true })
    }

    // 🔹 Listen auth changes (fix memory leak)
    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        set({
          session,
          user: session?.user ?? null,
        })

        if (session?.user) {
          await get().fetchProfile(session.user.id)
        } else {
          set({ profile: null })
        }
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  },

  fetchProfile: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      // PGRST116 = no row found (normal if first login)
      if (error && error.code !== 'PGRST116') throw error

      set({ profile: data ?? null })
    } catch (error) {
      console.error('Fetch profile error:', error)
    }
  },

  updateProfile: async (updates) => {
    const { user } = get()
    if (!user) return { error: 'Not authenticated' }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          ...updates,
          updated_at: new Date(),
        })
        .select()
        .single()

      if (error) throw error

      set({ profile: data })
      return { data }
    } catch (error) {
      return { error: error.message }
    }
  },

  signOut: async () => {
    await supabase.auth.signOut()
    set({
      user: null,
      profile: null,
      session: null,
    })
  },
}))