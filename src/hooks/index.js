import { useState, useEffect, useRef, useCallback } from 'react'

// Countdown timer hook
export function useCountdown(targetTime) {
  const [timeLeft, setTimeLeft] = useState(null)

  useEffect(() => {
    if (!targetTime) return

    const calculate = () => {
      const now = new Date()
      const [hours, minutes] = targetTime.split(':').map(Number)
      const target = new Date(now)
      target.setHours(hours, minutes, 0, 0)
      if (target <= now) target.setDate(target.getDate() + 1)

      const diff = target - now
      setTimeLeft({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }

    calculate()
    const interval = setInterval(calculate, 1000)
    return () => clearInterval(interval)
  }, [targetTime])

  return timeLeft
}

// Geolocation hook
export function useGeolocation() {
  const [coords, setCoords] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const getPosition = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      return
    }
    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
      { timeout: 10000 }
    )
  }, [])

  return { coords, error, loading, getPosition }
}

// Intersection observer hook for scroll animations
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, ...options }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}

// Dark mode hook
export function useDarkMode() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    if (stored) setIsDark(stored === 'dark')
  }, [])

  const toggle = useCallback(() => {
    setIsDark(prev => {
      const next = !prev
      localStorage.setItem('theme', next ? 'dark' : 'light')
      document.documentElement.classList.toggle('dark', next)
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return { isDark, toggle }
}

// Debounce hook
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

// Prayer times auto-refresh
export function usePrayerRefresh(fetchFn, intervalMs = 60000) {
  useEffect(() => {
    fetchFn()
    const interval = setInterval(fetchFn, intervalMs)
    return () => clearInterval(interval)
  }, [fetchFn, intervalMs])
}
