import React from "react";
import "./FloatingContact.css";

const FloatingContact = () => {
  const phoneNumber = "+917414947373";
  const whatsappNumber = "917414947373";

  const message =
    "Hello Yatra Setu Cabs Team,\n\n" +
    "I would like to book a cab for my upcoming trip. " +
    "Please share the available vehicle options, rate card, " +
    "vehicle photos and booking details.\n\n" +
    "Thank you!";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="ysc-quick-contact">

      {/* Call Button */}
      <a
        href={`tel:${phoneNumber}`}
        className="ysc-quick-btn ysc-quick-call"
        aria-label="Call Yatra Setu Cabs"
        title="Call Now"
      >
        <i
          className="fa-solid fa-phone-volume"
          aria-hidden="true"
        ></i>

        <span>Call Now</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="ysc-quick-btn ysc-quick-whatsapp"
        aria-label="Contact Yatra Setu Cabs on WhatsApp"
        title="WhatsApp"
      >
        <i
          className="fa-brands fa-whatsapp"
          aria-hidden="true"
        ></i>

        <span>WhatsApp</span>
      </a>

    </div>
  );
};

export default FloatingContact;