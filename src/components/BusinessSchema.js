
import React from "react";

const BusinessSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": "https://yatrasetucabs.com/#business",

    "name": "Yatra Setu Cabs",
    "url": "https://yatrasetucabs.com/",
    "description":
      "Yatra Setu Cabs provides cab booking, local taxi, outstation and transportation services in India.",

    "telephone": "+91-7414947373",
    "email": "booking@yatrasetucabs.com",

    "address": {
      "@type": "PostalAddress",
      "streetAddress": "YOUR OFFICE STREET ADDRESS",
      "addressLocality": "YOUR CITY",
      "addressRegion": "YOUR STATE",
      "postalCode": "YOUR PIN CODE",
      "addressCountry": "IN"
    },

    "areaServed": {
      "@type": "Country",
      "name": "India"
    },

    "sameAs": [
      "YOUR FACEBOOK URL",
      "YOUR INSTAGRAM URL"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
};

export default BusinessSchema;
