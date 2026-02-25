# 🌙 NurPath — Premium Ramadan SaaS Application

A production-ready fullstack Ramadan companion web application built with React, Supabase, and modern tooling.

## ✨ Features

- **Authentication** — Email/password + Google OAuth via Supabase
- **Prayer Times** — Live prayer schedule via Al-Adhan API with geolocation
- **Ibadah Tracker** — Daily worship logging with streaks, heatmaps, and realtime Supabase sync
- **Articles** — Curated Islamic Ramadan content with search and pagination
- **Donations** — Sadaqah tracking with history and analytics
- **Dark Islamic UI** — Navy + Emerald + Gold theme with glassmorphism cards

## 🛠 Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | TailwindCSS + Custom CSS |
| Animation | Framer Motion |
| Routing | React Router v6 |
| State | Zustand |
| Backend | Supabase (Auth + Postgres + Realtime) |
| Prayer API | Al-Adhan API (aladhan.com) |
| Deploy | Vercel |

## 📁 Folder Structure

```
src/
├── components/
│   ├── ui/          # Button, Card, Input, Modal, Skeleton, Badge
│   ├── layout/      # AppLayout, AuthLayout, Sidebar, Topbar
│   └── common/      # ProtectedRoute, PublicRoute
├── features/        # (extend here for feature-level components)
├── pages/
│   ├── auth/        # LoginPage, RegisterPage
│   ├── LandingPage
│   ├── DashboardPage
│   ├── PrayerPage
│   ├── IbadahPage
│   ├── ArticlesPage + ArticleDetailPage
│   ├── DonatePage
│   ├── ProfilePage
│   └── NotFoundPage
├── hooks/           # useCountdown, useGeolocation, useInView, useDarkMode, useDebounce
├── store/           # authStore, prayerStore, ibadahStore
├── services/        # authService, prayerService, articlesService, donationsService
├── lib/             # supabase.js
└── utils/           # helpers.js
```

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <repo>
cd ramadan-saas
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run: `supabase/migrations/001_initial_schema.sql`
3. Enable Google OAuth in **Authentication > Providers**
4. Copy your project URL and anon key

### 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173`

## 📦 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# VITE_SUPABASE_URL
# VITE_SUPABASE_ANON_KEY
```

Or connect your GitHub repo to Vercel for automatic deployments.

## 🗃 Database Schema

### profiles
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | References auth.users |
| full_name | text | |
| avatar_url | text | |
| city | text | Default: 'Mecca' |
| created_at | timestamptz | |

### ibadah_logs
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary key |
| user_id | UUID | References profiles |
| date | date | |
| fasting | boolean | |
| fajr | boolean | |
| dhuhr | boolean | |
| asr | boolean | |
| maghrib | boolean | |
| isha | boolean | |
| taraweeh | boolean | |
| quran_pages | integer | |
| charity_amount | numeric | |

### donations
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary key |
| user_id | UUID | References profiles |
| amount | numeric | |
| cause | text | |
| message | text | |
| is_anonymous | boolean | |

All tables have Row Level Security enabled — users only access their own data.

## 🎨 Design System

- **Background**: Navy (#050b18 → #0d1a35)
- **Primary**: Emerald (#10b981)
- **Accent**: Gold (#f59e0b)
- **Display Font**: Cormorant Garamond (elegant serif)
- **Body Font**: Outfit (clean sans-serif)
- **Components**: Glassmorphism cards, smooth Framer Motion animations

## 📖 Extending the App

### Add a new page:
1. Create `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`
3. Add nav item in `src/components/layout/Sidebar.jsx`

### Add Supabase table:
1. Run SQL in Supabase dashboard
2. Add service in `src/services/`
3. Add store in `src/store/` if needed

## 🤲 Islamic Closing

*رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ*

"Our Lord, accept from us. Indeed, You are the Hearing, the Knowing."
