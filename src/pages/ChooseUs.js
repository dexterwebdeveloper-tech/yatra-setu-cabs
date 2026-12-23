import React from "react";
import "./ChooseUs.css";

const ChooseUs = () => {
  const features = [
    {
      id: 1,
      icon: "fa-solid fa-car-side",
      title: "Well-Maintained Fleet",
      description:
        "Choose from comfortable sedans, SUVs and premium vehicles suitable for local travel, airport transfers and outstation journeys.",
      theme: "brown",
    },
    {
      id: 2,
      icon: "fa-solid fa-user-tie",
      title: "Professional Drivers",
      description:
        "Enjoy comfortable journeys with experienced and courteous drivers who prioritize passenger safety and convenience.",
      theme: "orange",
    },
    {
      id: 3,
      icon: "fa-solid fa-wallet",
      title: "Transparent Pricing",
      description:
        "Get competitive cab quotations with clear travel charges and booking details according to your journey requirements.",
      theme: "navy",
    },
    {
      id: 4,
      icon: "fa-solid fa-headset",
      title: "24/7 Booking Assistance",
      description:
        "Connect with our booking team for cab enquiries, vehicle availability, airport transfers and upcoming travel plans.",
      theme: "navy",
    },
    // {
    //   id: 5,
    //   icon: "fa-solid fa-map-location-dot",
    //   title: "Pan India Cab Network",
    //   description:
    //     "Explore Pune, Mumbai, Nashik, Goa, Kolhapur and destinations across India with convenient outstation cab services.",
    //   theme: "brown",
    // },
    // {
    //   id: 6,
    //   icon: "fa-solid fa-calendar-check",
    //   title: "Flexible Travel Options",
    //   description:
    //     "Plan one-way trips, round trips, corporate travel, family vacations and pilgrimage tours according to your schedule.",
    //   theme: "orange",
    // },
  ];

  return (
    <section className="section ysc-choose-section">

      <div className="container">

        <div className="row g-4 align-items-stretch">

          {/* Left Side Content */}
          <div className="col-12 col-lg-7">

            {/* Section Heading */}
            <div
              className="ysc-choose-heading"
              data-aos="fade-down"
            >

              <span className="ysc-choose-subtitle">
                <i className="fa-solid fa-shield-halved"></i>
                YOUR JOURNEY, OUR PRIORITY
              </span>

              <h2>
                Why Choose <span>Yatra Setu Cabs?</span>
              </h2>

              <div className="ysc-choose-heading-line">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <p>
                Yatra Setu Cabs brings together comfortable
                vehicles, professional drivers, flexible booking
                options and reliable travel assistance. Whether
                you are planning an airport transfer, corporate
                journey, family vacation or outstation trip,
                we make your travel experience convenient
                and comfortable.
              </p>

            </div>

            {/* Feature Cards */}
            <div className="row g-3">

              {features.map((feature, index) => (
                <div
                  className="col-12 col-md-6 d-flex"
                  key={feature.id}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                >

                  <article
                    className={`ysc-choose-card ysc-choose-${feature.theme}`}
                  >

                    <div className="ysc-choose-card-top">

                      <div className="ysc-choose-icon">
                        <i
                          className={feature.icon}
                          aria-hidden="true"
                        ></i>
                      </div>

                      <span className="ysc-choose-number">
                        {String(feature.id).padStart(2, "0")}
                      </span>

                    </div>

                    <h3>{feature.title}</h3>

                    <div className="ysc-choose-card-line"></div>

                    <p>{feature.description}</p>

                  </article>

                </div>
              ))}

            </div>

          </div>

          {/* Right Side - Only One Image */}
          <div
            className="col-12 col-lg-5 d-flex"
            data-aos="fade-left"
          >

            <div className="ysc-choose-image-card">

              <div className="ysc-choose-image-heading">

                <span>
                  <i className="fa-solid fa-route"></i>
                  TRAVEL WITH CONFIDENCE
                </span>

                <h3>
                  Comfort Beyond
                  <strong> Every Mile</strong>
                </h3>

                <p>
                  Connecting people, places and memorable
                  journeys.
                </p>

              </div>

              {/* Your Existing Image */}
              <div className="ysc-choose-image-wrap">

                <img
                  src="/images/quality-img.png"
                  className="img-fluid"
                  alt="Comfortable cab rental service by Yatra Setu Cabs"
                  loading="lazy"
                />

              </div>

              {/* Travel Highlights */}
              {/* <div className="ysc-choose-image-highlights">

                <div>
                  <i className="fa-solid fa-car-side"></i>
                  <span>Comfortable Cabs</span>
                </div>

                <div>
                  <i className="fa-solid fa-route"></i>
                  <span>Outstation Travel</span>
                </div>

                <div>
                  <i className="fa-solid fa-plane-departure"></i>
                  <span>Airport Transfers</span>
                </div>

              </div> */}

              {/* Booking Information */}
              <div className="ysc-choose-image-footer">

                <div className="ysc-choose-support">

                  <div className="ysc-choose-support-icon">
                    <i className="fa-solid fa-phone-volume"></i>
                  </div>

                  <div>
                    <small>Plan Your Next Journey</small>

                    <a href="tel:+917414947373">
                      +91 7414947373
                    </a>
                  </div>

                </div>

                <a
                  href="https://wa.me/917414947373?text=Hello%20Yatra%20Setu%20Cabs%20Team%2C%20I%20want%20to%20book%20a%20cab%20for%20my%20upcoming%20journey."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ysc-choose-whatsapp"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                  Book Your Cab
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ChooseUs;