import React from "react";
import "./Services.css";

const servicesData = [
  {
    id: 1,
    title: "24/7 Available Cab Service",
    image: "/images/Sevices/24-7-Available-Cab-Service.jpg",
    icon: "fas fa-clock",
    category: "ROUND THE CLOCK",
    description:
      "Plan your journey at any hour with Yatra Setu Cabs. Our round-the-clock cab booking assistance is ideal for early morning departures, late-night journeys, airport transfers and emergency travel requirements.",
  },
  {
    id: 2,
    title: "Corporate Employee Cab Service",
    image: "/images/Sevices/Corporate-Employee-cab.jpg",
    icon: "fas fa-building",
    category: "BUSINESS TRAVEL",
    description:
      "Simplify your business transportation with customized corporate cab services for employee pickup and drop, office commuting, business meetings, corporate events and monthly vehicle rental requirements.",
  },
  {
    id: 3,
    title: "Mumbai Airport Cab Service",
    image: "/images/Sevices/mumbai-airport-cab.jpg",
    icon: "fas fa-plane-departure",
    category: "AIRPORT TRANSFERS",
    description:
      "Enjoy convenient Mumbai Airport pickup and drop services with Yatra Setu Cabs. Choose suitable cab options for domestic and international airport transfers from Pune and surrounding locations.",
  },
  {
    id: 4,
    title: "Mumbai Cab Service",
    image: "/images/Sevices/mumbai-service-cab.jpg",
    icon: "fas fa-city",
    category: "CITY TRANSPORTATION",
    description:
      "Explore Mumbai with comfortable cab services for business appointments, family outings, sightseeing, shopping and personal travel. Plan your Mumbai journey according to your preferred schedule and destination.",
  },
  {
    id: 5,
    title: "Online Cab Booking Service",
    image: "/images/Sevices/Online-Cab-Booking-Service.jpg",
    icon: "fas fa-mobile-alt",
    category: "EASY CAB BOOKING",
    description:
      "Book your preferred cab conveniently with Yatra Setu Cabs. Share your pickup location, destination, travel date and vehicle requirements online to receive personalized booking assistance and travel quotations.",
  },
  {
    id: 6,
    title: "Outstation Cab Service",
    image: "/images/Sevices/Outstation-Cab-Service.jpg",
    icon: "fas fa-route",
    category: "EXPLORE NEW DESTINATIONS",
    description:
      "Discover beautiful destinations across Maharashtra, Goa and India with our outstation cab services. Plan one-way trips, round-trip journeys, family vacations, pilgrimage tours and weekend getaways with suitable vehicle options.",
  },
];

export default function Services() {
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
           <h3>Services</h3>
          </div>
        </div>
      </section>


   

    <section className="ysc-services-section">
      <div className="container">

        <div className="ysc-services-heading">

          <span className="ysc-services-eyebrow">
            <i className="fas fa-car-side" />
            EXPLORE OUR TRAVEL SOLUTIONS
          </span>

          <h2>
            Our Premium <span>Cab Services</span>
          </h2>

          <div className="ysc-services-heading-line">
            <span />
            <span />
            <span />
          </div>

          <p>
            Yatra Setu Cabs brings you convenient and
            comfortable transportation solutions for
            local travel, Mumbai airport transfers,
            corporate transportation, online cab
            booking and outstation journeys. Discover
            the right travel service for every destination.
          </p>

        </div>

        <div className="row g-4">

          {servicesData.map((service, index) => (

            <div
              className="col-12 col-md-6 col-lg-4"
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
            >

              <article
                className={`ysc-service-card ysc-service-theme-${
                  (index % 3) + 1
                }`}
              >

                <div className="ysc-service-image">

                  <img
                    src={service.image}
                    alt={`${service.title} - Yatra Setu Cabs`}
                    loading="lazy"
                    width="750"
                    height="450"
                  />

                  <span className="ysc-service-number">
                    {String(service.id).padStart(2, "0")}
                  </span>

                  <div className="ysc-service-image-overlay" />

                  <span className="ysc-service-category">
                    {service.category}
                  </span>

                </div>

                <div className="ysc-service-content">

                  <div className="ysc-service-icon">
                    <i
                      className={service.icon}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{service.title}</h3>

                  <div className="ysc-service-divider">
                    <span />
                    <span />
                  </div>

                  <p>{service.description}</p>

                  <div className="ysc-service-brand">

                    <i className="fas fa-check-circle" />

                    <span>Yatra Setu Cabs</span>

                  </div>

                </div>

              </article>

            </div>

          ))}

        </div>

        <div className="ysc-services-bottom">

          <div className="ysc-services-bottom-icon">
            <i className="fas fa-headset" />
          </div>

          <div className="ysc-services-bottom-content">

            <span>YOUR JOURNEY, OUR PRIORITY</span>

            <h3>
              Looking for the Right Cab Service?
            </h3>

            <p>
              Connect with Yatra Setu Cabs for vehicle
              availability, customized travel plans
              and cab booking quotations.
            </p>

          </div>

          <div className="ysc-services-bottom-actions">

            <a
              href="tel:+917414947373"
              className="ysc-services-call"
            >
              <i className="fas fa-phone-alt" />
              +91 7414947373
            </a>

            <a
              href="https://wa.me/917414947373?text=Hello%20Yatra%20Setu%20Cabs%2C%20I%20would%20like%20to%20enquire%20about%20your%20cab%20services."
              className="ysc-services-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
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