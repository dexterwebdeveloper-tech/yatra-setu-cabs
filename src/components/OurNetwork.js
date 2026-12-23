import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./OurNetwork.css";

const PHONE = "+91 7414947373";
const WHATSAPP = "917414947373";

const puneLocation = [18.5204, 73.8567];
const mumbaiLocation = [19.076, 72.8777];

const networkCities = [
  {
    id: 1,
    name: "Pune",
    state: "Maharashtra",
    position: [18.5204, 73.8567],
    category: "Primary Travel Hub",
    region: "Maharashtra",
    icon: "fa-map-marker-alt",
    description:
      "Our primary travel hub for local cab booking, airport transfers, corporate transportation and outstation journeys.",
  },
  {
    id: 2,
    name: "Mumbai",
    state: "Maharashtra",
    position: [19.076, 72.8777],
    category: "Major Travel Hub",
    region: "Maharashtra",
    icon: "fa-city",
    description:
      "Mumbai outstation cabs, Mumbai to Pune cab service, airport transfers and Mumbai to Pan India travel.",
  },
  {
    id: 3,
    name: "Navi Mumbai",
    state: "Maharashtra",
    position: [19.033, 73.0297],
    category: "Airport & City Travel",
    region: "Maharashtra",
    icon: "fa-plane-departure",
    description:
      "Convenient airport transportation, business travel and intercity cab booking from Navi Mumbai.",
  },
  {
    id: 4,
    name: "Thane",
    state: "Maharashtra",
    position: [19.2183, 72.9781],
    category: "Intercity Cab Service",
    region: "Maharashtra",
    icon: "fa-car-side",
    description:
      "Customized cab transportation for Thane to Pune, Mumbai and other outstation destinations.",
  },
  {
    id: 5,
    name: "Nashik",
    state: "Maharashtra",
    position: [19.9975, 73.7898],
    category: "Business & Pilgrimage",
    region: "Maharashtra",
    icon: "fa-route",
    description:
      "Plan Nashik business trips, Trimbakeshwar Jyotirlinga darshan and family sightseeing tours.",
  },
  {
    id: 6,
    name: "Kolhapur",
    state: "Maharashtra",
    position: [16.705, 74.2433],
    category: "Temple & Family Tours",
    region: "Maharashtra",
    icon: "fa-gopuram",
    description:
      "Comfortable transportation for Mahalaxmi Temple, Jyotiba darshan and Kolhapur outstation journeys.",
  },
  {
    id: 7,
    name: "Chhatrapati Sambhajinagar",
    state: "Maharashtra",
    position: [19.8762, 75.3433],
    category: "Heritage & Religious Tours",
    region: "Maharashtra",
    icon: "fa-landmark",
    description:
      "Explore Aurangabad, Ajanta Ellora Caves, Grishneshwar Jyotirlinga and nearby heritage destinations.",
  },
  {
    id: 8,
    name: "Shirdi",
    state: "Maharashtra",
    position: [19.7668, 74.4774],
    category: "Pilgrimage Travel",
    region: "Maharashtra",
    icon: "fa-praying-hands",
    description:
      "Personalized cab booking for Sai Baba darshan, Shani Shingnapur and religious family tours.",
  },
  {
    id: 9,
    name: "Satara",
    state: "Maharashtra",
    position: [17.6805, 74.0183],
    category: "Weekend & Local Tours",
    region: "Maharashtra",
    icon: "fa-mountain",
    description:
      "Explore Satara, Kaas Plateau, historic forts and scenic destinations with outstation cab services.",
  },
  {
    id: 10,
    name: "Mahabaleshwar",
    state: "Maharashtra",
    position: [17.9307, 73.6477],
    category: "Hill Station Tours",
    region: "Maharashtra",
    icon: "fa-mountain",
    description:
      "Plan relaxing holidays to Mahabaleshwar, Panchgani and nearby scenic hill stations.",
  },
  {
    id: 11,
    name: "Lonavala",
    state: "Maharashtra",
    position: [18.7546, 73.4062],
    category: "Weekend Getaways",
    region: "Maharashtra",
    icon: "fa-tree",
    description:
      "Enjoy customized weekend trips, family outings and sightseeing tours to Lonavala and Khandala.",
  },
  {
    id: 12,
    name: "Solapur",
    state: "Maharashtra",
    position: [17.6599, 75.9064],
    category: "Religious & Business Travel",
    region: "Maharashtra",
    icon: "fa-road",
    description:
      "Travel to Solapur, Akkalkot, Tuljapur and nearby pilgrimage destinations.",
  },
  {
    id: 13,
    name: "Sangli",
    state: "Maharashtra",
    position: [16.8524, 74.5815],
    category: "Intercity Transportation",
    region: "Maharashtra",
    icon: "fa-car-side",
    description:
      "Convenient intercity cab services for Sangli, Miraj and surrounding locations.",
  },
  {
    id: 14,
    name: "Nagpur",
    state: "Maharashtra",
    position: [21.1458, 79.0882],
    category: "Long Distance Travel",
    region: "Maharashtra",
    icon: "fa-route",
    description:
      "Plan long-distance family trips, corporate journeys and outstation transportation to Nagpur.",
  },
  {
    id: 15,
    name: "Ratnagiri",
    state: "Maharashtra",
    position: [16.9902, 73.312],
    category: "Konkan Darshan",
    region: "Maharashtra",
    icon: "fa-umbrella-beach",
    description:
      "Explore Konkan beaches, Ganpatipule, Ratnagiri and coastal Maharashtra with personalized cab tours.",
  },
  {
    id: 16,
    name: "Goa",
    state: "Goa",
    position: [15.4909, 73.8278],
    category: "Holiday Destination",
    region: "Pan India",
    icon: "fa-umbrella-beach",
    description:
      "Pune to Goa and Mumbai to Goa cab services for beach holidays, family vacations and airport transfers.",
  },
  {
    id: 17,
    name: "Bengaluru",
    state: "Karnataka",
    position: [12.9716, 77.5946],
    category: "Corporate & Interstate Travel",
    region: "Pan India",
    icon: "fa-building",
    description:
      "Interstate cab booking for Bengaluru corporate travel, family journeys and business transportation.",
  },
  {
    id: 18,
    name: "Hyderabad",
    state: "Telangana",
    position: [17.385, 78.4867],
    category: "Interstate Cab Service",
    region: "Pan India",
    icon: "fa-city",
    description:
      "Customized long-distance cab journeys to Hyderabad for business meetings, family visits and sightseeing.",
  },
  {
    id: 19,
    name: "Surat",
    state: "Gujarat",
    position: [21.1702, 72.8311],
    category: "Business Transportation",
    region: "Pan India",
    icon: "fa-briefcase",
    description:
      "Pune and Mumbai to Surat cab booking for commercial travel, family trips and interstate journeys.",
  },
  {
    id: 20,
    name: "Ahmedabad",
    state: "Gujarat",
    position: [23.0225, 72.5714],
    category: "Interstate Travel",
    region: "Pan India",
    icon: "fa-road",
    description:
      "Plan comfortable interstate road journeys to Ahmedabad and popular destinations across Gujarat.",
  },
  {
    id: 21,
    name: "Indore",
    state: "Madhya Pradesh",
    position: [22.7196, 75.8577],
    category: "Family & Business Travel",
    region: "Pan India",
    icon: "fa-car-side",
    description:
      "Customized cab services for Indore business travel, family journeys and Madhya Pradesh tours.",
  },
  {
    id: 22,
    name: "Ujjain",
    state: "Madhya Pradesh",
    position: [23.1765, 75.7885],
    category: "Jyotirlinga Darshan",
    region: "Pan India",
    icon: "fa-gopuram",
    description:
      "Plan Mahakaleshwar Jyotirlinga darshan, Omkareshwar tours and religious outstation journeys.",
  },
  {
    id: 23,
    name: "Jaipur",
    state: "Rajasthan",
    position: [26.9124, 75.7873],
    category: "Heritage Tours",
    region: "Pan India",
    icon: "fa-landmark",
    description:
      "Discover Rajasthan heritage destinations with customized long-distance cab travel packages.",
  },
  {
    id: 24,
    name: "New Delhi",
    state: "Delhi",
    position: [28.6139, 77.209],
    category: "Pan India Transportation",
    region: "Pan India",
    icon: "fa-globe-asia",
    description:
      "Enquire about long-distance cab booking to Delhi NCR and other northern India destinations.",
  },
];

const networkServices = [
  {
    icon: "fas fa-city",
    title: "Mumbai Outstation Cabs",
    description:
      "Customized one-way and round-trip cab journeys from Mumbai to Maharashtra and interstate destinations.",
  },
  {
    icon: "fas fa-exchange-alt",
    title: "Mumbai - Pune - Mumbai",
    description:
      "Convenient intercity cab transportation for business travel, airport transfers and family journeys.",
  },
  {
    icon: "fas fa-map-marked-alt",
    title: "Pune Outstation Network",
    description:
      "Explore popular pilgrimage destinations, hill stations, coastal regions and major cities from Pune.",
  },
  {
    icon: "fas fa-globe-asia",
    title: "Mumbai to Pan India Cabs",
    description:
      "Request personalized interstate cab services from Mumbai to major destinations across India.",
  },
];

const filters = [
  "All Destinations",
  "Maharashtra",
  "Pan India",
];

const createCityIcon = (city, isSelected) => {
  const isPune = city.name === "Pune";
  const isMumbai = city.name === "Mumbai";

  return L.divIcon({
    className: "ysc-network-custom-marker",
    html: `
      <div class="ysc-network-marker
        ${isPune ? "ysc-network-marker-pune" : ""}
        ${isMumbai ? "ysc-network-marker-mumbai" : ""}
        ${isSelected ? "ysc-network-marker-active" : ""}
      ">
        <i class="fas ${isPune ? "fa-star" : city.icon}"></i>
      </div>
    `,
    iconSize: isPune ? [48, 48] : [36, 36],
    iconAnchor: isPune ? [24, 24] : [18, 18],
    popupAnchor: [0, -22],
  });
};

const MapController = ({ selectedCity, visibleCities }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedCity) {
      map.flyTo(
        selectedCity.position,
        selectedCity.name === "Pune" ? 9 : 8,
        { duration: 1.2 }
      );
    } else if (visibleCities.length) {
      const bounds = L.latLngBounds(
        visibleCities.map((city) => city.position)
      );

      map.fitBounds(bounds, {
        padding: [35, 35],
        maxZoom: 8,
      });
    }
  }, [map, selectedCity, visibleCities]);

  useEffect(() => {
    const container = map.getContainer();

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, [map]);

  return null;
};

export default function OurNetwork() {
  const [activeFilter, setActiveFilter] =
    useState("All Destinations");

  const [selectedCity, setSelectedCity] =
    useState(null);

  const visibleCities = React.useMemo(() => {
    if (activeFilter === "All Destinations") {
      return networkCities;
    }

    return networkCities.filter(
      (city) =>
        city.region === activeFilter ||
        city.name === "Pune" ||
        city.name === "Mumbai"
    );
  }, [activeFilter]);

  const handleFilter = (filter) => {
    setActiveFilter(filter);
    setSelectedCity(null);
  };

  const getWhatsAppLink = (destination) => {
    const message = [
      "Hello Yatra Setu Cabs Team,",
      "",
      `I would like to enquire about cab service for ${destination}.`,
      "",
      "Please share vehicle availability, rate card, vehicle photos and complete travel charges.",
      "",
      "Thank you!",
    ].join("\n");

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <>
    
 <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
           <h3> Our Network</h3>
          </div>
        </div>
      </section>

    
    <section className="ysc-network-section">
      <div className="container">

        <div className="ysc-network-heading">

          <span className="ysc-network-eyebrow">
            <i className="fas fa-network-wired" />
            CONNECTING CITIES, CONNECTING PEOPLE
          </span>

          <h2>
            Explore Our <span>Travel Network</span>
          </h2>

          <div className="ysc-network-heading-line">
            <span />
            <span />
            <span />
          </div>

          <p>
            Yatra Setu Cabs connects Pune, Mumbai and
            major destinations across Maharashtra and
            India. From Mumbai outstation journeys and
            Mumbai - Pune - Mumbai round trips to airport
            transfers, pilgrimage tours, corporate travel
            and Pan India cab services, discover convenient
            transportation for your next destination.
          </p>

        </div>

        <div className="row g-3 ysc-network-summary">

          <div className="col-12 col-md-4">

            <div className="ysc-network-summary-card">

              <div className="ysc-network-summary-icon">
                <i className="fas fa-map-marker-alt" />
              </div>

              <div>
                <span>PRIMARY TRAVEL HUB</span>
                <h3>Pune</h3>
                <p>Local & Outstation Travel</p>
              </div>

            </div>

          </div>

          <div className="col-12 col-md-4">

            <div className="ysc-network-summary-card">

              <div className="ysc-network-summary-icon">
                <i className="fas fa-city" />
              </div>

              <div>
                <span>MAJOR TRAVEL CONNECTION</span>
                <h3>Mumbai</h3>
                <p>Airport & Intercity Cabs</p>
              </div>

            </div>

          </div>

          <div className="col-12 col-md-4">

            <div className="ysc-network-summary-card">

              <div className="ysc-network-summary-icon">
                <i className="fas fa-globe-asia" />
              </div>

              <div>
                <span>EXPLORE MORE DESTINATIONS</span>
                <h3>Pan India</h3>
                <p>Interstate Cab Services</p>
              </div>

            </div>

          </div>

        </div>

        <div className="ysc-network-map-card">

          <div className="ysc-network-map-header">

            <div>

              <span>INTERACTIVE TRAVEL MAP</span>

              <h3>
                <i className="fas fa-map-marked-alt" />
                Our Connected Destinations
              </h3>

              <p>
                Select a city to explore its travel information.
              </p>

            </div>

            <div className="ysc-network-map-count">
              <i className="fas fa-map-marker-alt" />
              {networkCities.length} Destinations
            </div>

          </div>

          <div className="ysc-network-filter-bar">

            {filters.map((filter) => (

              <button
                type="button"
                key={filter}
                className={`ysc-network-filter ${
                  activeFilter === filter
                    ? "ysc-network-filter-active"
                    : ""
                }`}
                aria-pressed={activeFilter === filter}
                onClick={() => handleFilter(filter)}
              >
                <i className="fas fa-map-marked-alt" />
                {filter}
              </button>

            ))}

            <button
              type="button"
              className="ysc-network-reset"
              onClick={() =>
                handleFilter("All Destinations")
              }
            >
              <i className="fas fa-expand" />
              Reset Map
            </button>

          </div>

          <div className="row g-0">

            <div className="col-12 col-lg-8">

              <div className="ysc-network-map-wrapper">

                <MapContainer
                  center={puneLocation}
                  zoom={6}
                  minZoom={4}
                  maxZoom={16}
                  scrollWheelZoom={false}
                  className="ysc-network-map"
                >

                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <MapController
                    selectedCity={selectedCity}
                    visibleCities={visibleCities}
                  />

                  <Polyline
                    positions={[
                      puneLocation,
                      mumbaiLocation,
                    ]}
                    pathOptions={{
                      color: "#482014",
                      weight: 5,
                      opacity: 0.85,
                      dashArray: "10 7",
                    }}
                  />

                  {visibleCities
                    .filter(
                      (city) =>
                        city.name !== "Pune" &&
                        city.name !== "Mumbai"
                    )
                    .map((city) => (

                      <Polyline
                        key={`route-${city.id}`}
                        positions={[
                          city.region === "Pan India"
                            ? mumbaiLocation
                            : puneLocation,
                          city.position,
                        ]}
                        pathOptions={{
                          color:
                            selectedCity?.id === city.id
                              ? "#482014"
                              : "#f7941d",
                          weight:
                            selectedCity?.id === city.id
                              ? 4
                              : 2,
                          opacity: 0.65,
                          dashArray: "6 9",
                        }}
                      />

                    ))}

                  {visibleCities.map((city) => (

                    <Marker
                      key={city.id}
                      position={city.position}
                      icon={createCityIcon(
                        city,
                        selectedCity?.id === city.id
                      )}
                      title={city.name}
                      zIndexOffset={
                        city.name === "Pune" ? 1000 : 0
                      }
                      eventHandlers={{
                        click: () =>
                          setSelectedCity(city),
                      }}
                    >

                      <Tooltip
                        direction="top"
                        offset={[0, -18]}
                        permanent={
                          city.name === "Pune" ||
                          city.name === "Mumbai"
                        }
                        className="ysc-network-tooltip"
                      >
                        {city.name}
                      </Tooltip>

                      <Popup>

                        <div className="ysc-network-popup">

                          <span>{city.category}</span>

                          <h3>{city.name}</h3>

                          <small>{city.state}, India</small>

                          <p>{city.description}</p>

                          <a
                            href={getWhatsAppLink(city.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="fab fa-whatsapp" />
                            Enquire Now
                          </a>

                        </div>

                      </Popup>

                    </Marker>

                  ))}

                </MapContainer>

                <div className="ysc-network-map-legend">

                  <span>
                    <i className="ysc-legend-pune" />
                    Pune Hub
                  </span>

                  <span>
                    <i className="ysc-legend-mumbai" />
                    Mumbai Hub
                  </span>

                  <span>
                    <i className="ysc-legend-city" />
                    Connected City
                  </span>

                </div>

              </div>

            </div>

            <div className="col-12 col-lg-4">

              <aside className="ysc-network-sidebar">

                <div className="ysc-network-sidebar-heading">

                  <div className="ysc-network-sidebar-icon">
                    <i className="fas fa-route" />
                  </div>

                  <div>
                    <h3>Explore Destinations</h3>
                    <p>Click any city to locate it</p>
                  </div>

                </div>

                <div className="ysc-network-city-list">

                  {visibleCities.map((city) => (

                    <button
                      type="button"
                      key={city.id}
                      aria-pressed={
                        selectedCity?.id === city.id
                      }
                      className={`ysc-network-city ${
                        selectedCity?.id === city.id
                          ? "ysc-network-city-active"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedCity(city)
                      }
                    >

                      <div className="ysc-network-city-icon">
                        <i className={`fas ${city.icon}`} />
                      </div>

                      <div className="ysc-network-city-text">
                        <strong>{city.name}</strong>
                        <small>{city.category}</small>
                      </div>

                      <i className="fas fa-chevron-right ysc-network-city-arrow" />

                    </button>

                  ))}

                </div>

              </aside>

            </div>

          </div>

          <div className="ysc-network-map-footer">

            <span>
              <i className="fas fa-info-circle" />
              Map connections represent travel coverage,
              not exact driving routes.
            </span>

            <strong>Yatra Setu Cabs</strong>

          </div>

        </div>

        {selectedCity && (

          <div className="ysc-network-selected">

            <div className="ysc-network-selected-icon">
              <i className={`fas ${selectedCity.icon}`} />
            </div>

            <div className="ysc-network-selected-content">

              <span>EXPLORE YOUR DESTINATION</span>

              <h3>
                Cab Service for {selectedCity.name}
              </h3>

              <p>{selectedCity.description}</p>

            </div>

            <a
              href={getWhatsAppLink(selectedCity.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp" />
              Enquire Now
            </a>

          </div>

        )}

        <div className="ysc-network-services-heading">

          <span>OUR MAJOR TRAVEL CONNECTIONS</span>

          <h2>
            Connecting Pune, Mumbai & Beyond
          </h2>

          <p>
            Explore our major intercity and nationwide
            transportation services.
          </p>

        </div>

        <div className="row g-3">

          {networkServices.map((service, index) => (

            <div
              className="col-12 col-md-6 col-lg-3"
              key={service.title}
            >

              <article className="ysc-network-service-card">

                <span className="ysc-network-service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="ysc-network-service-icon">
                  <i className={service.icon} />
                </div>

                <h3>{service.title}</h3>

                <div className="ysc-network-service-line" />

                <p>{service.description}</p>

              </article>

            </div>

          ))}

        </div>

        <div className="ysc-network-bottom">

          <div className="ysc-network-bottom-icon">
            <i className="fas fa-globe-asia" />
          </div>

          <div className="ysc-network-bottom-content">

            <span>YOUR DESTINATION, OUR CONNECTION</span>

            <h3>
              Wherever You Go, Travel With Yatra Setu Cabs
            </h3>

            <p>
              Plan your next journey with personalized cab
              booking assistance and interstate travel
              quotations.
            </p>

          </div>

          <div className="ysc-network-bottom-actions">

            <a href={`tel:+${WHATSAPP}`}>
              <i className="fas fa-phone-alt" />
              {PHONE}
            </a>

            <a
              href={getWhatsAppLink("Pan India Travel")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp" />
              WhatsApp Enquiry
            </a>

          </div>

        </div>

      </div>
    </section>
    </>
  );
}