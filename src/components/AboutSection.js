import React from "react";

export default function About() {
  return (
    <section className="sis-about-us-section section p-0 py-2">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT IMAGE SECTION */}

          <div className="col-lg-6">
            <div className="sisf-about-left-image position-relative">

              <figure className="sis-image-anime sis-reveal">
                <img
                  src="/images/about-left-image.png"
                  className="w-100"
                  alt="National Travels premium cab rental service in Pune"
                />
              </figure>

              {/* CUSTOMER SATISFACTION CARD */}

              <div
                className="sisf-sis-page-rating-part sis-radius p-3 mb-0 bg-white"
                data-aos="zoom-in"
                data-aos-delay="500"
              >
                {/* <div className="sis-users-image mb-2">
                  <figure>
                    <img
                      src="/images/user-image.png"
                      alt="National Travels customers"
                    />
                  </figure>
                </div> */}

                <div className="sisf-sis-content">
                  <div className="sisf-m-title">
                    <h2 className="sis-comman-title">
                      <span>★</span> Customer Satisfaction First
                    </h2>
                  </div>

                  <div className="sisf-m-text">
                    <p className="mb-0">
                      Committed to Comfortable Journeys and Exceptional Travel Experiences
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT CONTENT SECTION */}

          <div className="col-lg-6">

            {/* SECTION TITLE */}

            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle sis-text-anime-style-3">
                ABOUT NATIONAL TRAVELS
              </span>

              <h2 className="sisf-m-title sis-text-anime-style-3">
                Your Trusted Travel Partner for Every Destination Across India
              </h2>

              <div
                className="sisf-m-text"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <p>
                  National Travels is a Pune-based cab rental and
                  transportation service provider offering personalized
                  travel solutions for local journeys, outstation trips,
                  airport transfers, corporate transportation, family
                  vacations, and Pan India tours. Our fleet includes
                  Toyota Innova, Innova Crysta, Innova Hycross, and
                  Maruti Ertiga, providing comfortable vehicle options
                  for different travel requirements.
                </p>
              </div>

              <div
                className="sisf-m-text"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <p className="mt-3">
                  Whether you are planning a Pune to Mumbai airport
                  transfer, a relaxing Goa vacation, a religious tour,
                  or an important business journey, National Travels
                  focuses on passenger comfort, transparent pricing,
                  professional chauffeur services, and convenient
                  travel arrangements. We aim to make every journey
                  smooth, enjoyable, and memorable.
                </p>
              </div>

            </div>

            {/* ABOUT FEATURES */}

            <div className="sisf-about-contents-hovered">

              {/* FEATURE 1 */}

              <div
                className="sisf-about-contents"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="sisf-e-inner d-flex align-items-center gap-4">

                  <div className="sis-icon-image">
                    <div className="sisf-about-icon-image">
                      <figure>
                        <img
                          src="/images/about-icon1.svg"
                          alt="Convenient online cab booking with National Travels"
                        />
                      </figure>
                    </div>
                  </div>

                  <div className="sisf-e-content">
                    <div className="sisf-sis-e-title mb-2">
                      <h3 className="sisf-e-title">
                        Hassle-Free Booking & Flexible Travel Packages
                      </h3>
                    </div>

                    <div className="sisf-e-text">
                      <p className="mb-0">
                        Enjoy convenient cab booking with customized
                        one-way, round-trip, airport transfer, corporate,
                        and outstation travel packages designed around
                        your destination, schedule, and budget.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* FEATURE 2 */}

              <div
                className="sisf-about-contents"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="sisf-e-inner d-flex align-items-center gap-4">

                  <div className="sis-icon-image">
                    <div className="sisf-about-icon-image">
                      <figure>
                        <img
                          src="/images/about-icon2.svg"
                          alt="Premium fleet and professional chauffeur services"
                        />
                      </figure>
                    </div>
                  </div>

                  <div className="sisf-e-content">
                    <div className="sisf-sis-e-title mb-2">
                      <h3 className="sisf-e-title">
                        Premium Vehicles & Professional Chauffeurs
                      </h3>
                    </div>

                    <div className="sisf-e-text">
                      <p className="mb-0">
                        Experience comfortable road travel with our
                        well-maintained fleet and professional drivers.
                        From short city rides to long-distance interstate
                        journeys, we prioritize passenger safety,
                        punctuality, and personalized service.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* BUTTON AND CONTACT */}

            <div className="button-group d-flex align-items-center flex-wrap">

              <div
                className="sisf-m-button"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <a
                  href="/our-fleet"
                  className="sis-btn-default"
                >
                  Explore Our Fleet
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>

              <div className="sis-divider-border mx-4"></div>

              <div
                className="sisf-sis-contact-information sis-contact mb-0"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <div className="sisf-contact-box d-flex align-items-center gap-3">

                  <div className="sisf-icon">
                    <a
                      href="tel:+917414947373"
                      aria-label="Call National Travels"
                    >
                      <i className="fa-solid fa-phone-volume"></i>
                    </a>
                  </div>

                  <div className="sisf-sis-e-content">
                    <span className="sis-title d-block">
                      Cab Booking & Enquiry
                    </span>

                    <a
                      href="tel:+917414947373"
                      className="sis-title sis-comman-title d-block"
                    >
                      +91 7414947373
                    </a>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}