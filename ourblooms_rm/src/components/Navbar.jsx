import { useState } from 'react'
import '../styles/Navbar.css'


import i1 from '../assets/Navbar/hamburger.png'
import i2 from '../assets/Navbar/close.png'


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)


  function toggleMenu() {
    setMenuOpen(!menuOpen)
  }


  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo">
        Jannat
      </a>


      <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="/about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="/signup" onClick={() => setMenuOpen(false)}>Sign Up</a>
      </div>


      <button
        className="menu-button"
        onClick={toggleMenu}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        <img src={menuOpen ? i2 : i1} alt="" />
      </button>
    </nav>
  )
}


export default Navbar

