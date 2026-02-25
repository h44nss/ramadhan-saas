const BASE_URL = 'https://api.aladhan.com/v1'

export const prayerService = {
  async getTimingsByCity(city, country = 'ID', method = 11) {
    const today = new Date()
    const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`
    
    const res = await fetch(
      `${BASE_URL}/timingsByCity/${date}?city=${encodeURIComponent(city)}&country=${country}&method=${method}`
    )
    if (!res.ok) throw new Error('Failed to fetch prayer times')
    const json = await res.json()
    if (json.code !== 200) throw new Error(json.status || 'API error')
    return json.data
  },

  async getTimingsByCoords(lat, lng, method = 11) {
    const today = new Date()
    const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`

    const res = await fetch(
      `${BASE_URL}/timings/${date}?latitude=${lat}&longitude=${lng}&method=${method}`
    )
    if (!res.ok) throw new Error('Failed to fetch prayer times')
    const json = await res.json()
    if (json.code !== 200) throw new Error(json.status || 'API error')
    return json.data
  },

  async getCalendar(city, country, month, year, method = 11) {
    const res = await fetch(
      `${BASE_URL}/calendarByCity/${year}/${month}?city=${encodeURIComponent(city)}&country=${country}&method=${method}`
    )
    if (!res.ok) throw new Error('Failed to fetch calendar')
    const json = await res.json()
    return json.data
  },
}
