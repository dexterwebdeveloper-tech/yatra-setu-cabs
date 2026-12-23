
import React from "react";
import ServicesSection from "../components/ServicesSection";
import VisionMission from "../components/VisionMission";

const AboutSection = () => {
  return (
  <>
  
   <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
           <h3>About us</h3>
          </div>
        </div>
      </section>



    <section className="section about-sec">
      <div className="container">
        <div className="row align-items-center">

          {/* About Image */}
          <div className="col-lg-6" data-aos="fade-down">
            <div className="about-img">
              <div className="about-exp">
                {/* <span>12+ years of experiences</span> */}
              </div>

              <div className="abt-img">
                <img
                  src="/images/about.png"
                  className="img-fluid"
                  alt="About us"
                />
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="col-lg-6" data-aos="fade-down">
          
<div className="about-content">
  <h6>ABOUT YATRA SETU CABS</h6>

  <h2>Your Journey, Our Responsibility – Travel With Comfort</h2>

  <p>
    Welcome to Yatra Setu Cabs, your trusted partner for safe,
    comfortable, and affordable travel. We are dedicated to
    making every journey smooth and hassle-free with reliable
    cab services tailored to your travel needs.
  </p>

  <p>
    Whether you need a local taxi, an outstation cab, an
    airport transfer, or a one-way or round-trip journey,
    Yatra Setu Cabs is here to get you to your destination
    safely and on time. Our focus is on customer satisfaction,
    professional service, and a comfortable travel experience.
  </p>

  <div className="row">
    <div className="col-md-6">
      <ul>
        <li>Safe and comfortable rides</li>
        <li>Affordable and transparent pricing</li>
      </ul>
    </div>

    <div className="col-md-6">
      <ul>
        <li>Experienced and professional drivers</li>
        <li>Easy and hassle-free cab booking</li>
      </ul>
    </div>
  </div>
</div>

          </div>

        </div>
      </div>
    </section>
    <ServicesSection/>
    <VisionMission/>
  </>
  );
};

export default AboutSection;
