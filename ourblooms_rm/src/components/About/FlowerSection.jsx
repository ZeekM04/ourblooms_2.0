

import i1 from '../../assets/Flowers/Image-1.png'
import i2 from '../../assets/Flowers/Image-2.png'
import i3 from '../../assets/Flowers/Image-3.png'


function FlowerSection() {
  return (
    <section className="flower-section">
      <div className="about-flowers">
        <img src={i1} alt="Pink flowers" />
        <img src={i2} alt="Pink peony" />
        <img src={i3} alt="White flower" />
      </div>
    </section>
  )
}


export default FlowerSection



