import React from "react";
import "./CabRatesTable.css";

const WHATSAPP_NUMBER = "917414947373";

const ratesData = [
  {
    vehicle: "Swift Dzire",
    capacity: "4+1",
    rate: 12,
    type: "Economy Sedan",
    icon: "fa-car-side",
  },
  {
    vehicle: "Ertiga / Rumion",
    capacity: "6+1",
    rate: 15,
    type: "Family MPV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Kia Carens",
    capacity: "6+1",
    rate: 18,
    type: "Premium MPV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Innova Crysta",
    capacity: "7+1",
    rate: 20,
    type: "Premium MUV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Innova Hycross",
    capacity: "7+1",
    rate: 26,
    type: "Luxury MPV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Winger",
    capacity: "9+1 Seater",
    rate: 25,
    type: "Group Travel",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Winger",
    capacity: "12 Seater",
    rate: 26,
    type: "Group Travel",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Tempo Traveller",
    capacity: "17 Seater",
    rate: 28,
    type: "Group Transportation",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Tempo Traveller",
    capacity: "20 Seater",
    rate: 32,
    type: "Group Transportation",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Force Urbania",
    capacity: "On Request",
    rate: 38,
    type: "Luxury Traveller",
    icon: "fa-shuttle-van",
  },
];

const highlights = [
  {
    icon: "fas fa-car-side",
    label: "OUR VEHICLES",
    title: "AC Cab & Travels",
  },
  {
    icon: "fas fa-road",
    label: "MINIMUM RUNNING",
    title: "300 KM / Day",
  },
  {
    icon: "fas fa-receipt",
    label: "ADDITIONAL CHARGES",
    title: "Toll, Parking & Driver Food",
  },
];

const CabRatesTable = () => {
  const handleWhatsAppClick = (vehicle, capacity, rate) => {
    const message = [
      "🚖 *CAB BOOKING ENQUIRY*",
      "*YATRA SETU CABS*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Hello Yatra Setu Cabs Team,",
      "",
      "I would like to book a cab for my upcoming journey.",
      "",
      `🚘 Vehicle: ${vehicle}`,
      `👥 Seating Capacity: ${capacity}`,
      `💰 Listed Rate: ₹${rate}/KM`,
      "🛣️ Minimum Running: 300 KM per day",
      "",
      "Please share vehicle availability, vehicle photos, complete rental charges and booking details.",
      "",
      "Thank you!",
      "",
      "🌐 www.yatrasetucabs.com",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const assistanceMessage = encodeURIComponent(
    "Hello Yatra Setu Cabs Team, please share your latest cab rental rate card, vehicle photos, availability and booking details for my upcoming journey. Thank you!"
  );

  return (
    <section className="pc-rates-section">
      <div className="container">

        <div className="pc-rates-heading">

          <div className="pc-rates-heading-content">

            <span className="pc-rates-label">
              <i className="fas fa-route" />
              YATRA SETU CABS RATE CARD
            </span>

            <h2>
              Affordable Cab & Travel <span>Rates</span>
            </h2>

            <p>
              Discover transparent and convenient cab rental
              rates with Yatra Setu Cabs. Choose your preferred
              vehicle for Pune outstation trips, Mumbai airport
              transfers, family tours, corporate transportation
              and long-distance journeys according to your
              travel requirements and budget.
            </p>

          </div>

          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="pc-rates-call"
          >
            <i className="fas fa-phone-alt" />

            <span>
              <small>BOOKING HELPLINE</small>
              +91 7414947373
            </span>
          </a>

        </div>

        <div className="pc-rates-highlights">

          {highlights.map((item) => (

            <div
              className="pc-rate-highlight"
              key={item.label}
            >

              <div className="pc-highlight-icon">
                <i className={item.icon} />
              </div>

              <div>
                <span>{item.label}</span>
                <strong>{item.title}</strong>
              </div>

            </div>

          ))}

        </div>

        <div className="pc-rates-table-wrapper">

          <div className="pc-rates-table-top">

            <div>

              <h3>
                <i className="fas fa-list-alt" />
                Vehicle Rental Price List
              </h3>

              <p>
                Find the right vehicle for your journey with
                Yatra Setu Cabs and request a personalized
                travel quotation.
              </p>

            </div>

            <span className="pc-rates-count">
              <i className="fas fa-car-side" />
              {ratesData.length} Vehicle Options
            </span>

          </div>

          <div className="pc-rates-responsive">

            <table
              className="pc-rates-table"
              aria-label="Yatra Setu Cabs vehicle rental rates"
            >

              <thead>

                <tr>
                  <th scope="col">VEHICLE TYPE</th>
                  <th scope="col">SEATING CAPACITY</th>
                  <th scope="col">RATE / KM</th>
                  <th scope="col">MINIMUM / DAY</th>
                  <th scope="col">EXTRA CHARGES</th>
                  <th scope="col">BOOKING</th>
                </tr>

              </thead>

              <tbody>

                {ratesData.map((item) => (

                  <tr key={`${item.vehicle}-${item.capacity}`}>

                    <td data-label="Vehicle">

                      <div className="pc-vehicle-info">

                        <div className="pc-vehicle-icon">
                          <i className={`fas ${item.icon}`} />
                        </div>

                        <div className="pc-vehicle-text">
                          <strong>{item.vehicle}</strong>
                          <span>{item.type}</span>
                        </div>

                      </div>

                    </td>

                    <td data-label="Capacity">

                      <span className="pc-capacity">
                        <i className="fas fa-users" />
                        {item.capacity}
                      </span>

                    </td>

                    <td data-label="Rate / KM">

                      <div className="pc-rate-price">
                        <strong>₹{item.rate}</strong>
                        <small>/ KM</small>
                      </div>

                    </td>

                    <td data-label="Minimum / Day">

                      <span className="pc-km-badge">
                        <i className="fas fa-road" />
                        300 KM
                      </span>

                    </td>

                    <td data-label="Extra Charges">

                      <div className="pc-extra-charges">

                        <i className="fas fa-info-circle" />

                        <span>
                          Toll + Parking
                          <small>+ Driver Food</small>
                        </span>

                      </div>

                    </td>

                    <td data-label="Booking">

                      <button
                        type="button"
                        className="pc-rate-book-btn"
                        aria-label={`Enquire about ${item.vehicle}, ${item.capacity}`}
                        onClick={() =>
                          handleWhatsAppClick(
                            item.vehicle,
                            item.capacity,
                            item.rate
                          )
                        }
                      >
                        <i className="fab fa-whatsapp" />
                        Book Now
                        <i className="fas fa-arrow-right" />
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <div className="pc-rates-table-footer">

            <span>
              <i className="fas fa-shield-alt" />
              Confirm the final fare before booking
            </span>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${assistanceMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Need Assistance?
              <i className="fas fa-arrow-right" />
            </a>

          </div>

        </div>

        <div className="pc-rates-bottom-note">

          <div className="pc-note-icon">
            <i className="fas fa-exclamation-circle" />
          </div>

          <p>
            <strong>Important Note:</strong> All listed rates
            are per kilometer. Minimum running is{" "}
            <strong>300 KM per day</strong>. Toll, parking
            and driver food charges are{" "}
            <strong>additional</strong>. Cab rental charges
            may vary depending on the travel route, vehicle
            availability, travel dates and journey requirements.
            Please confirm the complete fare and booking
            conditions with <strong>Yatra Setu Cabs</strong>{" "}
            before travelling.
          </p>

        </div>

      </div>
    </section>
  );
};

export default CabRatesTable;