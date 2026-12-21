import React from "react";
import "./Services.css";

const servicesData = [
   {
    id: 7,
    title: "Pune to Goa Cab Service",
    image: "/images/Services/Pune-goa-Cab-Service.jpg",
    icon: "fas fa-umbrella-beach",
    description:
      "Experience a comfortable road journey from Pune to Goa with chauffeur-driven cabs. Arrange one-way transfers, round-trip packages, family holidays and customized Goa sightseeing tours.",
  },
   {
    id: 1,
    title: "24/7 Available Cab Service",
    image: "/images/Services/24-7-Available-Cab-Service.jpg",
    icon: "fas fa-clock",
    description:
      "Enjoy convenient cab services for early morning departures, late-night journeys, airport transfers and emergency travel requirements. National Travels offers round-the-clock booking assistance for your travel needs.",
  },
  {
    id: 2,
    title: "Cab Hire for Events",
    image: "/images/Services/Cab-Hire-For-Event.jpg",
    icon: "fas fa-calendar-check",
    description:
      "Arrange comfortable transportation for weddings, corporate events, business meetings, conferences, family functions and special occasions with customized cab rental solutions.",
  },
  {
    id: 3,
    title: "Corporate Employee Cab Service",
    image: "/images/Services/Corporate-Employee-cab.jpg",
    icon: "fas fa-building",
    description:
      "Simplify employee transportation with professional corporate cab services, daily office pickup and drop facilities, monthly car rentals and customized business travel solutions.",
  },
  {
    id: 4,
    title: "Online Cab Booking Service",
    image: "/images/Services/online-cab-service.jpg",
    icon: "fas fa-mobile-alt",
    description:
      "Book your preferred cab conveniently for local journeys, airport transfers and outstation trips. Choose suitable vehicles and request customized travel quotations with National Travels.",
  },
  {
    id: 5,
    title: "Outstation Cab Service",
    image: "/images/Services/Outstation-cab.jpg",
    icon: "fas fa-route",
    description:
      "Explore Maharashtra and nearby states with comfortable outstation cab services. Plan family vacations, weekend getaways, pilgrimage tours, one-way journeys and round-trip travel packages.",
  },
  // {
  //   id: 6,
  //   title: "Pan India Cab Service",
  //   image: "/images/Services/Pan-India-cab.jpg",
  //   icon: "fas fa-map-marked-alt",
  //   description:
  //     "Discover destinations across India with customized long-distance cab rental services. Plan interstate journeys, religious tours, sightseeing holidays and multi-city travel with National Travels.",
  // },

];

const Services = () => {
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
           <h3> Services</h3>
          </div>
        </div>
      </section>

    <section className="nt-services-section">
      <div className="container">

        <div className="nt-services-heading">

          <span className="nt-services-label">
            <i className="fas fa-car-side" aria-hidden="true"></i>
            NATIONAL TRAVELS
          </span>

          <h2>
            Explore Our <span>Travel Services</span>
          </h2>

          <div className="nt-services-divider"></div>

          {/* <p>
            Discover comfortable, convenient and professional cab
            rental services for local travel, corporate transportation,
            outstation journeys and customized tours across India
            with National Travels.
          </p> */}

        </div>

        <div className="row g-4 justify-content-center">

          {servicesData.map((service, index) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={service.id}
            >
              <article className="nt-service-card">

                <div className="nt-service-image">

                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    width="350"
                    height="250"
                  />

                  <span className="nt-service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="nt-service-image-overlay"></div>

                </div>

                <div className="nt-service-body">

                  <div className="nt-service-icon">
                    <i
                      className={service.icon}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h3>{service.title}</h3>

                  <div className="nt-service-line"></div>

                  <p>{service.description}</p>

                </div>

                <div className="nt-service-bottom">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </article>
            </div>
          ))}

        </div>

      </div>
    </section>
   </>
  );
};

export default Services;