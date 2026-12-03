import i1 from '../assets/Footer/Image.png'
import i2 from '../assets/Footer/Image-1.png'
import i3 from '../assets/Footer/Image-2.png'


function Footer() {
  return (
    <footer className="site-footer">
      <picture>
            <img src={i2} alt="Our Blooms footer-image" className="footer-image:desktop" />
            <source media="(max-width: 1199px)" srcSet={i3} />
      </picture>
    </footer>
  )
}


export default Footer

