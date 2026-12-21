import React from "react";
import "./VisionMission.css";

const VisionMission = () => {
  const visionMissionData = [
    {
      id: "01",
      theme: "vision",
      icon: "fa-eye",
      subtitle: "LOOKING TOWARDS THE FUTURE",
      title: "Our Vision",
      description:
        "At Yatra Setu Cabs, our vision is to become a trusted travel partner by connecting people, cities and destinations across India through comfortable, accessible and customer-focused cab services. We aim to make every journey memorable while building lasting relationships through trust, reliability and service excellence.",
      points: [
        {
          icon: "fa-route",
          text: "Trusted Travel Network",
        },
        {
          icon: "fa-users",
          text: "Customer-First Approach",
        },
        {
          icon: "fa-car-side",
          text: "Seamless Travel Experiences",
        },
        {
          icon: "fa-chart-line",
          text: "Sustainable Business Growth",
        },
      ],
      delay: 100,
    },
    {
      id: "02",
      theme: "mission",
      icon: "fa-bullseye",
      subtitle: "DELIVERING EXCELLENCE EVERY DAY",
      title: "Our Mission",
      description:
        "Our mission is to provide convenient, dependable and affordable cab services for local travel, airport transfers, outstation journeys, corporate transportation and family tours. Yatra Setu Cabs strives to deliver exceptional travel experiences through well-maintained vehicles, professional chauffeurs, transparent pricing and personalized customer assistance.",
      points: [
        {
          icon: "fa-shield-halved",
          text: "Safe & Comfortable Journeys",
        },
        {
          icon: "fa-indian-rupee-sign",
          text: "Transparent Cab Pricing",
        },
        {
          icon: "fa-id-card",
          text: "Professional Chauffeurs",
        },
        {
          icon: "fa-headset",
          text: "Reliable Travel Assistance",
        },
      ],
      delay: 200,
    },
  ];

  const coreValues = [
    {
      icon: "fa-shield-halved",
      title: "Safety First",
      description: "Travel with confidence",
    },
    {
      icon: "fa-couch",
      title: "Premium Comfort",
      description: "Relax throughout your journey",
    },
    {
      icon: "fa-handshake",
      title: "Trust & Reliability",
      description: "Committed to every customer",
    },
    {
      icon: "fa-award",
      title: "Service Excellence",
      description: "Quality in every journey",
    },
  ];

  return (
    <section className="ysc-vm-section">
      <div className="container">

        {/* Section Heading */}

        <div
          className="ysc-vm-heading"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <span className="ysc-vm-subtitle">
            <i className="fa-solid fa-compass"></i>
            OUR PURPOSE · OUR COMMITMENT
          </span>

          <h2>
            Driving Journeys, <em>Building Trust</em>
          </h2>

          <div className="ysc-vm-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Yatra Setu Cabs is committed to connecting people
            and destinations through dependable transportation,
            personalized travel solutions and memorable
            journey experiences.
          </p>
        </div>

        {/* Vision & Mission Cards */}

        <div className="row g-4">
          {visionMissionData.map((item) => (
            <div className="col-12 col-md-6" key={item.id}>
              <article
                className={`ysc-vm-card ysc-vm-${item.theme}`}
                data-aos="fade-up"
                data-aos-delay={item.delay}
              >
                <div className="ysc-vm-decoration"></div>

                <i
                  className={`fa-solid ${item.icon} ysc-vm-bg-icon`}
                  aria-hidden="true"
                ></i>

                <div className="ysc-vm-card-top">
                  <div className="ysc-vm-main-icon">
                    <i
                      className={`fa-solid ${item.icon}`}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <span className="ysc-vm-card-number">
                    {item.id}
                  </span>
                </div>

                <div className="ysc-vm-card-content">
                  <span className="ysc-vm-card-label">
                    {item.subtitle}
                  </span>

                  <h3>{item.title}</h3>

                  <div className="ysc-vm-card-line">
                    <span></span>
                    <span></span>
                  </div>

                  <p>{item.description}</p>
                </div>

                <div className="ysc-vm-points">
                  {item.points.map((point) => (
                    <div
                      className="ysc-vm-point"
                      key={point.text}
                    >
                      <div className="ysc-vm-point-icon">
                        <i
                          className={`fa-solid ${point.icon}`}
                          aria-hidden="true"
                        ></i>
                      </div>

                      <span>{point.text}</span>

                      <i
                        className="fa-solid fa-circle-check ysc-vm-check"
                        aria-hidden="true"
                      ></i>
                    </div>
                  ))}
                </div>

                <div className="ysc-vm-card-strip">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* Core Values Section */}

        <div
          className="ysc-vm-values"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="ysc-vm-values-heading">
            <span>THE PRINCIPLES THAT DRIVE US</span>
            <h3>Our Core Values</h3>
          </div>

          <div className="row g-3">
            {coreValues.map((value, index) => (
              <div
                className="col-6 col-md-3"
                key={value.title}
              >
                <div
                  className={`ysc-vm-value-card ysc-vm-value-${index + 1}`}
                >
                  <div className="ysc-vm-value-icon">
                    <i
                      className={`fa-solid ${value.icon}`}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Brand Message */}

        <div className="ysc-vm-bottom">
          <div className="ysc-vm-bottom-icon">
            <i className="fa-solid fa-road"></i>
          </div>

          <div className="ysc-vm-bottom-content">
            <h3>Connecting Destinations, Creating Memories</h3>
            <p>
              Your destination. Your comfort. Our commitment.
            </p>
          </div>

          <div className="ysc-vm-brand">
            Yatra Setu <span>Cabs</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VisionMission;