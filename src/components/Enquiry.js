import React, { useState } from "react";
import "./Enquiry.css";

const WHATSAPP_NUMBER = "917414947373";

const contact = {
  name: "National Travels",
  phone: "+91 7414947373",
  phoneLink: "tel:+917414947373",
  email: "booking@yatrasetucabs.com",
  website: "https://www.nationaltoursandtravels.com/",
  address:
    "Sr. No. 68/1/1, Sai Vishnu Park, Sapt Sange Colony Road, Tapkir Nagar, Kalewadi, Pimpri-Chinchwad, Pune, Maharashtra, India - 411017.",
};

const initialFormData = {
  fullname: "",
  email: "",
  phone: "",
  vehicle: "",
  pickup: "",
  drop: "",
  triptype: "Outstation Trip",
  date: "",
  time: "",
  returnDate: "",
  passengers: "1-4",
  message: "",
};

const vehicleGroups = [
  {
    label: "SUV / MUV / MPV Cars",
    vehicles: [
      "Maruti Ertiga",
      "Toyota Innova",
      "Toyota Innova Crysta",
      "Toyota Innova Hycross",
    ],
  },
  {
    label: "Other Vehicle Requirements",
    vehicles: [
      "Sedan Car - Subject to Availability",
      "Tempo Traveller - Subject to Availability",
      "Force Urbania - Subject to Availability",
      "Mini Bus - Subject to Availability",
      "Other Vehicle",
    ],
  },
];

const tripTypes = [
  "Outstation Trip",
  "One Way Trip",
  "Round Trip",
  "Pune Local",
  "Mumbai Local",
  "Pune to Mumbai Cab",
  "Mumbai to Pune Cab",
  "Mumbai - Pune - Mumbai Round Trip",
  "Pune - Mumbai - Pune Round Trip",
  "Pune Airport Transfer",
  "Mumbai Airport Transfer",
  "Navi Mumbai Airport Transfer",
  "Mumbai Outstation Trip",
  "Pune Outstation Trip",
  "Corporate Travel",
  "Monthly Car Rental",
  "Family Tour",
  "Wedding Travel",
  "Pilgrimage / Darshan",
  "Maharashtra Tour",
  "Goa Tour",
  "Pan India Cab Service",
];

const passengerOptions = [
  "1-4",
  "5-6",
  "7",
  "8-12",
  "13-17",
  "18-26",
  "27-50",
  "50+",
];

const travelBenefits = [
  {
    icon: "fas fa-car-side",
    title: "Comfortable Vehicle Options",
    description:
      "Choose from Maruti Ertiga, Toyota Innova, Innova Crysta and Innova Hycross for your journey.",
  },
  {
    icon: "fas fa-route",
    title: "Maharashtra & Pan India Travel",
    description:
      "Plan your journey to Mumbai, Pune, Nashik, Kolhapur, Goa, Chhatrapati Sambhajinagar and destinations across India.",
  },
  {
    icon: "fas fa-plane-departure",
    title: "Airport Pickup & Drop",
    description:
      "Enquire about airport transportation for Pune, Mumbai and Navi Mumbai.",
  },
  {
    icon: "fab fa-whatsapp",
    title: "Direct WhatsApp Enquiry",
    description:
      "Share your complete travel requirements directly with our cab booking team.",
  },
  {
    icon: "fas fa-headset",
    title: "Personalized Travel Assistance",
    description:
      "Request vehicle photos, availability, rental charges and customized travel quotations.",
  },
];

const getTodayLocal = () => {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
};

const formatDate = (date) => {
  if (!date) return "Not Specified";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );
};

const FormField = ({
  name,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  children,
  ...props
}) => {
  return (
    <div className="col-12 col-md-6">
      <div className="nt-enquiry-field">

        <label htmlFor={`nt-enquiry-${name}`}>
          {label}
          {required && <span> *</span>}
        </label>

        {children ? (
          <select
            id={`nt-enquiry-${name}`}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            {...props}
          >
            {children}
          </select>
        ) : (
          <input
            id={`nt-enquiry-${name}`}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            {...props}
          />
        )}

      </div>
    </div>
  );
};

const GroupHeading = ({ icon, title, description }) => (
  <div className="nt-enquiry-group-heading">

    <div className="nt-enquiry-group-icon">
      <i className={icon} aria-hidden="true" />
    </div>

    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>

  </div>
);

export default function Enquiry() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("");

  const isRoundTrip = /round trip/i.test(formData.triptype);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: updatedValue,
      };

      if (
        name === "date" &&
        updated.returnDate &&
        updated.returnDate < value
      ) {
        updated.returnDate = "";
      }

      if (
        name === "triptype" &&
        !/round trip/i.test(value)
      ) {
        updated.returnDate = "";
      }

      return updated;
    });

    setStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = formData.phone.replace(/\D/g, "");

    if (!formData.fullname.trim()) {
      setStatus("Please enter your full name.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setStatus(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (!formData.vehicle) {
      setStatus("Please select your preferred vehicle.");
      return;
    }

    if (!formData.pickup.trim()) {
      setStatus("Please enter your pickup location.");
      return;
    }

    if (!formData.drop.trim()) {
      setStatus("Please enter your drop location.");
      return;
    }

    if (!formData.date || formData.date < getTodayLocal()) {
      setStatus("Please select today or a future travel date.");
      return;
    }

    if (
      formData.time &&
      new Date(`${formData.date}T${formData.time}`) < new Date()
    ) {
      setStatus("Please select a future pickup time.");
      return;
    }

    if (
      isRoundTrip &&
      (!formData.returnDate ||
        formData.returnDate < formData.date)
    ) {
      setStatus("Please select a valid return date.");
      return;
    }

    const formattedTime = formData.time
      ? new Date(
          `${formData.date}T${formData.time}`
        ).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "Not Specified";

    const whatsappMessage = [
      "🚖 *NEW CAB BOOKING ENQUIRY*",
      "*NATIONAL TRAVELS*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "👤 *CUSTOMER INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`,
      `Mobile Number: +91 ${phone}`,
      `Email: ${formData.email.trim()}`,
      "",
      "🚘 *VEHICLE REQUIREMENTS*",
      `Selected Vehicle: ${formData.vehicle}`,
      `Number of Passengers: ${formData.passengers}`,
      "",
      "📍 *JOURNEY INFORMATION*",
      `Pickup Location: ${formData.pickup.trim()}`,
      `Drop Location: ${formData.drop.trim()}`,
      `Trip Type: ${formData.triptype}`,
      `Travel Date: ${formatDate(formData.date)}`,
      `Pickup Time: ${formattedTime}`,
      ...(isRoundTrip
        ? [`Return Date: ${formatDate(formData.returnDate)}`]
        : []),
      "",
      "📝 *ADDITIONAL REQUIREMENTS*",
      formData.message.trim() || "No additional requirements",
      "",
      "Hello National Travels Team,",
      "",
      "I would like to book a cab for my upcoming journey. Please confirm vehicle availability and share your best travel quotation, rate card, vehicle photos and applicable booking charges.",
      "",
      "Thank you!",
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "🌐 www.nationaltoursandtravels.com",
    ].join("\n");

    setStatus("");

    window.location.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(whatsappMessage);
  };

  const fieldProps = (name) => ({
    name,
    value: formData[name],
    onChange: handleChange,
  });

  return (
    <main className="nt-enquiry-page">

      <section className="nt-enquiry-hero">

        <div className="container">

          <div className="nt-enquiry-hero-content">

            <span className="nt-enquiry-eyebrow">
              <i className="fas fa-taxi" />
              NATIONAL TRAVELS
            </span>

            <h1>
              Online Cab <span>Enquiry</span>
            </h1>

            <p>
              Plan your next journey with National Travels.
              Request a customized travel quotation for Pune,
              Mumbai, airport transfers, outstation journeys,
              corporate travel and Pan India cab services.
            </p>

            <div className="nt-enquiry-breadcrumb">

              <a href="/">
                <i className="fas fa-home" /> Home
              </a>

              <i className="fas fa-angle-right" />

              <strong>Enquiry</strong>

            </div>

          </div>

        </div>

      </section>

      <section className="nt-enquiry-section">

        <div className="container">

          <div className="nt-enquiry-heading">

            <span>PLAN YOUR NEXT JOURNEY</span>

            <h2>
              Request Your <em>Travel Quotation</em>
            </h2>

            <div className="nt-enquiry-heading-line" />

            <p>
              Share your journey details and preferred vehicle
              with National Travels. Our booking team will
              assist you with suitable travel options,
              vehicle availability and rental quotations.
            </p>

          </div>

          <div className="row g-4 align-items-stretch">

            <div className="col-12 col-lg-4">

              <aside className="nt-enquiry-sidebar">

                <div className="nt-enquiry-logo">

                  <img
                    src="/images/logo.jpg"
                    alt="National Travels"
                  />

                </div>

                <span className="nt-enquiry-sidebar-label">
                  YOUR TRAVEL PARTNER
                </span>

                <h2>
                  Every Journey Starts
                  <span> With a Plan.</span>
                </h2>

                <p className="nt-enquiry-sidebar-desc">
                  From convenient city rides to long-distance
                  outstation journeys, National Travels helps
                  you plan your transportation according to
                  your travel requirements.
                </p>

                <div className="nt-enquiry-benefits">

                  {travelBenefits.map((benefit) => (

                    <div
                      className="nt-enquiry-benefit"
                      key={benefit.title}
                    >

                      <div className="nt-enquiry-benefit-icon">

                        <i
                          className={benefit.icon}
                          aria-hidden="true"
                        />

                      </div>

                      <div>

                        <h3>{benefit.title}</h3>

                        <p>{benefit.description}</p>

                      </div>

                    </div>

                  ))}

                </div>

                <div className="nt-enquiry-contact">

                  <span>NEED BOOKING ASSISTANCE?</span>

                  <a href={contact.phoneLink}>

                    <i className="fas fa-phone-alt" />

                    {contact.phone}

                  </a>

                  <a href={`mailto:${contact.email}`}>

                    <i className="fas fa-envelope" />

                    {contact.email}

                  </a>

                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <i className="fas fa-globe" />

                    www.nationaltoursandtravels.com

                  </a>

                </div>

                <div className="nt-enquiry-address">

                  <i className="fas fa-map-marker-alt" />

                  <div>

                    <strong>{contact.name}</strong>

                    <address>{contact.address}</address>

                  </div>

                </div>

              </aside>

            </div>

            <div className="col-12 col-lg-8">

              <div className="nt-enquiry-form-card">

                <div className="nt-enquiry-form-header">

                  <span>ONLINE CAB BOOKING ENQUIRY</span>

                  <h2>Book Your Preferred Cab</h2>

                  <p>
                    Complete the enquiry form below and share
                    your travel requirements directly with
                    National Travels through WhatsApp.
                  </p>

                </div>

                <form onSubmit={handleSubmit}>

                  <GroupHeading
                    icon="fas fa-user"
                    title="Personal Information"
                    description="Enter your contact and vehicle details"
                  />

                  <div className="row g-3">

                    <FormField
                      {...fieldProps("fullname")}
                      label="Full Name"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      maxLength={100}
                      required
                    />

                    <FormField
                      {...fieldProps("email")}
                      label="Email Address"
                      type="email"
                      placeholder="Enter your email address"
                      autoComplete="email"
                      maxLength={150}
                      required
                    />

                    <FormField
                      {...fieldProps("phone")}
                      label="Mobile Number"
                      type="tel"
                      placeholder="10-digit mobile number"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      required
                    />

                    <FormField
                      {...fieldProps("vehicle")}
                      label="Select Vehicle"
                      required
                    >

                      <option value="">
                        Choose Your Preferred Vehicle
                      </option>

                      {vehicleGroups.map((group) => (

                        <optgroup
                          key={group.label}
                          label={group.label}
                        >

                          {group.vehicles.map((vehicle) => (

                            <option
                              key={vehicle}
                              value={vehicle}
                            >
                              {vehicle}
                            </option>

                          ))}

                        </optgroup>

                      ))}

                    </FormField>

                  </div>

                  <GroupHeading
                    icon="fas fa-map-marked-alt"
                    title="Journey Information"
                    description="Pickup, destination and travel schedule"
                  />

                  <div className="row g-3">

                    <FormField
                      {...fieldProps("pickup")}
                      label="Pickup Location"
                      placeholder="Enter pickup location"
                      maxLength={200}
                      required
                    />

                    <FormField
                      {...fieldProps("drop")}
                      label="Drop Location"
                      placeholder="Enter destination"
                      maxLength={200}
                      required
                    />

                    <FormField
                      {...fieldProps("triptype")}
                      label="Trip Type"
                      required
                    >

                      {tripTypes.map((type) => (

                        <option key={type} value={type}>
                          {type}
                        </option>

                      ))}

                    </FormField>

                    <FormField
                      {...fieldProps("passengers")}
                      label="Number of Passengers"
                      required
                    >

                      {passengerOptions.map((option) => (

                        <option
                          key={option}
                          value={option}
                        >
                          {option.replace("-", " - ")} Passengers
                        </option>

                      ))}

                    </FormField>

                    <FormField
                      {...fieldProps("date")}
                      label="Travel Date"
                      type="date"
                      min={getTodayLocal()}
                      required
                    />

                    <FormField
                      {...fieldProps("time")}
                      label="Pickup Time"
                      type="time"
                    />

                    {isRoundTrip && (

                      <FormField
                        {...fieldProps("returnDate")}
                        label="Return Date"
                        type="date"
                        min={formData.date || getTodayLocal()}
                        required
                      />

                    )}

                  </div>

                  <GroupHeading
                    icon="fas fa-comment-dots"
                    title="Additional Requirements"
                    description="Share your travel preferences"
                  />

                  <div className="nt-enquiry-field">

                    <label htmlFor="nt-enquiry-message">
                      Message / Special Requirements
                    </label>

                    <textarea
                      id="nt-enquiry-message"
                      name="message"
                      rows={5}
                      placeholder="Share your trip duration, sightseeing plans, additional stops, luggage details, return journey or other special travel requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={2000}
                    />

                  </div>

                  {status && (

                    <div
                      className="nt-enquiry-error"
                      role="alert"
                    >

                      <i className="fas fa-exclamation-circle" />

                      {status}

                    </div>

                  )}

                  <div className="nt-enquiry-submit-area">

                    <button
                      type="submit"
                      className="nt-enquiry-submit-btn"
                    >

                      <i className="fab fa-whatsapp" />

                      Send Enquiry on WhatsApp

                      <i className="fas fa-arrow-right" />

                    </button>

                    <p className="nt-enquiry-submit-note">

                      <i className="fas fa-info-circle" />

                      WhatsApp will open with your complete
                      booking details. Review the message and
                      press Send to submit your enquiry.
                      Vehicle availability and reservations
                      are subject to confirmation by
                      National Travels.

                    </p>

                    <a
                      href={contact.phoneLink}
                      className="nt-enquiry-call-link"
                    >

                      <i className="fas fa-phone-alt" />

                      Or Call: {contact.phone}

                    </a>

                  </div>

                </form>

              </div>

            </div>

          </div>

          <div className="nt-enquiry-network">

            <div className="nt-enquiry-network-heading">

              <i className="fas fa-map-marked-alt" />

              <div>

                <h3>Our Popular Travel Destinations</h3>

                <p>
                  Maharashtra, Goa & Pan India Cab Services
                </p>

              </div>

            </div>

            <div className="nt-enquiry-destinations">

              {[
                "Pune",
                "Mumbai",
                "Nashik",
                "Kolhapur",
                "Goa",
                "Chhatrapati Sambhajinagar",
                "Shirdi",
                "Mahabaleshwar",
                "Lonavala",
                "Pan India",
              ].map((city) => (

                <span key={city}>

                  <i className="fas fa-map-marker-alt" />

                  {city}

                </span>

              ))}

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}