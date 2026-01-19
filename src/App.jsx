import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import AddFood from './pages/AddFood'
import Layout from './components/Layout'

function App() {
  const { isLoggedIn } = useAuth()

  return (
    <Routes>
      {/* Public routes - redirect to dashboard if already logged in */}
      <Route path="/login" element={isLoggedIn ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/signup" element={isLoggedIn ? <Navigate to="/" replace /> : <Signup />} />

      {/* Protected routes */}
      <Route path="/" element={isLoggedIn ? <Layout /> : <Navigate to="/login" replace />}>
        <Route index element={<Dashboard />} />
        <Route path="add-food" element={<AddFood />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App