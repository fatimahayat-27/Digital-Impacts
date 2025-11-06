import React from "react";
import "./portfolio.css";
const Portfolio = () => {
    return(
        <>
    <h2 className="porthead">Projects We've Delivered</h2>
    <p className="portpara">Over the past 10 years, we have designed and built a wide range of high-quality products from scratch. Our team has finished various web and mobile apps <br /> related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented reality, action sports, finance and sharing economy.</p>


    <div className="portbar">
      <div className="revive">
       <span className="revivespan">
        <h3 className="revivespan">INDUSTRY</h3>
        <h1 className="revivespan">REVIVE</h1>
        <h3 className="revivespan2">WEB DEVELOPMENT</h3>
        <h3 className="revivespan2">QUALITY ASSURANCE</h3>
       </span>
        <span >
            <img className="reviveimage" src="/Revive.jpg" alt="" />
        </span>
      </div>
      <div className="voeux">
      <span>
        <img className="voeuximage" src="/Voeux.jpg" alt="" />
      </span>
      <span className="voeuxtext">
         <h3 className="small">INDUSTRY</h3>
         <h2 className="big">Voeux</h2>
         <h3 className="small">Natural Skin Care</h3>
         <h3 className="small">WEB DEVELOPMENT</h3>
         <h3 className="small">QUALITY ASSURANCE</h3>
      </span>
      </div>
      <div className="kingz">
        <span className="kingztext">
           <h3 className="small">INDUSTRY</h3>
         <h2 className="big">Kingz</h2>
         <h3 className="small">Natural Skin Care</h3>
         <h3 className="small">WEB DEVELOPMENT</h3>
         <h3 className="small">QUALITY ASSURANCE</h3>
      
        </span>
        <span>
            <img className="kingzimage" src="/The Kingz.jpg" alt="" />
        </span>

      </div>
      
    </div>
        </>

    

    )
}
export default Portfolio;