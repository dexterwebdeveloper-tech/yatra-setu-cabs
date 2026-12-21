
import React, { useState } from "react";

const FAQSection = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);

  // FAQ Data
  const faqs = [
    {
      question: "How old do I need to be to rent a Bike?",
      answer:
        "We offer a diverse fleet of vehicles to suit every need, including compact bikes, sports bikes, and luxury bikes. You can browse our selection online or contact us for assistance in choosing the right bike for you.",
    },
    {
      question: "What documents do I need to rent a Bike?",
      answer:
        "You generally need a valid driving license, a government-issued identity proof, and any additional documents required by our rental policy.",
    },
    {
      question: "What types of vehicles are available for rent?",
      answer:
        "We offer a diverse fleet of bikes to suit every need, including commuter bikes, sports bikes, adventure bikes, and premium motorcycles.",
    },
    {
      question: "Can I rent a Bike with a debit card?",
      answer:
        "Yes, debit card payments may be accepted depending on the rental plan and payment policy. Please contact our support team for more information.",
    },
  ];

  // Statistics Data
  const statistics = [
    {
      id: 1,
      icon: "count-01.svg",
      count: "625",
      suffix: "+",
      title: "Locations to Pickup",
    },
    {
      id: 2,
      icon: "count-02.svg",
      count: "2547",
      suffix: "+",
      title: "Count of Bikes",
    },
    {
      id: 3,
      icon: "count-03.svg",
      count: "15000",
      suffix: "",
      title: "Total Kilometers",
    },
    {
      id: 4,
      icon: "count-04.svg",
      count: "16",
      suffix: "+",
      title: "Happy Customers",
    },
  ];

  // Toggle FAQ
  const toggleFAQ = (index) => {
    setActiveFAQ((prev) => (prev === index ? null : index));
  };

  return (
    <section className="section faq-section-three">
      <div className="container">
        <div className="row align-items-center">

          {/* FAQ Left Section */}
          <div className="col-lg-6">

            {/* Heading */}
            <div
              className="section-heading heading-three"
              data-aos="fade-down"
            >
              <h2>Frequently Asked Questions</h2>

              <p>
                Feel free to customize them further to align with your
                specific policies
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="faq-info">

              {faqs.map((faq, index) => (
                <div
                  className="faq-card"
                  data-aos="fade-down"
                  key={index}
                >

                  <h4 className="faq-title">
                    <button
                      type="button"
                      className={
                        activeFAQ === index ? "collapseds" : "collapsed"
                      }
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={activeFAQ === index}
                      aria-controls={`faq-${index}`}
                    >
                      {faq.question}
                    </button>
                  </h4>

                  <div
                    id={`faq-${index}`}
                    className={`card-collapse collapse ${
                      activeFAQ === index ? "show" : ""
                    }`}
                  >
                    <p>{faq.answer}</p>
                  </div>

                </div>
              ))}

            </div>
          </div>

          {/* Right Section */}
          <div className="col-lg-6">

            <div className="customer-content">

              <p>
                Overall, bike rental counters serve as the primary point
                of contact for customers to pick up their rental bikes
                and complete the necessary paperwork before embarking
                on their journey. The rental agents are there to assist
                customers every step of the way and ensure a smooth and
                seamless rental experience.
              </p>

              {/* Statistics */}
              <div className="row">

                {statistics.map((item) => (
                  <div className="col-md-6" key={item.id}>

                    <div className="count-box">

                      <span className="counts-icon">
                        <img
                          src={`assets/img/icons/${item.icon}`}
                          className="img-fluid"
                          alt={item.title}
                        />
                      </span>

                      <div className="count-info">

                        <h3>
                          <span className="counterUp">
                            {item.count}
                          </span>
                          {item.suffix}
                        </h3>

                        <p>{item.title}</p>

                      </div>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Background Images */}
      <div className="faq-bg">

        <img
          src="assets/img/bg/ban-bg-01.png"
          className="img-fluid shape-01"
          alt="background"
        />

        <img
          src="assets/img/bg/faq-bg-01.png"
          className="img-fluid shape-02"
          alt="background"
        />

        <img
          src="assets/img/bg/faq-bg-02.png"
          className="img-fluid shape-03"
          alt="background"
        />

      </div>
    </section>
  );
};

export default FAQSection;
