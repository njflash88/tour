import React from 'react'

const Tours = () => {
  return (
   <article className="tours" id="tours">
   <h2>featured <span className="text-secondary">tours </span></h2>
   <div className="cards">
      {/* <!-- card x 4 --> */}
      <div className="card">
         <div className="card-img">
            <img src="/src/image/tour-1.png" alt=""/>
            <p>7-7-2026</p>
         </div>
         
         <div className="card-content">
            <h3>adventure</h3>
            <p>Lorem, ipsum dolor.</p>
            <ul>
               <li><i className="fa-solid fa-map" ></i>China</li>
               <li>6 days</li>
               <li>From $1200</li>
            </ul>
            <a href="#" className="btn">read more</a>
         </div>
      </div>

      <div className="card">
         <div className="card-img">
            <img src="/src/image/tour-2.png" alt=""/>
            <p>1-5-2026</p>
         </div>
         <div className="card-content">
            <h3>adventure</h3>
            <p>Lorem, ipsum dolor.</p>
            <ul>
               <li><i className="fa-solid fa-map" ></i>Thailand</li>
               <li>6 days</li>
               <li>From $1200</li>
            </ul>
            <a href="#" className="btn">read more</a>
         </div>
      </div>

      <div className="card">
         <div className="card-img">
            <img src="/src/image/tour-3.png" alt=""/>
            <p>12-12-2025</p>
         </div>
         <div className="card-content">
            <h3>adventure</h3>
            <p>Lorem, ipsum dolor.</p>
            <ul>
               <li><i className="fa-solid fa-map" ></i>China</li>
               <li>6 days</li>
               <li>From $1200</li>
            </ul>
            <a href="#" className="btn">read more</a>
         </div>
      </div>

      <div className="card">
         <div className="card-img">
            <img src="/src/image/tour-4.png" alt=""/>
            <p>12-12-2025</p>
         </div>
         <div className="card-content">
            <h3>adventure</h3>
            <p>Lorem, ipsum dolor.</p>
            <ul>
               <li><i className="fa-solid fa-map" ></i>China</li>
               <li>6 days</li>
               <li>From $1200</li>
            </ul>
            <a href="#" className="btn">read more</a>
         </div>
      </div>
     
   </div>
</article>
  )
}

export default Tours