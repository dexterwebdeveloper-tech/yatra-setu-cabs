import React from "react";
import "./TermsConditions.css";

const terms = [
  {
    title: "Acceptance of Terms & Conditions",
    content:
      "By booking or using transportation services from Yatra Setu Cabs, customers agree to the applicable booking terms and service guidelines. These conditions apply to local cab services in Pune, airport transfers, outstation taxi bookings, one-way journeys, round trips, corporate travel, family tours, pilgrimage trips, group transportation, and other travel arrangements, subject to applicable law."
  },
  {
    title: "Cab Reservation and Booking Confirmation",
    content:
      "Customers must provide accurate passenger details, mobile number, pickup address, destination, travel date, pickup time, and preferred vehicle category. Submitting an online enquiry does not automatically confirm a reservation. Cab bookings are confirmed only after acceptance by Yatra Setu Cabs and completion of the applicable booking requirements."
  },
  {
    title: "Vehicle Availability and Allocation",
    content:
      "Vehicle allocation depends on availability, passenger capacity, luggage requirements, travel schedules, and operational conditions. Yatra Setu Cabs may arrange an equivalent vehicle category if the requested vehicle is unavailable. Any significant changes to the confirmed vehicle category or rental charges will be communicated to the customer before proceeding."
  },
  {
    title: "Cab Rental Charges and Fare Details",
    content:
      "Cab rental charges are calculated according to the selected vehicle, journey distance, destination, travel duration, and package requirements. Toll charges, parking fees, interstate permits, driver allowances, additional kilometres, night charges, and waiting charges may apply separately unless included in the confirmed quotation provided by Yatra Setu Cabs."
  },
  {
    title: "Advance Payment and Balance Payment",
    content:
      "An advance payment may be required to confirm certain cab reservations with Yatra Setu Cabs. The applicable advance amount, remaining balance, accepted payment methods, and payment deadlines will be communicated during booking. Customers should make payments only through official payment instructions and retain their transaction confirmation for future reference."
  },
  {
    title: "Booking Cancellation and Rescheduling",
    content:
      "Customers wishing to cancel or reschedule their cab reservation should inform Yatra Setu Cabs as early as possible. Cancellation charges and rescheduling conditions depend on the agreed booking policy, travel date, vehicle category, and reservation type. Changes to pickup locations, destinations, travel dates, or vehicle requirements may require a revised quotation."
  },
  {
    title: "Refund Policy and Payment Adjustments",
    content:
      "Refunds, wherever applicable, will be processed according to the agreed booking conditions and applicable law. Yatra Setu Cabs will communicate the eligible refund amount, applicable cancellation deductions, and processing arrangements to the customer. Refund processing times may vary depending on the payment method and financial service provider."
  },
  {
    title: "Pickup Schedule and Waiting Charges",
    content:
      "Passengers are requested to be available at the confirmed pickup location at the scheduled time. Any expected delay should be communicated to the Yatra Setu Cabs booking team or assigned driver. Additional waiting charges may apply after the agreed complimentary waiting period, wherever applicable."
  },
  {
    title: "Local Cab Services and Airport Transfers",
    content:
      "Local cab rental packages in Pune may include specified travel hours and kilometre limits. Additional usage may attract extra charges. Customers booking Pune Airport, Mumbai Airport, or other airport transfers should provide accurate flight details, terminal information, and pickup schedules. Airport parking and entry charges may apply according to the confirmed quotation."
  },
  {
    title: "Outstation Cab and Round-Trip Guidelines",
    content:
      "Outstation cab bookings with Yatra Setu Cabs may include minimum daily kilometre requirements, driver allowances, overnight charges, toll fees, parking expenses, and interstate permits. Customers should confirm package inclusions, applicable kilometre limits, route details, and additional expenses before starting their outstation journey from Pune."
  },
  {
    title: "One-Way Cab Booking Conditions",
    content:
      "One-way cab fares are calculated according to the confirmed pickup location, destination, vehicle category, and travel schedule. Additional stops, route modifications, waiting time, or destination changes may result in revised charges. Customers should confirm any changes with Yatra Setu Cabs before proceeding with the journey."
  },
  {
    title: "Passenger Responsibilities and Vehicle Care",
    content:
      "Passengers are expected to maintain vehicle cleanliness, respect the assigned driver, and follow applicable safety guidelines throughout their journey. Unlawful activities, carrying prohibited materials, intentional vehicle damage, and smoking where prohibited are not permitted. Customers may be responsible for damage resulting from misuse or negligence, subject to applicable law."
  },
  {
    title: "Luggage and Passenger Seating Capacity",
    content:
      "Passenger numbers and luggage must remain within the legally permitted capacity of the selected vehicle. Customers carrying oversized luggage, additional bags, or special equipment should inform Yatra Setu Cabs before confirming their reservation. Passengers should check their personal belongings before leaving the vehicle and promptly report any lost items."
  },
  {
    title: "Route Changes and Unexpected Travel Delays",
    content:
      "Additional pickup points, sightseeing stops, route deviations, or extended travel duration may result in additional charges. Travel times may vary due to traffic congestion, weather conditions, road closures, vehicle breakdowns, or government restrictions. Yatra Setu Cabs will make reasonable efforts to communicate significant disruptions and assist customers with practical alternatives."
  },
  {
    title: "Passenger Safety and Driver Guidelines",
    content:
      "Passenger safety is an important priority at Yatra Setu Cabs. Drivers and passengers must follow applicable traffic regulations and road-safety requirements. Passengers must not request overspeeding, overloading, or unsafe driving practices. Drivers may refuse instructions that violate passenger safety requirements or applicable law."
  },
  {
    title: "Customer Support and Policy Updates",
    content:
      "Customers may contact Yatra Setu Cabs for booking assistance, fare enquiries, payment concerns, service complaints, or travel feedback. These Terms & Conditions may be updated to reflect operational changes, service improvements, or legal requirements. Confirmed reservations remain subject to the agreed booking conditions and applicable law."
  }
];

const contact = {
  name: "Yatra Setu Cabs",
  phone: "+91 7414947373",
  phoneUrl: "tel:+917414947373",
  whatsapp: "917414947373",
  whatsappNumber: "+91 7414947373",
  email: "booking@yatrasetucabs.com",
  website: "https://www.yatrasetucabs.com/",
  websiteName: "www.yatrasetucabs.com",
  address:
    "Sr. No. 24, Kalptaru Apartment, Dhankawadi, Pune, Maharashtra, India - 411041.",
  mapUrl: "https://maps.app.goo.gl/Pemsqpz2586Ruf7r6"
};

export default function TermsConditions() {
  const whatsappMessage = encodeURIComponent(
    "Hello Yatra Setu Cabs Team, I have a question regarding your cab booking Terms & Conditions. Please assist me. Thank you!"
  );

  const whatsappLink = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`
    : "";

  return (
    <div className="pct-page">

      <section className="pct-hero">
        <div className="pct-container pct-hero-grid">

          <div className="pct-hero-content">

            <span className="pct-eyebrow">
              <i
                className="fas fa-shield-alt"
                aria-hidden="true"
              ></i>
              Yatra Setu Cabs / Travel Policies
            </span>

            <h1>
              Terms <span>& Conditions</span>
            </h1>

            <p>
              Understand our cab booking guidelines,
              travel arrangements, payment conditions,
              cancellation policies, and passenger
              responsibilities before beginning your
              journey with Yatra Setu Cabs in Pune.
            </p>

            <div className="pct-hero-tags">

              <span>
                <i
                  className="fas fa-check-circle"
                  aria-hidden="true"
                ></i>
                Transparent Booking
              </span>

              <span>
                <i
                  className="fas fa-route"
                  aria-hidden="true"
                ></i>
                Travel Guidelines
              </span>

              <span>
                <i
                  className="fas fa-headset"
                  aria-hidden="true"
                ></i>
                Customer Assistance
              </span>

            </div>

          </div>

          <div className="pct-hero-brand">

            <div className="pct-logo-box">
              <img
                src="/images/logo.jpg"
                alt="Yatra Setu Cabs Logo"
                width="250"
                height="150"
              />
            </div>

            <div className="pct-brand-divider" />

            <strong>
              Connecting Destinations. Building Trust.
            </strong>

            <p>
              Important travel information for Pune local
              cab services, airport transfers, outstation
              taxi bookings, corporate transportation,
              and customized travel packages.
            </p>

          </div>

        </div>
      </section>

      <main className="pct-main">

        <div className="pct-container">

          <div className="pct-intro">

            <div
              className="pct-intro-symbol"
              aria-hidden="true"
            >
              <i className="fas fa-shield-alt"></i>
            </div>

            <div className="pct-intro-content">

              <span>BEFORE YOU BOOK</span>

              <h2>Welcome to Yatra Setu Cabs</h2>

              <p>
                Yatra Setu Cabs aims to provide comfortable,
                convenient, and dependable cab rental
                services in Pune for local transportation,
                airport transfers, corporate travel,
                family vacations, religious tours,
                one-way journeys, and outstation trips.
                Please review our Terms & Conditions before
                confirming your cab reservation. Customers
                are encouraged to understand the applicable
                fares, travel package inclusions,
                cancellation conditions, payment policies,
                and passenger requirements before making
                a booking.
              </p>

            </div>

          </div>

          <div className="pct-layout">

            <div className="pct-content">

              <div className="pct-section-heading">

                <span>
                  <i
                    className="fas fa-file-contract"
                    aria-hidden="true"
                  ></i>
                  OUR BOOKING & TRAVEL POLICIES
                </span>

                <h2>
                  Cab Booking Terms & Travel Guidelines
                </h2>

                <p>
                  Review the following conditions to understand
                  our cab reservation process, payment
                  requirements, travel policies, and passenger
                  responsibilities while travelling with
                  Yatra Setu Cabs.
                </p>

              </div>

              <div className="pct-terms-list">

                {terms.map((term, index) => (

                  <article
                    className="pct-term-card"
                    id={`yatra-setu-cabs-term-${index + 1}`}
                    key={term.title}
                  >

                    <div className="pct-term-top">

                      <span
                        className="pct-term-icon"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pct-term-label">
                        SERVICE GUIDELINE
                      </span>

                    </div>

                    <h3>{term.title}</h3>

                    <p>{term.content}</p>

                  </article>

                ))}

              </div>

              <div className="pct-notice">

                <span
                  className="pct-notice-icon"
                  aria-hidden="true"
                >
                  <i className="fas fa-exclamation-triangle"></i>
                </span>

                <div>

                  <h3>Important Cab Booking Information</h3>

                  <p>
                    Before confirming your travel reservation
                    with Yatra Setu Cabs, please verify the
                    final rental fare, included kilometres,
                    driver allowances, cancellation conditions,
                    toll charges, parking fees, interstate
                    permits, waiting charges, and other
                    applicable travel expenses. Nothing in
                    these terms excludes customer rights
                    protected by applicable law.
                  </p>

                </div>

              </div>

            </div>

            <aside className="pct-sidebar">

              <div className="pct-navigation">

                <div className="pct-navigation-heading">

                  <span className="pct-sidebar-eyebrow">
                    QUICK ACCESS
                  </span>

                  <h3>
                    <i
                      className="fas fa-list-ul"
                      aria-hidden="true"
                    ></i>
                    Explore Our Policies
                  </h3>

                </div>

                <nav aria-label="Terms and Conditions sections">

                  {terms.map((term, index) => (

                    <a
                      href={`#yatra-setu-cabs-term-${index + 1}`}
                      key={term.title}
                    >

                      <span
                        className="pct-nav-dot"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pct-nav-text">
                        {term.title}
                      </span>

                      <i
                        className="fas fa-chevron-right pct-nav-arrow"
                        aria-hidden="true"
                      ></i>

                    </a>

                  ))}

                </nav>

              </div>

              <div className="pct-contact-card">

                <div className="pct-support-icon">
                  <i
                    className="fas fa-headset"
                    aria-hidden="true"
                  ></i>
                </div>

                <span className="pct-sidebar-eyebrow">
                  YATRA SETU CABS SUPPORT
                </span>

                <h3>Need Help With Your Cab Booking?</h3>

                <p>
                  Connect with our Pune team for cab
                  reservations, fare enquiries, customized
                  travel quotations, airport transfers,
                  outstation taxi services, corporate
                  transportation, and booking-related
                  assistance.
                </p>

                {contact.phone && contact.phoneUrl && (

                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-phone-alt"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>CALL US</span>

                      <a href={contact.phoneUrl}>
                        {contact.phone}
                      </a>

                    </div>

                  </div>

                )}

                {whatsappLink && (

                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i
                        className="fab fa-whatsapp"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>WHATSAPP NUMBER</span>

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.whatsappNumber}
                      </a>

                    </div>

                  </div>

                )}

                {contact.email && (

                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-envelope"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>EMAIL US</span>

                      <a href={`mailto:${contact.email}`}>
                        {contact.email}
                      </a>

                    </div>

                  </div>

                )}

                {contact.website && (

                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-globe"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>OUR WEBSITE</span>

                      <a
                        href={contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.websiteName}
                      </a>

                    </div>

                  </div>

                )}

                {contact.address && (

                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-map-marker-alt"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>OFFICE ADDRESS</span>

                      <address>
                        <strong>{contact.name}</strong>
                        <br />
                        {contact.address}
                      </address>

                      {contact.mapUrl && (
                        <a
                          href={contact.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i
                            className="fas fa-map-marked-alt"
                            aria-hidden="true"
                          ></i>
                          {" "}View Google Map
                        </a>
                      )}

                    </div>

                  </div>

                )}

                {whatsappLink && (

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pct-contact-btn"
                  >

                    <i
                      className="fab fa-whatsapp"
                      aria-hidden="true"
                    ></i>

                    WhatsApp Enquiry

                    <i
                      className="fas fa-arrow-right"
                      aria-hidden="true"
                    ></i>

                  </a>

                )}

              </div>

            </aside>

          </div>

        </div>

      </main>

      <section className="pct-footer">

        <div className="pct-container pct-footer-inner">

          <div className="pct-footer-content">

            <span>
              <i
                className="fas fa-car"
                aria-hidden="true"
              ></i>
              YATRA SETU CABS
            </span>

            <h2>
              Your Journey Begins With Yatra Setu Cabs
            </h2>

            <p>
              Experience comfortable rides, transparent
              booking policies, convenient airport
              transfers, and dependable customer assistance
              for your local cab bookings, corporate travel,
              family vacations, pilgrimage tours, and
              outstation journeys from Pune.
            </p>

          </div>

          {contact.phone && contact.phoneUrl && (

            <a
              href={contact.phoneUrl}
              className="pct-footer-btn"
            >

              <i
                className="fas fa-phone-alt"
                aria-hidden="true"
              ></i>

              Call {contact.phone}

              <i
                className="fas fa-arrow-right"
                aria-hidden="true"
              ></i>

            </a>

          )}

        </div>

      </section>

    </div>
  );
}