import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import './App.css'

function HomeNavbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
        <Link className="logo-link" to="/" aria-label="MoneyBloom home">🌱 MoneyBloom</Link>
      </h2>
      <button className="login-btn">Login</button>
    </nav>
  )
}

function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="app">
      <div className="page-frame">
        <HomeNavbar />
        <main className="hero">
          <p className="tagline">YOUR JOURNEY TO FINANCIAL FREEDOM</p>
          <h1>
            Grow Your Money.
            <br />
            Grow Your Future.
          </h1>
          <p className="description">
            Take control of your finances, build healthy money habits,
            and create a financially confident future with MoneyBloom.
          </p>
          <button className="start-btn" onClick={() => navigate('/dashboard')}>
            Get Started →
          </button>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
