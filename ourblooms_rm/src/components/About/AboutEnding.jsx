
import i1 from '../../assets/Tulips/Image.png'
import i2 from '../../assets/Tulips/Image-1.png'
import i3 from '../../assets/Tulips/Image-2.png'

import i4 from '../../assets/Footer/Image.png'
import i5 from '../../assets/Footer/Image-1.png'
import i6 from '../../assets/Footer/Image-2.png'

function AboutEnding() {
  return (
    <section className="about-ending">

      <div className="tulips-section">
        <picture>
          <source media="(max-width: 799px)" srcSet={i3} />
          <source media="(max-width: 1199px)" srcSet={i2} />
          <img src={i1} alt="Pink tulips" />
        </picture>
      </div>

      <div className="about-ending-text">
        <p className="paragraph2">
          From humble beginnings, Bloom&Co has grown into a beloved
          local destination, known for its artistic arrangements,
          personal service, and commitment to quality.
        </p>

        <p className="paragraph2">
          Discover how we can add a touch of natural beauty to your
          next event.
        </p>

        <button className="yellow-button">
          BOOK A CONSULTATION
        </button>
      </div>

      <div className="about-footer-image">
        <picture>
          <source media="(max-width: 799px)" srcSet={i6} />
          <source media="(max-width: 1199px)" srcSet={i5} />
          <img src={i4} alt="Our Blooms" />
        </picture>
      </div>

    </section>
  )
}

export default AboutEnding
