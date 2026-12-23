import React, { useState, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Thumbs, A11y } from "swiper/modules";

import "swiper/css";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Mr. Rahul Patil",
    location: "Pune, Maharashtra",
    title: "Excellent Mumbai Cab Service",
    description:
      "We booked Yatra Setu Cabs for our Pune to Mumbai journey. The vehicle was clean and comfortable, and the driver was polite throughout the trip. We had a pleasant travel experience.",
    rating: 5,
    trip: "Pune to Mumbai",
  },
  {
    id: 2,
    name: "Miss. Sneha Kulkarni",
    location: "Mumbai, Maharashtra",
    title: "Wonderful Weekend Experience",
    description:
      "Our weekend trip to Lonavala was enjoyable with Yatra Setu Cabs. The booking process was convenient, and we enjoyed a comfortable journey with our family.",
    rating: 5,
    trip: "Lonavala Tour",
  },
  {
    id: 3,
    name: "Mr. Amit Deshmukh",
    location: "Nashik, Maharashtra",
    title: "Comfortable Family Journey",
    description:
      "We hired an Innova Crysta for our family trip. The spacious seating and comfortable vehicle made our long-distance journey enjoyable.",
    rating: 5,
    trip: "Innova Crysta Rental",
  },
  {
    id: 4,
    name: "Miss. Priya Joshi",
    location: "Pimpri-Chinchwad, Pune",
    title: "Convenient Outstation Booking",
    description:
      "Booking an outstation cab with Yatra Setu Cabs was simple. The team helped us plan our pickup and destination, making our journey comfortable and convenient.",
    rating: 5,
    trip: "Outstation Cab Service",
  },
  {
    id: 5,
    name: "Mr. Rohan Shah",
    location: "Mumbai, Maharashtra",
    title: "Great Airport Transfer",
    description:
      "I booked a cab for my Mumbai Airport transfer. The pickup arrangements were convenient, and the vehicle was comfortable for travelling with luggage.",
    rating: 5,
    trip: "Mumbai Airport Transfer",
  },
  {
    id: 6,
    name: "Miss. Anjali Jadhav",
    location: "Kolhapur, Maharashtra",
    title: "Memorable Pilgrimage Trip",
    description:
      "Our family planned a temple darshan journey with Yatra Setu Cabs. We enjoyed visiting different destinations together with comfortable transportation.",
    rating: 5,
    trip: "Temple Darshan Tour",
  },
];

const avatarColors = [
  "#482014",
  "#b65c09",
  "#092d46",
  "#8c4727",
  "#a45c08",
  "#205674",
];

const getInitials = (name = "") => {
  return name
    .replace(/^(Mr|Mrs|Miss|Ms|Dr)\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
};

const Testimonials = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const mainSwiperRef = useRef(null);

  const renderStars = (rating = 5) => {
    const safeRating = Math.min(
      5,
      Math.max(0, Math.round(Number(rating) || 0))
    );

    return (
      <div
        className="ysc-testi-stars"
        aria-label={`${safeRating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <i
            key={index}
            className={
              index < safeRating
                ? "fa-solid fa-star"
                : "fa-regular fa-star"
            }
            aria-hidden="true"
          ></i>
        ))}
      </div>
    );
  };

  return (
    <section className="ysc-testi-section">
      <div className="container">

        <div className="ysc-testi-heading">

          <span className="ysc-testi-eyebrow">
            <i className="fa-solid fa-comments"></i>
            Customer Experiences
          </span>

          <h2>
            Happy Customers,{" "}
            <span>Memorable Journeys</span>
          </h2>

          <div className="ysc-testi-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Every journey tells a story. Discover travel
            experiences with Yatra Setu Cabs.
          </p>

        </div>

        <div className="row g-4 align-items-stretch">

          <div className="col-12 col-lg-4">

            <div className="ysc-testi-intro">

              <div className="ysc-testi-intro-icon">
                <i className="fa-solid fa-comments"></i>
              </div>

              <span className="ysc-testi-intro-label">
                YOUR JOURNEY, OUR PRIORITY
              </span>

              <h3>
                What Our <span>Customers Say</span>
              </h3>

              <p>
                From everyday airport transfers to memorable
                family holidays, Yatra Setu Cabs aims to make
                every journey comfortable and convenient.
              </p>

              <div className="ysc-testi-benefits">

                <div className="ysc-testi-benefit">
                  <div className="ysc-testi-benefit-icon">
                    <i className="fa-solid fa-car-side"></i>
                  </div>

                  <div>
                    <h5>Comfortable Rides</h5>
                    <p>Travel with convenience</p>
                  </div>
                </div>

                <div className="ysc-testi-benefit">
                  <div className="ysc-testi-benefit-icon">
                    <i className="fa-solid fa-shield-halved"></i>
                  </div>

                  <div>
                    <h5>Travel With Confidence</h5>
                    <p>Customer-focused journeys</p>
                  </div>
                </div>

                <div className="ysc-testi-benefit">
                  <div className="ysc-testi-benefit-icon">
                    <i className="fa-solid fa-headset"></i>
                  </div>

                  <div>
                    <h5>Booking Assistance</h5>
                    <p>Support for your travel plans</p>
                  </div>
                </div>

              </div>

              <div className="ysc-testi-intro-brand">
                <i className="fa-solid fa-route"></i>
                Yatra Setu Cabs
              </div>

            </div>

          </div>

          <div className="col-12 col-lg-8">

            <div className="ysc-testi-wrapper">

              <Swiper
                modules={[Autoplay, Thumbs, A11y]}
                onSwiper={(swiper) => {
                  mainSwiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex);
                }}
                thumbs={{
                  swiper:
                    thumbsSwiper && !thumbsSwiper.destroyed
                      ? thumbsSwiper
                      : null,
                }}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                loop={true}
                speed={700}
                spaceBetween={20}
                slidesPerView={1}
                autoHeight={false}
                className="ysc-testi-main-slider"
              >

                {testimonials.map((item, index) => (
                  <SwiperSlide key={item.id}>

                    <article
                      className="ysc-testi-card"
                      style={{
                        "--avatar-color":
                          avatarColors[index % avatarColors.length],
                      }}
                    >

                      <div className="ysc-testi-card-header">

                        <div className="ysc-testi-customer">

                          <div
                            className="ysc-testi-avatar"
                            aria-hidden="true"
                          >
                            {getInitials(item.name)}
                          </div>

                          <div className="ysc-testi-customer-info">

                            <h4>{item.name}</h4>

                            <p>
                              <i className="fa-solid fa-location-dot"></i>
                              {item.location}
                            </p>

                            {renderStars(item.rating)}

                          </div>

                        </div>

                        <div className="ysc-testi-quote">
                          <i className="fa-solid fa-quote-right"></i>
                        </div>

                      </div>

                      <div className="ysc-testi-divider"></div>

                      <div className="ysc-testi-trip">
                        <i className="fa-solid fa-route"></i>
                        {item.trip}
                      </div>

                      <div className="ysc-testi-content">

                        <h3>“{item.title}”</h3>

                        <p>{item.description}</p>

                      </div>

                      <div className="ysc-testi-card-footer">

                        <div className="ysc-testi-brand">
                          <i className="fa-solid fa-car-side"></i>
                          <span>Yatra Setu Cabs</span>
                        </div>

                        <span className="ysc-testi-sample">
                          Sample Feedback
                        </span>

                      </div>

                    </article>

                  </SwiperSlide>
                ))}

              </Swiper>

              <div className="ysc-testi-thumb-heading">

                <span>
                  <i className="fa-solid fa-users"></i>
                  Customer Stories
                </span>

                <span className="ysc-testi-counter">
                  {String(activeIndex + 1).padStart(2, "0")}
                  {" / "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>

              </div>

              <Swiper
                onSwiper={setThumbsSwiper}
                modules={[Thumbs, A11y]}
                watchSlidesProgress={true}
                spaceBetween={10}
                slidesPerView={3}
                breakpoints={{
                  320: {
                    slidesPerView: 3,
                  },
                  576: {
                    slidesPerView: 4,
                  },
                  992: {
                    slidesPerView: 5,
                  },
                  1200: {
                    slidesPerView: 6,
                  },
                }}
                className="ysc-testi-thumbnails"
              >

                {testimonials.map((item, index) => (
                  <SwiperSlide key={item.id}>

                    <button
                      type="button"
                      className={`ysc-testi-thumb ${
                        activeIndex === index
                          ? "ysc-testi-thumb-active"
                          : ""
                      }`}
                      style={{
                        "--avatar-color":
                          avatarColors[index % avatarColors.length],
                      }}
                      onClick={() => {
                        mainSwiperRef.current?.slideToLoop(index);
                      }}
                      aria-label={`Read feedback from ${item.name}`}
                      aria-pressed={activeIndex === index}
                    >

                      <div className="ysc-testi-thumb-avatar">
                        {getInitials(item.name)}
                      </div>

                      <span className="ysc-testi-thumb-name">
                        {item.name
                          .replace(/^(Mr|Mrs|Miss|Ms|Dr)\.?\s+/i, "")
                          .split(" ")[0]}
                      </span>

                    </button>

                  </SwiperSlide>
                ))}

              </Swiper>

              <div className="ysc-testi-navigation">

                <div className="ysc-testi-progress">

                  {testimonials.map((item, index) => (
                    <button
                      type="button"
                      key={item.id}
                      className={
                        activeIndex === index
                          ? "ysc-testi-dot active"
                          : "ysc-testi-dot"
                      }
                      onClick={() => {
                        mainSwiperRef.current?.slideToLoop(index);
                      }}
                      aria-label={`Go to testimonial ${index + 1}`}
                      aria-current={activeIndex === index}
                    ></button>
                  ))}

                </div>

                <div className="ysc-testi-arrows">

                  <button
                    type="button"
                    className="ysc-testi-prev"
                    aria-label="Previous testimonial"
                    onClick={() => {
                      mainSwiperRef.current?.slidePrev();
                    }}
                  >
                    <i className="fa-solid fa-arrow-left"></i>
                  </button>

                  <button
                    type="button"
                    className="ysc-testi-next"
                    aria-label="Next testimonial"
                    onClick={() => {
                      mainSwiperRef.current?.slideNext();
                    }}
                  >
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;