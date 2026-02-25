import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { ProtectedRoute, PublicRoute } from '@/components/common/ProtectedRoute'

// Pages
import LandingPage from '@/pages/LandingPage'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import PrayerPage from '@/pages/PrayerPage'
import IbadahPage from '@/pages/IbadahPage'
import ArticlesPage from '@/pages/ArticlesPage'
import ArticleDetailPage from '@/pages/ArticleDetailPage'
import DonatePage from '@/pages/DonatePage'
import ProfilePage from '@/pages/ProfilePage'
import NotFoundPage from '@/pages/NotFoundPage'

export default function App() {
  const { initialize } = useAuthStore()

  useEffect(() => {
    initialize()
  }, [])

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#0d1a35',
            color: '#f1f5f9',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            fontFamily: 'Outfit, sans-serif',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#050b18' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#050b18' },
          },
        }}
      />

      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/login" element={
          <PublicRoute><LoginPage /></PublicRoute>
        } />
        <Route path="/auth/register" element={
          <PublicRoute><RegisterPage /></PublicRoute>
        } />

        {/* Protected */}
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/prayer" element={
          <ProtectedRoute><PrayerPage /></ProtectedRoute>
        } />
        <Route path="/ibadah" element={
          <ProtectedRoute><IbadahPage /></ProtectedRoute>
        } />
        <Route path="/articles" element={
          <ProtectedRoute><ArticlesPage /></ProtectedRoute>
        } />
        <Route path="/articles/:id" element={
          <ProtectedRoute><ArticleDetailPage /></ProtectedRoute>
        } />
        <Route path="/donate" element={
          <ProtectedRoute><DonatePage /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><ProfilePage /></ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
