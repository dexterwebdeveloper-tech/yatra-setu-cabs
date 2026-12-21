
import React from "react";

const FeaturedDestinations = () => {
  const destinations = [
    {
      id: 1,
      name: "Dubai",
      bikes: 50,
      image: "destination-01.jpg",
      column: "col-lg-3 col-sm-6 order-lg-1 order-sm-1",
    },
    {
      id: 2,
      name: "Antalya",
      bikes: 87,
      image: "destination-02.jpg",
      column: "col-lg-5 col-sm-6 order-lg-2 order-sm-5",
    },
    {
      id: 3,
      name: "Hong Kong",
      bikes: 153,
      image: "destination-03.jpg",
      column: "col-lg-4 col-sm-6 order-lg-3 order-sm-3",
    },
    {
      id: 4,
      name: "Paris",
      bikes: 146,
      image: "destination-04.jpg",
      column: "col-lg-5 col-sm-6 order-lg-4 order-sm-last",
    },
    {
      id: 5,
      name: "Bangkok",
      bikes: 50,
      image: "destination-05.jpg",
      column: "col-lg-3 col-sm-6 order-lg-5 order-sm-2",
    },
    {
      id: 6,
      name: "New York",
      bikes: 140,
      image: "destination-06.jpg",
      column: "col-lg-4 col-sm-6 order-lg-6 order-sm-4",
    },
  ];

  return (
    <section className="section destination-section">

      {/* Background Images */}
      <div className="destination-bg">
        <img
          src="assets/img/bg/destination-bg-01.png"
          className="img-fluid shape-01"
          alt="background"
        />

        <img
          src="assets/img/bg/destination-bg-02.png"
          className="img-fluid shape-02"
          alt="background"
        />
      </div>

      <div className="container">

        {/* Section Heading */}
        <div className="row">
          <div className="col-lg-12 mx-auto">

            <div
              className="section-heading heading-three mx-auto"
              data-aos="fade-down"
            >
              <h2>
                Featured <span>Destinations</span>
              </h2>

              <p>
                Here's a list of some of the most popular Bikes globally,
                based on sales and customer preferences
              </p>
            </div>

          </div>
        </div>

        {/* Destination Cards */}
        <div className="row">

          {destinations.map((destination) => (
            <div
              className={destination.column}
              key={destination.id}
            >
              <div
                className="destination-wrap"
                data-aos="fade-down"
              >

                {/* Destination Image */}
                <div className="destination-img">
                  <img
                    src={`assets/img/destination/${destination.image}`}
                    alt={destination.name}
                    className="img-fluid"
                  />
                </div>

                {/* Destination Content */}
                <div className="destination-content">

                  <h5>{destination.name}</h5>

                  <p>{destination.bikes} Bikes</p>

                  <a
                    href={`listing-grid.html?destination=${encodeURIComponent(
                      destination.name
                    )}`}
                    className="btn btn-primary"
                  >
                    Explore all bikes
                    <i className="bx bx-right-arrow-alt"></i>
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedDestinations;
