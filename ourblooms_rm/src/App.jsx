
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './components/Home/Home'
import About from './components/About/About'
import Gallery from './components/Gallery/Gallery'

import SignUp from './components/Page/SignUp'
import LogIn from './components/Page/LogIn'
import Forgot from './components/Page/Forgot'
import Reset from './components/Page/Reset'
import Account from './components/Page/Account'

import { AuthProvider } from './context/AuthContext'

function Pages() {
  const location = useLocation()

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot-password" element={<Forgot />} />
        <Route path="/reset-password" element={<Reset />} />
        <Route path="/account" element={<Account />} />
      </Routes>

      {location.pathname !== '/login' &&
       location.pathname !== '/signup' &&
       location.pathname !== '/forgot-password' &&
       location.pathname !== '/reset-password' && <Footer />}
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Pages />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
