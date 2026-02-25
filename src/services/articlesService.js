// Using a curated set of Ramadan articles with dynamic loading simulation
// In production, connect to a real CMS like Contentful or Sanity

const RAMADAN_ARTICLES = [
  {
    id: '1',
    title: 'The Spiritual Significance of Ramadan',
    excerpt: 'Ramadan is the ninth month of the Islamic lunar calendar, observed by Muslims worldwide as a month of fasting, prayer, reflection and community.',
    content: `Ramadan is a sacred month in Islam, during which Muslims fast from dawn to sunset, engage in increased prayer, and reflect on their spiritual lives. The fasting during Ramadan is one of the Five Pillars of Islam, making it one of the most important religious observances for Muslims worldwide.

The fast involves abstaining from food, drink, smoking, and marital relations from the time of Fajr (dawn prayer) until Maghrib (sunset prayer). This period of fasting is not merely about abstaining from physical needs — it is a time for spiritual renewal and closeness to Allah.

The Prophet Muhammad (peace be upon him) said: "When Ramadan enters, the gates of Paradise are opened, the gates of Hellfire are closed, and the devils are chained." This hadith illustrates the exceptional spiritual opportunity that Ramadan presents.

During this month, Muslims are encouraged to increase their acts of worship including reading the Quran, performing additional voluntary prayers (Taraweeh), giving charity (Zakat and Sadaqah), and making sincere supplications (Dua).

The last ten nights of Ramadan are considered especially blessed, as they contain Laylat al-Qadr (the Night of Power), which is better than a thousand months. Muslims spend these nights in intense worship, seeking the rewards of this blessed night.`,
    category: 'Spirituality',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?w=800&q=80',
    author: 'Sheikh Ahmad Al-Rashid',
    date: '2024-03-01',
    tags: ['ramadan', 'fasting', 'spirituality'],
  },
  {
    id: '2',
    title: 'The Power of Dua in Ramadan',
    excerpt: 'Supplication (Dua) is the essence of worship. During Ramadan, the gates of heaven are open and duas are answered more readily.',
    content: `In Islam, Dua (supplication) is described by the Prophet ﷺ as "the essence of worship." During the blessed month of Ramadan, the opportunity for accepted Dua is magnified tremendously.

There are several times during Ramadan when Dua is especially encouraged and likely to be accepted. The time just before Iftar (breaking the fast) is one of the most powerful moments for Dua. The Prophet ﷺ said: "The fasting person has, at the time of breaking his fast, a Dua which will not be rejected."

The time of Suhoor (pre-dawn meal) is also a blessed time for Dua, as Allah descends to the lowest heaven in the last third of the night to hear the supplications of His servants.

During the last ten nights, particularly on Laylat al-Qadr, we should make abundant Dua. Aisha (may Allah be pleased with her) asked the Prophet ﷺ what Dua to make on this night, and he taught her: "Allahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'anni" (O Allah, You are Most Forgiving, and You love forgiveness; so forgive me).

To maximize your Dua this Ramadan: Start with praise of Allah, send salutations upon the Prophet ﷺ, be sincere and humble, make Dua for others before yourself, and be consistent in your supplications.`,
    category: 'Worship',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&q=80',
    author: 'Dr. Yasmin Mogahed',
    date: '2024-03-03',
    tags: ['dua', 'prayer', 'worship'],
  },
  {
    id: '3',
    title: 'Maximizing Your Quran Recitation This Ramadan',
    excerpt: "Ramadan is the month of the Quran. Learn practical strategies to complete the Quran and benefit deeply from Allah's words.",
    content: `The Quran was revealed in Ramadan, making it the month most intimately connected to this divine book. The Prophet ﷺ would revise the entire Quran with Jibreel (Angel Gabriel) every Ramadan, and in his last year, he revised it twice.

For many Muslims, completing the Quran (Khatm al-Quran) during Ramadan is a cherished goal. To achieve this, you need to recite approximately 20 pages (one Juz) per day. This can be broken into manageable portions: 4 pages after each of the 5 daily prayers, or 10 pages in the morning and 10 at night.

However, quantity should not overshadow quality. The Quran itself emphasizes reflection: "Will they not then ponder the Quran?" (4:82). Even if you read fewer pages but with deep contemplation, it may be more beneficial.

Practical tips for Ramadan Quran:
- Set a specific time each day dedicated solely to Quran
- Listen to beautiful recitations to warm your heart before reading
- Use a Quran with translation and tafsir to understand meaning
- Keep a small mushaf (Quran) with you for moments throughout the day
- Join a Quran circle or study group for accountability

Remember that the goal is to develop a lasting relationship with the Quran that continues beyond Ramadan.`,
    category: 'Quran',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?w=800&q=80',
    author: 'Ustadh Nouman Ali Khan',
    date: '2024-03-05',
    tags: ['quran', 'ibadah', 'recitation'],
  },
  {
    id: '4',
    title: 'Giving in Ramadan: The Transformative Power of Charity',
    excerpt: 'The Prophet ﷺ was the most generous in Ramadan. Discover how charity transforms both the giver and receiver.',
    content: `The Prophet Muhammad ﷺ was always generous, but his generosity would increase dramatically during Ramadan. Ibn Abbas (may Allah be pleased with him) narrated: "The Prophet ﷺ was the most generous of people, and he was even more generous in Ramadan..."

Charity in Islam takes many forms. Zakat is the obligatory annual almsgiving, but Sadaqah (voluntary charity) is encouraged throughout the year and especially in Ramadan. Even a small act — giving food to a fasting person, a kind word, or removing something harmful from the path — counts as charity.

The rewards for charity in Ramadan are multiplied. It purifies wealth, protects from calamity, and brings divine mercy. The Quran states: "Those who spend their wealth in the way of Allah and then do not follow up what they have spent with reminders of their generosity or with injury, they will have their reward with their Lord..." (2:262)

Practical ways to give this Ramadan:
- Sponsor an Iftar for those in need
- Give Zakat al-Fitr before Eid prayer
- Support a local food bank or soup kitchen
- Donate to causes building wells or schools in impoverished areas
- Sponsor an orphan for the year
- Give locally — help your neighbors in need

Remember: "Protect yourself from Hell-fire even by giving a piece of date as charity." (Bukhari & Muslim)`,
    category: 'Charity',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80',
    author: 'Dr. Omar Suleiman',
    date: '2024-03-08',
    tags: ['charity', 'zakat', 'sadaqah'],
  },
  {
    id: '5',
    title: 'Taraweeh: The Night Prayer of Ramadan',
    excerpt: 'The special night prayers of Ramadan offer an extraordinary opportunity for connection, community, and spiritual elevation.',
    content: `Taraweeh prayers are one of the most beloved acts of worship during Ramadan. These are voluntary night prayers performed after Isha prayer throughout the month of Ramadan. The word "Taraweeh" comes from the Arabic word meaning "to rest," referring to the rest taken after every four units of prayer.

The Prophet ﷺ said: "Whoever stands (in prayer) in Ramadan out of faith and in the hope of reward, his previous sins will be forgiven." This hadith is the primary motivation for performing Taraweeh prayers.

In congregational settings, Taraweeh is performed with 8 or 20 rakats, depending on the school of thought followed. The imam typically recites portions of the Quran such that the complete Quran is recited during the month.

The spiritual experience of Taraweeh is unique — standing in the mosque in the late hours of the night, listening to the melodious recitation of the Quran, and feeling the sense of community with fellow worshippers creates an atmosphere unlike any other.

Benefits of Taraweeh:
- Forgiveness of sins
- Strengthening of community bonds
- Completion of Quran listening
- Night worship increases taqwa (God-consciousness)
- Physical and mental discipline from extended standing

Even if you cannot attend the mosque, praying Taraweeh at home is encouraged. Gather your family and pray together for a beautiful household atmosphere.`,
    category: 'Prayer',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    author: 'Imam Zaid Shakir',
    date: '2024-03-10',
    tags: ['taraweeh', 'prayer', 'night'],
  },
  {
    id: '6',
    title: 'Suhoor: The Blessed Pre-Dawn Meal',
    excerpt: 'The Prophet ﷺ urged us never to skip Suhoor. Discover the wisdom and blessings of this predawn meal.',
    content: `Suhoor (the pre-dawn meal before the fast begins) is a Sunnah of the Prophet ﷺ that carries profound wisdom — physical, spiritual, and communal. The Prophet ﷺ said: "Eat Suhoor, for indeed there is a blessing in Suhoor." (Bukhari & Muslim)

From a physical standpoint, Suhoor provides sustained energy for the day of fasting. The Prophet ﷺ recommended dates and water as ideal Suhoor foods — dates provide quick energy while their fiber sustains you, and water keeps you hydrated throughout the day.

The time of Suhoor coincides with the last third of the night — a blessed time when Allah descends (in a manner befitting His majesty) to the lowest heaven and calls out: "Is there anyone seeking forgiveness so I can forgive them? Is there anyone asking so I can give them?"

This makes Suhoor not just a physical necessity but a spiritual opportunity. After eating, make wudu (ablution) and pray Tahajjud or the Witr prayer if you haven't. Make abundant Dua during these blessed moments before Fajr.

Suhoor tips:
- Wake up 45-60 minutes before Fajr to allow time for worship
- Eat light — avoid overly salty or spicy foods that increase thirst
- Hydrate well with water
- End with Suhoor with prayer and Dua
- The barakah (blessing) is in following the Sunnah, not the quantity of food`,
    category: 'Health & Sunnah',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
    author: 'Dr. Bilal Philips',
    date: '2024-03-12',
    tags: ['suhoor', 'sunnah', 'health'],
  },
]

export const articlesService = {
  async getArticles({ page = 1, pageSize = 4, search = '', category = '' } = {}) {
    // Simulate API delay
    await new Promise(r => setTimeout(r, 600))

    let filtered = RAMADAN_ARTICLES

    if (search) {
      const q = search.toLowerCase()
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some(t => t.includes(q))
      )
    }

    if (category && category !== 'All') {
      filtered = filtered.filter(a => a.category === category)
    }

    const total = filtered.length
    const totalPages = Math.ceil(total / pageSize)
    const start = (page - 1) * pageSize
    const data = filtered.slice(start, start + pageSize)

    return { data, total, totalPages, page }
  },

  async getArticleById(id) {
    await new Promise(r => setTimeout(r, 400))
    const article = RAMADAN_ARTICLES.find(a => a.id === id)
    if (!article) throw new Error('Article not found')
    return article
  },

  getCategories() {
    return ['All', ...new Set(RAMADAN_ARTICLES.map(a => a.category))]
  },
}
