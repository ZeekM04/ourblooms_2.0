import i1 from '../../assets/Carousel/Image-1.png'
import i2 from '../../assets/Carousel/Image-2.png'
import i3 from '../../assets/Carousel/Image-3.png'
import i4 from '../../assets/Carousel/Image-4.png'
import i5 from '../../assets/Carousel/Image-5.png'


function Carousel() {
  return (
    <section className="home-carousel">
      <div className="carousel-images">
        <img src={i1} alt="Flower arrangement 1" />
        <img src={i2} alt="Flower arrangement 2" />
        <img src={i3} alt="Flower arrangement 3" />
        <img src={i4} alt="Flower arrangement 4" />
        <img src={i5} alt="Flower arrangement 5" />
      </div>
    </section>
  )
}


export default Carousel

