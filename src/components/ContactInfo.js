
import React from "react";

const ContactInfo = () => {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/backgrounds/page-header-bg.jpg)"
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>Contact Us</h3>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-info">
        <div className="container">
          <div className="row">

            {/* MOBILE NUMBER */}
            <div
              className="col-xl-4 col-lg-4 col-md-6 col-12 wow fadeInLeft"
              data-wow-delay="100ms"
            >
              <div className="contact-info__single">
                <div className="contact-info__icon">
                  <span className="icon-call"></span>
                </div>

                <p>Contact Us</p>

                <h3>
                  <a href="tel:+917414947373">
                    +91 7414947373
                  </a>
                </h3>
              </div>
            </div>

            {/* EMAIL INFORMATION */}
            <div
              className="col-xl-4 col-lg-4 col-md-6 col-12 wow fadeInUp"
              data-wow-delay="200ms"
            >
              <div className="contact-info__single">
                <div className="contact-info__icon">
                  <span className="icon-email"></span>
                </div>

                <p>Mail Us</p>

                <h3>
                  <a href="mailto:booking@yatrasetucabs.com">
                    booking@yatrasetucabs.com
                  </a>
                </h3>
              </div>
            </div>

            {/* OFFICE LOCATION */}
            <div
              className="col-xl-4 col-lg-4 col-md-12 col-12 wow fadeInRight"
              data-wow-delay="300ms"
            >
              <div className="contact-info__single">
                <div className="contact-info__icon">
                  <span className="icon-location"></span>
                </div>

                <p>Our Office Location</p>

                <h3>
                  Pune Taxi Services
                  <br />
                  Anurag Complex, Pune Solapur Road,
                  <br />
                  Gulmohar Park Kamte Vasti,
                  <br />
                  Loni Kalbhor Toll Naka,
                  <br />
                  Haveli, Pune - 412307,
                  <br />
                  Maharashtra, India.
                </h3>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <div className="contact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.1925289798523!2d73.9933404!3d18.4926496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2e93d16cd13a1%3A0x9ed3c5f1ddec8af6!2sAnurag%20complex!5e1!3m2!1sen!2sin!4v1795671773210!5m2!1sen!2sin"
          title="Pune Taxi Services Office Location"
          width="100%"
          height="450"
          style={{
            border: 0,
            display: "block"
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
    </>
  );
};

export default ContactInfo;
