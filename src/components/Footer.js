import React, { useState } from "react";
import { Link } from "react-router-dom";
import { footerRoutes, areas } from "./footerRoutes";
import "./Footer.css";

const categories = ["All Services", "Mumbai Routes", "Outstation", "Pune & Local", "Airport & Station", "Vehicle Rentals", "Darshan & Tours"];
const phone = "+917414947373";
const email = "booking@yatrasetucabs.com";
const website = "https://www.yatrasetucabs.com/";
const directions = "https://maps.app.goo.gl/Pemsqpz2586Ruf7r6";
const whatsapp = "https://wa.me/917414947373?text=" + encodeURIComponent("Hello Yatra Setu Cabs, please share cab availability and charges for my upcoming trip.");
const mapSrc = "https://maps.google.com/maps?q=" + encodeURIComponent("Yatra Setu Cabs, Kalptaru Apartment, Dhankawdi, Pune, Maharashtra, India") + "&z=16&output=embed";
const PAGE_SIZE = 12;

export default function Footer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Services");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = footerRoutes.filter(route => (category === "All Services" || route.category === category) && `${route.title} ${route.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  const visible = filtered.slice(0, limit);
  return (
    <footer className="ysf">
      <div className="ysf-container">
        <section className="ysf-areas" aria-labelledby="ysf-network-title">
          <div className="ysf-heading">
            <span className="ysf-eyebrow">YOUR CITY · YOUR JOURNEY</span>
            <h2 id="ysf-network-title">Connecting Pune, <em>Mumbai & Beyond</em></h2>
            <p>Explore city cab services, airport transfers, pilgrimage destinations and outstation journeys with Yatra Setu Cabs.</p>
          </div>
          <div className="ysf-area-list">
            {areas.map(area => <Link key={area.path} to={area.path} title={`${area.name} Cab Service`}><i className="fas fa-map-marker-alt" aria-hidden="true"/><span>{area.name}</span></Link>)}
          </div>
        </section>
        <section className="ysf-directory" aria-labelledby="ysf-directory-title">
          <div className="ysf-directory-head">
            <div><span className="ysf-eyebrow">FIND YOUR PERFECT RIDE</span><h2 id="ysf-directory-title">Explore Our <em>Cab Services</em></h2><p>Find your preferred route, vehicle or travel service.</p></div>
            <label className="ysf-search"><i className="fas fa-search" aria-hidden="true"/><input aria-label="Search cab services" placeholder="Search routes or vehicles" value={query} onChange={e => {setQuery(e.target.value); setLimit(PAGE_SIZE);}}/>{query && <button type="button" aria-label="Clear search" onClick={() => {setQuery("");setLimit(PAGE_SIZE);}}>×</button>}</label>
          </div>
          <div className="ysf-filters" aria-label="Service categories">
            {categories.map(item => <button type="button" key={item} aria-pressed={category === item} className={category === item ? "active" : ""} onClick={() => {setCategory(item);setLimit(PAGE_SIZE);}}>{item}</button>)}
          </div>
          <p className="ysf-count" aria-live="polite">Showing {visible.length} of {filtered.length} matching services · {footerRoutes.length} total routes</p>
          <div className="ysf-route-grid">
            {visible.map(route => <Link className="ysf-route" key={route.path} to={route.path}><span className="ysf-route-icon"><i className="fas fa-route" aria-hidden="true"/></span><span className="ysf-route-content"><small>{route.category}</small><strong>{route.title}</strong></span><span className="ysf-arrow" aria-hidden="true">›</span></Link>)}
          </div>
          {!filtered.length && <div className="ysf-empty">No matching services. <button type="button" onClick={() => {setQuery("");setCategory("All Services");setLimit(PAGE_SIZE);}}>Reset search</button></div>}
          <div className="ysf-actions">
            {limit < filtered.length && <><button type="button" className="ysf-primary" onClick={() => setLimit(n => n + PAGE_SIZE)}>Show More Services <i className="fas fa-plus" aria-hidden="true"/></button><button type="button" onClick={() => setLimit(filtered.length)}>View All <i className="fas fa-chevron-down" aria-hidden="true"/></button></>}
            {limit > PAGE_SIZE && <button type="button" onClick={() => setLimit(PAGE_SIZE)}>Show Less <i className="fas fa-chevron-up" aria-hidden="true"/></button>}
          </div>
        </section>
        <section className="ysf-contact" aria-labelledby="ysf-contact-title">
          <div className="ysf-heading"><span className="ysf-eyebrow">LET'S PLAN YOUR JOURNEY</span><h2 id="ysf-contact-title">Contact <em>Yatra Setu Cabs</em></h2><p>Connect with our team for cab bookings, travel packages and vehicle enquiries.</p></div>
          <div className="ysf-contact-grid">
            <div className="ysf-contact-card">
              <img className="ysf-logo" src="/images/logo.jpg" alt="Yatra Setu Cabs" loading="lazy"/>
              <p>Discover comfortable local and outstation travel, airport transfers, corporate transportation and customized family tours.</p>
              <div className="ysf-detail"><i className="fas fa-map-marker-alt" aria-hidden="true"/><div><h3>Office Address</h3><address>Yatra Setu Cabs<br/>Sr. No. 24, Office No. 103, Kalptaru Apartment, Dhankawdi, Pune, Maharashtra, India.</address></div></div>
              <div className="ysf-detail"><i className="fas fa-phone-alt" aria-hidden="true"/><div><h3>Cab Booking</h3><a href={`tel:${phone}`}>+91 7414947373</a></div></div>
              <div className="ysf-detail"><i className="fas fa-envelope" aria-hidden="true"/><div><h3>Email Us</h3><a href={`mailto:${email}`}>{email}</a></div></div>
              <div className="ysf-detail"><i className="fas fa-globe" aria-hidden="true"/><div><h3>Official Website</h3><a href={website}>www.yatrasetucabs.com</a></div></div>
              <div className="ysf-contact-actions"><a href={`tel:${phone}`}><i className="fas fa-phone-alt"/> Call Now</a><a href={whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"/> WhatsApp</a></div>
            </div>
            <div className="ysf-map"><div className="ysf-map-head"><h3><i className="fas fa-map-marked-alt"/> Find Our Pune Office</h3><a href={directions} target="_blank" rel="noopener noreferrer">Directions ↗</a></div><iframe src={mapSrc} title="Yatra Setu Cabs office location" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
          </div>
        </section>
        <div className="ysf-banner"><div><h3>Every destination begins with a journey.</h3><p>Share your pickup, destination and vehicle requirements with Yatra Setu Cabs.</p></div><a href={whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"/> Enquire on WhatsApp</a></div>
      </div>
      <div className="ysf-copyright">All Rights Reserved © <strong>Yatra Setu Cabs</strong> {new Date().getFullYear()} <span>Developed By <a href="https://www.dexterintelligence.com/" target="_blank" rel="noopener noreferrer">Dexter Intelligence</a> | Hosted By <a href="https://www.urvahosting.com/" target="_blank" rel="noopener noreferrer">Urva Hosting</a></span></div>
    </footer>
  );
}


// import React from "react";
// import { Link } from "react-router-dom";
// const Footer = () => {
//   return (
//     <footer className="footer footer-four pt-4 m-0 p-0">
//       {/* Footer Top */}
//       <div className="footer-top aos" data-aos="fade-up p-0 m-0 w-100">
//         <div className="container m0 p-0">
//           <div className="row">
//             {/* Footer Contact */}
//        <div className="col-lg-3">
//   <div className="footer-contact footer-widget">
//     <div className="footer-logo mb-3">
//       <img src="/images/logo.jpg" className="img-fluid aos" alt="logo" />
//     </div>

//     <div className="footer-contact-info">
//       <p className="text-white">
//         We offer a complete range of travel services including local cabs, outstation journeys, airport transfers, corporate travel, and customized packages for every travel need.
//       </p>

//       {/* Phone */}
//       <p className="d-flex align-items-center mb-2">
//         <i className="fas fa-phone-alt me-2" style={{ color: "#CF191F" }}></i>
//         <a href="tel:+917414947373 " style={{ color: "#fff", textDecoration: "none" }}>+91 7414947373 </a>
//       </p>
 
//       {/* Address */}
//       <p className="d-fle align-items-start text-dark">
        
//         <h6 className="text-dark"><i className="fas fa-map-marker-alt me-2 mt-1 text-dark" style={{ color: "#CF191F" }}></i>Yatra Setu Cabs</h6>
//         Sr.No.24 Office No:103
//                    Kalptaru Apartment Dhankawdi,
//                    Pune, Maharashtra,India-  41104

//       </p>



      
//     </div>

  
//           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92193.03626174961!2d73.78907203674318!3d18.561482861162517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c15fbd7697a5%3A0x8e30fc921edd2023!2sGarudcabs%20%7C%20Best%20Cab%20Service%20in%20Pune!5e1!3m2!1sen!2sin!4v1787111736295!5m2!1sen!2sin" width="100%"
//             height="250" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>




//     <li className="d-flex gap-3">
//               <a href="https://www.instagram.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-instagram text-white"></i>
//               </a>

//               <a href="https://www.facebook.com/people/Garudcabs/61556847939567/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-facebook-f text-white"></i>
//               </a>

//               <a href="https://x.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-twitter text-white"></i>
//               </a>

//                <a href="https://in.pinterest.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-pinterest-p text-white"></i>
//               </a>
//             </li>
//   </div>
// </div>

//             {/* Footer Menus */}
//             <div className="col-lg-9">
//               <div className="row">
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//                     <ul  className="p-0">
            

// <li><Link to="/innova-crysta-cab-in-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta Cab in Pune</Link></li>
// <li><Link to="/innova-crysta-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta On Rent in Pune</Link></li>
// <li><Link to="/taxi-booking-in-pune"><i className="fa fa-car darkcolor"></i> Taxi Booking in Pune</Link></li>
// <li><Link to="/pune-to-mahabaleshwar-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune to Mahabaleshwar Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-innova-crysta"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Innova Crysta</Link></li>
// <li><Link to="/pune-to-shirdi-innova-crysta"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Innova Crysta</Link></li>
// <li><Link to="/pune-to-goa-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune to Goa Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-bangalore-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune to Bangalore Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-hyderabad-innova-crysta-rental-cab"><i className="fa fa-car darkcolor"></i> Pune to Hyderabad Innova Crysta Rental Cab</Link></li>
// <li><Link to="/pune-darshan-innova-crysta-cabs"><i className="fa fa-car darkcolor"></i> Pune Darshan Innova Crysta Cabs</Link></li>
// <li><Link to="/innova-crysta-cabs-in-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta Cabs in Pune</Link></li>
// <li><Link to="/innova-car-rental-in-pune"><i className="fa fa-car darkcolor"></i> Innova Car Rental In Pune</Link></li>
// <li><Link to="/innova-taxi-service-in-pune"><i className="fa fa-car darkcolor"></i> Innova Taxi Service in Pune</Link></li>
// <li><Link to="/book-innova-for-outstation-pune"><i className="fa fa-car darkcolor"></i> Book Innova for Outstation Pune</Link></li>
// <li><Link to="/pune-to-outstation-innova-crysta-booking"><i className="fa fa-car darkcolor"></i> Pune to Outstation Innova Crysta Booking</Link></li>
// <li><Link to="/pune-to-mumbai-airport-innova-crysta-car-rental"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Innova Crysta Car Rental</Link></li>
// <li><Link to="/pune-to-shirdi-innova-crysta-cabs"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Innova Crysta Cabs</Link></li>
// <li><Link to="/pune-to-pandharpur-crysta-cabs-service"><i className="fa fa-car darkcolor"></i> Pune to Pandharpur Crysta Cabs Service</Link></li>
// <li><Link to="/innova-crysta-pune-airport-taxi"><i className="fa fa-car darkcolor"></i> Innova Crysta Pune Airport Taxi</Link></li>
// <li><Link to="/pune-aurangabad-innova-crysta-cab-service"><i className="fa fa-car darkcolor"></i> Pune Aurangabad Innova Crysta Cab Service</Link></li>
// <li><Link to="/pune-to-hyderabad-innova-crysta-taxi-fare"><i className="fa fa-car darkcolor"></i> Pune to Hyderabad Innova Crysta Taxi Fare</Link></li>
// <li><Link to="/pune-to-surat-innova-cabs-booking"><i className="fa fa-car darkcolor"></i> Pune to Surat Innova Cabs Booking</Link></li>
// <li><Link to="/pune-to-indore-innova-crysta-cabs-booking"><i className="fa fa-car darkcolor"></i> Pune to Indore Innova Crysta Cabs Booking</Link></li>
// <li><Link to="/pune-to-lonavala-innova-crysta-cabs-taxi"><i className="fa fa-car darkcolor"></i> Pune to Lonavala Innova Crysta Cabs Taxi</Link></li>
// <li><Link to="/pune-to-kolhapur-innova-crysta-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Kolhapur Innova Crysta Cab Service</Link></li>
// <li><Link to="/pune-to-goa-innova-crysta-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Goa Innova Crysta Cab Service</Link></li>
// <li><Link to="/innova-crysta-car-hire-for-events-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta Car Hire for Events Pune</Link></li>
// <li><Link to="/innova-crysta-car-rental-in-viman-nagar"><i className="fa fa-car darkcolor"></i> Innova Crysta Car Rental in Viman Nagar</Link></li>
// <li><Link to="/pune-to-alibag-innova-crysta-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Alibag Innova Crysta Cab Service</Link></li>
// <li><Link to="/pune-to-rajasthan-innova-crysta-rental"><i className="fa fa-car darkcolor"></i> Pune to Rajasthan Innova Crysta Rental</Link></li>
// <li><Link to="/pune-to-nagpur-innova-crysta-car-rental"><i className="fa fa-car darkcolor"></i> Pune to Nagpur Innova Crysta Car Rental</Link></li>
// <li><Link to="/pune-darshan-innova-crysta-booking"><i className="fa fa-car darkcolor"></i> Pune Darshan Innova Crysta Booking</Link></li>
// <li><Link to="/pune-to-bhimashankar-innova-crysta-taxi-service"><i className="fa fa-car darkcolor"></i> Pune to Bhimashankar Innova Crysta Taxi Service</Link></li>
// <li><Link to="/pune-to-ashtavinayak-darshan-innova-crysta-booking"><i className="fa fa-car darkcolor"></i> Pune to Ashtavinayak Darshan Innova Crysta Booking</Link></li>
// <li><Link to="/pune-to-jyotirlinga-yatra-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune to Jyotirlinga Yatra Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-trimbakeshwar-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune to Trimbakeshwar Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-konkan-darshan-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune To Konkan Darshan Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-mumbai-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Innova Crysta Cab</Link></li>
// <li><Link to="/pune-to-outstations-cabs"><i className="fa fa-car darkcolor"></i> Pune to Outstations Cabs</Link></li>
// <li><Link to="/pune-to-mahabaleshwar-cab"><i className="fa fa-car darkcolor"></i> Pune to Mahabaleshwar Cab</Link></li>
// <li><Link to="/pune-to-lonavala-cab"><i className="fa fa-car darkcolor"></i> Pune to Lonavala Cab</Link></li>
// <li><Link to="/pune-to-matheran-cabs"><i className="fa fa-car darkcolor"></i> Pune to Matheran Cabs</Link></li>
// <li><Link to="/pune-to-5-jyotirlinga-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to 5 Jyotirlinga Darshan Cab</Link></li>
// <li><Link to="/pune-to-bhimashankar-cab"><i className="fa fa-car darkcolor"></i> Pune to Bhimashankar Cab</Link></li>
// <li><Link to="/pune-to-aurangabad-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Aurangabad Cab Service</Link></li>
// <li><Link to="/pune-to-nashik-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Nashik Cab Service</Link></li>
// <li><Link to="/pune-to-kolhapur-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Kolhapur Cab Service</Link></li>
// <li><Link to="/pune-to-alibaug-cab"><i className="fa fa-car darkcolor"></i> Pune to Alibaug Cab</Link></li>
// <li><Link to="/pune-to-goa-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Service</Link></li>
// <li><Link to="/goa-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Goa to Pune Cabs</Link></li>
// <li><Link to="/pune-to-ashtavinayak-cabs"><i className="fa fa-car darkcolor"></i> Pune to Ashtavinayak Cabs</Link></li>
// <li><Link to="/pune-to-goa-cabs"><i className="fa fa-car darkcolor"></i> Pune to Goa Cabs</Link></li>
// <li><Link to="/pune-to-jyotirlinga-darshan-package"><i className="fa fa-car darkcolor"></i> Pune to Jyotirlinga Darshan Package</Link></li>
// <li><Link to="/pune-to-akkalkot-cabs"><i className="fa fa-car darkcolor"></i> Pune to Akkalkot Cabs</Link></li>
// <li><Link to="/pune-to-pandharpur-cab"><i className="fa fa-car darkcolor"></i> Pune to Pandharpur Cab</Link></li>
// <li><Link to="/pune-to-grishneshwar-jyotirlinga-cab"><i className="fa fa-car darkcolor"></i> Pune to Grishneshwar Jyotirlinga Cab</Link></li>
// <li><Link to="/pune-to-alibag-cab"><i className="fa fa-car darkcolor"></i> Pune to Alibag Cab</Link></li>
// <li><Link to="/pune-to-jyotiba-cab"><i className="fa fa-car darkcolor"></i> Pune to Jyotiba Cab</Link></li>
// <li><Link to="/pune-to-shirdi-cab"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Cab</Link></li>
// <li><Link to="/pune-to-ayodhya-tour-package"><i className="fa fa-car darkcolor"></i> Pune to Ayodhya Tour Package</Link></li>
// <li><Link to="/pune-to-mahabaleshwar-sedan-cab"><i className="fa fa-car darkcolor"></i> Pune to Mahabaleshwar Sedan Cab</Link></li>
// <li><Link to="/pune-to-vidarbha-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Vidarbha Cab Service</Link></li>
// <li><Link to="/pune-to-hyderabad-cab"><i className="fa fa-car darkcolor"></i> Pune to Hyderabad Cab</Link></li>
// <li><Link to="/pune-to-ujjain-cab"><i className="fa fa-car darkcolor"></i> Pune to Ujjain Cab</Link></li>
// <li><Link to="/pune-railway-station-cab-service"><i className="fa fa-car darkcolor"></i> Pune Railway Station Cab Service</Link></li>                    </ul>
//                   </div>
//                 </div>
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//   <ul className="p-0">
                   
                   
                   
                   
// <li><Link to="/cheap-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Cheap Cab Service in Pune</Link></li>
// <li><Link to="/online-cab-booking-pune"><i className="fa fa-car darkcolor"></i> Online Cab Booking Pune</Link></li>
// <li><Link to="/pune-to-bangalore-cab"><i className="fa fa-car darkcolor"></i> Pune to Bangalore Cab</Link></li>
// <li><Link to="/pune-to-gujarat-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Gujarat Cab Service</Link></li>
// <li><Link to="/pune-to-nagpur-cab"><i className="fa fa-car darkcolor"></i> Pune to Nagpur Cab</Link></li>
// <li><Link to="/pune-to-ahmednagar-cab"><i className="fa fa-car darkcolor"></i> Pune to Ahmednagar Cab</Link></li>
// <li><Link to="/pune-to-latur-cab"><i className="fa fa-car darkcolor"></i> Pune to Latur Cab</Link></li>
// <li><Link to="/pune-to-satara-cab"><i className="fa fa-car darkcolor"></i> Pune to Satara Cab</Link></li>
// <li><Link to="/pune-to-sangli-cab"><i className="fa fa-car darkcolor"></i> Pune to Sangli Cab</Link></li>
// <li><Link to="/pune-to-solapur-cab"><i className="fa fa-car darkcolor"></i> Pune to Solapur Cab</Link></li>
// <li><Link to="/pune-airport-cab"><i className="fa fa-car darkcolor"></i> Pune Airport Cab</Link></li>
// <li><Link to="/pune-to-outstation-cabs"><i className="fa fa-car darkcolor"></i> Pune to Outstation Cabs</Link></li>
// <li><Link to="/pune-to-rajasthan-cab"><i className="fa fa-car darkcolor"></i> Pune to Rajasthan Cab</Link></li>
// <li><Link to="/pune-to-sambhajinagar-cab"><i className="fa fa-car darkcolor"></i> Pune to Sambhajinagar Cab</Link></li>
// <li><Link to="/pune-to-dhule-cab"><i className="fa fa-car darkcolor"></i> Pune to Dhule Cab</Link></li>
// <li><Link to="/pune-to-jalna-cab"><i className="fa fa-car darkcolor"></i> Pune to Jalna Cab</Link></li>
// <li><Link to="/pune-to-ashtavinayak-cab"><i className="fa fa-car darkcolor"></i> Pune to Ashtavinayak Cab</Link></li>
// <li><Link to="/pune-to-telangana-cab"><i className="fa fa-car darkcolor"></i> Pune to Telangana Cab</Link></li>
// <li><Link to="/pune-to-indore-cab"><i className="fa fa-car darkcolor"></i> Pune to Indore Cab</Link></li>
// <li><Link to="/pune-taxi-service"><i className="fa fa-car darkcolor"></i> Pune Taxi Service</Link></li>
// <li><Link to="/best-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Best Cab Service in Pune</Link></li>
// <li><Link to="/pune-one-way-cab-service"><i className="fa fa-car darkcolor"></i> Pune One Way Cab Service</Link></li>
// <li><Link to="/pune-local-and-outstation-cab"><i className="fa fa-car darkcolor"></i> Pune Local and Outstation Cab</Link></li>
// <li><Link to="/pune-to-jalgaon-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Jalgaon Cab Service</Link></li>
// <li><Link to="/pune-to-thane-cab"><i className="fa fa-car darkcolor"></i> Pune to Thane Cab</Link></li>
// <li><Link to="/pune-to-panvel-cabs"><i className="fa fa-car darkcolor"></i> Pune to Panvel Cabs</Link></li>
// <li><Link to="/pune-to-nanded-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Nanded Cab Service</Link></li>
// <li><Link to="/pune-to-surat-cab"><i className="fa fa-car darkcolor"></i> Pune to Surat Cab</Link></li>
// <li><Link to="/pune-to-ahmedabad-cab"><i className="fa fa-car darkcolor"></i> Pune to Ahmedabad Cab</Link></li>
// <li><Link to="/pune-to-mahabaleshwar-taxi"><i className="fa fa-car darkcolor"></i> Pune to Mahabaleshwar Taxi</Link></li>
// <li><Link to="/pune-to-igatpuri-taxi"><i className="fa fa-car darkcolor"></i> Pune to Igatpuri Taxi</Link></li>
// <li><Link to="/pune-to-tamhini-ghat-cab"><i className="fa fa-car darkcolor"></i> Pune to Tamhini Ghat Cab</Link></li>
// <li><Link to="/pune-to-trimbakeshwar-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Trimbakeshwar Cab Service</Link></li>
// <li><Link to="/pune-to-jejuri-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Jejuri Cab Service</Link></li>
// <li><Link to="/pune-to-aundha-nagnath-cab"><i className="fa fa-car darkcolor"></i> Pune to Aundha Nagnath Cab</Link></li>
// <li><Link to="/pune-to-konkan-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to Konkan Darshan Cab</Link></li>
// <li><Link to="/best-outstation-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Best Outstation Cab Service in Pune</Link></li>
// <li><Link to="/pune-to-panchgani-cabs"><i className="fa fa-car darkcolor"></i> Pune to Panchgani Cabs</Link></li>
// <li><Link to="/hinjewadi-cab-service"><i className="fa fa-car darkcolor"></i> Hinjewadi Cab Service</Link></li>
// <li><Link to="/cab-service-in-kharadi"><i className="fa fa-car darkcolor"></i> Cab Service in Kharadi</Link></li>
// <li><Link to="/cab-service-in-wagholi"><i className="fa fa-car darkcolor"></i> Cab Service in Wagholi</Link></li>
// <li><Link to="/cab-service-in-mundhwa"><i className="fa fa-car darkcolor"></i> Cab Service in Mundhwa</Link></li>
// <li><Link to="/cab-service-in-kalyani-nagar"><i className="fa fa-car darkcolor"></i> Cab Service in Kalyani Nagar</Link></li>
// <li><Link to="/cab-service-in-kothrud"><i className="fa fa-car darkcolor"></i> Cab Service in Kothrud</Link></li>
// <li><Link to="/pune-to-khatu-shyam-tour-package"><i className="fa fa-car darkcolor"></i> Pune to Khatu Shyam Tour Package</Link></li>
// <li><Link to="/pune-to-jaisalmer-tour-package"><i className="fa fa-car darkcolor"></i> Pune to Jaisalmer Tour Package</Link></li>
// <li><Link to="/pune-airport-cab-service"><i className="fa fa-car darkcolor"></i> Pune Airport Cab Service</Link></li>
// <li><Link to="/cab-service-in-lohegaon"><i className="fa fa-car darkcolor"></i> Cab Service in Lohegaon</Link></li>
// <li><Link to="/ertiga-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga On Rent in Pune</Link></li>
// <li><Link to="/ertiga-hire-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga Hire in Pune</Link></li>
// <li><Link to="/sedan-cab-service"><i className="fa fa-car darkcolor"></i> Sedan Cab Service</Link></li>
// <li><Link to="/hyundai-xcent-cabs-in-pune"><i className="fa fa-car darkcolor"></i> Hyundai Xcent Cabs in Pune</Link></li>
// <li><Link to="/swift-dzire-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Swift Dzire On Rent in Pune</Link></li>
// <li><Link to="/aura-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Aura Cab Service in Pune</Link></li>
// <li><Link to="/pune-darshan-sedan-cab-booking"><i className="fa fa-car darkcolor"></i> Pune Darshan Sedan Cab Booking</Link></li>
// <li><Link to="/pune-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Cabs</Link></li>
// <li><Link to="/pune-to-mumbai-airport-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Cab</Link></li>
// <li><Link to="/pune-to-mumbai-international-airport-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai International Airport Cab</Link></li>                    </ul>
//                   </div>
//                 </div>
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//                     <ul className="p-0">
// <li><Link to="/pune-to-mumbai-one-way-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai One Way Cab</Link></li>
// <li><Link to="/pune-mumbai-car-hire"><i className="fa fa-car darkcolor"></i> Pune Mumbai Car Hire</Link></li>
// <li><Link to="/pune-to-mumbai-taxi-fare"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Taxi Fare</Link></li>
// <li><Link to="/pune-to-mumbai-online-cab-booking"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Online Cab Booking</Link></li>
// <li><Link to="/pimpri-chinchwad-to-mumbai-cab"><i className="fa fa-car darkcolor"></i> Pimpri Chinchwad to Mumbai Cab</Link></li>
// <li><Link to="/baner-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Baner to Mumbai Cabs</Link></li>
// <li><Link to="/hinjewadi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Hinjewadi to Mumbai Cabs</Link></li>
// <li><Link to="/pimple-saudagar-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Pimple Saudagar to Mumbai Cab Service</Link></li>
// <li><Link to="/wakad-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Wakad to Mumbai Cabs</Link></li>
// <li><Link to="/hadapsar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Hadapsar to Mumbai Cabs</Link></li>
// <li><Link to="/kalyani-nagar-to-mumbai-taxi"><i className="fa fa-car darkcolor"></i> Kalyani Nagar to Mumbai Taxi</Link></li>
// <li><Link to="/koregaon-park-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Koregaon Park to Mumbai Cabs</Link></li>
// <li><Link to="/kothrud-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kothrud to Mumbai Cabs</Link></li>
// <li><Link to="/kharadi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kharadi to Mumbai Cabs</Link></li>
// <li><Link to="/shivajinagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Shivajinagar to Mumbai Cabs</Link></li>
// <li><Link to="/pune-to-mumbai-ertiga-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Ertiga Cab</Link></li>
// <li><Link to="/pune-to-mumbai-sedan-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Sedan Cab</Link></li>
// <li><Link to="/kondhwa-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kondhwa to Mumbai Cabs</Link></li>
// <li><Link to="/viman-nagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Viman Nagar to Mumbai Cabs</Link></li>
// <li><Link to="/katraj-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Katraj to Mumbai Cab Service</Link></li>
// <li><Link to="/pune-station-to-mumbai-cabs-service"><i className="fa fa-car darkcolor"></i> Pune Station to Mumbai Cabs Service</Link></li>
// <li><Link to="/boat-club-road-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Boat Club Road to Mumbai Cabs</Link></li>
// <li><Link to="/vishrantwadi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Vishrantwadi to Mumbai Cabs</Link></li>
// <li><Link to="/alandi-to-mumbai-cabs-service"><i className="fa fa-car darkcolor"></i> Alandi to Mumbai Cabs Service</Link></li>
// <li><Link to="/wagholi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Wagholi to Mumbai Cabs</Link></li>
// <li><Link to="/cab-service-in-pimpri-chinchwad"><i className="fa fa-car darkcolor"></i> Cab Service in Pimpri Chinchwad</Link></li>
// <li><Link to="/cheapest-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Cheapest Cab Service in Pune</Link></li>
// <li><Link to="/pune-to-mumbai-round-trip-cab-fare"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Round Trip Cab Fare</Link></li>
// <li><Link to="/pune-to-mumbai-cab-booking"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Cab Booking</Link></li>
// <li><Link to="/book-cab-from-pune-to-mumbai"><i className="fa fa-car darkcolor"></i> Book Cab from Pune to Mumbai</Link></li>
// <li><Link to="/pune-to-navi-mumbai-airport-cab"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai Airport Cab</Link></li>
// <li><Link to="/pune-to-navi-mumbai-cab"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai Cab</Link></li>
// <li><Link to="/pune-to-navi-mumbai-innova-crysta"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai Innova Crysta</Link></li>
// <li><Link to="/pune-to-mumbai-airport-drop-innova"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Drop Innova</Link></li>
// <li><Link to="/pune-mulund-cab-service"><i className="fa fa-car darkcolor"></i> Pune Mulund Cab Service</Link></li>
// <li><Link to="/pune-to-mumbai-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Darshan Cab</Link></li>
// <li><Link to="/pune-to-mumbai-darshan-package"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Darshan Package</Link></li>
// <li><Link to="/pune-to-dadar-cab"><i className="fa fa-car darkcolor"></i> Pune to Dadar Cab</Link></li>
// <li><Link to="/pune-to-bandra-cab"><i className="fa fa-car darkcolor"></i> Pune to Bandra Cab</Link></li>
// <li><Link to="/pune-to-vasai-virar-cab"><i className="fa fa-car darkcolor"></i> Pune to Vasai & Virar Cab</Link></li>
// <li><Link to="/pune-to-powai-cab"><i className="fa fa-car darkcolor"></i> Pune to Powai Cab</Link></li>
// <li><Link to="/pune-mumbai-taxi-service"><i className="fa fa-car darkcolor"></i> Pune Mumbai Taxi Service</Link></li>
// <li><Link to="/one-way-cab-pune-to-mumbai"><i className="fa fa-car darkcolor"></i> One Way Cab Pune to Mumbai</Link></li>
// <li><Link to="/pune-to-mira-road-cab"><i className="fa fa-car darkcolor"></i> Pune to Mira Road Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-return-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Return Cab</Link></li>
// <li><Link to="/pune-to-borivali-cab"><i className="fa fa-car darkcolor"></i> Pune to Borivali Cab</Link></li>
// <li><Link to="/pune-to-kalyan-cab"><i className="fa fa-car darkcolor"></i> Pune to Kalyan Cab</Link></li>
// <li><Link to="/taxi-from-pune-to-mumbai-airport"><i className="fa fa-car darkcolor"></i> Taxi From Pune to Mumbai Airport</Link></li>
// <li><Link to="/pune-to-mumbai-airport-ertiga-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Ertiga Cab</Link></li>
// <li><Link to="/best-cab-service-pune-to-mumbai"><i className="fa fa-car darkcolor"></i> Best Cab Service Pune to Mumbai</Link></li>
// <li><Link to="/pune-airport-to-mumbai-airport-cab"><i className="fa fa-car darkcolor"></i> Pune Airport to Mumbai Airport Cab</Link></li></ul>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer Bottom */}
//       <div className="footer-bottom">
//         <div className="container">
//           <div className="copyright">
//             <div className="row align-items-center row-gap-3 text-center">
//               <div className="col-12">
//                   <p className="copyright-text text-white">
//               All Rights Reserved &copy;  <span className="darkcolorrr">Yatra Setu Cabs</span> <span id="date">{new Date().getFullYear()}</span>{' '}
//                 <span href="#"> Developed By </span> <a href="https://www.dexterintelligence.com/" className='d-inline' target="_blank" rel="noopener noreferrer">
//                 <span className="darkcolorrr">&nbsp;Dexter Intelligence</span>
//               </a> | Hosted By <a href="https://www.urvahosting.com/" className='d-inline ' target="_blank" rel="noopener noreferrer">
//                 <span className="darkcolorrr">&nbsp;Urva Hosting</span>
//               </a>
//               </p>
//               </div>
              
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


