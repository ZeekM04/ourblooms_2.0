import { Link } from 'react-router-dom'


import i1 from '../../assets/LogIn/Image.png'
import i2 from '../../assets/LogIn/Image-1.png'
import i3 from '../../assets/LogIn/Image-2.png'


import '../../styles/LogIn.css'


function LogIn() {
  return (
    <div className="login-page">
      <div className="login-image">
        <picture>
          <source media="(max-width: 799px)" srcSet={i3} />
          <source media="(max-width: 1199px)" srcSet={i2} />
          <img src={i1} alt="White lily flower" />
        </picture>
      </div>


      <div className="login-content">
        <h1 className="heading1">LOG IN</h1>


        <p className="paragraph1">
          Welcome back! Log in to your account.
        </p>


        <form className="login-form">
          <div className="login-field">
            <label htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              placeholder="Enter your email"
            />
          </div>


          <div className="login-field">
            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              placeholder="Enter your password"
            />
          </div>


          <button type="button" className="yellow-button">
            LOG IN
          </button>
        </form>


        <div className="login-links paragraph1">
          <Link to="/forgot">Forgot Password?</Link>


          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}


export default LogIn

