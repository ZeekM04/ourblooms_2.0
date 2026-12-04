
import { useState } from 'react'
import { Link } from 'react-router-dom'

import desktopImage from '../../assets/Forgot/Image.png'
import tabletImage from '../../assets/Forgot/Image-1.png'
import mobileImage from '../../assets/Forgot/Image-2.png'

import { sendPasswordReset } from '../../services/auth'
import '../../styles/Auth.css'

function Forgot() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    await sendPasswordReset(email)

    setLoading(false)
    setMessage(
      'If an account exists for that email, we sent a reset link.'
    )
  }

  return (
    <div className="auth-page forgot-page">
      <div className="auth-image">
        <picture>
          <source media="(max-width: 799px)" srcSet={mobileImage} />
          <source media="(max-width: 1199px)" srcSet={tabletImage} />
          <img src={desktopImage} alt="Pink peony flowers" />
        </picture>
      </div>

      <div className="auth-content">
        <h1 className="heading1">FORGOT PASSWORD?</h1>

        <p className="paragraph2">
          Enter your email to receive a password reset link.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {message && <p>{message}</p>}

          <button
            className="yellow-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'SENDING...' : 'SEND RESET LINK'}
          </button>
        </form>

        <p className="auth-link">
          Remember your password? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  )
}

export default Forgot
