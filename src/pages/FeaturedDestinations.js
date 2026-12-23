import React from "react";
import { Link } from "react-router-dom";
import "./FeaturedDestinations.css";

const destinations = [
  {
    id: 1,
    name: "Mumbai",
    category: "City Travel",
    location: "Maharashtra",
    title: "Pune to Mumbai Cabs",
    description:
      "Explore the city of dreams with comfortable intercity cabs and airport transfers.",
    icon: "fa-solid fa-city",
    image:
      "/images/mumbai.webp",
    link: "/pune-to-mumbai-cabs",
    column: "col-12 col-sm-6 col-lg-3",
    theme: "brown",
  },
  {
    id: 2,
    name: "Lonavala",
    category: "Weekend Escape",
    location: "Maharashtra",
    title: "Pune to Lonavala Cab",
    description:
      "Discover beautiful valleys, scenic mountain roads and refreshing weekend getaways.",
    icon: "fa-solid fa-mountain-sun",
    image:
      "/images/lonavala.jpg",
    link: "/pune-to-lonavala-cab",
    column: "col-12 col-sm-6 col-lg-5",
    theme: "orange",
  },
  {
    id: 3,
    name: "Mahabaleshwar",
    category: "Hill Station",
    location: "Maharashtra",
    title: "Pune to Mahabaleshwar Cab",
    description:
      "Enjoy picturesque viewpoints, strawberry farms and memorable family holidays.",
    icon: "fa-solid fa-tree",
    image:
      "/images/mahabaleshwar.webp",
    link: "/pune-to-mahabaleshwar-cab",
    column: "col-12 col-sm-6 col-lg-4",
    theme: "navy",
  },
  {
    id: 4,
    name: "Pune",
    category: "Local & Outstation",
    location: "Maharashtra",
    title: "Pune Taxi Service",
    description:
      "Book convenient cabs for local sightseeing, corporate travel and outstation journeys.",
    icon: "fa-solid fa-landmark",
    image:
      "/images/pune.jpeg",
    link: "/pune-taxi-service",
    column: "col-12 col-sm-6 col-lg-5",
    theme: "navy",
  },
  {
    id: 5,
    name: "Goa",
    category: "Beach Holiday",
    location: "Goa",
    title: "Pune to Goa Cab Service",
    description:
      "Travel to beautiful beaches, coastal roads and relaxing holiday destinations.",
    icon: "fa-solid fa-umbrella-beach",
    image:
      "/images/goa.webp",
    link: "/pune-to-goa-cab-service",
    column: "col-12 col-sm-6 col-lg-3",
    theme: "brown",
  },
  {
    id: 6,
    name: "Shirdi",
    category: "Spiritual Journey",
    location: "Maharashtra",
    title: "Pune to Shirdi Cab",
    description:
      "Plan a peaceful Sai Baba darshan trip with comfortable pilgrimage cab services.",
    icon: "fa-solid fa-place-of-worship",
    image:
      "/images/shirdi.jpg",
    link: "/pune-to-shirdi-cab",
    column: "col-12 col-sm-6 col-lg-4",
    theme: "orange",
  },
];

const FeaturedDestinations = () => {
  return (
    <section className="section ysc-destination-section">

      <div className="container">

        {/* Section Heading */}
        <div
          className="ysc-destination-heading"
          data-aos="fade-down"
        >

          <span className="ysc-destination-eyebrow">
            <i className="fa-solid fa-map-location-dot"></i>
            EXPLORE MORE · TRAVEL BETTER
          </span>

          <h2>
            Featured <span>Destinations</span>
          </h2>

          <div className="ysc-destination-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Discover beautiful destinations with Yatra Setu Cabs.
            From scenic hill stations and spiritual destinations
            to vibrant cities and relaxing beach holidays,
            enjoy comfortable local and outstation cab services
            for your next memorable journey.
          </p>

        </div>

        {/* Destination Bento Grid */}
        <div className="row g-3 g-lg-4">

          {destinations.map((destination, index) => (
            <div
              className={`${destination.column} d-flex`}
              key={destination.id}
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >

              <Link
                to={destination.link}
                className={`ysc-destination-card ysc-destination-${destination.theme}`}
                aria-label={`Explore ${destination.title}`}
              >

                {/* Destination Image */}
                <div className="ysc-destination-image">

                  <img
                    src={destination.image}
                    alt={`${destination.name} travel destination - Yatra Setu Cabs`}
                    loading="lazy"
                    decoding="async"
                  />

                </div>

                {/* Gradient Overlay */}
                <div className="ysc-destination-overlay"></div>

                {/* Top Destination Information */}
                <div className="ysc-destination-top">

                  <div className="ysc-destination-icon">
                    <i
                      className={destination.icon}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <span className="ysc-destination-number">
                    {String(destination.id).padStart(2, "0")}
                  </span>

                </div>

                {/* Destination Content */}
                <div className="ysc-destination-content">

                  <span className="ysc-destination-category">
                    <i className="fa-solid fa-compass"></i>
                    {destination.category}
                  </span>

                  <div className="ysc-destination-location">
                    <i className="fa-solid fa-location-dot"></i>
                    {destination.location}, India
                  </div>

                  <h3>{destination.name}</h3>

                  <div className="ysc-destination-card-line"></div>

                  <p>{destination.description}</p>

                  {/* SEO Friendly Destination Link */}
                  <div className="ysc-destination-link">

                    <span>{destination.title}</span>

                    <div className="ysc-destination-arrow">
                      <i className="fa-solid fa-arrow-right-long"></i>
                    </div>

                  </div>

                </div>

              </Link>

            </div>
          ))}

        </div>

        {/* Travel Network Banner */}
        <div
          className="ysc-destination-bottom"
          data-aos="fade-up"
        >

          <div className="ysc-destination-bottom-info">

            <div className="ysc-destination-bottom-icon">
              <i className="fa-solid fa-earth-asia"></i>
            </div>

            <div>

              <span className="ysc-destination-bottom-label">
                YOUR DESTINATION, OUR JOURNEY
              </span>

              <h3>Discover More Incredible Destinations</h3>

              <p>
                Explore Maharashtra, Goa and our Pan India
                cab travel network with Yatra Setu Cabs.
              </p>

            </div>

          </div>

          <Link
            to="/OurNetwork"
            className="ysc-destination-explore"
          >
            <i className="fa-solid fa-map-location-dot"></i>
            View All Destinations
            <i className="fa-solid fa-arrow-right-long"></i>
          </Link>

        </div>

      </div>

    </section>
  );
};

export default FeaturedDestinations;