

import i1 from '../../assets/Lily/Image.png'
import FlowerSection from './FlowerSection'


function OurStory() {
  return (
    <section className="about-story">
      <div className="story-top">
        <p className="caption1">OUR STORY</p>


        <img
          src={i1}
          alt="Lily Smith holding flowers"
          className="lily-image"
        />


        <div className="about-owner">
          <h3 className="caption2">LILY SMITH</h3>
          <p className="heading4">Owner</p>
        </div>
      </div>


      <h2 className="heading2 story-heading">
        Our Blooms was founded in honor of Lily Smith’s loving
        aunts, Teresa and Beth.
      </h2>


      <FlowerSection />


      <div className="story-content">
        <p className="paragraph2">
          Lily’s journey with flowers began in the heart of Oregon,
          amidst the flourishing fields of her aunts' flower farm.
          It was there, surrounded by the abundance of nature, that
          she discovered her passion for floral design. From learning
          the names of each bloom to understanding the delicate balance
          of a bouquet, she absorbed the artistry of flowers like the
          rich Oregon soil.
        </p>


        <p className="paragraph2">
          Bloom & Co. is the expression of that lifelong passion, a
          place where her love for flowers translates into beautifully
          curated arrangements that bring joy and elegance to your spaces.
        </p>
      </div>
    </section>
  )
}


export default OurStory



