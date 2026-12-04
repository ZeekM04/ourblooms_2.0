
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { supabase } from '../../supabaseClient'
import { updatePassword } from '../../services/auth'
import '../../styles/Auth.css'

function Reset() {
  const [validLink, setValidLink] = useState(false)
  const [checking, setChecking] = useState(true)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    const hash = window.location.hash
    const search = new URLSearchParams(window.location.search)

    if (hash.includes('type=recovery') || search.has('code')) {
      setValidLink(true)
    }

    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setValidLink(true)
      }
    })

    setChecking(false)

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)

    const { error } = await updatePassword(password)

    setLoading(false)

    if (error) {
      setMessage('This link is invalid or has expired.')
      return
    }

    setMessage('Password updated successfully!')

    setTimeout(() => {
      navigate('/login')
    }, 2000)
  }

  if (checking) {
    return <p>Checking your reset link...</p>
  }

  if (!validLink) {
    return (
      <div className="auth-page">
        <div className="auth-content">
          <h1 className="heading1">INVALID LINK</h1>
          <p>This link is invalid or has expired.</p>
          <p className="auth-link">
            <Link to="/forgot-password">Request another reset link</Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <div className="auth-content">
        <h1 className="heading1">RESET PASSWORD</h1>

        <p className="paragraph2">
          Enter your new password below.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter your new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Confirm New Password</label>
            <input
              type="password"
              placeholder="Confirm your new password"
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
            {loading ? 'UPDATING...' : 'UPDATE PASSWORD'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Reset
