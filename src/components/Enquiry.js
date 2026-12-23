import React, { useState } from "react";
import "./Enquiry.css";

const WHATSAPP_NUMBER = "917414947373";
const contact = {
  name: "Yatra Setu Cabs",
  phone: "+91 7414947373",
  phoneLink: "tel:+917414947373",
  email: "booking@yatrasetucabs.com",
  website: "https://www.yatrasetucabs.com/",
  address: "Sr. No. 24, Kalptaru Apartment, Dhankawdi, Pune, Maharashtra, India.",
  map: "https://maps.app.goo.gl/Pemsqpz2586Ruf7r6"
};
const initialFormData = { fullname: "", email: "", phone: "", vehicle: "", pickup: "", drop: "", triptype: "Outstation Trip", date: "", time: "", returnDate: "", passengers: "1-4", message: "" };
const vehicleGroups = [
  { label: "SUV / MUV / MPV Cars", vehicles: ["Maruti Ertiga", "Toyota Innova", "Toyota Innova Crysta", "Toyota Innova Hycross"] },
  { label: "Other Vehicle Requirements", vehicles: ["Sedan Car - Subject to Availability", "Tempo Traveller - Subject to Availability", "Force Urbania - Subject to Availability", "Mini Bus - Subject to Availability", "Other Vehicle"] }
];
const tripTypes = ["Outstation Trip", "One Way Trip", "Round Trip", "Pune Local", "Mumbai Local", "Pune to Mumbai Cab", "Mumbai to Pune Cab", "Mumbai - Pune - Mumbai Round Trip", "Pune - Mumbai - Pune Round Trip", "Pune Airport Transfer", "Mumbai Airport Transfer", "Navi Mumbai Airport Transfer", "Mumbai Outstation Trip", "Pune Outstation Trip", "Corporate Travel", "Monthly Car Rental", "Family Tour", "Wedding Travel", "Pilgrimage / Darshan", "Maharashtra Tour", "Goa Tour", "Pan India Cab Service"];
const passengerOptions = ["1-4", "5-6", "7", "8-12", "13-17", "18-26", "27-50", "50+"];
const travelBenefits = [
  { icon: "fas fa-car-side", title: "Choose Your Comfortable Ride", description: "Enquire about Ertiga, Innova, Crysta, Hycross and other suitable vehicle options." },
  { icon: "fas fa-route", title: "Explore Beyond Pune", description: "Plan trips across Maharashtra, Goa and other destinations in India." },
  { icon: "fas fa-plane-departure", title: "Convenient Airport Transfers", description: "Request pickup and drop services for Pune, Mumbai and Navi Mumbai airports." },
  { icon: "fab fa-whatsapp", title: "Direct Booking Enquiries", description: "Share your complete journey requirements with our team on WhatsApp." },
  { icon: "fas fa-headset", title: "Personalized Travel Assistance", description: "Request availability, vehicle photos, package inclusions and rental quotations." }
];
const getTodayLocal = () => { const now = new Date(); return [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-"); };
const formatDate = date => date ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {day:"2-digit",month:"long",year:"numeric"}) : "Not Specified";
const FormField = ({name,label,type="text",value,onChange,required=false,children,...props}) => (
  <div className="col-12 col-md-6"><div className="nt-enquiry-field">
    <label htmlFor={`nt-enquiry-${name}`}>{label}{required && <span> *</span>}</label>
    {children ? <select id={`nt-enquiry-${name}`} {...{name,value,onChange,required}} {...props}>{children}</select> : <input id={`nt-enquiry-${name}`} {...{name,type,value,onChange,required}} {...props}/>}
  </div></div>
);
const GroupHeading = ({icon,title,description,number}) => <div className="nt-enquiry-group-heading"><div className="nt-enquiry-group-icon"><i className={icon} aria-hidden="true"/></div><div><h3>{title}</h3><p>{description}</p></div><span className="nt-enquiry-step">{number}</span></div>;

export default function Enquiry() {
  const [formData,setFormData] = useState(initialFormData);
  const [status,setStatus] = useState("");
  const isRoundTrip = /round trip/i.test(formData.triptype);
  const handleChange = e => {
    const {name,value} = e.target;
    setFormData(prev => {
      const updated = {...prev,[name]:name === "phone" ? value.replace(/\D/g,"").slice(0,10) : value};
      if ((name === "date" && updated.returnDate && updated.returnDate < value) || (name === "triptype" && !/round trip/i.test(value))) updated.returnDate = "";
      return updated;
    });
    setStatus("");
  };
  const handleSubmit = e => {
    e.preventDefault();
    const phone = formData.phone.replace(/\D/g,"");
    if (!formData.fullname.trim()) return setStatus("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) return setStatus("Please enter a valid email address.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setStatus("Please enter a valid 10-digit Indian mobile number.");
    if (!formData.vehicle) return setStatus("Please select your preferred vehicle.");
    if (!formData.pickup.trim()) return setStatus("Please enter your pickup location.");
    if (!formData.drop.trim()) return setStatus("Please enter your drop location.");
    if (!formData.date || formData.date < getTodayLocal()) return setStatus("Please select today or a future travel date.");
    if (formData.time && new Date(`${formData.date}T${formData.time}`) < new Date()) return setStatus("Please select a future pickup time.");
    if (isRoundTrip && (!formData.returnDate || formData.returnDate < formData.date)) return setStatus("Please select a valid return date.");
    const formattedTime = formData.time ? new Date(`${formData.date}T${formData.time}`).toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",hour12:true}) : "Not Specified";
    const whatsappMessage = [
      "🚖 *NEW CAB BOOKING ENQUIRY*", "*YATRA SETU CABS*", "━━━━━━━━━━━━━━━━━━━━", "", "👤 *CUSTOMER INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`, `Mobile Number: +91 ${phone}`, `Email: ${formData.email.trim()}`, "",
      "🚘 *VEHICLE REQUIREMENTS*", `Selected Vehicle: ${formData.vehicle}`, `Number of Passengers: ${formData.passengers}`, "",
      "📍 *JOURNEY INFORMATION*", `Pickup Location: ${formData.pickup.trim()}`, `Drop Location: ${formData.drop.trim()}`, `Trip Type: ${formData.triptype}`, `Travel Date: ${formatDate(formData.date)}`, `Pickup Time: ${formattedTime}`,
      ...(isRoundTrip ? [`Return Date: ${formatDate(formData.returnDate)}`] : []), "", "📝 *ADDITIONAL REQUIREMENTS*", formData.message.trim() || "No additional requirements", "", "Hello Yatra Setu Cabs Team,", "Please confirm vehicle availability and share your travel quotation, rate card, vehicle photos and applicable booking charges.", "Thank you!", "━━━━━━━━━━━━━━━━━━━━", "🌐 www.yatrasetucabs.com"
    ].join("\n");
    setStatus("");
    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
  };
  const fieldProps = name => ({name,value:formData[name],onChange:handleChange});
  return <main className="nt-enquiry-page">
    <section className="nt-enquiry-hero"><div className="container"><div className="nt-enquiry-hero-content">
      <span className="nt-enquiry-eyebrow"><i className="fas fa-taxi"/> YATRA SETU CABS · YOUR TRAVEL PARTNER</span>
      <h1>Online Cab <span>Enquiry</span></h1><p>Plan your next journey with Yatra Setu Cabs. Request a personalized quotation for local rides, airport transfers, corporate travel and outstation cab services from Pune.</p>
      <div className="nt-enquiry-breadcrumb"><a href="/"><i className="fas fa-home"/> Home</a><i className="fas fa-angle-right"/><strong>Enquiry</strong></div>
    </div></div></section>
    <section className="nt-enquiry-section"><div className="container">
      <div className="nt-enquiry-heading"><span>LET'S PLAN YOUR NEXT JOURNEY</span><h2>Request Your <em>Travel Quotation</em></h2><div className="nt-enquiry-heading-line"/><p>Share your preferred vehicle, travel dates and destination with Yatra Setu Cabs. Our booking team will help you explore suitable travel options and rental quotations.</p></div>
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-4"><aside className="nt-enquiry-sidebar">
          <div className="nt-enquiry-logo"><img src="/images/logo.jpg" alt="Yatra Setu Cabs"/></div><span className="nt-enquiry-sidebar-label">YOUR TRAVEL PARTNER</span><h2>Every Journey Starts <span>With a Plan.</span></h2><p className="nt-enquiry-sidebar-desc">From city rides to long-distance tours, plan your transportation with Yatra Setu Cabs according to your travel needs.</p>
          <div className="nt-enquiry-benefits">{travelBenefits.map(benefit => <div className="nt-enquiry-benefit" key={benefit.title}><div className="nt-enquiry-benefit-icon"><i className={benefit.icon} aria-hidden="true"/></div><div><h3>{benefit.title}</h3><p>{benefit.description}</p></div></div>)}</div>
          <div className="nt-enquiry-contact"><span>NEED BOOKING ASSISTANCE?</span><a href={contact.phoneLink}><i className="fas fa-phone-alt"/> {contact.phone}</a><a href={`mailto:${contact.email}`}><i className="fas fa-envelope"/> {contact.email}</a><a href={contact.website} target="_blank" rel="noopener noreferrer"><i className="fas fa-globe"/> www.yatrasetucabs.com</a></div>
          <div className="nt-enquiry-address"><i className="fas fa-map-marker-alt"/><div><strong>{contact.name}</strong><address>{contact.address}</address><a href={contact.map} target="_blank" rel="noopener noreferrer">Get Directions <i className="fas fa-arrow-right"/></a></div></div>
        </aside></div>
        <div className="col-12 col-lg-8"><div className="nt-enquiry-form-card">
          <div className="nt-enquiry-form-header"><span>ONLINE CAB BOOKING ENQUIRY</span><h2>Book Your Preferred Cab</h2><p>Complete the form and share your journey requirements directly with Yatra Setu Cabs on WhatsApp.</p></div>
          <form onSubmit={handleSubmit}>
            <GroupHeading number="01" icon="fas fa-user" title="Personal Information" description="Enter your contact and vehicle details"/>
            <div className="row g-3">
              <FormField {...fieldProps("fullname")} label="Full Name" placeholder="Enter your full name" autoComplete="name" maxLength={100} required/>
              <FormField {...fieldProps("email")} label="Email Address" type="email" placeholder="Enter your email address" autoComplete="email" maxLength={150} required/>
              <FormField {...fieldProps("phone")} label="Mobile Number" type="tel" placeholder="10-digit mobile number" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} required/>
              <FormField {...fieldProps("vehicle")} label="Select Vehicle" required><option value="">Choose Your Preferred Vehicle</option>{vehicleGroups.map(group => <optgroup key={group.label} label={group.label}>{group.vehicles.map(vehicle => <option key={vehicle} value={vehicle}>{vehicle}</option>)}</optgroup>)}</FormField>
            </div>
            <GroupHeading number="02" icon="fas fa-map-marked-alt" title="Journey Information" description="Pickup, destination and travel schedule"/>
            <div className="row g-3">
              <FormField {...fieldProps("pickup")} label="Pickup Location" placeholder="Enter pickup location" maxLength={200} required/>
              <FormField {...fieldProps("drop")} label="Drop Location" placeholder="Enter destination" maxLength={200} required/>
              <FormField {...fieldProps("triptype")} label="Trip Type" required>{tripTypes.map(type => <option key={type} value={type}>{type}</option>)}</FormField>
              <FormField {...fieldProps("passengers")} label="Number of Passengers" required>{passengerOptions.map(option => <option key={option} value={option}>{option.replace("-"," - ")} Passengers</option>)}</FormField>
              <FormField {...fieldProps("date")} label="Travel Date" type="date" min={getTodayLocal()} required/>
              <FormField {...fieldProps("time")} label="Pickup Time" type="time"/>
              {isRoundTrip && <FormField {...fieldProps("returnDate")} label="Return Date" type="date" min={formData.date || getTodayLocal()} required/>}
            </div>
            <GroupHeading number="03" icon="fas fa-comment-dots" title="Additional Requirements" description="Share your travel preferences"/>
            <div className="nt-enquiry-field"><label htmlFor="nt-enquiry-message">Message / Special Requirements</label><textarea id="nt-enquiry-message" name="message" rows={5} placeholder="Share your trip duration, sightseeing plans, additional stops, luggage details or special travel requirements..." value={formData.message} onChange={handleChange} maxLength={2000}/></div>
            {status && <div className="nt-enquiry-error" role="alert"><i className="fas fa-exclamation-circle"/> {status}</div>}
            <div className="nt-enquiry-submit-area"><button type="submit" className="nt-enquiry-submit-btn"><i className="fab fa-whatsapp"/> Send Enquiry on WhatsApp <i className="fas fa-arrow-right"/></button><p className="nt-enquiry-submit-note"><i className="fas fa-info-circle"/> WhatsApp will open with your booking details. Review the message and press Send. Vehicle availability and reservations are subject to confirmation by Yatra Setu Cabs.</p><a href={contact.phoneLink} className="nt-enquiry-call-link"><i className="fas fa-phone-alt"/> Or Call: {contact.phone}</a></div>
          </form>
        </div></div>
      </div>
      <div className="nt-enquiry-network"><div className="nt-enquiry-network-heading"><i className="fas fa-map-marked-alt"/><div><h3>Our Popular Travel Destinations</h3><p>Maharashtra, Goa & Pan India Cab Services</p></div></div><div className="nt-enquiry-destinations">{["Pune","Mumbai","Nashik","Kolhapur","Goa","Chhatrapati Sambhajinagar","Shirdi","Mahabaleshwar","Lonavala","Pan India"].map(city => <span key={city}><i className="fas fa-map-marker-alt"/> {city}</span>)}</div></div>
    </div></section>
  </main>;
}
