import { clsx } from 'clsx'

export function cn(...inputs) {
  return clsx(inputs)
}

export function formatTime(timeStr) {
  if (!timeStr) return '--:--'
  const [hours, minutes] = timeStr.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'
  const displayHours = hours % 12 || 12
  return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`
}

export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function getTimeUntil(timeStr) {
  if (!timeStr) return null
  const now = new Date()
  const [hours, minutes] = timeStr.split(':').map(Number)
  const target = new Date(now)
  target.setHours(hours, minutes, 0, 0)
  if (target <= now) target.setDate(target.getDate() + 1)
  
  const diff = target - now
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  
  return { hours: h, minutes: m, seconds: s, total: diff }
}

export function getRamadanDay() {
  // Approximate Ramadan 2024 start: March 11, 2024
  // This should be dynamically calculated based on the Hijri calendar
  const ramadanStart = new Date('2025-03-01')
  const today = new Date()
  const diff = Math.floor((today - ramadanStart) / 86400000) + 1
  return Math.min(Math.max(diff, 1), 30)
}

export function getHijriMonthName(month) {
  const months = [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
    'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
    'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'
  ]
  return months[month - 1] || ''
}

export function truncate(text, length = 100) {
  if (!text) return ''
  return text.length > length ? text.slice(0, length) + '...' : text
}

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
