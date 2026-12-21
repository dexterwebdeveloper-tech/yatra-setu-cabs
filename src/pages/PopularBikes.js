
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const bikes = [
  {
    id: 1,
    name: "Royal Enfield",
    imageNumber: 5,
    avatar: "avatar-11.jpg",
    reviews: 140,
    distance: "3.9m",
    brake: "Drum",
    mileage: "35 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 110,
    rating: 4,
  },
  {
    id: 2,
    name: "Ducati Street fighter",
    imageNumber: 6,
    avatar: "avatar-05.jpg",
    reviews: 140,
    distance: "3.9m",
    brake: "Drum",
    mileage: "35 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 150,
    rating: 4,
  },
  {
    id: 3,
    name: "TVS Apache RR 310",
    imageNumber: 7,
    avatar: "avatar-06.jpg",
    reviews: 180,
    distance: "3.6m",
    brake: "Drum",
    mileage: "35 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 120,
    rating: 5,
  },
  {
    id: 4,
    name: "Kawasaki Ninja 400",
    imageNumber: 8,
    avatar: "avatar-12.jpg",
    reviews: 180,
    distance: "3.6m",
    brake: "Drum",
    mileage: "41 Km/L",
    fuel: "Diesel",
    tire: "Tubeless",
    price: 120,
    rating: 4,
  },
];

const bikeIcons = [
  "bike-icon-01.svg",
  "bike-icon-02.svg",
  "bike-icon-03.svg",
  "bike-icon-04.svg",
];

const PopularBikes = () => {
  const [favorites, setFavorites] = useState([]);

  // Toggle Favorite
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="section popular-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">

            {/* Section Heading */}
            <div
              className="section-heading heading-three mx-auto"
              data-aos="fade-down"
            >
              <h2>
                Most Popular <span>Bikes</span>
              </h2>

              <p>
                Here's a list of some of the most popular Bikes globally,
                based on sales and customer preferences
              </p>
            </div>

            {/* Bike Cards */}
            <div className="row">

              {bikes.map((bike) => (
                <div className="col-lg-6" key={bike.id}>

                  <div className="listing-item bike-list">

                    {/* Bike Images */}
                    <div className="listing-img">

                      <Swiper
                        modules={[Navigation, Pagination]}
                        spaceBetween={0}
                        slidesPerView={1}
                        loop={true}
                        navigation={{
                          prevEl: `.popular-prev-${bike.id}`,
                          nextEl: `.popular-next-${bike.id}`,
                        }}
                        pagination={{
                          clickable: true,
                          el: `.popular-pagination-${bike.id}`,
                        }}
                        className="img-slider"
                      >

                        {[1, 2, 3, 4].map((image) => (
                          <SwiperSlide key={image}>
                            <div className="slide-images">
                              <a href="listing-details.html">
                                <img
                                  src={`assets/img/bike/bike${bike.imageNumber}-slide-0${image}.png`}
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
                          className={`slider-prev popular-prev-${bike.id}`}
                        >
                          <i className="fa-solid fa-chevron-left"></i>
                        </button>

                        <button
                          type="button"
                          className={`slider-next popular-next-${bike.id}`}
                        >
                          <i className="fa-solid fa-chevron-right"></i>
                        </button>
                      </div>

                      <div
                        className={`slider-pagination popular-pagination-${bike.id}`}
                      ></div>

                      {/* Author Image */}
                      <div className="fav-item justify-content-start">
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

                      {/* Bike Name & Rating */}
                      <div className="listing-features d-flex justify-content-between">

                        <div className="list-rating">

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

                      {/* Bike Specifications */}
                      <div className="listing-details-group">
                        <ul>

                          {[bike.brake, bike.mileage, bike.fuel, bike.tire].map(
                            (detail, index) => (
                              <li key={index}>
                                <span>
                                  <img
                                    src={`assets/img/icons/${bikeIcons[index]}`}
                                    alt="bike detail"
                                  />
                                </span>

                                <p>{detail}</p>
                              </li>
                            )
                          )}

                        </ul>
                      </div>

                      {/* Price & Buttons */}
                      <div className="listing-button">

                        <div className="listing-price">
                          <h6>
                            ${bike.price} <span>/ Day</span>
                          </h6>
                        </div>

                        <div className="d-flex align-items-center">

                          {/* Favorite Button */}
                          <button
                            type="button"
                            className={`fav-icon ${
                              favorites.includes(bike.id) ? "active" : ""
                            }`}
                            onClick={() => toggleFavorite(bike.id)}
                            aria-label="Toggle favorite"
                          >
                            <i
                              className={
                                favorites.includes(bike.id)
                                  ? "feather-heart filled"
                                  : "feather-heart"
                              }
                            ></i>
                          </button>

                          {/* Book Now */}
                          <a
                            href="listing-details.html"
                            className="btn btn-order"
                          >
                            Book Now
                          </a>

                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      {/* Background Image */}
      <div className="bike-bg">
        <img
          src="assets/img/bg/bike-bg.png"
          className="img-fluid"
          alt="bike background"
        />
      </div>

    </section>
  );
};

export default PopularBikes;
