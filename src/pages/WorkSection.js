
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const WorkSection = () => {
  // How it works data
  const workSteps = [
    {
      number: "01",
      icon: "bx bxs-been-here",
      title: "Select Pickup/ Delivery Date & Location",
      description:
        "Determine the date & location for your Bike rental. Consider factors such as your travel itinerary, pickup/drop-off locations.",
      iconClass: "",
    },
    {
      number: "02",
      icon: "bx bx-current-location",
      title: "Reserve your Bike",
      description:
        "Check the availability of your desired vehicle type for your chosen dates and location. Ensure that the rental rates.",
      iconClass: "bg-secondary1",
    },
    {
      number: "03",
      icon: "bx bx-like",
      title: "Enjoy Your Ride",
      description:
        "Check the availability of your desired vehicle type for your chosen dates and location. Ensure that the rental rates.",
      iconClass: "",
    },
  ];

  // Brand images
  const brands = [
    "brand-01.svg",
    "brand-02.svg",
    "brand-03.svg",
    "brand-04.svg",
    "brand-05.svg",
    "brand-06.svg",
    "brand-07.svg",
    "brand-04.svg",
  ];

  return (
    <section className="section work-section">

      {/* Background Images */}
      <div className="work-bg">
        <img
          src="assets/img/bg/ban-bg-01.png"
          className="shape-01 img-fluid"
          alt="background"
        />

        <img
          src="assets/img/bg/ban-bg-03.png"
          className="shape-02 img-fluid"
          alt="background"
        />
      </div>

      <div className="container">

        {/* Section Heading */}
        <div className="row">
          <div className="col-lg-12">

            <div
              className="section-heading heading-three"
              data-aos="fade-down"
            >
              <h2>
                How Dreams rent <span>Works</span>
              </h2>

              <p>
                Here's a basic outline of how our bike rental typically Works
              </p>
            </div>

          </div>
        </div>

        {/* Work Steps */}
        <div className="work-wrapper">
          <div className="row justify-content-center">

            {workSteps.map((step, index) => (
              <div
                className="col-lg-4 col-md-6 col-12 d-flex"
                data-aos="fade-down"
                key={index}
              >
                <div className="work-card flex-fill">

                  <div className="work-head">

                    <span className="num-icon">
                      {step.number}
                    </span>

                    <div className={`work-icon ${step.iconClass}`}>
                      <i className={step.icon}></i>
                    </div>

                  </div>

                  <div className="work-content">

                    <h5>{step.title}</h5>

                    <p>{step.description}</p>

                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Brand Slider */}
        <div className="row">
          <div className="col-md-12">

            <div className="brand-sec">

              <div
                className="section-heading heading-three"
                data-aos="fade-down"
              >
                <p>
                  Bikes from popular Brands around the world
                </p>
              </div>

              <Swiper
                modules={[Autoplay]}
                spaceBetween={30}
                slidesPerView={6}
                loop={true}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                speed={800}
                breakpoints={{
                  0: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                  },
                  576: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                  768: {
                    slidesPerView: 4,
                    spaceBetween: 25,
                  },
                  992: {
                    slidesPerView: 5,
                    spaceBetween: 30,
                  },
                  1200: {
                    slidesPerView: 6,
                    spaceBetween: 30,
                  },
                }}
                className="brand-slider"
              >

                {brands.map((brand, index) => (
                  <SwiperSlide key={index}>
                    <div className="brand-item">
                      <img
                        src={`assets/img/brand/${brand}`}
                        className="img-fluid"
                        alt={`Brand ${index + 1}`}
                      />
                    </div>
                  </SwiperSlide>
                ))}

              </Swiper>

            </div>
          </div>
        </div>

        {/* End Brand Slider */}

      </div>
    </section>
  );
};

export default WorkSection;
