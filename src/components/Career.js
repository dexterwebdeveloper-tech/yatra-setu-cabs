import React, { useState, useRef } from "react";
import "./Career.css";

const WHATSAPP_NUMBER = "917414947373";

const contact = {
  name: "National Travels",
  phone: "+91 7414947373",
  phoneLink: "tel:+917414947373",
  email: "booking@yatrasetucabs.com",
  website: "https://www.nationaltoursandtravels.com/",
  websiteName: "www.nationaltoursandtravels.com",
  address:
    "Sr. No. 68/1/1, Sai Vishnu Park, Sapt Sange Colony Road, Tapkir Nagar, Kalewadi, Pimpri-Chinchwad, Pune, Maharashtra, India - 411017.",
};

const initialFormData = {
  fullname: "",
  phone: "",
  email: "",
  position: "",
  experience: "",
  location: "",
  license: "",
  message: "",
};

const openings = [
  {
    icon: "fas fa-car-side",
    title: "Cab & Tourist Drivers",
    position: "Driver",
    description:
      "Explore professional driving opportunities for local cab services, airport transfers, Mumbai-Pune journeys, outstation trips and Pan India transportation.",
    category: "TRANSPORT OPERATIONS",
  },
  {
    icon: "fas fa-route",
    title: "Travel Operations Executive",
    position: "Operations Executive",
    description:
      "Share your experience in vehicle scheduling, driver coordination, cab allocation, route planning and daily travel operations management.",
    category: "OPERATIONS TEAM",
  },
  {
    icon: "fas fa-headset",
    title: "Booking & Customer Support",
    position: "Customer Support",
    description:
      "Explore opportunities in customer communication, cab reservations, travel quotations, booking assistance and passenger support.",
    category: "CUSTOMER SERVICES",
  },
  {
    icon: "fas fa-handshake",
    title: "Vehicle & Fleet Partners",
    position: "Fleet Partner",
    description:
      "Vehicle owners, independent cab operators and transportation companies can connect with National Travels for potential fleet partnerships across Maharashtra.",
    category: "BUSINESS PARTNERSHIPS",
  },
  {
    icon: "fas fa-laptop-code",
    title: "Marketing & Digital Support",
    position: "Digital Marketing",
    description:
      "Explore opportunities in online travel promotions, social media management, digital marketing, website management and customer engagement.",
    category: "DIGITAL OPERATIONS",
  },
];

const positions = [
  "Driver",
  "Operations Executive",
  "Customer Support",
  "Fleet Partner",
  "Digital Marketing",
  "Other Opportunity",
];

const experienceOptions = [
  "Fresher",
  "Less than 1 Year",
  "1-2 Years",
  "3-5 Years",
  "5-10 Years",
  "10+ Years",
];

const licenseOptions = [
  "Valid LMV Driving Licence",
  "Commercial Driving Licence",
  "Heavy Vehicle Licence",
  "No Driving Licence",
  "Not Applicable",
];

const benefits = [
  {
    icon: "fas fa-briefcase",
    title: "Multiple Career Opportunities",
    description:
      "Explore professional opportunities in driving, travel management, customer support and digital operations.",
  },
  {
    icon: "fas fa-map-marked-alt",
    title: "Extensive Travel Network",
    description:
      "Connect with transportation opportunities across Pune, Mumbai, Nashik, Kolhapur, Goa and other destinations.",
  },
  {
    icon: "fas fa-car",
    title: "Passenger Transportation",
    description:
      "Share your experience with Maruti Ertiga, Toyota Innova, Innova Crysta and Innova Hycross vehicles.",
  },
  {
    icon: "fas fa-handshake",
    title: "Fleet & Business Partnerships",
    description:
      "Independent cab operators and vehicle owners can explore potential business collaborations.",
  },
];

export default function Career() {
  const [formData, setFormData] = useState(initialFormData);
  const [errorMessage, setErrorMessage] = useState("");

  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
      ...(name === "position" && value !== "Driver"
        ? { license: "" }
        : {}),
    }));

    setErrorMessage("");
  };

  const handleApply = (position) => {
    setFormData((prev) => ({
      ...prev,
      position,
      license: position === "Driver" ? prev.license : "",
    }));

    setErrorMessage("");

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = formData.phone.replace(/\D/g, "");

    if (!formData.fullname.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setErrorMessage(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.position) {
      setErrorMessage("Please select your preferred position.");
      return;
    }

    if (!formData.experience) {
      setErrorMessage("Please select your work experience.");
      return;
    }

    if (!formData.location.trim()) {
      setErrorMessage("Please enter your current location.");
      return;
    }

    if (
      formData.position === "Driver" &&
      !formData.license
    ) {
      setErrorMessage(
        "Please select your driving licence status."
      );
      return;
    }

    setErrorMessage("");

    const message = [
      "🚘 *NEW CAREER APPLICATION*",
      "*NATIONAL TRAVELS*",
      "",
      "👤 *APPLICANT INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`,
      `Mobile Number: +91 ${phone}`,
      `Email: ${formData.email.trim() || "Not Provided"}`,
      `Current Location: ${formData.location.trim()}`,
      "",
      "💼 *CAREER DETAILS*",
      `Applying For: ${formData.position}`,
      `Work Experience: ${formData.experience}`,
      `Driving Licence: ${
        formData.position === "Driver"
          ? formData.license
          : "Not Applicable"
      }`,
      "",
      "📝 *SKILLS & ADDITIONAL INFORMATION*",
      formData.message.trim() || "Not Provided",
      "",
      "I am interested in career or business partnership opportunities with National Travels.",
      "",
      "Please review my application and contact me if a suitable opportunity is available.",
      "",
      "Thank you!",
    ].join("\n");

    window.location.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(message);
  };

  return (
    <main className="pc-career-page">



  {/* <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
           <h3> Career</h3>
          </div>
        </div>
      </section> */}

      

      <section className="pc-career-hero">
        <div className="pc-career-container">

          <div className="pc-career-hero-grid">

            <div className="pc-career-hero-content">

              <span className="pc-career-hero-tag">
                <i className="fas fa-briefcase"></i>
                BUILD YOUR FUTURE WITH US
              </span>

              <h1>
                Your Career.
                <br />
                Your Next <span>Destination.</span>
              </h1>

              <p>
                Take the next step in your professional
                journey with National Travels. Explore
                career and business partnership opportunities
                in passenger transportation, travel operations,
                customer service and fleet management.
              </p>

              <div className="pc-career-hero-actions">

                <button
                  type="button"
                  onClick={() => handleApply("")}
                  className="pc-career-primary-btn"
                >
                  Explore Career Opportunities
                  <i className="fas fa-arrow-right"></i>
                </button>

                <a
                  href={contact.phoneLink}
                  className="pc-career-secondary-btn"
                >
                  <i className="fas fa-phone-alt"></i>
                  Contact Our Team
                </a>

              </div>

            </div>

            <div className="pc-career-hero-brand">

              <div className="pc-career-logo-box">

                <img
                  src="/images/logo.jpg"
                  alt="National Travels Logo"
                />

              </div>

              <div className="pc-career-brand-line"></div>

              <span>GROW WITH NATIONAL TRAVELS</span>

              <h3>
                Connecting People.
                <br />
                Creating Opportunities.
              </h3>

              <p>
                Pune · Mumbai · Maharashtra · Pan India
              </p>

            </div>

          </div>

        </div>
      </section>

      <section
        className="pc-career-openings"
        id="pc-career-openings"
      >

        <div className="pc-career-container">

          <div className="pc-career-section-heading">

            <span>
              <i className="fas fa-users"></i>
              FIND YOUR PROFESSIONAL PATH
            </span>

            <h2>
              Career & <em>Partnership Opportunities</em>
            </h2>

            <div className="pc-career-heading-line"></div>

            <p>
              Choose the category that matches your skills,
              experience and professional interests. Share
              your profile with National Travels for
              consideration.
            </p>

          </div>

          <div className="row g-4">

            {openings.map((job, index) => (

              <div
                className="col-12 col-md-6 col-lg-4"
                key={job.position}
              >

                <article
                  className={`pc-career-job-card
                    pc-career-job-style-${index % 3}`}
                >

                  <div className="pc-career-job-top">

                    <div className="pc-career-job-icon">

                      <i
                        className={job.icon}
                        aria-hidden="true"
                      />

                    </div>

                    <span className="pc-career-job-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <span className="pc-career-job-category">
                    {job.category}
                  </span>

                  <h3>{job.title}</h3>

                  <p>{job.description}</p>

                  <button
                    type="button"
                    className="pc-career-job-btn"
                    onClick={() =>
                      handleApply(job.position)
                    }
                  >
                    Apply Now

                    <i
                      className="fas fa-arrow-right"
                      aria-hidden="true"
                    />

                  </button>

                </article>

              </div>

            ))}

            <div className="col-12 col-md-6 col-lg-4">

              <article className="pc-career-other-card">

                <div className="pc-career-other-icon">
                  <i className="fas fa-user-plus"></i>
                </div>

                <span>EXPLORE SOMETHING NEW</span>

                <h3>Other Career Opportunities</h3>

                <p>
                  Have a different skill or professional
                  background? Introduce yourself and share
                  your interests with our team.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    handleApply("Other Opportunity")
                  }
                >
                  Share Your Profile
                  <i className="fas fa-arrow-right"></i>
                </button>

              </article>

            </div>

          </div>

          <p className="pc-career-openings-note">

            <i
              className="fas fa-info-circle"
              aria-hidden="true"
            />

            These are general career and partnership enquiry
            categories, not confirmed job vacancies.
            Opportunities depend on business requirements
            and availability.

          </p>

        </div>

      </section>

      <section
        className="pc-career-application"
        id="career-application"
        ref={formRef}
      >

        <div className="pc-career-container">

          <div className="pc-career-application-grid">

            <div className="pc-career-info">

              <span className="pc-career-info-label">
                JOIN THE NATIONAL TRAVELS NETWORK
              </span>

              <h2>
                Turn Your Skills Into
                <span> New Opportunities.</span>
              </h2>

              <p className="pc-career-info-description">
                Whether you are an experienced cab driver,
                travel operations professional, customer
                support executive, digital marketing
                professional or vehicle owner, National
                Travels welcomes your career and business
                partnership enquiries.
              </p>

              <div className="pc-career-benefits">

                {benefits.map((benefit, index) => (

                  <div
                    className="pc-career-benefit"
                    key={index}
                  >

                    <span className="pc-career-benefit-icon">

                      <i
                        className={benefit.icon}
                        aria-hidden="true"
                      />

                    </span>

                    <div>

                      <h4>{benefit.title}</h4>

                      <p>{benefit.description}</p>

                    </div>

                  </div>

                ))}

              </div>

              <div className="pc-career-contact-box">

                <span>CONTACT NATIONAL TRAVELS</span>

                <a href={contact.phoneLink}>

                  <i className="fas fa-phone-alt"></i>

                  {contact.phone}

                </a>

                <a href={`mailto:${contact.email}`}>

                  <i className="fas fa-envelope"></i>

                  {contact.email}

                </a>

                <a
                  href={contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <i className="fas fa-globe"></i>

                  {contact.websiteName}

                </a>

              </div>

              <div className="pc-career-office">

                <i className="fas fa-map-marker-alt"></i>

                <div>

                  <span>OUR PUNE OFFICE</span>

                  <address>

                    <strong>{contact.name}</strong>

                    {contact.address}

                  </address>

                </div>

              </div>

            </div>

            <div className="pc-career-form-panel">

              <div className="pc-career-form-heading">

                <div className="pc-career-form-icon">
                  <i className="fas fa-file-alt"></i>
                </div>

                <span>CAREER APPLICATION</span>

                <h2>Tell Us About Yourself</h2>

                <p>
                  Fill in your details and send your career
                  or partnership application directly through
                  WhatsApp.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                <div className="row g-3">

                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-fullname">
                        Full Name *
                      </label>

                      <input
                        id="pc-fullname"
                        type="text"
                        name="fullname"
                        placeholder="Enter your full name"
                        value={formData.fullname}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />

                    </div>

                  </div>

                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-phone">
                        Mobile Number *
                      </label>

                      <input
                        id="pc-phone"
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        autoComplete="tel-national"
                        title="Enter a valid 10-digit Indian mobile number"
                        required
                      />

                    </div>

                  </div>

                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-email">
                        Email Address
                      </label>

                      <input
                        id="pc-email"
                        type="email"
                        name="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        maxLength={150}
                      />

                    </div>

                  </div>

                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-position">
                        Applying For *
                      </label>

                      <select
                        id="pc-position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select Position
                        </option>

                        {positions.map((position) => (

                          <option
                            key={position}
                            value={position}
                          >
                            {position}
                          </option>

                        ))}

                      </select>

                    </div>

                  </div>

                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-experience">
                        Work Experience *
                      </label>

                      <select
                        id="pc-experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select Experience
                        </option>

                        {experienceOptions.map((item) => (

                          <option key={item} value={item}>
                            {item}
                          </option>

                        ))}

                      </select>

                    </div>

                  </div>

                  <div className="col-12 col-md-6">

                    <div className="pc-career-field">

                      <label htmlFor="pc-location">
                        Current Location *
                      </label>

                      <input
                        id="pc-location"
                        type="text"
                        name="location"
                        placeholder="e.g. Kalewadi, Pune"
                        value={formData.location}
                        onChange={handleChange}
                        maxLength={150}
                        required
                      />

                    </div>

                  </div>

                  {formData.position === "Driver" && (

                    <div className="col-12">

                      <div className="pc-career-field">

                        <label htmlFor="pc-license">
                          Driving Licence Status *
                        </label>

                        <select
                          id="pc-license"
                          name="license"
                          value={formData.license}
                          onChange={handleChange}
                          required
                        >

                          <option value="">
                            Select Driving Licence Status
                          </option>

                          {licenseOptions.map((item) => (

                            <option key={item} value={item}>
                              {item}
                            </option>

                          ))}

                        </select>

                      </div>

                    </div>

                  )}

                  <div className="col-12">

                    <div className="pc-career-field">

                      <label htmlFor="pc-message">
                        Skills & Additional Information
                      </label>

                      <textarea
                        id="pc-message"
                        name="message"
                        rows={5}
                        placeholder="Tell us about your professional experience, driving skills, previous work or fleet partnership enquiry..."
                        value={formData.message}
                        onChange={handleChange}
                        maxLength={2000}
                      />

                    </div>

                  </div>

                  {errorMessage && (

                    <div className="col-12">

                      <div
                        className="pc-career-error"
                        role="alert"
                      >

                        <i className="fas fa-exclamation-circle"></i>

                        {errorMessage}

                      </div>

                    </div>

                  )}

                  <div className="col-12">

                    <button
                      type="submit"
                      className="pc-career-submit"
                    >

                      <i className="fab fa-whatsapp"></i>

                      <span>
                        Send Application on WhatsApp
                      </span>

                      <i className="fas fa-arrow-right"></i>

                    </button>

                    <p className="pc-career-form-note">

                      <i className="fas fa-info-circle"></i>

                      WhatsApp will open with your application
                      details. Review the message and press
                      Send to submit your application to
                      National Travels.

                    </p>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

      <section className="pc-career-footer">

        <div className="pc-career-container">

          <div className="pc-career-footer-inner">

            <div className="pc-career-footer-icon">
              <i className="fas fa-handshake"></i>
            </div>

            <div className="pc-career-footer-content">

              <span>LET'S GROW TOGETHER</span>

              <h2>Start Your Journey With National Travels</h2>

              <p>
                Connect with our team for career enquiries,
                professional driving opportunities and
                potential transportation partnerships.
              </p>

            </div>

            <div className="pc-career-footer-actions">

              <a href={contact.phoneLink}>
                <i className="fas fa-phone-alt"></i>
                Call Now
              </a>

              <a href={`mailto:${contact.email}`}>
                <i className="fas fa-envelope"></i>
                Email Us
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}