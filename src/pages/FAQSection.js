import React, { useState, useId } from "react";
import "./FAQSection.css";

const faqs = [
  {
    question: "How can I book a cab with Yatra Setu Cabs?",
    answer:
      "You can book a cab with Yatra Setu Cabs by calling +91 7414947373, contacting us through WhatsApp or submitting an online enquiry on our website. Share your pickup location, destination, travel date and preferred vehicle to receive booking assistance.",
  },
  {
    question: "Do you provide Pune to Mumbai cab services?",
    answer:
      "Yatra Setu Cabs offers Pune to Mumbai and Mumbai to Pune cab services for one-way journeys, round trips, business travel and airport transfers. Contact our team for vehicle availability and customized fare details.",
  },
  {
    question: "Which vehicles are available for cab booking?",
    answer:
      "Our vehicle options include Swift Dzire, Maruti Ertiga, Toyota Rumion, Kia Carens, Toyota Innova, Innova Crysta, Force Urbania, Tempo Traveller and Mini Bus, subject to availability and passenger requirements.",
  },
  {
    question: "Do you offer Mumbai Airport pickup and drop services?",
    answer:
      "Yes, you can enquire about Mumbai Airport pickup and drop services from Pune and surrounding locations. Share your flight details, pickup time and luggage requirements for suitable travel arrangements.",
  },
  {
    question: "How are outstation cab charges calculated?",
    answer:
      "Outstation cab fares depend on the selected vehicle, travel distance, trip duration and applicable minimum kilometre requirements. Toll charges, parking, driver allowances and other expenses may apply according to your booking quotation.",
  },
  {
    question: "Can I book a cab for a one-way or round trip?",
    answer:
      "Yes, Yatra Setu Cabs provides booking options for both one-way and round-trip journeys. You can choose a suitable travel plan based on your destination, schedule and return journey requirements.",
  },
  {
    question: "Do you provide cabs for family tours and temple darshan?",
    answer:
      "You can plan family holidays, weekend trips and religious tours to destinations such as Shirdi, Trimbakeshwar, Bhimashankar, Ashtavinayak, Mahabaleshwar, Lonavala and other popular destinations with Yatra Setu Cabs.",
  },
  {
    question: "Can I book a cab for corporate and business travel?",
    answer:
      "Yatra Setu Cabs accepts enquiries for corporate transportation, business meetings, airport transfers, employee travel and customized car rental requirements. Contact our team to discuss your corporate travel plans.",
  },
  {
    question: "Do you provide outstation cab services across India?",
    answer:
      "Yatra Setu Cabs accepts interstate and long-distance travel enquiries from Pune, Mumbai and surrounding locations for destinations across India. Route availability and travel charges can be confirmed with our booking team.",
  },
  {
    question: "How can I get the latest cab rates and vehicle photos?",
    answer:
      "Contact Yatra Setu Cabs on +91 7414947373 or WhatsApp to request the latest cab rate card, available vehicle photos, travel packages and a detailed quotation for your upcoming journey.",
  },
];

const travelHighlights = [
  {
    id: 1,
    icon: "fa-solid fa-clock",
    title: "24/7",
    subtitle: "Booking Enquiries",
    theme: "brown",
  },
  {
    id: 2,
    icon: "fa-solid fa-car-side",
    title: "Multiple",
    subtitle: "Vehicle Options",
    theme: "orange",
  },
  {
    id: 3,
    icon: "fa-solid fa-map-location-dot",
    title: "Pan India",
    subtitle: "Outstation Travel",
    theme: "navy",
  },
  {
    id: 4,
    icon: "fa-solid fa-route",
    title: "Flexible",
    subtitle: "Customized Travel Plans",
    theme: "gold",
  },
];

const FAQSection = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);
  const faqId = useId();

  const toggleFAQ = (index) => {
    setActiveFAQ((previous) =>
      previous === index ? null : index
    );
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Yatra Setu Cabs Team, I would like to enquire about cab booking for my upcoming journey. Please share the available vehicles, rate card and booking details. Thank you!"
  );

  return (
    <section className="ysc-faq-section">
      <div className="container">

        <div
          className="ysc-faq-heading"
          data-aos="fade-down"
        >

          <span className="ysc-faq-eyebrow">
            <i className="fa-solid fa-circle-question"></i>
            YOUR QUESTIONS, OUR ANSWERS
          </span>

          <h2>
            Frequently Asked <span>Questions</span>
          </h2>

          <div className="ysc-faq-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Everything you need to know about cab booking,
            airport transfers, outstation journeys and
            travel services with Yatra Setu Cabs.
          </p>

        </div>

        <div className="row g-4 align-items-start">

          <div className="col-12 col-lg-7">

            <div className="ysc-faq-accordion">

              {faqs.map((faq, index) => {
                const isActive = activeFAQ === index;

                return (
                  <article
                    className={`ysc-faq-card ${
                      isActive ? "ysc-faq-active" : ""
                    }`}
                    key={index}
                  >

                    <h3 className="ysc-faq-question">

                      <button
                        type="button"
                        id={`${faqId}-question-${index}`}
                        className="ysc-faq-button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={isActive}
                        aria-controls={`${faqId}-answer-${index}`}
                      >

                        <span className="ysc-faq-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="ysc-faq-question-text">
                          {faq.question}
                        </span>

                        <span className="ysc-faq-toggle-icon">
                          <i
                            className={
                              isActive
                                ? "fa-solid fa-minus"
                                : "fa-solid fa-plus"
                            }
                            aria-hidden="true"
                          ></i>
                        </span>

                      </button>

                    </h3>

                    <div
                      id={`${faqId}-answer-${index}`}
                      className="ysc-faq-answer-wrapper"
                      role="region"
                      aria-labelledby={`${faqId}-question-${index}`}
                      hidden={!isActive}
                    >

                      <div className="ysc-faq-answer">

                        <span className="ysc-faq-answer-icon">
                          <i className="fa-solid fa-comment-dots"></i>
                        </span>

                        <p>{faq.answer}</p>

                      </div>

                    </div>

                  </article>
                );
              })}

            </div>

          </div>

          <div className="col-12 col-lg-5">

            <div className="ysc-faq-sidebar">

              <div className="ysc-faq-intro">

                <div className="ysc-faq-intro-icon">
                  <i className="fa-solid fa-headset"></i>
                </div>

                <span className="ysc-faq-intro-label">
                  TRAVEL WITH CONFIDENCE
                </span>

                <h3>
                  Your Journey,{" "}
                  <span>Our Responsibility</span>
                </h3>

                <p>
                  Whether you are planning a Pune to Mumbai
                  journey, an airport transfer, a family holiday
                  or a long-distance outstation trip, Yatra Setu
                  Cabs helps you choose suitable transportation
                  for your travel requirements.
                </p>

                <div className="ysc-faq-intro-brand">
                  <i className="fa-solid fa-car-side"></i>
                  Yatra Setu Cabs
                </div>

              </div>

              <div className="ysc-faq-highlight-grid">

                {travelHighlights.map((item) => (
                  <div
                    className={`ysc-faq-highlight ysc-faq-theme-${item.theme}`}
                    key={item.id}
                  >

                    <div className="ysc-faq-highlight-icon">
                      <i className={item.icon}></i>
                    </div>

                    <h4>{item.title}</h4>

                    <p>{item.subtitle}</p>

                    <span className="ysc-faq-highlight-decoration"></span>

                  </div>
                ))}

              </div>

              <div className="ysc-faq-support">

                <div className="ysc-faq-support-header">

                  <div className="ysc-faq-support-icon">
                    <i className="fa-solid fa-phone-volume"></i>
                  </div>

                  <div>

                    <h4>Still Have Questions?</h4>

                    <p>Connect with our booking team.</p>

                  </div>

                </div>

                <a
                  href="tel:+917414947373"
                  className="ysc-faq-phone"
                >
                  +91 7414947373
                </a>

                <a
                  href="mailto:booking@yatrasetucabs.com"
                  className="ysc-faq-email"
                >
                  <i className="fa-solid fa-envelope"></i>
                  booking@yatrasetucabs.com
                </a>

                <div className="ysc-faq-actions">

                  <a
                    href="tel:+917414947373"
                    className="ysc-faq-call-btn"
                  >
                    <i className="fa-solid fa-phone"></i>
                    Call Now
                  </a>

                  <a
                    href={`https://wa.me/917414947373?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ysc-faq-whatsapp-btn"
                  >
                    <i className="fa-brands fa-whatsapp"></i>
                    WhatsApp
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQSection;