import i1 from '../../assets/Logo/Image.png'
import i2 from '../../assets/Hero/Image.png'
import i3 from '../../assets/Hero/Image-1.png'
import i4 from '../../assets/Hero/Image-2.png'


function Header() {
  return (
    <section className="home-header">
      <img src={i1} alt="Our Blooms logo" className="home-logo" />


      <picture>
        <source media="(max-width: 799px)" srcSet={i4} />
        <source media="(max-width: 1199px)" srcSet={i3} />
        <img src={i2} alt="Flower arrangement" className="hero-image" />
      </picture>
    </section>
  )
}


export default Header

