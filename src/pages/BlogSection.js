import React from "react";
import { Link } from "react-router-dom";
import "./BlogSection.css";

const blogPosts = [
  {
    id: 1,
    image: "/images/keyword/129.jpg",
    title: "Pune to Mumbai Cabs",
    category: "Intercity Travel",
    location: "Mumbai, Maharashtra",
    icon: "fa-solid fa-city",
    travelType: "One Way & Round Trip",
    description:
      "Travel from Pune to Mumbai with Yatra Setu Cabs for business meetings, airport transfers, family visits and weekend trips. Enjoy convenient pickup, comfortable vehicles and flexible travel options.",
    link: "/pune-to-mumbai-cabs",
  },
  {
    id: 2,
    image: "/images/keyword/45.jpg",
    title: " Pune to Matheran Cabs",
    category: "Hill Station Escape",
    location: "Matheran, Maharashtra",
    icon: "fa-solid fa-mountain-sun",
    travelType: "Family & Holiday Trips",
    description:
      "Discover the peaceful hills, scenic viewpoints and natural beauty of Matheran with Yatra Setu Cabs. Plan a refreshing outstation journey with convenient transfers to the permitted vehicle access point.",
    link: "/pune-to-matheran-cabs",
  },
  {
    id: 3,
    image: "/images/keyword/44.jpg",
    title: " Pune to Lonavala Cab",
    category: "Weekend Getaway",
    location: "Lonavala, Maharashtra",
    icon: "fa-solid fa-tree",
    travelType: "Outstation & Sightseeing",
    description:
      "Enjoy a memorable journey from Pune to Lonavala with Yatra Setu Cabs. Explore beautiful waterfalls, green valleys, scenic viewpoints and popular attractions with comfortable outstation cab services.",
    link: "/pune-to-lonavala-cab",
  },
];

const BlogSection = () => {
  return (
    <section className="ysc-blog-section">
      <div className="container">

        <div
          className="ysc-blog-heading"
          data-aos="fade-down"
        >
          <span className="ysc-blog-eyebrow">
            <i className="fa-solid fa-compass"></i>
            Discover • Explore • Travel
          </span>

          <h2>
            Travel Stories &{" "}
            <span>Popular Destinations</span>
          </h2>

          <div className="ysc-blog-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Discover exciting destinations, scenic road trips
            and memorable travel experiences with Yatra Setu Cabs.
            Find inspiration for your next journey.
          </p>
        </div>

        <div className="row g-4 ysc-blog-grid">

          {blogPosts.map((post, index) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={post.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >

              <article
                className={`ysc-blog-card ysc-blog-theme-${index + 1}`}
              >

                <div className="ysc-blog-image">

                  <Link
                    to={post.link}
                    aria-label={post.title}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                    />
                  </Link>

                  <div className="ysc-blog-overlay"></div>

                  <span className="ysc-blog-category">
                    <i className={post.icon}></i>
                    {post.category}
                  </span>

                  <span className="ysc-blog-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="ysc-blog-image-caption">
                    <i className="fa-solid fa-location-dot"></i>
                    {post.location}
                  </div>

                </div>

                <div className="ysc-blog-content">

                  <div className="ysc-blog-travel-type">
                    <i className="fa-solid fa-route"></i>
                    <span>{post.travelType}</span>
                  </div>

                  <h3 className="ysc-blog-title">
                    <Link to={post.link}>
                      {post.title}
                    </Link>
                  </h3>

                  <div className="ysc-blog-title-line">
                    <span></span>
                    <span></span>
                  </div>

                  <p className="ysc-blog-description">
                    {post.description}
                  </p>

                  <div className="ysc-blog-footer">

                    <div className="ysc-blog-brand">
                      <i className="fa-solid fa-car-side"></i>
                      <span>Yatra Setu Cabs</span>
                    </div>

                    <Link
                      to={post.link}
                      className="ysc-blog-read-more"
                      aria-label={`Read more about ${post.title}`}
                    >
                      <span>Read More</span>

                      <span className="ysc-blog-arrow">
                        <i className="fa-solid fa-arrow-right"></i>
                      </span>
                    </Link>

                  </div>

                </div>

              </article>

            </div>
          ))}

        </div>

        <div className="ysc-blog-bottom">

          <div className="ysc-blog-bottom-icon">
            <i className="fa-solid fa-map-location-dot"></i>
          </div>

          <div className="ysc-blog-bottom-content">
            <h4>Your Next Adventure Awaits!</h4>

            <p>
              Explore more destinations and plan your next
              journey with Yatra Setu Cabs.
            </p>
          </div>

          <Link
            to="/OurNetwork"
            className="ysc-blog-explore-btn"
          >
            Explore More Destinations
            <i className="fa-solid fa-arrow-right"></i>
          </Link>

        </div>

      </div>
    </section>
  );
};

export default BlogSection;