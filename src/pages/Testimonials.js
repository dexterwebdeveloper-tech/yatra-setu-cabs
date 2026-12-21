
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Thumbs } from "swiper/modules";

import "swiper/css";

const testimonials = [
  {
    name: "Mr. Rahul Sharma",
    location: "Indore, Madhya Pradesh",
    title: "Excellent Cab Service",
    description:
      "I had a wonderful experience with Yatra Setu Cabs. The driver was professional, polite and punctual. The cab was clean and comfortable. Highly recommended for family trips!",
    image: "assets/img/profiles/avatar-11.jpg",
  },
  {
    name: "Ms. Priya Verma",
    location: "Mumbai, Maharashtra",
    title: "Safe and Comfortable Journey",
    description:
      "Yatra Setu Cabs made my journey very comfortable. The booking process was easy, the driver was friendly and the service was excellent. I will definitely book again!",
    image: "assets/img/profiles/avatar-02.jpg",
  },
  {
    name: "Mr. Amit Patel",
    location: "Ahmedabad, Gujarat",
    title: "Best Travel Experience",
    description:
      "Very good cab service with affordable pricing. The vehicle was well maintained and the driver knew all the routes. My family had a great travel experience.",
    image: "assets/img/profiles/avatar-03.jpg",
  },
  {
    name: "Ms. Neha Singh",
    location: "Delhi, India",
    title: "Highly Recommended Service",
    description:
      "I booked Yatra Setu Cabs for my outstation trip. Everything was perfectly managed. The driver arrived on time and the entire journey was smooth and safe.",
    image: "assets/img/profiles/avatar-04.jpg",
  },
  {
    name: "Mr. Rohit Mehta",
    location: "Pune, Maharashtra",
    title: "Professional and Reliable",
    description:
      "Amazing service! The cab was spacious, clean and comfortable. The driver was very courteous and professional. Definitely a reliable choice for long-distance travel.",
    image: "assets/img/profiles/avatar-05.jpg",
  },
  {
    name: "Ms. Anjali Gupta",
    location: "Jaipur, Rajasthan",
    title: "Wonderful Family Trip",
    description:
      "Our family trip became more enjoyable with Yatra Setu Cabs. Excellent customer service, comfortable vehicles and a hassle-free booking experience.",
    image: "assets/img/profiles/avatar-06.jpg",
  },
];

const Testimonials = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <section className="section testimonials-three">
      <div className="container">
        <div className="row">

          {/* Left Side */}
          <div className="col-lg-4">
            <div className="testimonial-feedback">

              <div className="section-heading heading-three">
                <h2 className="title">
                  What Our <br />
                  <span>Customers Say</span>
                </h2>

                <p>
                  Real experiences from our happy customers
                  who travel with Yatra Setu Cabs.
                </p>
              </div>

              <img
                src="assets/img/testimonial-img.jpg"
                alt="Yatra Setu Cabs"
                className="img-fluid"
              />

              <div className="feedback-item">

                <div className="feedback-info">
                  <h6>Customer Satisfaction</h6>

                  <div className="rate-icon">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>
                        <i className="bx bxs-star"></i>
                      </span>
                    ))}
                  </div>

                  <p>Trusted Travel Experience</p>
                </div>

                <div className="feedback-user">
                  <h3>Yatra Setu Cabs</h3>
                </div>

              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-8">
            <div className="testimonial-wrapper">

              {/* Main Testimonial Slider */}
              <Swiper
                modules={[Autoplay, Thumbs]}
                thumbs={{
                  swiper:
                    thumbsSwiper && !thumbsSwiper.destroyed
                      ? thumbsSwiper
                      : null,
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                loop={true}
                speed={800}
                spaceBetween={20}
                slidesPerView={1}
                className="testimonial-slider"
              >

                {testimonials.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="testimonial-wrap">

                      <div className="users-info">

                        <div className="testimonial-name">
                          <h6>{item.name}</h6>
                          <p>{item.location}</p>
                        </div>

                        <div className="users-rating">

                          <div className="rate-icon">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star}>
                                <i className="bx bxs-star"></i>
                              </span>
                            ))}
                          </div>

                          <p>
                            <i className="bx bxs-check-circle"></i>
                            Verified
                          </p>

                        </div>

                      </div>

                      <div className="testimonial-content">
                        <h3>“ {item.title} ”</h3>

                        <p>{item.description}</p>
                      </div>

                    </div>
                  </SwiperSlide>
                ))}

              </Swiper>

              {/* Customer Thumbnail Slider */}
              <Swiper
                onSwiper={setThumbsSwiper}
                modules={[Thumbs]}
                watchSlidesProgress
                spaceBetween={15}
                slidesPerView={4}
                className="slider testimonial-thumbnails"
                breakpoints={{
                  320: {
                    slidesPerView: 3,
                  },
                  576: {
                    slidesPerView: 4,
                  },
                }}
              >

                {testimonials.map((item, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </SwiperSlide>
                ))}

              </Swiper>

            </div>
          </div>

        </div>
      </div>

      {/* Background */}
      <div className="testimonial-bg">

        <img
          className="img-fluid shape-01"
          src="assets/img/bg/ban-bg-04.png"
          alt="Background"
        />

        <img
          src="assets/img/bg/ban-bg-01.png"
          className="img-fluid shape-02"
          alt="Background"
        />

      </div>
    </section>
  );
};

export default Testimonials;
