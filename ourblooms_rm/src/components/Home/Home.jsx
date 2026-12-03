

import Header from './Header'
import WhatWeDo from './WhatWeDo'
import Carousel from './Carousel'
import i1 from '../../assets/About/Image.png'


function Home() {
 return (
   <main className="home">
     <Header />


     <section className="who-we-are">
       <p className="caption1">WHO WE ARE</p>


       <h2 className="heading2">
         We're Our Blooms® and we're here to help you find your floral story.
       </h2>


       <a href="/about" className="yellow-button">
         ABOUT US
       </a>
     </section>


     <Carousel />


     <WhatWeDo />


     <section className="purple-flower">
       <img src={i1} alt="Purple flowers" />
     </section>


     <section className="work-with-us">
       <p className="caption1">WORK WITH US</p>


       <h2 className="heading2">
         Discover how we can add a touch of natural beauty to your next event.
       </h2>


       <a href="/about" className="yellow-button">
         ABOUT US
       </a>
     </section>
   </main>
 )
}


export default Home





