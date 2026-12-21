
import React from "react";

export default function WhyChooseUs() {
  return (
    <section className="sis-why-choose-us-section sisf-page-background sis-br-radius section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="row">
          <div className="col-lg-9">

            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle white sis-text-anime-style-3">
                WHY CHOOSE US
              </span>

              <h2 className="sisf-m-title text-white sis-text-anime-style-3">
                Delivering Reliable, Safe & Comfortable Travel Services
                for Every Journey
              </h2>

              <div
                className="sisf-m-text"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <p className="text-white">
                  At National Travels, we are committed to providing
                  reliable and comfortable transportation services
                  for every journey. Whether you need local travel,
                  outstation trips, airport transfers, family
                  vacations, or group transportation, our diverse
                  vehicle fleet and professional drivers ensure a
                  convenient, safe, and pleasant travel experience.
                </p>
              </div>

              <div
                className="sisf-m-button pt-4 mt-2"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <a href="/fleet" className="sis-btn-default btn-light">
                  Discover Fleet
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>

            </div>
          </div>

          <div className="col-lg-3"></div>
        </div>

        {/* FEATURE CARDS */}

        <div className="row">

          {/* CARD 1 */}

          <div className="col-lg-4 col-md-6">
            <div
              className="sisf-why-choose-contents p-4 overflow-hidden sis-radius"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="sisf-e-inner position-relative">

                <div className="sisf-e-content">

                  <div className="sisf-m-count">
                    <span>01</span>
                  </div>

                  <div className="sis-e-title mb-2">
                    <h3 className="text-white">
                      Professional Drivers
                    </h3>
                  </div>

                  <div className="sis-e-text">
                    <p className="text-white mb-0">
                      Travel with experienced and professional
                      drivers committed to providing a comfortable,
                      convenient, and reliable journey for every
                      passenger.
                    </p>
                  </div>

                </div>

                {/* <div className="sisf-why-choose-image-bottom text-end">
                  <figure>
                    <img
                      src="/images/car-image-3.png"
                      alt="Professional cab drivers"
                    />
                  </figure>
                </div> */}

              </div>
            </div>
          </div>

          {/* CARD 2 */}

          <div className="col-lg-4 col-md-6">
            <div
              className="sisf-why-choose-contents p-4 overflow-hidden sis-radius"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="sisf-e-inner position-relative">

                <div className="sisf-e-content">

                  <div className="sisf-m-count">
                    <span>02</span>
                  </div>

                  <div className="sis-e-title mb-2">
                    <h3 className="text-white">
                      Easy & Fast Booking
                    </h3>
                  </div>

                  <div className="sis-e-text">
                    <p className="text-white mb-0">
                      Book your preferred vehicle easily through
                      WhatsApp or phone. Our simple enquiry process
                      makes planning your next journey convenient
                      and hassle-free.
                    </p>
                  </div>

                </div>

                {/* <div className="sisf-why-choose-image-bottom text-end">
                  <figure>
                    <img
                      src="/images/car-image-2.png"
                      alt="Easy cab booking"
                    />
                  </figure>
                </div> */}

              </div>
            </div>
          </div>

          {/* CARD 3 */}

          <div className="col-lg-4 col-md-6">
            <div
              className="sisf-why-choose-contents p-4 overflow-hidden sis-radius"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="sisf-e-inner position-relative">

                <div className="sisf-e-content">

                  <div className="sisf-m-count">
                    <span>03</span>
                  </div>

                  <div className="sis-e-title mb-2">
                    <h3 className="text-white">
                      Wide Range of Vehicles
                    </h3>
                  </div>

                  <div className="sis-e-text">
                    <p className="text-white mb-0">
                      Choose from our wide range of sedans, SUVs,
                      Innova vehicles, Tempo Travellers, Urbania
                      vans, and mini buses for individual and
                      group travel.
                    </p>
                  </div>

                </div>

                {/* <div className="sisf-why-choose-image-bottom text-end">
                  <figure>
                    <img
                      src="/images/car-image-1.png"
                      alt="National Travels vehicle fleet"
                    />
                  </figure>
                </div> */}

              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM TEXT */}

        <div className="row">
          <div className="col-12">

            <div className="sis-comman-bottom-line-text d-flex align-items-center justify-content-center gap-3">

              <div
                className="sisf-users-image"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <figure>
                  <img
                    src="/images/users3.png"
                    alt="National Travels customers"
                  />
                </figure>
              </div>

              <div
                className="sisf-sis-e-box d-flex align-items-center justify-content-center"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <p className="mb-0 text-white">
                  Discover the right vehicle for your next journey —{" "}
                  <a
                    href="/our-fleet"
                    className="text-white border-bottom border-white"
                  >
                    View All Fleets
                  </a>
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
