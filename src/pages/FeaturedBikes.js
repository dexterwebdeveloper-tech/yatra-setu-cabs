import React, { useState, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./FeaturedBikes.css";

const cars = [
  {
    id: 1,
    name: "Swift Dzire",
    image: "/images/fleet/Swift-Dzire.jpg",
    category: "Economy Sedan",
    seats: "4 + 1",
    luggage: "2-3 Bags",
    price: 12,
    description: "Ideal for airport transfers, business travel and affordable outstation journeys.",
    theme: "brown",
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    category: "Family MPV",
    seats: "6 + 1",
    luggage: "3-4 Bags",
    price: 15,
    description: "A comfortable choice for family holidays, weekend trips and long-distance travel.",
    theme: "orange",
  },
  {
    id: 3,
    name: "Toyota Rumion",
    image: "/images/fleet/Toyota-Rumion.jpg",
    category: "Comfort MPV",
    seats: "6 + 1",
    luggage: "3-4 Bags",
    price: 15,
    description: "Enjoy spacious seating and convenient transportation for family and outstation trips.",
    theme: "navy",
  },
  {
    id: 4,
    name: "Kia Carens",
    image: "/images/fleet/Kia-Carens.jpg",
    category: "Premium MPV",
    seats: "6 + 1",
    luggage: "3-4 Bags",
    price: 18,
    description: "Modern interiors and comfortable seating for corporate travel and premium family journeys.",
    theme: "brown",
  },
  {
    id: 5,
    name: "Toyota Innova",
    image: "/images/fleet/Innova.jpg",
    category: "Comfort MUV",
    seats: "6-7 + 1",
    luggage: "4-5 Bags",
    price: null,
    description: "A spacious travel companion for family tours, pilgrimage trips and interstate journeys.",
    theme: "orange",
  },
  {
    id: 6,
    name: "Innova Crysta",
    image: "/images/fleet/Innova-Crysta.jpg",
    category: "Premium MUV",
    seats: "6-7 + 1",
    luggage: "4-5 Bags",
    price: 20,
    description: "Premium comfort for executive transportation, airport transfers and long-distance tours.",
    theme: "navy",
  },
  {
    id: 7,
    name: "Force Urbania",
    image: "/images/fleet/Urbania.jpg",
    category: "Luxury Traveller",
    seats: "10-17 + 1",
    luggage: "Group Luggage",
    price: 38,
    description: "Premium group transportation for corporate events, destination weddings and family tours.",
    theme: "brown",
  },
  {
    id: 8,
    name: "Tempo Traveller",
    image: "/images/fleet/Tempo-Traveller.jpg",
    category: "Group Travel",
    seats: "9-26 + 1",
    luggage: "Group Luggage",
    price: null,
    description: "Suitable for group holidays, religious tours, corporate outings and weekend picnics.",
    theme: "orange",
  },
  {
    id: 9,
    name: "Mini Bus",
    image: "/images/fleet/Mini-Bus.jpg",
    category: "Large Group Travel",
    seats: "20-32 + 1",
    luggage: "Group Luggage",
    price: null,
    description: "Convenient transportation for large families, wedding guests, corporate groups and tours.",
    theme: "navy",
  },
];

const FeaturedBikes = () => {
  const [favorites, setFavorites] = useState([]);
  const swiperRef = useRef(null);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const getWhatsAppLink = (car) => {
    const message = [
      "Hello Yatra Setu Cabs Team,",
      "",
      "I would like to book a vehicle for my upcoming trip.",
      "",
      `Vehicle: ${car.name}`,
      `Category: ${car.category}`,
      `Seating Capacity: ${car.seats}`,
      `Rate: ${car.price ? `₹${car.price}/km` : "On Request"}`,
      "",
      "Please share vehicle availability, original photos, complete rate card and booking details.",
      "",
      "Thank You!",
    ].join("\n");

    return `https://wa.me/917414947373?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="ysc-featured-fleet">

      <div className="container">

        <div
          className="ysc-ff-heading"
          data-aos="fade-down"
        >

          <span className="ysc-ff-eyebrow">
            <i className="fa-solid fa-car-side"></i>
            CHOOSE YOUR PERFECT RIDE
          </span>

          <h2>
            Explore Our <span>Premium Fleet</span>
          </h2>

          <div className="ysc-ff-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Discover a wide range of comfortable vehicles with
            Yatra Setu Cabs for local travel, airport transfers,
            corporate journeys, family holidays and outstation trips.
          </p>

        </div>

        <div className="ysc-ff-slider-wrapper">

          <Swiper
            modules={[Autoplay, Pagination, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={22}
            slidesPerView={1}
            loop={true}
            speed={750}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: false,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 12,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
            }}
            className="ysc-ff-slider"
          >

            {cars.map((car, index) => {
              const isFavorite = favorites.includes(car.id);

              const details = [
                {
                  icon: "fa-solid fa-users",
                  label: "Seating",
                  value: car.seats,
                },
                {
                  icon: "fa-solid fa-snowflake",
                  label: "Comfort",
                  value: "AC Cab",
                },
                {
                  icon: "fa-solid fa-suitcase-rolling",
                  label: "Luggage",
                  value: car.luggage,
                },
                {
                  icon: "fa-solid fa-user-tie",
                  label: "Service",
                  value: "With Driver",
                },
              ];

              return (
                <SwiperSlide key={car.id}>

                  <article
                    className={`ysc-ff-card ysc-ff-theme-${car.theme}`}
                  >

                    <div className="ysc-ff-card-header">

                      <span className="ysc-ff-category">
                        <i className="fa-solid fa-car-side"></i>
                        {car.category}
                      </span>

                      <span className="ysc-ff-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    <div className="ysc-ff-image">

                      <img
                        src={car.image}
                        alt={`${car.name} on rent with Yatra Setu Cabs`}
                        loading="lazy"
                        decoding="async"
                      />

                      <button
                        type="button"
                        className={`ysc-ff-favorite ${
                          isFavorite ? "active" : ""
                        }`}
                        onClick={() => toggleFavorite(car.id)}
                        aria-label={`Favorite ${car.name}`}
                        aria-pressed={isFavorite}
                      >
                        <i
                          className={
                            isFavorite
                              ? "fa-solid fa-heart"
                              : "fa-regular fa-heart"
                          }
                        ></i>
                      </button>

                      <span className="ysc-ff-image-label">
                        <i className="fa-solid fa-snowflake"></i>
                        AC Vehicle
                      </span>

                    </div>

                    <div className="ysc-ff-content">

                      <div className="ysc-ff-title-row">

                        <div className="ysc-ff-title-info">

                          <h3>{car.name}</h3>

                          <span>
                            <i className="fa-solid fa-location-dot"></i>
                            Pune, Maharashtra
                          </span>

                        </div>

                        <div className="ysc-ff-title-icon">
                          <i className="fa-solid fa-car-side"></i>
                        </div>

                      </div>

                      <div className="ysc-ff-description">
                        <p>{car.description}</p>
                      </div>

                      <div className="ysc-ff-details">

                        {details.map((detail, detailIndex) => (
                          <div
                            className="ysc-ff-detail"
                            key={detailIndex}
                          >

                            <div className="ysc-ff-detail-icon">
                              <i className={detail.icon}></i>
                            </div>

                            <div className="ysc-ff-detail-text">
                              <span>{detail.label}</span>
                              <strong>{detail.value}</strong>
                            </div>

                          </div>
                        ))}

                      </div>

                      <div className="ysc-ff-service-tags">

                        <span>
                          <i className="fa-solid fa-check"></i>
                          Outstation
                        </span>

                        <span>
                          <i className="fa-solid fa-check"></i>
                          Round Trip
                        </span>

                        <span>
                          <i className="fa-solid fa-check"></i>
                          Cab Rental
                        </span>

                      </div>

                      <div className="ysc-ff-card-footer">

                        <div className="ysc-ff-price">

                          <span className="ysc-ff-price-label">
                            {car.price
                              ? "Starting From"
                              : "Rental Charges"}
                          </span>

                          <h4>
                            {car.price ? (
                              <>
                                ₹{car.price}
                                <small> / km</small>
                              </>
                            ) : (
                              <span className="ysc-ff-on-request">
                                On Request
                              </span>
                            )}
                          </h4>

                        </div>

                        <a
                          href={getWhatsAppLink(car)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ysc-ff-book-btn"
                        >
                          <i className="fa-brands fa-whatsapp"></i>
                          Book Now
                        </a>

                      </div>

                    </div>

                    <div className="ysc-ff-brand-footer">

                      <span>
                        <i className="fa-solid fa-route"></i>
                        Yatra Setu Cabs
                      </span>

                      <a href="tel:+917414947373">
                        <i className="fa-solid fa-phone"></i>
                        Call Us
                      </a>

                    </div>

                  </article>

                </SwiperSlide>
              );
            })}

          </Swiper>

          <div className="ysc-ff-navigation">

            <button
              type="button"
              className="ysc-ff-prev"
              aria-label="Previous vehicle"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>

            <button
              type="button"
              className="ysc-ff-next"
              aria-label="Next vehicle"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>

          </div>

        </div>

        <div className="ysc-ff-rate-note">

          <i className="fa-solid fa-circle-info"></i>

          <p>
            Vehicle availability, seating configurations and luggage
            capacity may vary. Outstation rates are indicative.
            Minimum kilometre requirements, tolls, parking and
            applicable driver charges may be additional.
          </p>

        </div>

        <div className="ysc-ff-bottom">

          <a
            href="/our-fleet"
            className="ysc-ff-view-all"
          >
            <i className="fa-solid fa-car-side"></i>
            Explore All Vehicles
            <i className="fa-solid fa-arrow-right"></i>
          </a>

        </div>

      </div>

    </section>
  );
};

export default FeaturedBikes;