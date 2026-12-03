import { Link } from 'react-router-dom'


import i1 from '../../assets/Forgot/Image.png'
import i2 from '../../assets/Forgot/Image-1.png'
import i3 from '../../assets/Forgot/Image-2.png'


import '../../styles/Forgot.css'


function Forgot() {
  return (
    <div className="forgot-page">
      <div className="forgot-image">
        <picture>
          <source media="(max-width: 799px)" srcSet={i3} />
          <source media="(max-width: 1199px)" srcSet={i2} />
          <img src={i1} alt="Pink flowers" />
        </picture>
      </div>


      <div className="forgot-content">
        <h1 className="heading1">FORGOT PASSWORD?</h1>


        <p className="paragraph1">
          Enter your email and we'll send you a link to reset your password.
        </p>


        <form className="forgot-form">
          <div className="forgot-field">
            <label htmlFor="forgot-email">Email Address</label>
            <input
              type="email"
              id="forgot-email"
              placeholder="Enter your email"
            />
          </div>


          <button type="button" className="yellow-button">
            SEND RESET LINK
          </button>
        </form>


        <p className="forgot-login paragraph1">
          <Link to="/login">Back to Log In</Link>
        </p>
      </div>
    </div>
  )
}


export default Forgot

