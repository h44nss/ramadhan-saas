import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { cn } from '@/utils/helpers'
import toast from 'react-hot-toast'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '⬡' },
  { path: '/prayer', label: 'Prayer Times', icon: '🕌' },
  { path: '/ibadah', label: 'Ibadah Tracker', icon: '📿' },
  { path: '/articles', label: 'Articles', icon: '📖' },
  { path: '/donate', label: 'Donate', icon: '💝' },
  { path: '/profile', label: 'Profile', icon: '👤' },
]

export function Sidebar() {
  const { user, profile, signOut } = useAuthStore()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    toast.success('Signed out. Assalamu Alaikum!')
    navigate('/')
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-40 flex flex-col border-r border-white/10 bg-navy-900/95 backdrop-blur-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-lg">
          ☽
        </div>
        <div>
          <h1 className="font-display font-bold text-white text-lg leading-none">NurPath</h1>
          <p className="text-xs text-emerald-400 font-body">Ramadan 1446H</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group font-body',
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center text-base transition-all',
                  isActive ? 'bg-emerald-500/20' : 'group-hover:bg-white/5'
                )}>
                  {item.icon}
                </span>
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-sm font-bold text-emerald-400 font-display">
            {profile?.full_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate font-body">
              {profile?.full_name || 'User'}
            </p>
            <p className="text-xs text-gray-500 truncate font-body">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 font-body"
        >
          <span>↩</span>
          Sign Out
        </button>
      </div>
    </aside>
  )
}
