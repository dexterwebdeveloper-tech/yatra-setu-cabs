import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./WorkSection.css";

const workSteps = [
  {
    number: "01",
    icon: "fa-solid fa-map-location-dot",
    title: "Plan Your Journey",
    description:
      "Select your pickup location, destination, travel date and time. Plan your local ride, airport transfer, outstation trip or family vacation according to your requirements.",
    theme: "brown",
  },
  {
    number: "02",
    icon: "fa-solid fa-calendar-check",
    title: "Reserve Your Cab",
    description:
      "Choose your preferred sedan, SUV or premium cab. Connect with Yatra Setu Cabs to check vehicle availability, receive a quotation and confirm your booking.",
    theme: "orange",
  },
  {
    number: "03",
    icon: "fa-solid fa-car-side",
    title: "Enjoy Your Ride",
    description:
      "Get ready for a comfortable journey with a professional driver. Relax and enjoy your travel experience while we take care of your transportation requirements.",
    theme: "navy",
  },
];

const travelServices = [
  {
    id: 1,
    icon: "fa-solid fa-plane-departure",
    title: "Airport Transfers",
    subtitle: "Pickup & Drop",
    theme: "brown",
  },
  {
    id: 2,
    icon: "fa-solid fa-route",
    title: "Outstation Cabs",
    subtitle: "Explore New Cities",
    theme: "orange",
  },
  {
    id: 3,
    icon: "fa-solid fa-briefcase",
    title: "Corporate Travel",
    subtitle: "Business Journeys",
    theme: "navy",
  },
  {
    id: 4,
    icon: "fa-solid fa-people-group",
    title: "Family Tours",
    subtitle: "Memorable Holidays",
    theme: "brown",
  },
  {
    id: 5,
    icon: "fa-solid fa-place-of-worship",
    title: "Darshan Trips",
    subtitle: "Spiritual Journeys",
    theme: "orange",
  },
  {
    id: 6,
    icon: "fa-solid fa-right-left",
    title: "One Way Cabs",
    subtitle: "Convenient Transfers",
    theme: "navy",
  },
  {
    id: 7,
    icon: "fa-solid fa-arrows-rotate",
    title: "Round Trip Cabs",
    subtitle: "Flexible Travel",
    theme: "brown",
  },
  {
    id: 8,
    icon: "fa-solid fa-map-location-dot",
    title: "Pan India Travel",
    subtitle: "Connected Destinations",
    theme: "orange",
  },
];

const WorkSection = () => {
  return (
    <section className="section ysc-work-section">

      <div className="container">

        {/* Section Heading */}
        <div
          className="ysc-process-heading"
          data-aos="fade-down"
        >

          <span className="ysc-process-eyebrow">
            <i className="fa-solid fa-route"></i>
            SIMPLE · CONVENIENT · COMFORTABLE
          </span>

          <h2>
            How <span>Yatra Setu Cabs</span> Works
          </h2>

          <div className="ysc-process-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Booking a cab with Yatra Setu Cabs is simple
            and convenient. Follow these three easy steps
            to plan your journey, reserve your preferred
            vehicle and enjoy a comfortable travel experience.
          </p>

        </div>

        {/* Booking Process */}
        <div className="row g-4 justify-content-center">

          {workSteps.map((step, index) => (
            <div
              className="col-12 col-md-6 col-lg-4 d-flex"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              key={step.number}
            >

              <article
                className={`ysc-process-card ysc-process-${step.theme}`}
              >

                {/* Coloured Card Header */}
                <div className="ysc-process-card-header">

                  <span className="ysc-process-step">
                    STEP {step.number}
                  </span>

                  <span className="ysc-process-large-number">
                    {step.number}
                  </span>

                  <div className="ysc-process-icon">

                    <i
                      className={step.icon}
                      aria-hidden="true"
                    ></i>

                  </div>

                </div>

                {/* Card Content */}
                <div className="ysc-process-card-content">

                  <h3>{step.title}</h3>

                  <div className="ysc-process-card-line"></div>

                  <p>{step.description}</p>

                </div>

                {/* Card Footer */}
                <div className="ysc-process-card-footer">

                  <i className="fa-solid fa-circle-check"></i>

                  <span>Yatra Setu Cabs</span>

                  <i className="fa-solid fa-arrow-right-long"></i>

                </div>

              </article>

            </div>
          ))}

        </div>

        {/* Travel Services Slider */}
        <div className="ysc-process-services">

          <div
            className="ysc-process-services-heading"
            data-aos="fade-down"
          >

            <span>
              <i className="fa-solid fa-car-side"></i>
              EXPLORE OUR TRAVEL SERVICES
            </span>

            <h3>
              Travel Solutions for Every Journey
            </h3>

            <p>
              From local rides to long-distance journeys,
              discover convenient travel options with
              Yatra Setu Cabs.
            </p>

          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={6}
            loop={true}
            speed={800}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              576: {
                slidesPerView: 3,
                spaceBetween: 15,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
              992: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 6,
                spaceBetween: 20,
              },
            }}
            className="ysc-process-slider"
          >

            {travelServices.map((service) => (
              <SwiperSlide key={service.id}>

                <div
                  className={`ysc-process-service-card ysc-process-${service.theme}`}
                >

                  <div className="ysc-process-service-icon">

                    <i
                      className={service.icon}
                      aria-hidden="true"
                    ></i>

                  </div>

                  <h4>{service.title}</h4>

                  <p>{service.subtitle}</p>

                  <div className="ysc-process-service-line"></div>

                </div>

              </SwiperSlide>
            ))}

          </Swiper>

        </div>

        {/* Bottom Booking Banner */}
        <div
          className="ysc-process-bottom"
          data-aos="fade-up"
        >

          <div className="ysc-process-bottom-info">

            <div className="ysc-process-bottom-icon">
              <i className="fa-solid fa-headset"></i>
            </div>

            <div>

              <h3>Ready for Your Next Journey?</h3>

              <p>
                Connect with Yatra Setu Cabs and plan
                your upcoming trip.
              </p>

            </div>

          </div>

          <div className="ysc-process-actions">

            <a
              href="tel:+917414947373"
              className="ysc-process-call"
            >
              <i className="fa-solid fa-phone-volume"></i>
              Call Now
            </a>

            <a
              href="https://wa.me/917414947373?text=Hello%20Yatra%20Setu%20Cabs%20Team%2C%20I%20want%20to%20book%20a%20cab%20for%20my%20upcoming%20journey."
              target="_blank"
              rel="noopener noreferrer"
              className="ysc-process-whatsapp"
            >
              <i className="fa-brands fa-whatsapp"></i>
              Book Now
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WorkSection;