
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const bikes = [
  {
    name: "Harley Davidson",
    images: ["01", "02", "03", "04"],
    avatar: "avatar-04.jpg",
    reviews: 138,
    distance: "3.6m",
    brake: "Drum",
    mileage: "35 Km/hr",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 160,
    badge: "Featured",
    badgeClass: "bg-danger",
    rating: 4,
  },
  {
    name: "KTM RC 390",
    images: ["01", "02", "03", "04"],
    avatar: "avatar-07.jpg",
    reviews: 150,
    distance: "4.0m",
    brake: "Disc",
    mileage: "30 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 180,
    badge: "Top Rated",
    badgeClass: "bg-warning",
    rating: 4,
  },
  {
    name: "Ducati Hypermotard",
    images: ["01", "02", "03", "04"],
    avatar: "avatar-14.jpg",
    reviews: 110,
    distance: "3.8m",
    brake: "Drum",
    mileage: "19 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 190,
    badge: "Featured",
    badgeClass: "bg-danger",
    rating: 4,
  },
  {
    name: "TVS Apache RR BS6",
    images: ["01", "02", "03", "04"],
    avatar: "avatar-11.jpg",
    reviews: 180,
    distance: "3.6m",
    brake: "Disc",
    mileage: "41 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 120,
    badge: "Top Rated",
    badgeClass: "bg-warning",
    rating: 5,
  },
  {
    name: "Harley X220",
    images: ["01", "02", "03", "04"],
    avatar: "avatar-07.jpg",
    reviews: 100,
    distance: "3.6m",
    brake: "Drum",
    mileage: "10 KM / L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 77,
    rating: 4,
  },
];

const bikeIcons = [
  "bike-icon-01.svg",
  "bike-icon-02.svg",
  "bike-icon-03.svg",
  "bike-icon-04.svg",
];

const FeaturedBikes = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <section className="section features-section">
      <div className="container">
        <div className="row">
          <div className="col-md-12">

            {/* Section Heading */}
            <div
              className="section-heading heading-three mx-auto"
              data-aos="fade-down"
            >
              <h2>
                Featured & <span>Top Rated Bikes</span>
              </h2>

              <p>
                Here's a list of some of the most popular Bikes globally,
                based on sales and customer preferences
              </p>
            </div>

            {/* Bike Slider */}
            <div className="position-relative nav-center">

              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={24}
                slidesPerView={3}
                loop={true}
                navigation={{
                  prevEl: ".bike-prev",
                  nextEl: ".bike-next",
                }}
                pagination={{
                  clickable: true,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  768: {
                    slidesPerView: 2,
                  },
                  1200: {
                    slidesPerView: 3,
                  },
                }}
                className="bike-feature-slider"
              >

                {bikes.map((bike, index) => {
                  const bikeNumber = index < 4 ? index + 1 : 1;

                  return (
                    <SwiperSlide key={bike.name}>
                      <div className="item">
                        <div className="listing-item bike-list">

                          {/* Bike Images */}
                          <div className="listing-img">

                            <Swiper
                              modules={[Navigation, Pagination]}
                              spaceBetween={0}
                              slidesPerView={1}
                              loop={true}
                              navigation={{
                                prevEl: `.bike-image-prev-${index}`,
                                nextEl: `.bike-image-next-${index}`,
                              }}
                              pagination={{
                                clickable: true,
                                el: `.bike-pagination-${index}`,
                              }}
                              className="image-slider"
                            >
                              {bike.images.map((image) => (
                                <SwiperSlide key={image}>
                                  <div className="slide-images">
                                    <a href="listing-details.html">
                                      <img
                                        src={`assets/img/bike/bike${bikeNumber}-slide-${image}.png`}
                                        className="img-fluid"
                                        alt={bike.name}
                                      />
                                    </a>
                                  </div>
                                </SwiperSlide>
                              ))}
                            </Swiper>

                            {/* Image Navigation */}
                            <div className="slider-nav">
                              <button
                                type="button"
                                className={`slider-prev bike-image-prev-${index}`}
                              >
                                <i className="fa-solid fa-chevron-left"></i>
                              </button>

                              <button
                                type="button"
                                className={`slider-next bike-image-next-${index}`}
                              >
                                <i className="fa-solid fa-chevron-right"></i>
                              </button>
                            </div>

                            <div className={`slider-pagination bike-pagination-${index}`}></div>

                            {/* Author */}
                            <div className="fav-item justify-content-end">
                              <span className="img-count">
                                <i className="feather-image"></i>04
                              </span>

                              <a href="#" className="author-img">
                                <img
                                  src={`assets/img/profiles/${bike.avatar}`}
                                  alt="author"
                                />
                              </a>
                            </div>
                          </div>

                          {/* Bike Content */}
                          <div className="listing-content">

                            <div className="listing-features d-flex align-items-center justify-content-between">

                              <div className="list-rating">

                                {/* Rating */}
                                <div className="list-ratings">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <i
                                      key={star}
                                      className={`fas fa-star ${
                                        star <= bike.rating ? "filled" : ""
                                      }`}
                                    ></i>
                                  ))}

                                  <span>{bike.reviews} Reviews</span>
                                </div>

                                {/* Bike Name */}
                                <h3 className="listing-title">
                                  <a href="listing-details.html">
                                    {bike.name}
                                  </a>
                                </h3>
                              </div>

                              {/* Distance */}
                              <div className="list-km">
                                <span className="km-count">
                                  <img
                                    src="assets/img/icons/map-pin.svg"
                                    alt="location"
                                  />
                                  {bike.distance}
                                </span>
                              </div>

                            </div>

                            {/* Bike Details */}
                            <div className="listing-details-group">
                              <ul>
                                {[bike.brake, bike.mileage, bike.fuel, bike.tire].map(
                                  (detail, i) => (
                                    <li key={i}>
                                      <span>
                                        <img
                                          src={`assets/img/icons/${bikeIcons[i]}`}
                                          alt="bike detail"
                                        />
                                      </span>
                                      <p>{detail}</p>
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>

                            {/* Price & Actions */}
                            <div className="listing-button">

                              <div className="listing-price">
                                <h6>
                                  ${bike.price} <span>/ Day</span>
                                </h6>
                              </div>

                              <div className="d-flex align-items-center">

                                <button
                                  type="button"
                                  className={`fav-icon ${
                                    favorites.includes(bike.name)
                                      ? "active"
                                      : ""
                                  }`}
                                  onClick={() => toggleFavorite(bike.name)}
                                  aria-label="Toggle favorite"
                                >
                                  <i
                                    className={
                                      favorites.includes(bike.name)
                                        ? "feather-heart filled"
                                        : "feather-heart"
                                    }
                                  ></i>
                                </button>

                                <a
                                  href="listing-details.html"
                                  className="btn btn-order"
                                >
                                  Book Now
                                </a>

                              </div>
                            </div>

                            {/* Badge */}
                            {bike.badge && (
                              <div className="feature-text">
                                <span className={bike.badgeClass}>
                                  {bike.badge}
                                </span>
                              </div>
                            )}

                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}

              </Swiper>

              {/* Main Slider Navigation */}
              <div className="slider-nav">
                <button type="button" className="slider-prev bike-prev">
                  <i className="bx bx-chevron-left"></i>
                </button>

                <button type="button" className="slider-next bike-next">
                  <i className="bx bx-chevron-right"></i>
                </button>
              </div>

            </div>

            {/* View All */}
            <div
              className="view-all-btn text-center aos"
              data-aos="fade-down"
            >
              <a href="listing-grid.html" className="btn btn-secondary">
                View all Bikes
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Background Images */}
      <div className="feature-bg">
        <img
          src="assets/img/bg/destination-bg-01.png"
          className="img-fluid shape-01"
          alt="background"
        />

        <img
          src="assets/img/bg/feature-bg.png"
          className="img-fluid shape-02"
          alt="background"
        />
      </div>
    </section>
  );
};

export default FeaturedBikes;
