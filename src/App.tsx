import { Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'
import { DashboardPage } from './pages/DashboardPage'
import { MusicPage } from './pages/MusicPage'
import { PodcastsPage } from './pages/PodcastsPage'
import { AudiobooksPage } from './pages/AudiobooksPage'
import { RadioPage } from './pages/RadioPage'
import { VideoPage } from './pages/VideoPage'
import { MediaLibraryPage } from './pages/MediaLibraryPage'
import { AIStudioPage } from './pages/AIStudioPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { AudiencePage } from './pages/AudiencePage'
import { MarketingPage } from './pages/MarketingPage'
import { MonetizationPage } from './pages/MonetizationPage'
import { StorePage } from './pages/StorePage'
import { CopyrightPage } from './pages/CopyrightPage'
import { TeamPage } from './pages/TeamPage'
import { FinancePage } from './pages/FinancePage'
import { SupportPage } from './pages/SupportPage'
import { SettingsPage } from './pages/SettingsPage'
import { AdminPage } from './pages/AdminPage'

export default function App() {
  return (
    <Routes>
      {/* Public auth routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected app routes */}
      <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/music" element={<MusicPage />} />
        <Route path="/podcasts" element={<PodcastsPage />} />
        <Route path="/audiobooks" element={<AudiobooksPage />} />
        <Route path="/radio" element={<RadioPage />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/media" element={<MediaLibraryPage />} />
        <Route path="/ai-studio" element={<AIStudioPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/audience" element={<AudiencePage />} />
        <Route path="/marketing" element={<MarketingPage />} />
        <Route path="/monetization" element={<MonetizationPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/copyright" element={<CopyrightPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/finance" element={<FinancePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
