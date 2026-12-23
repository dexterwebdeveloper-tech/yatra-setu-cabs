import React from "react";
import "./Contact.css";

const Contact = () => {
  const googleMap =
    "https://maps.app.goo.gl/Pemsqpz2586Ruf7r6";

  const mapAddress =
    "Yatra Setu Cabs, Kalptaru Apartment, Dhankawdi, Pune, Maharashtra, India";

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
           <h3>Contact us</h3>
          </div>
        </div>
      </section>

    
    <section className="ysc-contact-section">
      <div className="container">

        <div className="ysc-contact-heading">
          <span className="ysc-contact-subtitle">
            <i className="fa-solid fa-headset"></i>
            CONNECT WITH YATRA SETU CABS
          </span>

          <h2>
            Your Journey Begins <em>With Us</em>
          </h2>

          <div className="ysc-contact-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Planning a local ride, airport transfer or outstation
            journey? Connect with Yatra Setu Cabs for convenient
            cab bookings and personalized travel assistance.
          </p>
        </div>

        <div className="row g-4">

          {/* Mobile Number */}

          <div className="col-12 col-md-4">
            <div
              className="ysc-contact-card ysc-phone-card"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <span className="ysc-contact-number">01</span>

              <i className="fa-solid fa-phone ysc-contact-bg-icon"></i>

              <div className="ysc-contact-icon">
                <i className="fa-solid fa-phone-volume"></i>
              </div>

              <div className="ysc-contact-content">
                <span className="ysc-contact-label">
                  SPEAK WITH OUR TEAM
                </span>

                <h3>Cab Booking & Support</h3>

                <div className="ysc-contact-line"></div>

                <p>
                  Contact our booking team for vehicle availability,
                  cab fares and customized travel packages.
                </p>

                <a
                  href="tel:+917414947373"
                  className="ysc-contact-value"
                >
                  +91 7414947373
                </a>
              </div>

              <a
                href="tel:+917414947373"
                className="ysc-contact-btn"
              >
                <i className="fa-solid fa-phone"></i>
                Call Now
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Email Address */}

          <div className="col-12 col-md-4">
            <div
              className="ysc-contact-card ysc-email-card"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <span className="ysc-contact-number">02</span>

              <i className="fa-solid fa-envelope ysc-contact-bg-icon"></i>

              <div className="ysc-contact-icon">
                <i className="fa-solid fa-envelope-open-text"></i>
              </div>

              <div className="ysc-contact-content">
                <span className="ysc-contact-label">
                  WRITE TO US
                </span>

                <h3>Travel Enquiries</h3>

                <div className="ysc-contact-line"></div>

                <p>
                  Share your journey details, corporate travel
                  requirements or cab rental enquiries with us.
                </p>

                <a
                  href="mailto:booking@yatrasetucabs.com"
                  className="ysc-contact-value ysc-contact-email"
                >
                  booking@yatrasetucabs.com
                </a>
              </div>

              <a
                href="mailto:booking@yatrasetucabs.com"
                className="ysc-contact-btn"
              >
                <i className="fa-solid fa-paper-plane"></i>
                Send Email
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Office Address */}

          <div className="col-12 col-md-4">
            <div
              className="ysc-contact-card ysc-address-card"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <span className="ysc-contact-number">03</span>

              <i className="fa-solid fa-location-dot ysc-contact-bg-icon"></i>

              <div className="ysc-contact-icon">
                <i className="fa-solid fa-map-location-dot"></i>
              </div>

              <div className="ysc-contact-content">
                <span className="ysc-contact-label">
                  VISIT OUR OFFICE
                </span>

                <h3>Our Pune Location</h3>

                <div className="ysc-contact-line"></div>

                <address className="ysc-contact-address">
                  <strong>Yatra Setu Cabs</strong>
                  <br />
                  Sr. No. 24, Office No. 103,
                  <br />
                  Kalptaru Apartment, Dhankawdi,
                  <br />
                  Pune, Maharashtra, India.
                  <br />
                  No. 307, 3rd Floor,
                  <br />
                  Pune, Maharashtra - 411041.
                </address>
              </div>

              <a
                href={googleMap}
                target="_blank"
                rel="noopener noreferrer"
                className="ysc-contact-btn"
              >
                <i className="fa-solid fa-location-arrow"></i>
                Get Directions
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Google Map */}

          <div className="col-12">
            <div
              className="ysc-contact-map-card"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="ysc-contact-map-header">

                <div className="ysc-contact-map-heading">
                  <div className="ysc-contact-map-icon">
                    <i className="fa-solid fa-map-location-dot"></i>
                  </div>

                  <div>
                    <span>LOCATE OUR OFFICE</span>
                    <h3>Find Yatra Setu Cabs on Google Maps</h3>
                    <p>Dhankawdi, Pune, Maharashtra, India</p>
                  </div>
                </div>

                <a
                  href={googleMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ysc-contact-map-btn"
                >
                  <i className="fa-solid fa-location-arrow"></i>
                  Open Google Maps
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </div>

              <div className="ysc-contact-map-body">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    mapAddress
                  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  title="Yatra Setu Cabs Pune Office Location"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="ysc-contact-map-footer">
                <div>
                  <i className="fa-solid fa-location-dot"></i>
                  <span>
                    Yatra Setu Cabs – Dhankawdi, Pune
                  </span>
                </div>

                <a
                  href="https://www.yatrasetucabs.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-solid fa-globe"></i>
                  www.yatrasetucabs.com
                </a>
              </div>

              <div className="ysc-contact-color-strip">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  );
};

export default Contact;