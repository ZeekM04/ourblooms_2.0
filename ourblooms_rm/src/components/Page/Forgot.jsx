import { useState } from 'react'
import { forgotPassword } from '../../Auth'
import { Link } from 'react-router-dom'
import forgotImage from '../../assets/Forgot/Image.png'

import '../../styles/Forgot.css'

function Forgot() {

  // Store messages displayed on the page
  const [message, setMessage] = useState('')

  // Run this function when the form is submitted
  async function handleForgot(e) {

    // Stop the page from refreshing
    e.preventDefault()

    // Get the email entered by the user
    const email = e.target.email.value

    // Send the email to Supabase
    const { error } = await forgotPassword(email)

    // Check if there was an error
    if (error) {

      // Display the error message
      setMessage(error.message)

    } else {

      // Display a success message
      setMessage('Password reset email sent! Check your inbox.')

      // Clear the form
      e.target.reset()
    }
  }

  return (
    <main className="forgot-page">

      <div className="auth-image">
        <img src={forgotImage} alt="Flowers" />
      </div>

      <div className="auth-content">

        <h1 className="heading1">FORGOT PASSWORD</h1>

        <p className="paragraph2">
          Enter your email to receive a password reset link.
        </p>

        <form className="auth-form" onSubmit={handleForgot}>

          <div className="auth-field">
            <label>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <button className="yellow-button" type="submit">
            SEND RESET LINK
          </button>

        </form>

        <p className="auth-link">{message}</p>

        <p className="auth-link">
          Remember your password? <Link to="/login">Log In</Link>
        </p>

      </div>

    </main>
  )
}

export default Forgot
