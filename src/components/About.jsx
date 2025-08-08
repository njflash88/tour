import React from 'react'

const About = () => {
  return (
   <section className="about" id="about">
   <h2>about <span className="text-secondary">us</span></h2>
   <div className="about-content">
      <div className="about-img">
         <img src="/src/image/DSC_0888.JPG" alt="about the cat"/>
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