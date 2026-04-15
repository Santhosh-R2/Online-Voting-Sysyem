import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import AdminLogin from './pages/AdminLogin'

// Admin Corridor Imports
import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import UserRegistry from './pages/admin/UserRegistry'
import CandidateRegistry from './pages/admin/CandidateRegistry'
import AssetManagement from './pages/admin/AssetManagement'
import ElectionControl from './pages/admin/ElectionControl'
import ElectionMonitor from './pages/admin/ElectionMonitor'

import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

function App() {
  return (
    <div className="app-wrapper">
      <Routes>
        {/* PUBLIC_CORRIDOR */}
        <Route path="/" element={<><Navbar /><LandingPage /><Footer /></>} />
        <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />
        <Route path="/login" element={<><Navbar /><Login /><Footer /></>} />
        <Route path="/register" element={<><Navbar /><Register /><Footer /></>} />
        <Route path="/forgot-password" element={<><Navbar /><ForgotPassword /><Footer /></>} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* ADMINISTRATIVE_OVERSIGHT_CORRIDOR */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="view-users" element={<UserRegistry />} />
          <Route path="view-candidates" element={<CandidateRegistry />} />
          <Route path="add-symbols" element={<AssetManagement />} />
          <Route path="post-election" element={<ElectionControl />} />
          <Route path="view-elections" element={<ElectionMonitor />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App