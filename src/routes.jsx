import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import RescuesList from './pages/RescuesList'
import RescueDetails from './pages/RescueDetails'
import PostRescue from './pages/PostRescue'
import VolunteerDashboard from './pages/VolunteerDashboard'
import DonationPage from './pages/DonationPage'

function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth()

  if (loading) {
    return <div className="loading-spinner">Loading...</div>
  }

  return isLoggedIn
    ? children
    : <Navigate to="/login" replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/rescues" element={<RescuesList />} />
      <Route path="/rescues/:id" element={<RescueDetails />} />

      {/* Protected routes */}
      <Route
        path="/post-rescue"
        element={
          <ProtectedRoute>
            <PostRescue />
          </ProtectedRoute>
        }
      />

      <Route
        path="/volunteer-dashboard"
        element={
          <ProtectedRoute>
            <VolunteerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/donate"
        element={
          <ProtectedRoute>
            <DonationPage />
          </ProtectedRoute>
        }
      />

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}