
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../context/useAuth'
import { logOut } from '../services/auth'

import hamburger from '../assets/Navbar/hamburger.png'
import close from '../assets/Navbar/close.png'

import '../styles/Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { user, loading } = useAuth()
  const navigate = useNavigate()

  async function handleLogOut() {
    const { error } = await logOut()

    if (!error) {
      setMenuOpen(false)
      navigate('/login')
    }
  }

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
        Jannat
      </Link>

      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <img src={menuOpen ? close : hamburger} alt="Menu" />
      </button>

      <div className={menuOpen ? 'nav-links active' : 'nav-links'}>

        <Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link>
        <Link to="/gallery" onClick={() => setMenuOpen(false)}>GALLERY</Link>

        {!loading && (
          user ? (
            <>
              <Link to="/account" onClick={() => setMenuOpen(false)}>
                ACCOUNT
              </Link>
              <button onClick={handleLogOut}>LOG OUT</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                LOG IN
              </Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>
                SIGN UP
              </Link>
            </>
          )
        )}

      </div>
    </nav>
  )
}

export default Navbar
