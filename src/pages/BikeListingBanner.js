
import React from "react";

const BikeListingBanner = () => {
  return (
    <section className="section bike-section">

      <div className="container">
        <div className="bike-wrap">

          {/* Banner Content */}
          <div className="bike-content">
            <h2>
              Want to add your Bike for rent in Dreams rent
            </h2>
          </div>

          {/* Add Listing Button */}
          <div className="bike-btn">
            <a href="register.html" className="btn btn-theme">
              Add your Listing
            </a>
          </div>

        </div>
      </div>

      {/* Background Images */}
      <div className="bike-bg">

        <img
          className="img-fluid shape-01"
          src="assets/img/bg/ban-bg-05.png"
          alt="Background"
        />

        <img
          className="img-fluid shape-02"
          src="assets/img/bg/ban-bg-06.png"
          alt="Background"
        />

        <img
          className="img-fluid shape-03"
          src="assets/img/bg/shape-bg.png"
          alt="Background"
        />

        <img
          className="img-fluid shape-04"
          src="assets/img/bg/ban-bg-06.png"
          alt="Background"
        />

      </div>

    </section>
  );
};

export default BikeListingBanner;
