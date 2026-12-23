import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./PopularBikes.css";

const PHONE = "917414947373";

const cars = [
  {
    id: 1,
    name: "Swift Dzire",
    image: "/images/fleet/Swift-Dzire.jpg",
    category: "Economy Sedan",
    seats: "4 + 1 Seater",
    luggage: "2 - 3 Bags",
    price: 12,
    theme: "brown",
    icon: "fa-car-side",
    description:
      "An ideal choice for affordable local rides, airport transfers, business trips and comfortable outstation journeys.",
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    category: "Family MPV",
    seats: "6 + 1 Seater",
    luggage: "3 - 4 Bags",
    price: 15,
    theme: "orange",
    icon: "fa-car",
    description:
      "Enjoy spacious seating and comfortable travel for family vacations, weekend getaways and long-distance road trips.",
  },
  {
    id: 3,
    name: "Kia Carens",
    image: "/images/fleet/Kia-Carens.jpg",
    category: "Premium MPV",
    seats: "6 + 1 Seater",
    luggage: "3 - 4 Bags",
    price: 18,
    theme: "navy",
    icon: "fa-car-side",
    description:
      "Experience premium comfort and modern interiors for corporate travel, airport transfers and family tours.",
  },
  {
    id: 4,
    name: "Toyota Innova Crysta",
    image: "/images/fleet/Innova-Crysta.jpg",
    category: "Premium MUV",
    seats: "7 + 1 Seater",
    luggage: "4 - 5 Bags",
    price: 20,
    theme: "brown",
    icon: "fa-car",
    description:
      "Travel in premium comfort with spacious interiors, making every outstation trip, pilgrimage and family journey memorable.",
  },
];

const PopularBikes = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const getBookingLink = (car) => {
    const message = `Hello Yatra Setu Cabs Team,

I am interested in booking a cab.

Vehicle: ${car.name}
Category: ${car.category}
Seating Capacity: ${car.seats}
Starting Rate: ₹${car.price}/km

Please share the vehicle availability, photos, complete rate card and booking details.

Thank you!`;

    return `https://wa.me/${PHONE}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="section ysc-popular-section">
      <div className="container">

        {/* Section Heading */}
        <div
          className="section-heading ysc-popular-heading"
          data-aos="fade-down"
        >
          <span className="ysc-popular-subtitle">
            <i className="fa-solid fa-car-side"></i>
            TRAVEL IN COMFORT
          </span>

          <h2>
            Most Popular <span>Cabs</span>
          </h2>

          <div className="ysc-popular-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Discover the most popular vehicles at Yatra Setu Cabs.
            Choose the perfect cab for airport transfers, local
            travel, corporate transportation and outstation trips
            across India.
          </p>
        </div>

        {/* Popular Cab Cards */}
        <div className="row g-4">

          {cars.map((car, index) => {
            const isFavorite = favorites.includes(car.id);

            const specifications = [
              {
                icon: "fa-users",
                label: car.seats,
              },
              {
                icon: "fa-suitcase-rolling",
                label: car.luggage,
              },
              {
                icon: "fa-snowflake",
                label: "AC Comfort",
              },
              {
                icon: "fa-user-tie",
                label: "With Driver",
              },
            ];

            return (
              <div
                className="col-12 col-md-6 col-lg-6 d-flex"
                key={car.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <article
                  className={`ysc-popular-card ysc-popular-${car.theme}`}
                >

                  {/* Card Header */}
                  <div className="ysc-popular-card-header">

                    <span className="ysc-popular-category">
                      <i className={`fa-solid ${car.icon}`}></i>
                      {car.category}
                    </span>

                    <span className="ysc-popular-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  {/* Vehicle Image */}
                  <div className="ysc-popular-image">

                    <img
                      src={car.image}
                      alt={`${car.name} cab rental - Yatra Setu Cabs`}
                      loading="lazy"
                    />

                    <span className="ysc-popular-ac">
                      <i className="fa-solid fa-snowflake"></i>
                      AC CAB
                    </span>

                    <button
                      type="button"
                      className={`ysc-popular-favorite ${
                        isFavorite ? "active" : ""
                      }`}
                      onClick={() => toggleFavorite(car.id)}
                      aria-label={
                        isFavorite
                          ? `Remove ${car.name} from favorites`
                          : `Add ${car.name} to favorites`
                      }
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

                  </div>

                  {/* Vehicle Content */}
                  <div className="ysc-popular-content">

                    <div className="ysc-popular-title-row">

                      <div>
                        <span className="ysc-popular-brand">
                          YATRA SETU CABS
                        </span>

                        <h3>{car.name}</h3>
                      </div>

                      <div className="ysc-popular-title-icon">
                        <i className={`fa-solid ${car.icon}`}></i>
                      </div>

                    </div>

                    <div className="ysc-popular-title-line"></div>

                    <p className="ysc-popular-description">
                      {car.description}
                    </p>

                    {/* Specifications */}
                    <div className="ysc-popular-specifications">

                      {specifications.map((spec) => (
                        <div
                          className="ysc-popular-spec"
                          key={spec.label}
                        >
                          <span className="ysc-popular-spec-icon">
                            <i
                              className={`fa-solid ${spec.icon}`}
                            ></i>
                          </span>

                          <span>{spec.label}</span>
                        </div>
                      ))}

                    </div>

                    {/* Travel Types */}
                    <div className="ysc-popular-travel-types">

                      <span>
                        <i className="fa-solid fa-circle-check"></i>
                        Outstation
                      </span>

                      <span>
                        <i className="fa-solid fa-circle-check"></i>
                        Airport
                      </span>

                      <span>
                        <i className="fa-solid fa-circle-check"></i>
                        Local
                      </span>

                    </div>

                    {/* Price and Booking */}
                  <div className="ysc-popular-booking">

  <a
    href="tel:+917414947373"
    className="ysc-popular-call-btn"
  >
    <i className="fa-solid fa-phone-volume"></i>
    Call Now
  </a>

  <a
    href={getBookingLink(car)}
    target="_blank"
    rel="noopener noreferrer"
    className="ysc-popular-book-btn"
  >
    <i className="fa-brands fa-whatsapp"></i>
    Book Now
  </a>

</div>

                  </div>

                  {/* Card Footer */}
                  <div className="ysc-popular-card-footer">

                    <i className="fa-solid fa-shield-halved"></i>

                    <span>
                      Comfortable Journeys With Yatra Setu Cabs
                    </span>

                  </div>

                </article>
              </div>
            );
          })}

        </div>

        {/* Pricing Note */}
        <div className="ysc-popular-note">
          <i className="fa-solid fa-circle-info"></i>

          <p>
            Indicative per-kilometre rates. Minimum kilometre
            requirements, toll charges, parking and driver expenses
            may apply. Contact our team for the final quotation.
          </p>
        </div>

        {/* Explore Fleet Banner */}
        <div
          className="ysc-popular-bottom"
          data-aos="fade-up"
        >

          <div className="ysc-popular-bottom-info">

            <div className="ysc-popular-bottom-icon">
              <i className="fa-solid fa-car-side"></i>
            </div>

            <div>
              <h3>Find Your Perfect Travel Companion</h3>

              <p>
                Explore more vehicles for your next journey with
                Yatra Setu Cabs.
              </p>
            </div>

          </div>

          <Link
            to="/our-fleet"
            className="ysc-popular-explore-btn"
          >
            View All Cabs
            <i className="fa-solid fa-arrow-right-long"></i>
          </Link>

        </div>

      </div>
    </section>
  );
};

export default PopularBikes;