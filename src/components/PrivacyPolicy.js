
import React from "react";
import "./PrivacyPolicy.css";

const policies = [
  {
    title: "Our Commitment to Your Privacy",
    content:
      "Yatra Setu Cabs respects the privacy of customers who enquire about, book, or use our cab rental and transportation services. This Privacy Policy explains how personal information may be collected, used, stored, and shared when customers visit our website, contact our team, or arrange Pune local cab services, airport transfers, corporate transportation, family tours, pilgrimage journeys, and outstation travel."
  },
  {
    title: "Personal Information We Collect",
    content:
      "When requesting a cab quotation or confirming a travel booking with Yatra Setu Cabs, customers may provide their name, mobile number, email address, pickup location, destination, travel date, pickup time, preferred vehicle category, passenger count, and special travel requirements. We collect information reasonably necessary to respond to enquiries, confirm reservations, and organize transportation arrangements."
  },
  {
    title: "Website and Device Information",
    content:
      "Our website may receive technical information such as IP address, browser type, device information, operating system, pages visited, and general website usage activity through hosting services, security systems, or analytics tools where enabled. This information may help maintain website functionality, improve website performance, enhance the browsing experience, and identify technical issues."
  },
  {
    title: "How We Use Your Information",
    content:
      "Yatra Setu Cabs may use customer information to provide cab rental quotations, confirm travel reservations, arrange vehicles and drivers, coordinate pickup and drop-off services, communicate journey updates, respond to customer enquiries, manage booking records, process payments, resolve service-related concerns, and meet applicable legal or accounting requirements."
  },
  {
    title: "Driver and Transportation Coordination",
    content:
      "To complete confirmed cab bookings, relevant travel information may be shared with assigned drivers or authorized transportation partners. This information may include passenger contact details, pickup address, destination, scheduled travel time, passenger count, and specific journey instructions necessary to provide the requested transportation service."
  },
  {
    title: "WhatsApp, Telephone and Online Communication",
    content:
      "When customers contact Yatra Setu Cabs through WhatsApp, telephone, or website enquiry forms, the information provided may be used to respond to enquiries, share cab rental quotations, confirm reservations, provide travel updates, and resolve service-related concerns. Third-party communication platforms are also subject to their respective privacy policies and information handling practices."
  },
  {
    title: "Payments and Transaction Information",
    content:
      "Booking payment details, transaction references, receipts, billing information, advance payment records, and refund records may be maintained for payment verification, accounting, customer support, refund processing, and dispute resolution. External payment providers, where used, may have their own privacy and security practices. Customers should verify official Yatra Setu Cabs payment instructions before transferring funds."
  },
  {
    title: "Sharing Information with Service Providers",
    content:
      "Customer information necessary to provide transportation services may be shared with assigned drivers, authorized travel partners, payment providers, website hosting services, and other relevant operational service providers. Information may also be disclosed when required by applicable law or a valid legal process."
  },
  {
    title: "Cookies and Website Preferences",
    content:
      "The Yatra Setu Cabs website may use cookies or similar technologies to support website functionality, remember user preferences, measure website performance, and maintain security where such tools are implemented. Customers can manage cookie preferences through their browser settings. Consent for optional tracking technologies will be requested where legally required."
  },
  {
    title: "Customer Information and Data Security",
    content:
      "Yatra Setu Cabs aims to maintain reasonable administrative, organizational, and technical safeguards appropriate to the personal information handled. Access to customer information should be limited to authorized individuals who require it for legitimate business purposes. However, no internet-based communication, electronic transmission, or digital storage system can be guaranteed to be completely risk-free."
  },
  {
    title: "Retention of Customer Information",
    content:
      "Personal information and cab booking records should be retained only for the period reasonably necessary to manage transportation services, customer assistance, financial records, legal obligations, and dispute resolution. Information that is no longer required should be deleted or de-identified in accordance with applicable requirements."
  },
  {
    title: "Customer Privacy Rights and Choices",
    content:
      "Subject to applicable law, customers may request access to information about their personal data, correction of inaccurate information, withdrawal of consent where relevant, or deletion of eligible personal information. Certain booking and transaction records may need to be retained for legitimate legal, financial, or operational purposes. Customers may contact Yatra Setu Cabs for privacy-related assistance."
  },
  {
    title: "Travel Bookings Involving Children",
    content:
      "Cab bookings and travel arrangements involving children should be made or authorized by a parent, legal guardian, or another legally responsible adult. Personal information relating to children should be limited to what is necessary for the transportation arrangement and handled in accordance with applicable legal requirements, including parental consent where required."
  },
  {
    title: "Promotional Messages and Travel Offers",
    content:
      "Where permitted by applicable law, Yatra Setu Cabs may use customer contact information to communicate cab rental offers, service announcements, Pune and Mumbai airport transfer packages, outstation travel packages, seasonal tour packages, and promotional updates. Customers may opt out of optional marketing communications through available unsubscribe methods or by contacting our team directly."
  },
  {
    title: "Third-Party Websites and External Services",
    content:
      "Our website may contain links to external websites, Google Maps, messaging platforms, payment services, or other third-party resources for customer convenience. These external services may collect and process information independently under their own privacy policies. Customers are encouraged to review the privacy practices of any third-party services they choose to use."
  },
  {
    title: "Changes to Our Privacy Policy",
    content:
      "Yatra Setu Cabs may update this Privacy Policy to reflect changes in website functionality, transportation services, cab booking procedures, business operations, information handling practices, or applicable legal requirements. The latest version will be published on our website, and significant changes may be communicated through appropriate channels where required."
  },
  {
    title: "Contacting Yatra Setu Cabs",
    content:
      "Customers who have questions about personal information, cab booking records, data corrections, consent withdrawal, deletion requests, or privacy-related concerns may contact Yatra Setu Cabs using the official mobile number, WhatsApp number, website, or office address provided on this page. Please include sufficient information to help our team understand and respond to your request without sharing unnecessary sensitive information."
  }
];

const contact = {
  name: "Yatra Setu Cabs",
  phone: "+91 7414947373",
  phoneLink: "tel:+917414947373",
  whatsapp: "917414947373",
  whatsappNumber: "+91 7414947373",
  website: "https://www.yatrasetucabs.com/",
  websiteName: "www.yatrasetucabs.com",
  email: "booking@yatrasetucabs.com",
  address: "Sr. No. 24, Office No. 103, Kalptaru Apartment, Dhankawdi, Pune, Maharashtra, India."
};

export default function PrivacyPolicy() {
  const privacyMessage = encodeURIComponent(
    "Hello Yatra Setu Cabs Team, I have an enquiry regarding your Privacy Policy and personal information practices. Please assist me. Thank you!"
  );

  const whatsappLink = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${privacyMessage}`
    : "";

  return (
    <div className="pc-privacy-page">

      <header className="pc-privacy-hero">

        <div className="pc-privacy-container">

          <div className="pc-privacy-hero-grid">

            <div className="pc-privacy-hero-content">

              <span className="pc-privacy-eyebrow">

                <i
                  className="fas fa-user-shield"
                  aria-hidden="true"
                ></i>

                YATRA SETU CABS · CUSTOMER PRIVACY

              </span>

              <h1>
                Your Journey. <span>Your Privacy.</span>
              </h1>

              <p>
                Understand how Yatra Setu Cabs handles
                customer information, cab booking details,
                travel enquiries, and personal data while
                arranging your Pune local taxi services,
                airport transfers, corporate transportation,
                and outstation journeys.
              </p>

              <div className="pc-privacy-hero-features">

                <span>
                  <i
                    className="fas fa-shield-alt"
                    aria-hidden="true"
                  ></i>
                  Responsible Data Handling
                </span>

                <span>
                  <i
                    className="fas fa-check-circle"
                    aria-hidden="true"
                  ></i>
                  Booking Transparency
                </span>

                <span>
                  <i
                    className="fas fa-user-lock"
                    aria-hidden="true"
                  ></i>
                  Customer Privacy Choices
                </span>

              </div>

            </div>

            <div className="pc-privacy-hero-panel">

              <div className="pc-privacy-hero-logo">

                <img
                  src="/images/logo.jpg"
                  alt="Yatra Setu Cabs Logo"
                  width="250"
                  height="150"
                />

              </div>

              <div className="pc-privacy-panel-divider" />

              <span>PRIVACY POLICY</span>

              <strong>
                Your Information. Our Responsibility.
              </strong>

              <p>
                Local Cab · Airport Transfer · Outstation Travel
              </p>

            </div>

          </div>

        </div>

      </header>

      <main className="pc-privacy-main">

        <div className="pc-privacy-container">

          <div className="pc-privacy-intro">

            <div
              className="pc-privacy-intro-mark"
              aria-hidden="true"
            >
              <i className="fas fa-shield-alt"></i>
            </div>

            <div className="pc-privacy-intro-content">

              <span>WELCOME TO YATRA SETU CABS</span>

              <h2>Your Privacy Matters to Us</h2>

              <p>
                When you book a cab with Yatra Setu Cabs,
                certain personal and travel information is
                required to organize your journey. Our Privacy
                Policy explains what information may be collected,
                how it may be used, when it may be shared, and
                how customers can contact us regarding their
                personal information and privacy choices while
                using our Pune local cab services, airport
                transfers, corporate transportation, family
                tours, pilgrimage trips, and outstation taxi
                services.
              </p>

            </div>

          </div>

          <div className="pc-privacy-layout">

            <div className="pc-privacy-content">

              <div className="pc-privacy-section-heading">

                <span>

                  <i
                    className="fas fa-file-contract"
                    aria-hidden="true"
                  ></i>

                  INFORMATION & DATA PRACTICES

                </span>

                <h2>Our Privacy Policy</h2>

                <p>
                  Review the following privacy guidelines to
                  understand our customer information practices,
                  cab booking communications, responsible data
                  handling, information security, and
                  privacy-related assistance.
                </p>

              </div>

              <div className="pc-privacy-policy-list">

                {policies.map((policy, index) => (

                  <article
                    className="pc-privacy-policy-card"
                    key={policy.title}
                    id={`yatra-setu-privacy-${index + 1}`}
                  >

                    <div className="pc-privacy-policy-top">

                      <span
                        className="pc-privacy-policy-dot"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pc-privacy-policy-category">
                        PRIVACY GUIDELINE
                      </span>

                    </div>

                    <h3>{policy.title}</h3>

                    <p>{policy.content}</p>

                  </article>

                ))}

              </div>

              <div className="pc-privacy-notice">

                <div
                  className="pc-privacy-notice-icon"
                  aria-hidden="true"
                >
                  <i className="fas fa-info-circle"></i>
                </div>

                <div>

                  <h3>
                    Important Information About Consent
                  </h3>

                  <p>
                    Using the Yatra Setu Cabs website or
                    submitting a cab booking enquiry does not
                    replace any consent required by applicable
                    law. Where specific consent is legally
                    required, it should be obtained separately.
                    Customers retain the privacy rights
                    available to them under applicable laws
                    and regulations.
                  </p>

                </div>

              </div>

            </div>

            <aside className="pc-privacy-sidebar">

              <div className="pc-privacy-menu">

                <div className="pc-privacy-menu-heading">

                  <span className="pc-privacy-sidebar-label">
                    QUICK NAVIGATION
                  </span>

                  <h3>

                    <i
                      className="fas fa-list-ul"
                      aria-hidden="true"
                    ></i>

                    Explore Privacy Sections

                  </h3>

                </div>

                <nav aria-label="Privacy policy navigation">

                  {policies.map((policy, index) => (

                    <a
                      href={`#yatra-setu-privacy-${index + 1}`}
                      key={policy.title}
                    >

                      <span
                        className="pc-privacy-menu-dot"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pc-privacy-menu-text">
                        {policy.title}
                      </span>

                      <i
                        className="fas fa-chevron-right pc-privacy-menu-arrow"
                        aria-hidden="true"
                      ></i>

                    </a>

                  ))}

                </nav>

              </div>

              <div className="pc-privacy-contact-card">

                <div className="pc-privacy-support-icon">

                  <i
                    className="fas fa-headset"
                    aria-hidden="true"
                  ></i>

                </div>

                <span className="pc-privacy-sidebar-label">
                  CUSTOMER ASSISTANCE
                </span>

                <h3>Contact Yatra Setu Cabs</h3>

                <p>
                  Have questions about your personal information,
                  cab booking records, payment information,
                  data corrections, or privacy preferences?
                  Contact the Yatra Setu Cabs team for assistance.
                </p>

                {contact.phone && contact.phoneLink && (

                  <div className="pc-privacy-contact-item">

                    <div className="pc-privacy-contact-icon">

                      <i
                        className="fas fa-phone-alt"
                        aria-hidden="true"
                      ></i>

                    </div>

                    <div className="pc-privacy-contact-details">

                      <span>MOBILE NUMBER</span>

                      <a href={contact.phoneLink}>
                        {contact.phone}
                      </a>

                    </div>

                  </div>

                )}

                {whatsappLink && (

                  <div className="pc-privacy-contact-item">

                    <div className="pc-privacy-contact-icon">

                      <i
                        className="fab fa-whatsapp"
                        aria-hidden="true"
                      ></i>

                    </div>

                    <div className="pc-privacy-contact-details">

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

                <div className="pc-privacy-contact-item">
                  <div className="pc-privacy-contact-icon">
                    <i className="fas fa-envelope" aria-hidden="true" />
                  </div>
                  <div className="pc-privacy-contact-details">
                    <span>EMAIL US</span>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </div>

                {contact.website && (

                  <div className="pc-privacy-contact-item">

                    <div className="pc-privacy-contact-icon">

                      <i
                        className="fas fa-globe"
                        aria-hidden="true"
                      ></i>

                    </div>

                    <div className="pc-privacy-contact-details">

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

                  <div className="pc-privacy-contact-item">

                    <div className="pc-privacy-contact-icon">

                      <i
                        className="fas fa-map-marker-alt"
                        aria-hidden="true"
                      ></i>

                    </div>

                    <div className="pc-privacy-contact-details">

                      <span>OFFICE ADDRESS</span>

                      <address>

                        <strong>{contact.name}</strong>

                        {contact.address}
                        <a href="https://maps.app.goo.gl/Pemsqpz2586Ruf7r6" target="_blank" rel="noopener noreferrer">View on Google Maps</a>

                      </address>

                    </div>

                  </div>

                )}

                {whatsappLink && (

                  <a
                    className="pc-privacy-contact-button"
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <i
                      className="fab fa-whatsapp"
                      aria-hidden="true"
                    ></i>

                    Send Privacy Enquiry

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

      <section className="pc-privacy-footer">

        <div className="pc-privacy-container">

          <div className="pc-privacy-footer-inner">

            <div className="pc-privacy-footer-content">

              <span>

                <i
                  className="fas fa-car"
                  aria-hidden="true"
                ></i>

                YATRA SETU CABS

              </span>

              <h2>Travel With Confidence.</h2>

              <p>
                Convenient cab bookings, comfortable airport
                transfers, responsible information handling,
                and reliable customer assistance for every
                local and outstation journey from Pune with
                Yatra Setu Cabs.
              </p>

            </div>

            {contact.phone && contact.phoneLink && (

              <a
                href={contact.phoneLink}
                className="pc-privacy-footer-button"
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

        </div>

      </section>

    </div>
  );
}
