import React from "react";
import "./OurFleet.css";

const fleetData = [
  {
    id: 1,
    name: "Swift Dzire",
    image: "/images/fleet/Swift-Dzire.jpg",
    category: "Economy Sedan",
    seats: "4 + 1",
    luggage: "2-3 Bags",
    icon: "fas fa-car",
    description:
      "An economical and comfortable cab for local travel, airport transfers, business trips and small family outstation journeys.",
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    category: "Family MPV",
    seats: "6 + 1",
    luggage: "3-4 Bags",
    icon: "fas fa-car-side",
    description:
      "A spacious family car suitable for weekend getaways, religious tours, Mumbai airport transfers and long-distance travel.",
  },
  {
    id: 3,
    name: "Toyota Rumion",
    image: "/images/fleet/Toyota-Rumion.jpg",
    category: "Comfort MPV",
    seats: "6 + 1",
    luggage: "3-4 Bags",
    icon: "fas fa-car-side",
    description:
      "Enjoy comfortable seating and convenient transportation for family vacations, corporate journeys and intercity cab bookings.",
  },
  {
    id: 4,
    name: "Kia Carens",
    image: "/images/fleet/Kia-Carens.jpg",
    category: "Premium MPV",
    seats: "6 + 1",
    luggage: "3-4 Bags",
    icon: "fas fa-car-side",
    description:
      "Experience modern styling and spacious interiors for comfortable family tours, airport transportation and executive travel.",
  },
  {
    id: 5,
    name: "Toyota Innova",
    image: "/images/fleet/Innova.jpg",
    category: "Comfort MUV",
    seats: "6-7 + 1",
    luggage: "4-5 Bags",
    icon: "fas fa-car-side",
    description:
      "A versatile travel companion for extended road trips, pilgrimage journeys, corporate transportation and group sightseeing.",
  },
  {
    id: 6,
    name: "Innova Crysta",
    image: "/images/fleet/Innova-Crysta.jpg",
    category: "Premium MUV",
    seats: "6-7 + 1",
    luggage: "4-5 Bags",
    icon: "fas fa-car-side",
    description:
      "Enjoy premium road travel with comfortable interiors, generous cabin space and suitable seating for business and family journeys.",
  },
  {
    id: 7,
    name: "Force Urbania",
    image: "/images/fleet/Urbania.jpg",
    category: "Luxury Group Travel",
    seats: "10-17 + 1",
    luggage: "Group Luggage",
    icon: "fas fa-shuttle-van",
    description:
      "A premium group transportation option for corporate events, destination weddings, luxury family tours and extended vacations.",
  },
  {
    id: 8,
    name: "Tempo Traveller",
    image: "/images/fleet/Tempo-Traveller.jpg",
    category: "Group Transportation",
    seats: "9-26 + 1",
    luggage: "Group Luggage",
    icon: "fas fa-shuttle-van",
    description:
      "Ideal for group picnics, pilgrimage tours, family functions, corporate outings and customized multi-destination travel plans.",
  },
  {
    id: 9,
    name: "Mini Bus",
    image: "/images/fleet/Mini-Bus.jpg",
    category: "Large Group Travel",
    seats: "20-32 + 1",
    luggage: "Group Luggage",
    icon: "fas fa-bus",
    description:
      "Convenient transportation for large groups, wedding guests, school excursions, corporate events and organized sightseeing tours.",
  },
];

export default function OurFleet() {
  return (
   <>

    <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
           <h3>Our Fleet</h3>
          </div>
        </div>
      </section>
 
  

    <section className="ysc-fleet-section">
      <div className="container">

        <div className="ysc-fleet-heading">

          <span className="ysc-fleet-eyebrow">
            <i className="fas fa-car-side" />
            FIND YOUR PERFECT TRAVEL COMPANION
          </span>

          <h2>
            Explore Our <span>Premium Fleet</span>
          </h2>

          <div className="ysc-fleet-heading-line">
            <span />
            <span />
            <span />
          </div>

          <p>
            Discover a wide range of comfortable vehicles
            with Yatra Setu Cabs. From economical sedan
            cars and spacious family MPVs to premium
            Innova Crysta, Force Urbania, Tempo Travellers
            and Mini Buses, choose the right vehicle for
            your local, airport, corporate or outstation
            travel requirements.
          </p>

        </div>

        <div className="row g-4">

          {fleetData.map((vehicle, index) => (

            <div
              className="col-12 col-md-6 col-lg-4"
              key={vehicle.id}
            >

              <article
                className={`ysc-fleet-card ysc-fleet-theme-${
                  (index % 3) + 1
                }`}
              >

                <div className="ysc-fleet-card-header">

                  <span className="ysc-fleet-category">
                    <i
                      className={vehicle.icon}
                      aria-hidden="true"
                    />
                    {vehicle.category}
                  </span>

                  <span className="ysc-fleet-number">
                    {String(vehicle.id).padStart(2, "0")}
                  </span>

                </div>

                <div className="ysc-fleet-image">

                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} on Rent - Yatra Setu Cabs`}
                    loading="lazy"
                  />

                  <div className="ysc-fleet-image-label">
                    <i className="fas fa-snowflake" />
                    AC Vehicle
                  </div>

                </div>

                <div className="ysc-fleet-content">

                  <div className="ysc-fleet-title">

                    <h3>{vehicle.name}</h3>

                    <div className="ysc-fleet-title-icon">
                      <i className={vehicle.icon} />
                    </div>

                  </div>

                  <div className="ysc-fleet-divider">
                    <span />
                    <span />
                  </div>

                  <div className="ysc-fleet-specifications">

                    <div className="ysc-fleet-spec">

                      <div className="ysc-fleet-spec-icon">
                        <i className="fas fa-users" />
                      </div>

                      <div>
                        <small>SEATING</small>
                        <strong>{vehicle.seats}</strong>
                      </div>

                    </div>

                    <div className="ysc-fleet-spec">

                      <div className="ysc-fleet-spec-icon">
                        <i className="fas fa-suitcase" />
                      </div>

                      <div>
                        <small>LUGGAGE</small>
                        <strong>{vehicle.luggage}</strong>
                      </div>

                    </div>

                  </div>

                  <p>{vehicle.description}</p>

                  <div className="ysc-fleet-features">

                    <span>
                      <i className="fas fa-check-circle" />
                      AC Comfort
                    </span>

                    <span>
                      <i className="fas fa-check-circle" />
                      With Driver
                    </span>

                    <span>
                      <i className="fas fa-check-circle" />
                      Outstation
                    </span>

                  </div>

                </div>

                <div className="ysc-fleet-card-footer">

                  <span>
                    <i className="fas fa-road" />
                    Yatra Setu Cabs
                  </span>

                  <i className="fas fa-car-side" />

                </div>

              </article>

            </div>

          ))}

        </div>

        <div className="ysc-fleet-note">
          <i className="fas fa-info-circle" />

          <p>
            Seating capacity, luggage space, air conditioning
            and vehicle availability depend on the selected
            model and configuration. Contact our booking team
            to confirm your requirements.
          </p>
        </div>

        <div className="ysc-fleet-bottom">

          <div className="ysc-fleet-bottom-icon">
            <i className="fas fa-headset" />
          </div>

          <div className="ysc-fleet-bottom-content">

            <span>THE RIGHT VEHICLE FOR EVERY JOURNEY</span>

            <h3>Choose Your Cab. Plan Your Journey.</h3>

            <p>
              Connect with Yatra Setu Cabs for vehicle
              availability and personalized travel quotations.
            </p>

          </div>

          <div className="ysc-fleet-bottom-actions">

            <a
              href="tel:+917414947373"
              className="ysc-fleet-call"
            >
              <i className="fas fa-phone-alt" />
              +91 7414947373
            </a>

            <a
              href="https://wa.me/917414947373?text=Hello%20Yatra%20Setu%20Cabs%2C%20I%20would%20like%20to%20enquire%20about%20your%20vehicle%20fleet."
              target="_blank"
              rel="noopener noreferrer"
              className="ysc-fleet-whatsapp"
            >
              <i className="fab fa-whatsapp" />
              WhatsApp Enquiry
            </a>

          </div>

        </div>

      </div>
    </section>
   </>
  );
}