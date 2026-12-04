
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import desktopImage from '../../assets/SignUp/Image.png'
import tabletImage from '../../assets/SignUp/Image-1.png'
import mobileImage from '../../assets/SignUp/Image-2.png'

import { signUp } from '../../services/auth'
import '../../styles/Auth.css'

function SignUp() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')

    if (!email.includes('@')) {
      setMessage('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)

    const { data, error } = await signUp(fullName, email, password)

    setLoading(false)

    if (error) {
      setMessage(error.message)
      return
    }

    if (data.session) {
      navigate('/account')
    } else {
      setMessage('Account created! Check your email to confirm your account.')
    }
  }

  return (
    <div className="auth-page signup-page">
      <div className="auth-image">
        <picture>
          <source media="(max-width: 799px)" srcSet={mobileImage} />
          <source media="(max-width: 1199px)" srcSet={tabletImage} />
          <img src={desktopImage} alt="Tulip flowers" />
        </picture>
      </div>

      <div className="auth-content">
        <h1 className="heading1">SIGN UP</h1>

        <p className="paragraph2">
          Create an account to get started.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {message && <p>{message}</p>}

          <button
            className="yellow-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'CREATING ACCOUNT...' : 'SIGN UP'}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp
