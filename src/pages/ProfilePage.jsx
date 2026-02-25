import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, profile, updateProfile } = useAuthStore()
  const [form, setForm] = useState({ full_name: '', city: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (profile) {
      setForm({ full_name: profile.full_name || '', city: profile.city || '' })
    }
  }, [profile])

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await updateProfile(form)
    if (error) toast.error(error)
    else toast.success('Profile updated!')
    setLoading(false)
  }

  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?'

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-white">Profile</h1>
          <p className="text-gray-400 mt-1">Manage your account settings</p>
        </motion.div>

        {/* Avatar section */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <Card className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-3xl font-bold text-emerald-400 font-display flex-shrink-0">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="avatar" className="w-full h-full object-cover rounded-2xl" />
              ) : initials}
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">{profile?.full_name || 'User'}</h2>
              <p className="text-gray-400 text-sm">{user?.email}</p>
              <p className="text-emerald-400 text-xs mt-1">📍 {profile?.city || 'Location not set'}</p>
            </div>
          </Card>
        </motion.div>

        {/* Edit form */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <h3 className="font-display text-lg font-semibold text-white mb-6">Edit Profile</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Full Name"
                placeholder="Abdullah Rahman"
                value={form.full_name}
                onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
              />
              <Input
                label="City"
                placeholder="e.g. Jakarta, Cairo, London"
                value={form.city}
                onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
              />
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
                <div className="px-4 py-3 rounded-xl border border-white/5 bg-navy-700/30 text-gray-500 text-sm font-body cursor-not-allowed">
                  {user?.email}
                </div>
                <p className="text-xs text-gray-600 mt-1">Email cannot be changed here</p>
              </div>
              <Button type="submit" size="lg" loading={loading}>Save Changes</Button>
            </form>
          </Card>
        </motion.div>

        {/* Account info */}
        <Card>
          <h3 className="font-display text-lg font-semibold text-white mb-4">Account Details</h3>
          <div className="space-y-3">
            {[
              { label: 'Provider', value: user?.app_metadata?.provider || 'Email' },
              { label: 'Account Created', value: user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown' },
              { label: 'Last Sign In', value: user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString() : 'Unknown' },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                <span className="text-gray-400 text-sm">{item.label}</span>
                <span className="text-white text-sm font-medium capitalize">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Dua */}
        <Card className="border-gold-500/20 bg-gold-500/5 text-center">
          <p className="text-gold-400 font-display italic">
            اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي
          </p>
          <p className="text-gray-500 text-xs mt-2">
            "O Allah, You are Most Forgiving, and You love forgiveness; so forgive me."
          </p>
        </Card>
      </div>
    </AppLayout>
  )
}
