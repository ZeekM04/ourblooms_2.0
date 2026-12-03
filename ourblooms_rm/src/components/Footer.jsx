import i2 from '../assets/Footer/Image-1.png'
import i3 from '../assets/Footer/Image-2.png'


function Footer() {
 return (
   <footer className="site-footer">
     <picture>
       <source media="(max-width: 1199px)" srcSet={i3} />
       <img src={i2} alt="Our Blooms footer" className="footer-image" />
     </picture>
   </footer>
 )
}


export default Footer



