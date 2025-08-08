import React from 'react'

const Services = () => {
  return (
   <main className="services" id="services"> 
   <h2>OUR <span className="text-secondary">SERVICES</span></h2>
   <div className="services-content">
      <div className="services-title">
         <i className="fa-solid fa-wallet"></i>
         <h3>Saving Money</h3>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
      <div className="services-title">
         <i className="fa-solid fa-tree"></i>
         <h3>endless hiking</h3>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div><div className="services-title">
         <i className="fa-solid fa-dumbbell"></i>
         <h3>amazing comfort</h3>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
   </div>
</main>
  )
}

export default Services