import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Analytics from './pages/Analytics';
import CreateGoal from './pages/CreateGoal.jsx'
import useAuth from './hooks/useAuth.js'

function App() {
  const { user } = useAuth()

  return (
    <div className="app">
      <Navbar />
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/create-goal" element={user ? <CreateGoal /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App