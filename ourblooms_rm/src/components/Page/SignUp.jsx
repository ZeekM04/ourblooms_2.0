import { useState } from 'react'
import { signUp } from '../../Auth'
import { Link, useNavigate } from 'react-router-dom'
import signupImage from '../../assets/SignUp/Image.png'

import '../../styles/SignUp.css'

// Create the SignUp component
function SignUp() {

  // Store messages displayed on the page
  const [message, setMessage] = useState('')

  // Create navigation for moving between pages
  const navigate = useNavigate()

  // Run this function when the form is submitted
  async function handleSignUp(e) {

    // Stop the page from refreshing
    e.preventDefault()

    // Get the information entered by the user
    const fullName = e.target.fullName.value
    const email = e.target.email.value
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    // Check if the password has at least 8 characters
    if (password.length < 8) {
      setMessage('Password must be at least 8 characters.')
      return
    }

    // Check if both passwords match
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    // Send the user's information to Supabase
    const { error } = await signUp(fullName, email, password)

    // Check if there was an error
    if (error) {

      // Display the error message
      setMessage(error.message)

    } else {

      // Send the user to the Log In page
      navigate('/login')
    }
  }

  return (
    <main className="signup-page">

      <div className="auth-image">
        <img src={signupImage} alt="Pink tulips" />
      </div>

      <div className="auth-content">

        <h1 className="heading1">SIGN UP</h1>

        <p className="paragraph2">
          Create an account to save orders, favorites, and more.
        </p>

        <form className="auth-form" onSubmit={handleSignUp}>

          <div className="auth-field">
            <label>Full Name</label>
            <input
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="auth-field">
            <label>Email Address</label>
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

          <div className="auth-field">
            <label>Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              required
            />
          </div>

          <button className="yellow-button" type="submit">
            • SIGN UP
          </button>

        </form>

        <p className="auth-link">{message}</p>

        <p className="auth-link">
          Already have an account? <Link to="/login">Log in</Link>
        </p>

      </div>

    </main>
  )
}

export default SignUp
