
import React from "react";

const ChooseUs = () => {
  const features = [
    {
      icon: "bx bxs-bookmarks",
      title: "Quality Bikes",
      description:
        "Dreams Rent offers a fleet of high-quality bikes, that including mountain bikes, road bikes, city bikes.",
    },
    {
      icon: "bx bxs-bolt-circle",
      title: "Variety of Options",
      description:
        "Whether customers are looking for bikes for leisurely rides, commuting, or adventure cycling.",
    },
    {
      icon: "bx bxs-calendar-heart",
      title: "Flexible Rental Periods",
      description:
        "Customers appreciate the flexibility of choosing rental durations that suit their schedules.",
    },
    {
      icon: "bx bxs-badge-dollar",
      title: "Affordable Pricing",
      description:
        "Dreams Rent offers competitive pricing for bike rentals, making cycling accessible to a wide range of people.",
    },
  ];

  return (
    <section className="section choose-us-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">

            {/* Section Heading */}
            <div
              className="section-heading heading-three"
              data-aos="fade-down"
            >
              <h2>
                Why People love to use <span>Dreams Rent</span>
              </h2>

              <p>
                Using Dreams Rent for bike rentals because it offers quality
                bikes, convenience, flexibility, affordability, excellent
                customer service & a commitment to community engagement &
                sustainability.
              </p>
            </div>

            {/* Features */}
            <div className="row">
              {features.map((feature, index) => (
                <div className="col-md-6" key={index}>
                  <div
                    className="quality-wrap"
                    data-aos="fade-down"
                  >
                    <span>
                      <i className={feature.icon}></i>
                    </span>

                    <h6>{feature.title}</h6>

                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Quality Image */}
      <div className="quality-img">
        <img
          src="assets/img/quality-img.png"
          data-aos="fade-left"
          className="img-fluid"
          alt="Quality bike rental"
        />
      </div>

      {/* Background Image */}
      <div className="quality-bg">
        <img
          src="assets/img/bg/quality-bg.png"
          className="img-fluid"
          alt="Background"
        />
      </div>
    </section>
  );
};

export default ChooseUs;
