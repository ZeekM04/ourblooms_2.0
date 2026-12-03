

import i1 from '../../assets/Services/Image-1.1.png'
import i2 from '../../assets/Services/Image-2.1.png'
import i3 from '../../assets/Services/Image-3.1.png'


function WhatWeDo() {
  return (
    <section className="what-we-do">
      <h2 className="heading1">WHAT WE DO</h2>


      <p className="paragraph1">
        We bring a touch of that simple magic into your world.
      </p>


      <hr className="divider" />


      <div className="service-card">
        <h2 className="heading1">1</h2>
        <img src={i1} alt="Floral installations" />
        <h3 className="heading1">FLORAL INSTALLATIONS</h3>
        <p className="paragraph1">
          Living art for homes, businesses, and events.
        </p>
      </div>


      <hr className="divider" />


      <div className="service-card">
        <h2 className="heading1">2</h2>
        <img src={i2} alt="Native plant arrangements" />
        <h3 className="heading1">NATIVE PLANT ARRANGEMENTS</h3>
        <p className="paragraph1">
          Whether it's a private retreat or a public space, we craft
          floral experiences that bloom beyond expectations.
        </p>
      </div>


      <hr className="divider" />


      <div className="service-card">
        <h2 className="heading1">3</h2>
        <img src={i3} alt="Custom floral concepts" />
        <h3 className="heading1">CUSTOM FLORAL CONCEPTS</h3>
        <p className="paragraph1">
          Your vision, our blooms. We build arrangements that are both
          personal and exquisitely simple.
        </p>
      </div>


      <hr className="divider" />
    </section>
  )
}


export default WhatWeDo





