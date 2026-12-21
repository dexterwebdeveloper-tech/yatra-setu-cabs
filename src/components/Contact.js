import React from "react";
import "./Contact.css";

const contact = {
  name: "National Travels",
  phone: "+91 7414947373",
  phoneLink: "tel:+917414947373",
  whatsapp: "917414947373",
  email: "booking@yatrasetucabs.com",
  website: "https://www.nationaltoursandtravels.com/",
  address:
    "Sr. No. 68/1/1, Sai Vishnu Park, Sapt Sange Colony Road, Tapkir Nagar, Kalewadi, Pimpri-Chinchwad, Pune, Maharashtra, India - 411017.",
};

const mapQuery = encodeURIComponent(
  `${contact.name}, ${contact.address}`
);

const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const directionUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const whatsappMessage = encodeURIComponent(
  "Hello National Travels Team, I would like to enquire about your cab booking and car rental services. Please share the vehicle availability and fare details. Thank you!"
);

const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`;

const Contact = () => {
  return (
    <main className="ntcontact-page">

      {/* HERO SECTION */}

      <section className="ntcontact-hero">

        <div className="container">

          <div className="ntcontact-hero-content">

            <span className="ntcontact-eyebrow">
              <i className="fas fa-headset" />
              NATIONAL TRAVELS
            </span>

            <h1>
              Contact <span>Us</span>
            </h1>

            <p>
              Your Journey Begins With a Conversation.
              Connect with National Travels for cab bookings,
              airport transfers, Pune-Mumbai taxi services,
              corporate transportation and outstation travel
              across India.
            </p>

            <div className="ntcontact-breadcrumb">

              <a href="/">
                <i className="fas fa-home" />
                Home
              </a>

              <i className="fas fa-angle-right" />

              <strong>Contact Us</strong>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT INFORMATION */}

      <section className="ntcontact-section">

        <div className="container">

          <div className="ntcontact-heading">

            <span>WE ARE HERE TO HELP YOU</span>

            <h2>
              Get in Touch With <em>National Travels</em>
            </h2>

            <div className="ntcontact-heading-line" />

            <p>
              Contact our team for cab reservations, travel
              quotations, vehicle availability, airport pickup
              and drop services, and customized outstation
              travel packages.
            </p>

          </div>

          <div className="row g-4 align-items-stretch">

            {/* MOBILE NUMBER CARD */}

            <div className="col-12 col-md-4">

              <article className="ntcontact-card ntcontact-phone-card">

                <span className="ntcontact-card-number">
                  01
                </span>

                <div className="ntcontact-icon">

                  <i className="fas fa-phone-alt" />

                </div>

                <span className="ntcontact-card-label">
                  BOOKING ASSISTANCE
                </span>

                <h3>Call Us</h3>

                <p className="ntcontact-card-desc">
                  Speak with our team for cab booking,
                  rental charges and travel assistance.
                </p>

                <div className="ntcontact-details">

                  <span>Mobile Number</span>

                  <a href={contact.phoneLink}>
                    {contact.phone}
                  </a>

                </div>

                <div className="ntcontact-card-actions">

                  <a
                    href={contact.phoneLink}
                    className="ntcontact-btn"
                  >
                    <i className="fas fa-phone-alt" />
                    Call Now
                    <i className="fas fa-arrow-right" />
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ntcontact-secondary-btn"
                  >
                    <i className="fab fa-whatsapp" />
                    WhatsApp Enquiry
                  </a>

                </div>

              </article>

            </div>

            {/* EMAIL CARD */}

            <div className="col-12 col-md-4">

              <article className="ntcontact-card ntcontact-email-card">

                <span className="ntcontact-card-number">
                  02
                </span>

                <div className="ntcontact-icon">

                  <i className="fas fa-envelope" />

                </div>

                <span className="ntcontact-card-label">
                  ONLINE COMMUNICATION
                </span>

                <h3>Email Us</h3>

                <p className="ntcontact-card-desc">
                  Send your travel requirements, corporate
                  enquiries and cab booking requests.
                </p>

                <div className="ntcontact-details">

                  <span>Email Address</span>

                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>

                </div>

                <div className="ntcontact-card-actions">

                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent(
                      "Cab Booking Enquiry - National Travels"
                    )}`}
                    className="ntcontact-btn"
                  >
                    <i className="fas fa-envelope" />
                    Send Email
                    <i className="fas fa-arrow-right" />
                  </a>

                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ntcontact-secondary-btn"
                  >
                    <i className="fas fa-globe" />
                    Visit Website
                  </a>

                </div>

              </article>

            </div>

            {/* ADDRESS CARD */}

            <div className="col-12 col-md-4">

              <article className="ntcontact-card ntcontact-address-card">

                <span className="ntcontact-card-number">
                  03
                </span>

                <div className="ntcontact-icon">

                  <i className="fas fa-map-marker-alt" />

                </div>

                <span className="ntcontact-card-label">
                  OUR OFFICE LOCATION
                </span>

                <h3>Visit Our Office</h3>

                <p className="ntcontact-card-desc">
                  Connect with National Travels at our
                  office in Pimpri-Chinchwad, Pune.
                </p>

                <div className="ntcontact-details">

                  <span>Office Address</span>

                  <address>

                    <strong>National Travels</strong>

                    Sr. No. 68/1/1, Sai Vishnu Park,
                    Sapt Sange Colony Road, Tapkir Nagar,
                    Kalewadi, Pimpri-Chinchwad, Pune,
                    Maharashtra, India - 411017.

                  </address>

                </div>

                <div className="ntcontact-card-actions">

                  <a
                    href={directionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ntcontact-btn"
                  >
                    <i className="fas fa-directions" />
                    Get Directions
                    <i className="fas fa-arrow-right" />
                  </a>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ntcontact-secondary-btn"
                  >
                    <i className="fas fa-map-marked-alt" />
                    View on Google Maps
                  </a>

                </div>

              </article>

            </div>

          </div>

          {/* GOOGLE MAP SECTION */}

          <div className="ntcontact-map-section">

            <div className="ntcontact-map-header">

              <div className="ntcontact-map-heading">

                <div className="ntcontact-map-icon">

                  <i className="fas fa-map-marked-alt" />

                </div>

                <div>

                  <span>OUR LOCATION</span>

                  <h2>Find National Travels</h2>

                  <p>
                    Kalewadi, Pimpri-Chinchwad, Pune,
                    Maharashtra
                  </p>

                </div>

              </div>

              <a
                href={directionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ntcontact-map-btn"
              >
                <i className="fas fa-location-arrow" />
                Get Directions
              </a>

            </div>

            <div className="ntcontact-map-frame">

              <iframe
                title="National Travels Office Location in Kalewadi Pune"
                src={mapUrl}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

            <div className="ntcontact-map-bottom">

              <div className="ntcontact-map-address">

                <i className="fas fa-map-marker-alt" />

                <div>

                  <strong>National Travels</strong>

                  <p>{contact.address}</p>

                </div>

              </div>

              <a href={contact.phoneLink}>

                <i className="fas fa-phone-alt" />

                {contact.phone}

              </a>

            </div>

          </div>

          {/* SERVICE INFORMATION */}

          <div className="ntcontact-services">

            {[
              {
                icon: "fas fa-taxi",
                title: "Local Cab Service",
                desc: "Pune & Pimpri-Chinchwad",
              },
              {
                icon: "fas fa-plane",
                title: "Airport Transfers",
                desc: "Pune & Mumbai Airport",
              },
              {
                icon: "fas fa-route",
                title: "Outstation Cabs",
                desc: "Maharashtra & Pan India",
              },
              {
                icon: "fas fa-building",
                title: "Corporate Travel",
                desc: "Business & Employee Travel",
              },
            ].map((service, index) => (

              <div
                className="ntcontact-service-item"
                key={index}
              >

                <div className="ntcontact-service-icon">

                  <i className={service.icon} />

                </div>

                <div>

                  <h4>{service.title}</h4>

                  <p>{service.desc}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* BOTTOM CTA */}

      <section className="ntcontact-footer">

        <div className="container">

          <div className="ntcontact-footer-inner">

            <div>

              <span>YOUR TRUSTED TRAVEL PARTNER</span>

              <h2>
                Ready for Your Next Journey?
              </h2>

              <p>
                Book comfortable cabs with National Travels
                for Pune, Mumbai, airport transfers,
                outstation journeys and Pan India travel.
              </p>

            </div>

            <div className="ntcontact-footer-actions">

              <a
                href={contact.phoneLink}
                className="ntcontact-footer-call"
              >
                <i className="fas fa-phone-alt" />
                Call Now
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ntcontact-footer-whatsapp"
              >
                <i className="fab fa-whatsapp" />
                Book Your Cab
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Contact;