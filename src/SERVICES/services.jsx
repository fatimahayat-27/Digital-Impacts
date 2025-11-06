import React from "react";
import "./services.css";
const Services = () => {
    return (
        <>
            <div>
                <h2 className="servicehed">
                    <span className="blackhed">We  </span>
                    <span className="bluehed">Provide </span>
                    <span className="
            blackhed">The Best <br /> Services With </span>
                    <span className="bluehed">Our <br /> Developers</span>
                </h2>
            </div>
            <div className="top">
                <span className="box1">
                    <h2>Digital Marketing</h2>
                    <p>The Digital Impacts have <br /> compiled a list of the best <br /> digital marketing companies in <br /> the world.</p>
                </span>
                <span className="box2">
                    <h2>Web Development</h2>
                    <p>Web design services comprise <br /> the process of user interface <br /> (UI) and user experience (UX) <br /> design of any web-based <br /> solution.</p>

                </span>
                <span className="box3">
                    <h2>Graphic Designing</h2>
                    <p>Create visual concepts to <br /> communicate ideas that <br /> inspire and captivate <br />consumers, creative thinking, <br /> an aptitude towards art and <br />design</p>
                </span>
            </div>
            <div className="bottom">
                <span className="box4">
                    <h2>Content Writer</h2>
                    <p>That content can include blog <br /> posts, video or podcast scripts, <br />ebooks or whitepapers, press <br /> releases, product category <br />descriptions, landing page or social media</p>
                </span>
                <span className="box5">
                    <h2>SEO</h2>
                    <p>Help search engines find, <br /> crawl, and index your content <br /> efficiently. The website can <br />become easily findable, more <br /> relevant and popular towards <br /> user search querie.</p>
                </span>
            </div>
            <div className="industry">
                <h1 >
                    <span className="blackhed">Industries We</span><br />
                    <span className="bluehed">Work With</span>
                </h1>
            </div>
            <p className="workpara">
                We work as a technology partner for various industries <br />
                Our expertise can be applied to the specific demands <br />
                and nuances in your industry
            </p>
            <div className="servimgbar">
                <div className="row1">
                    <span>
                        <img className="servimg" src="/Estate.jpg" alt="estate" />
                        <h3 className="imghed">ESTATE</h3>
                    </span>
                    <span>
                        <img className="servimg" src="/Education.jpg" alt="education" />
                        <h3 className="imghed">EDUCATION</h3>
                    </span>
                    <span>
                        <img className="servimg" src="/Commerce.jpg" alt="commerce" />
                        <h3 className="imghed">COMMERCE</h3>
                    </span>

                </div>
                <div className="row2">
                    <span>
                        <img className="servimg" src="/Hospitality.jpg" alt="hospitality" />
                        <h3 className="imghed"> HOSPITALITY</h3>
                    </span>
                    <span>
                        <img className="servimg" src="/Health-Care.jpg" alt="health" />
                        <h3 className="imghed"> HEALTHCARE</h3>
                    </span>
                     <span>
                    <img className="servimg" src="/Fintech.jpg" alt="fintech" />
                    <h3 className="imghed"> FINTECH</h3>
                </span>
                </div>
            </div>

        </>)
}
export default Services;