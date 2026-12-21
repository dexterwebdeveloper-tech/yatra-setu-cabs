
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const blogPosts = [
  {
    id: 1,
    image: "assets/img/blog/blog-bike-01.jpg",
    title: "Explore India with Yatra Setu Cabs",
    description:
      "Discover beautiful destinations across India with comfortable rides, experienced drivers and affordable cab services.",
    date: "Apr 21, 2026",
    link: "blog-details.html",
  },
  {
    id: 2,
    image: "assets/img/blog/blog-bike-02.jpg",
    title: "Tips for a Comfortable Outstation Journey",
    description:
      "Planning an outstation trip? Here are some useful tips to make your journey safe, comfortable and memorable.",
    date: "Apr 27, 2026",
    link: "blog-details.html",
  },
  {
    id: 3,
    image: "assets/img/blog/blog-bike-03.jpg",
    title: "Why Choose Yatra Setu Cabs for Your Travel?",
    description:
      "Enjoy reliable cab booking, professional drivers and comfortable vehicles for your family and business trips.",
    date: "May 02, 2026",
    link: "blog-details.html",
  },
  {
    id: 4,
    image: "assets/img/blog/blog-bike-04.jpg",
    title: "Top Tourist Places to Visit in Madhya Pradesh",
    description:
      "Explore Indore, Ujjain, Omkareshwar, Maheshwar and other beautiful destinations with Yatra Setu Cabs.",
    date: "May 16, 2026",
    link: "blog-details.html",
  },
  {
    id: 5,
    image: "assets/img/blog/blog-bike-05.jpg",
    title: "Make Your Family Trip Special with Yatra Setu",
    description:
      "Travel together and create unforgettable memories with spacious vehicles and convenient cab booking.",
    date: "May 25, 2026",
    link: "blog-details.html",
  },
];

const BlogSection = () => {
  return (
    <section className="blog-section bike-news">
      <div className="container">

        {/* Section Heading */}
        <div
          className="section-heading heading-three mx-auto"
          data-aos="fade-down"
        >
          <h2>
            Travel News and Insights{" "}
            <span>for You</span>
          </h2>

          <p>
            Explore travel guides, useful tips and destination
            insights with Yatra Setu Cabs.
          </p>
        </div>

        {/* Blog Slider */}
        <div className="row">
          <div className="col-lg-12">

            <div className="position-relative nav-center">

              <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={24}
                slidesPerView={3}
                loop={true}
                speed={800}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                navigation={{
                  prevEl: ".blog-prev",
                  nextEl: ".blog-next",
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 1,
                  },
                  576: {
                    slidesPerView: 2,
                  },
                  992: {
                    slidesPerView: 3,
                  },
                }}
                className="blog-slider"
              >

                {blogPosts.map((post) => (
                  <SwiperSlide key={post.id}>

                    <div className="blog grid-blog">

                      {/* Blog Image */}
                      <div className="blog-image">
                        <a href={post.link}>
                          <img
                            className="img-fluid"
                            src={post.image}
                            alt={post.title}
                          />
                        </a>
                      </div>

                      {/* Blog Content */}
                      <div className="blog-content">

                        <h3 className="blog-title">
                          <a href={post.link}>
                            {post.title}
                          </a>
                        </h3>

                        <p className="blog-description">
                          {post.description}
                        </p>

                        {/* Blog Footer */}
                        <div className="blog-footer">

                          <p>
                            <i className="bx bx-calendar"></i>
                            {post.date}
                          </p>

                          <a
                            href={post.link}
                            className="read-more"
                          >
                            Read More
                            <i className="bx bx-right-arrow-alt"></i>
                          </a>

                        </div>

                      </div>
                    </div>

                  </SwiperSlide>
                ))}

              </Swiper>

              {/* Slider Navigation */}
              <div className="slider-nav">

                <button
                  type="button"
                  className="slider-prev blog-prev"
                  aria-label="Previous blogs"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>

                <button
                  type="button"
                  className="slider-next blog-next"
                  aria-label="Next blogs"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>

              </div>

            </div>
          </div>
        </div>

        {/* View All Button */}
        <div
          className="view-all-btn text-center"
          data-aos="fade-down"
        >
          <a
            href="blog-details.html"
            className="btn btn-secondary"
          >
            View All Blogs
          </a>
        </div>

      </div>
    </section>
  );
};

export default BlogSection;
