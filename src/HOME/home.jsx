import React from "react";
import "./home.css";





const Home = () => {
    return (<>
  <div className="homepage">
  <span>
   <img className="homeimg" src="/Home-Image.jpg" alt="Home"  />
  </span>
  <span>
    <h2 className="wehed">We are full Services</h2>
    <h2 className="agency">Digital Marketing Agency</h2>
    <h3 className="impact">Welcome to the Digital Impacts</h3>
    <hr className="homehr" />
    <p className="parahome">We partner with our clients with a team of professionals, we are able to provide <br />
the best on our side. We strive to be leaders in digital marketing services worldwide <br />
by revolutionizing the industry and setting new standards of professionalism and success.</p>
  </span>
  </div>
  <button className="msgbtn">Message Us Now</button>
    </>);
    }
    export default Home;
   
