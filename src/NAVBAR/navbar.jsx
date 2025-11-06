import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
    return (<>
        <div className="navbar">
            <span className="logo">
            <h1 className="dlogo">D</h1>
            <h2 className="impacts">IGITAL <br /> IMPACTS</h2>
            </span>
            <ul className="lists">
                <li ><Link className="navlist" to="/">Home</Link></li>
                <li ><Link className="navlist" to="/Services">Services</Link></li>
                <li ><Link className="navlist" to="/About">About Us</Link></li>
                <li ><Link className="navlist" to="/Portfolio">Portfolio</Link></li>
            </ul>
            <button className="contactbtn">Contact Us</button>
        </div>
    </>);
}

export default Navbar;