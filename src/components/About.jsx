import React from 'react'
import img from "../assets/DSC_0888.JPG"
import Title from './Title'
const About = () => {
  return (
   <section className="about" id="about">
   <Title title="about" subtitle="us"/>
   <div className="about-content">
      <div className="about-img">
         <img src={img} alt="about the cat"/>
      </div>
      <div className="text">
         <h3>Explore the Difference</h3>
         <p>Lorem ipsum dolor, sit am Alias rem molestiae maxime.</p>
         <p>Lorem ipsum dolor, sit am Alias rem molestiae maxime.</p>
         <a href="#tours" className="btn-about">read more</a>
      </div>
   </div>
</section>
  )
}

export default About