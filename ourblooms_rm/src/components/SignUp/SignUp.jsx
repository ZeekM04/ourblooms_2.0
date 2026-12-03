import { Link } from 'react-router-dom'


import i1 from '../../assets/SignUp/Image.png'
import i2 from '../../assets/SignUp/Image-1.png'
import i3 from '../../assets/SignUp/Image-2.png'


import '../../styles/SignUp.css'


function SignUp() {
 return (
   <div className="signup-page">
     <div className="signup-image">
       <picture>
         <source media="(max-width: 799px)" srcSet={i3} />
         <source media="(max-width: 1199px)" srcSet={i2} />
         <img src={i1} alt="Pink tulip bouquet" />
       </picture>
     </div>


     <div className="signup-content">
       <h1 className="heading1">SIGN UP</h1>


       <p className="paragraph1">
         Create an account to save orders, favorites, and more.
       </p>


       <form className="signup-form">
         <div className="signup-field">
           <label htmlFor="signup-name">Full Name</label>
           <input
             type="text"
             id="signup-name"
             placeholder="Enter your full name"
           />
         </div>


         <div className="signup-field">
           <label htmlFor="signup-email">Email Address</label>
           <input
             type="email"
             id="signup-email"
             placeholder="Enter your email"
           />
         </div>


         <div className="signup-field">
           <label htmlFor="signup-password">Password</label>
           <input
             type="password"
             id="signup-password"
             placeholder="Enter your password"
           />
         </div>


         <div className="signup-field">
           <label htmlFor="signup-confirm">Confirm Password</label>
           <input
             type="password"
             id="signup-confirm"
             placeholder="Confirm Password"
           />
         </div>


         <button type="button" className="yellow-button">
           SIGN UP
         </button>
       </form>


       <p className="signup-login paragraph1">
         Already have an account? <Link to="/login">Log In</Link>
       </p>
     </div>
   </div>
 )
}


export default SignUp

