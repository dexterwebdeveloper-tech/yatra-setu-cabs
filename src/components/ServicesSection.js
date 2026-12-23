import React from "react";
import "./ServicesSection.css";

const steps = [
  {
    id: 1,
    icon: "fa-solid fa-map-location-dot",
    title: "Choose Your Destination",
    description:
      "Select your pickup location and destination. Whether you are planning a local trip, outstation journey, airport transfer, or round trip, we have the right travel solution for you.",
    theme: "brown",
  },
  {
    id: 2,
    icon: "fa-solid fa-car-side",
    title: "Select Your Cab",
    description:
      "Choose a cab that perfectly matches your travel requirements and budget. Enjoy comfortable vehicles, professional drivers, and affordable fares for a stress-free ride.",
    theme: "orange",
  },
  {
    id: 3,
    icon: "fa-solid fa-calendar-check",
    title: "Confirm Your Booking",
    description:
      "Confirm your cab booking and get ready for your journey. Our team ensures a smooth booking experience so you can travel safely, comfortably, and without any hassle.",
    theme: "navy",
  },
];

const ServicesSection = () => {
  return (
    <section className="section ysc-how-it-works">

      <div className="container">

        <div
          className="section-heading ysc-work-heading"
          data-aos="fade-down"
        >

          <span className="ysc-work-subtitle">
            <i className="fa-solid fa-route"></i>
            SIMPLE BOOKING PROCESS
          </span>

          <h2>
            How It <span>Works</span>
          </h2>

          <div className="ysc-work-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Booking your ride with Yatra Setu Cabs is simple and
            convenient. Follow these three easy steps and enjoy
            a comfortable journey to your destination.
          </p>

        </div>

        <div className="services-work">

          <div className="row g-4">

            {steps.map((step) => (
              <div
                className="col-12 col-md-4 d-flex"
                data-aos="fade-up"
                data-aos-delay={step.id * 100}
                key={step.id}
              >

                <div
                  className={`ysc-work-card ysc-work-${step.theme}`}
                >

                  <div className="ysc-work-top">

                    <span className="ysc-work-step">
                      STEP {String(step.id).padStart(2, "0")}
                    </span>

                    <i className="fa-solid fa-arrow-right-long ysc-work-arrow"></i>

                  </div>

                  <div className="ysc-work-icon-wrap">

                    <div className="ysc-work-icon">

                      <i
                        className={step.icon}
                        aria-hidden="true"
                      ></i>

                    </div>

                    <span className="ysc-work-number">
                      {step.id}
                    </span>

                  </div>

                  <div className="ysc-work-content">

                    <h3>{step.title}</h3>

                    <div className="ysc-work-line"></div>

                    <p>{step.description}</p>

                  </div>

                  <div className="ysc-work-footer">

                    <i className="fa-solid fa-circle-check"></i>

                    <span>Yatra Setu Cabs</span>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default ServicesSection;