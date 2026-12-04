
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import desktopImage from '../../assets/LogIn/Image.png'
import tabletImage from '../../assets/LogIn/Image-1.png'
import mobileImage from '../../assets/LogIn/Image-2.png'

import { logIn } from '../../services/auth'
import '../../styles/Auth.css'

function LogIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    const { error } = await logIn(email, password)

    setLoading(false)

    if (error) {
      setMessage('Incorrect email or password.')
      return
    }

    navigate('/account')
  }

  return (
    <div className="auth-page login-page">
      <div className="auth-image">
        <picture>
          <source media="(max-width: 799px)" srcSet={mobileImage} />
          <source media="(max-width: 1199px)" srcSet={tabletImage} />
          <img src={desktopImage} alt="White lily flowers" />
        </picture>
      </div>

      <div className="auth-content">
        <h1 className="heading1">LOG IN</h1>

        <p className="paragraph2">
          Welcome back!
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

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {message && <p>{message}</p>}

          <button
            className="yellow-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'LOGGING IN...' : 'LOG IN'}
          </button>
        </form>

        <p className="auth-link">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <p className="auth-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}

export default LogIn
