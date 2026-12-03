import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './components/Home/Home'
import About from './components/About/About'
import Gallery from './components/Gallery/Gallery'

import SignUp from './components/SignUp/SignUp'
import LogIn from './components/LogIn/LogIn'
import Forgot from './components/Forgot/Forgot'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot" element={<Forgot />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App

