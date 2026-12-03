

import GalleryCard from './GalleryCard'


import i1 from '../../assets/Gallery/Image-1.png'
import i2 from '../../assets/Gallery/Image-2.png'
import i3 from '../../assets/Gallery/Image-3.png'
import i4 from '../../assets/Gallery/Image-4.png'
import i5 from '../../assets/Gallery/Image-5.png'
import i6 from '../../assets/Gallery/Image-6.png'
import i7 from '../../assets/Gallery/Image-7.png'
import i8 from '../../assets/Gallery/Image-8.png'
import i9 from '../../assets/Gallery/Image-9.png'
import i19 from '../../assets/Gallery/Image-9(3).png'


import i10 from '../../assets/Services/Image-1.1.png'
import i11 from '../../assets/Services/Image-1.2.png'
import i12 from '../../assets/Services/Image-1.3.png'


import i13 from '../../assets/Services/Image-2.1.png'
import i14 from '../../assets/Services/Image-2.2.png'
import i15 from '../../assets/Services/Image-2.3.png'


import i16 from '../../assets/Services/Image-3.1.png'
import i17 from '../../assets/Services/Image-3.2.png'
import i18 from '../../assets/Services/Image-3.3.png'


function GalleryGrid() {
  return (
    <>
      <section className="gallery-grid">
        <GalleryCard image={i1} name="DAWN BLOOM" price="$55/Bunch" />
        <GalleryCard image={i2} name="SOLSTICE STEMS" price="$30/Bunch" />
        <GalleryCard image={i3} name="WHISPER GREENS" price="$120/Bunch" />
        <GalleryCard image={i4} name="CLARITY PETALS" price="$55/Bunch" />
        <GalleryCard image={i5} name="RIVER STONE" price="$30/Bunch" />
        <GalleryCard image={i6} name="MOONLIT MEADOW" price="$120/Bunch" />
        <GalleryCard image={i7} name="EMBER LEAF" price="$55/Bunch" />
        <GalleryCard image={i8} name="SKYLINE BLOOM" price="$75/Bunch" />


        <div className="gallery-card">
          <div className="gallery-card-info">
            <h2 className="caption2">STILL WATERS</h2>
            <p className="heading4">$250/Bunch</p>
          </div>


          <picture>
            <source media="(max-width: 799px)" srcSet={i19} />
            <img src={i9} alt="Still Waters" />
          </picture>
        </div>
      </section>


      <section className="gallery-services">
        <p className="caption1">SERVICES</p>


        <hr className="divider" />


        <div className="service-category">
          <h2 className="heading1">FLORAL INSTALLATIONS</h2>


          <div className="service-images">
            <picture>
              <source media="(max-width: 799px)" srcSet={i11} />
              <source media="(max-width: 1199px)" srcSet={i12} />
              <img src={i10} alt="Floral installations" />
            </picture>
          </div>


          <p className="paragraph1">
            We create clean, contemporary designs that elevate any
            environment, from intimate gatherings to grand events.
          </p>
        </div>


        <hr className="divider" />


        <div className="service-category">
          <h2 className="heading1">NATIVE PLANT ARRANGEMENTS</h2>


          <div className="service-images">
            <picture>
              <source media="(max-width: 799px)" srcSet={i14} />
              <source media="(max-width: 1199px)" srcSet={i15} />
              <img src={i13} alt="Native plant arrangements" />
            </picture>
          </div>


          <p className="paragraph1">
            Our selection of locally sourced flora brings natural
            resilience and effortless elegance to your home.
          </p>
        </div>


        <hr className="divider" />


        <div className="service-category">
          <h2 className="heading1">CUSTOM FLORAL CONCEPTS</h2>


          <div className="service-images">
            <picture>
              <source media="(max-width: 799px)" srcSet={i17} />
              <source media="(max-width: 1199px)" srcSet={i18} />
              <img src={i16} alt="Custom floral concepts" />
            </picture>
          </div>


          <p className="paragraph1">
            Your vision, our blooms. We build arrangements that are
            both personal and exquisitely simple.
          </p>


      <section className="work-with-us">
        <p className="caption1">WORK WITH US</p>


        <h2 className="heading2">
          Discover how we can add a touch of natural beauty to your next event.
        </h2>


        <a href="/about" className="yellow-button">
          ABOUT US
        </a>
      </section>


        </div>
      </section>
    </>
  )
}


export default GalleryGrid



