
import React from "react";

const ServicesSection = () => {
  return (
    <section className="section services bg-light-primary">

      {/* Right Background Image */}
      <div className="service-right">
        <img
          src="/assets/img/bg/service-right.svg"
          className="img-fluid"
          alt="Decorative background"
        />
      </div>

      <div className="container">

        {/* Heading Title */}
        <div className="section-heading" data-aos="fade-down">
          <h2>How It Works</h2>
          <p>
            Booking your ride with Yatra Setu Cabs is simple and
            convenient. Follow these three easy steps and enjoy
            a comfortable journey to your destination.
          </p>
        </div>
        {/* /Heading Title */}

        <div className="services-work">
          <div className="row">

            {/* Service 1 */}
            <div
              className="col-lg-4 col-md-4 col-12"
              data-aos="fade-down"
            >
              <div className="services-group">

                <div className="services-icon border-secondary">
                  <img
                    className="icon-img bg-secondary"
                    src="/assets/img/icons/services-icon-01.svg"
                    alt="Choose your destination"
                  />
                </div>

                <div className="services-content">
                  <h3>1. Choose Your Destination</h3>
                  <p>
                    Select your pickup location and destination.
                    Whether you are planning a local trip,
                    outstation journey, airport transfer, or
                    round trip, we have the right travel solution
                    for you.
                  </p>
                </div>

              </div>
            </div>

            {/* Service 2 */}
            <div
              className="col-lg-4 col-md-4 col-12"
              data-aos="fade-down"
            >
              <div className="services-group">

                <div className="services-icon border-warning">
                  <img
                    className="icon-img bg-warning"
                    src="/assets/img/icons/services-icon-02.svg"
                    alt="Select your cab"
                  />
                </div>

                <div className="services-content">
                  <h3>2. Select Your Cab</h3>
                  <p>
                    Choose a cab that perfectly matches your
                    travel requirements and budget. Enjoy
                    comfortable vehicles, professional drivers,
                    and affordable fares for a stress-free ride.
                  </p>
                </div>

              </div>
            </div>

            {/* Service 3 */}
            <div
              className="col-lg-4 col-md-4 col-12"
              data-aos="fade-down"
            >
              <div className="services-group">

                <div className="services-icon border-dark">
                  <img
                    className="icon-img bg-dark"
                    src="/assets/img/icons/services-icon-03.svg"
                    alt="Confirm your booking"
                  />
                </div>

                <div className="services-content">
                  <h3>3. Confirm Your Booking</h3>
                  <p>
                    Confirm your cab booking and get ready for
                    your journey. Our team ensures a smooth
                    booking experience so you can travel safely,
                    comfortably, and without any hassle.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
