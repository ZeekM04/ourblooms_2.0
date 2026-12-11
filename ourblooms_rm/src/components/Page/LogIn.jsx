
import { useState } from 'react'
import { logIn } from '../../Auth'
import { Link, useNavigate } from 'react-router-dom'
import loginImage from '../../assets/LogIn/Image.png'

import '../../styles/LogIn.css'

function LogIn() {

  // Store messages displayed on the page
  const [message, setMessage] = useState('')

  // Create navigation for moving between pages
  const navigate = useNavigate()

  // Run this function when the form is submitted
  async function handleLogIn(e) {

    // Stop the page from refreshing
    e.preventDefault()

    // Get the email entered by the user
    const email = e.target.email.value

    // Get the password entered by the user
    const password = e.target.password.value

    // Check the email and password with Supabase
    const { error } = await logIn(email, password)

    // Check if there was an error
    if (error) {

      // Display an error message
      setMessage('Incorrect email or password.')

    } else {

      // Send the user to the home page
      navigate('/')
    }
  }

  return (
    <main className="login-page">

      <div className="auth-image">
        <img src={loginImage} alt="White lily flowers" />
      </div>

      <div className="auth-content">

        <h1 className="heading1">LOG IN</h1>

        <p className="paragraph2">
          Welcome back! Log in to your account.
        </p>

        <form className="auth-form" onSubmit={handleLogIn}>

          <div className="auth-field">
            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="yellow-button" type="submit">
            LOG IN
          </button>

        </form>

        <p className="auth-link">{message}</p>

        <div className="auth-links">

          <Link to="/forgot-password">Forgot your password?</Link>

          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>

        </div>
      </div>

    </main>
  )
}

export default LogIn
