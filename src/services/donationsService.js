import { supabase } from '@/lib/supabase'

export const donationsService = {
  async createDonation({ userId, amount, cause, message, isAnonymous }) {
    const { data, error } = await supabase
      .from('donations')
      .insert({
        user_id: userId,
        amount: parseFloat(amount),
        cause,
        message,
        is_anonymous: isAnonymous,
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  async getUserDonations(userId) {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  async getUserStats(userId) {
    const { data, error } = await supabase
      .from('donations')
      .select('amount, cause')
      .eq('user_id', userId)

    if (error) throw error

    const total = data.reduce((sum, d) => sum + parseFloat(d.amount), 0)
    const count = data.length
    const byCause = data.reduce((acc, d) => {
      acc[d.cause] = (acc[d.cause] || 0) + parseFloat(d.amount)
      return acc
    }, {})

    return { total, count, byCause }
  },
}
