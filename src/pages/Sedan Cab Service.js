import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Sedancabservice() {



const cardData = {

keyword: "Sedan Cab Service",

headingDescription: "For passengers who prefer economical fares, comfortable seating and convenient private transportation, Sedan Cab Service in Pune from Yatra Setu Cabs offers flexible travel solutions for everyday journeys and extended road trips. Choose from popular sedan models such as Maruti Suzuki Dzire, Hyundai Aura and Honda Amaze, subject to availability, for airport transfers, corporate meetings, family outings and outstation vacations. Sedan rentals are particularly suitable for individual travelers, couples and small families seeking practical transportation without hiring a larger vehicle. Request doorstep pickups across Hinjewadi, Kharadi, Baner, Wakad, Hadapsar, Kothrud, Viman Nagar and Pimpri Chinchwad. From short city journeys to Mumbai Airport transfers and religious tours across Maharashtra, Yatra Setu Cabs offers personalized one-way and round-trip packages, convenient online booking assistance and transparent rental quotations.",

topPlaces: [

{

title: "Pune to Mumbai Airport Sedan Cab",

description: "Travel directly to Mumbai International Airport with economical sedan transportation from Pune. Coordinate convenient residential pickups, terminal-specific drops and departure schedules according to flight timings, luggage requirements and anticipated expressway traffic."

},

{

title: "Pune to Panchgani Sedan Cab",

description: "Enjoy a peaceful hill station getaway with private sedan transportation to Panchgani. Explore Table Land, Sydney Point, strawberry farms and nearby Mahabaleshwar attractions with flexible sightseeing schedules designed for couples and small families."

},

{

title: "Pune to Shani Shingnapur Sedan Cab",

description: "Plan a devotional journey to Shri Shani Shingnapur Temple with economical sedan rentals from Pune. Combine optional Shirdi Sai Baba darshan and nearby religious destinations according to your preferred pilgrimage schedule and travel duration."

},

{

title: "Pune to Kashid Beach Sedan Cab",

description: "Escape to the beautiful Konkan coastline with a private sedan journey to Kashid Beach. Discover peaceful seaside surroundings, nearby Murud attractions and comfortable coastal resort stays through customized transportation for couples and small families."

},

{

title: "Pune to Solapur Sedan Cab",

description: "Connect Pune with Solapur's commercial establishments, textile markets and religious attractions through economical sedan transportation. Arrange personalized vehicle rentals for business appointments, family visits and optional Shri Siddheshwar Temple darshan."

},

{

title: "Pune to Saptashrungi Devi Temple Sedan Cab",

description: "Seek blessings at Shri Saptashrungi Devi Temple near Vani in Nashik district with personalized sedan transportation. Include optional Trimbakeshwar Jyotirlinga darshan and Panchavati sightseeing within a practical family pilgrimage itinerary."

},

{

title: "Pune to Chiplun Sedan Cab",

description: "Discover Chiplun's scenic Vashishti River surroundings, peaceful countryside and spiritual attractions with private sedan transportation. Customize your Konkan journey with Shri Parshuram Temple visits, accommodation transfers and selected nearby sightseeing destinations."

},

{

title: "Pune to Vadodara Sedan Cab",

description: "Arrange economical interstate transportation to Vadodara for professional assignments, family visits and cultural exploration. Discover Laxmi Vilas Palace, Sayaji Garden and nearby commercial destinations with personalized chauffeur-driven sedan rental arrangements."

},

{

title: "Pune to Wai Dhom Dam Sedan Cab",

description: "Explore Wai's historic temples, scenic Krishna River surroundings and peaceful Dhom Dam landscapes with a private sedan rental. Customize a refreshing weekend itinerary covering cultural attractions, countryside photography and nearby Panchgani sightseeing."

},

{

title: "Pune to Ganagapur Sedan Cab",

description: "Embark on a spiritual journey to Shri Dattatreya Nirgun Paduka Temple in Ganagapur with economical sedan transportation. Combine optional Akkalkot Swami Samarth darshan and personalized accommodation transfers according to your devotional itinerary."

}

],

services: [

{

name: "Sedan Cab Service",

description: "Sedan Cab Service from Yatra Setu Cabs provides private chauffeur-driven transportation for individual passengers, couples and small families. Explore economical vehicle rentals for everyday commuting, airport connectivity, business appointments and customized outstation journeys."

},

{

name: "Sedan Cab Service in Pune",

description: "Choose Sedan Cab Service in Pune for comfortable city transportation, family outings and long-distance road trips. Popular sedan models offer practical seating and luggage space for passengers seeking economical private transportation across Pune and neighboring cities."

},

{

name: "Sedan Taxi Service Pune",

description: "Simplify scheduled journeys with Sedan Taxi Service Pune for medical appointments, shopping trips, corporate meetings and residential transfers. Request personalized pickup arrangements and destination-specific rental quotations according to your preferred travel schedule."

},

{

name: "Sedan Cab Booking Pune",

description: "Complete your Sedan Cab Booking Pune enquiry by sharing your pickup address, destination, travel date and passenger count. Yatra Setu Cabs assists with vehicle selection, fare quotations and advance reservations for local and outstation transportation."

},

{

name: "Sedan Cab Hire Pune",

description: "Explore Sedan Cab Hire Pune for short-duration city rentals, full-day sightseeing and extended intercity journeys. Customize chauffeur-driven transportation according to rental duration, journey distance and preferred sightseeing or business destinations."

},

{

name: "Sedan Taxi Booking Pune",

description: "Reserve your transportation in advance through Sedan Taxi Booking Pune for airport departures, family functions and professional commitments. Confirm vehicle availability, pickup schedules and applicable rental charges before finalizing your journey."

},

{

name: "Sedan Outstation Cab Pune",

description: "Discover destinations beyond the city with Sedan Outstation Cab Pune for weekend holidays, religious tours and business travel. Choose flexible rental arrangements covering popular destinations such as Mumbai, Shirdi, Nashik, Lonavala and Mahabaleshwar."

},

{

name: "Sedan Airport Cab Pune",

description: "Arrange Sedan Airport Cab Pune for convenient domestic and international flight transfers. Coordinate residential pickups, hotel transfers and terminal drops according to flight schedules, passenger requirements, luggage accommodation and anticipated traffic conditions."

},

{

name: "Sedan One Way Cab Pune",

description: "Choose Sedan One Way Cab Pune for direct intercity drops, hometown visits and independent onward journeys. Request destination-specific rental quotations without reserving passenger return transportation, subject to applicable one-way billing conditions."

},

{

name: "Sedan Round Trip Cab Pune",

description: "Organize complete onward and return transportation with Sedan Round Trip Cab Pune for family vacations, religious journeys and professional appointments. Customize sightseeing stops, agreed waiting arrangements and return schedules according to your itinerary."

},

{

name: "AC Sedan Cab Pune",

description: "Enjoy air-conditioned transportation with AC Sedan Cab Pune for daily commuting, airport transfers and extended highway journeys. Request comfortable sedan vehicles with practical passenger seating and convenient luggage accommodation according to vehicle availability."

},

{

name: "Online Sedan Cab Booking Pune",

description: "Simplify advance reservations through Online Sedan Cab Booking Pune for personal journeys, corporate transportation and family holidays. Submit your travel requirements to receive personalized fare quotations and confirm convenient pickup arrangements with Yatra Setu Cabs."

},

{

name: "Corporate Sedan Cab Pune",

description: "Meet professional transportation requirements with Corporate Sedan Cab Pune for executive transfers, client appointments and employee travel. Customize chauffeur-driven sedan rentals covering business hotels, IT parks, industrial establishments and scheduled corporate meetings."

},

{

name: "Affordable Sedan Cab Pune",

description: "Manage transportation expenses with Affordable Sedan Cab Pune for individual travelers, couples and small families. Compare economical rental quotations based on journey distance, travel duration, applicable driver allowances and additional transportation charges."

},

{

name: "Luxury Sedan Cab Pune",

description: "Explore Luxury Sedan Cab Pune for executive transportation, special occasions and premium airport transfers. Request available premium sedan categories according to preferred comfort, vehicle specifications, passenger requirements and personalized rental arrangements."

},

{

name: "Sedan Tourist Cab Pune",

description: "Discover Maharashtra's cultural heritage, scenic hill stations and religious attractions with Sedan Tourist Cab Pune. Customize private sightseeing transportation for couples and small families with flexible itineraries, convenient hotel transfers and personalized departure schedules."

},

{

name: "Private Sedan Taxi Pune",

description: "Enjoy independent transportation with Private Sedan Taxi Pune for personal appointments, family visits and customized outstation journeys. Reserve a dedicated chauffeur-driven vehicle according to your preferred pickup address, destination and travel requirements."

},

{

name: "Local Sedan Cab Service Pune",

description: "Connect Pune's residential neighborhoods, commercial districts, educational institutions and healthcare facilities through Local Sedan Cab Service Pune. Arrange flexible city transportation for shopping trips, medical appointments, business meetings and personalized local sightseeing."

},

{

name: "Sedan Cab Service in Hinjewadi Pune",

description: "Travel conveniently between Hinjewadi's technology parks, residential townships and business establishments with Sedan Cab Service in Hinjewadi Pune. Arrange economical transportation for office appointments, airport journeys and weekend outstation trips."

},

{

name: "Sedan Cab Service in Kharadi Pune",

description: "Connect EON IT Park, World Trade Center and surrounding residential communities with Sedan Cab Service in Kharadi Pune. Request private transportation for corporate meetings, airport transfers, everyday commuting and customized intercity journeys."

},

{

name: "Sedan Cab Service in Hadapsar Pune",

description: "Explore convenient transportation with Sedan Cab Service in Hadapsar Pune for residential pickups, professional commitments and family outings. Arrange flexible city and outstation rentals covering Amanora Park Town, Magarpatta and neighboring commercial destinations."

},

{

name: "Sedan Cab Service in Baner Pune",

description: "Arrange private transportation from Baner's residential societies, corporate offices and commercial establishments with Sedan Cab Service in Baner Pune. Choose economical rentals for airport transfers, professional meetings and personalized weekend holidays."

},

{

name: "Sedan Cab Service in Wakad Pune",

description: "Simplify daily transportation and long-distance travel with Sedan Cab Service in Wakad Pune. Request convenient doorstep pickups for airport departures, business appointments, family visits and flexible one-way or round-trip outstation journeys."

},

{

name: "Sedan Cab Service in Pimpri Chinchwad",

description: "Connect PCMC's residential neighborhoods, manufacturing facilities and commercial establishments with Sedan Cab Service in Pimpri Chinchwad. Arrange economical private transportation for industrial visits, family outings, airport transfers and customized pilgrimage journeys."

},

{

name: "Sedan Cab Service in Viman Nagar Pune",

description: "Enjoy convenient airport connectivity and business transportation with Sedan Cab Service in Viman Nagar Pune. Request personalized vehicle pickups from hotels, residential communities, educational institutions and corporate establishments for local or outstation journeys."

},

{

name: "Sedan Cab Service in Kothrud Pune",

description: "Meet everyday transportation requirements with Sedan Cab Service in Kothrud Pune for families, students and senior citizens. Arrange convenient pickups across Paud Road, Ideal Colony, Mayur Colony and nearby residential neighborhoods."

},

{

name: "Sedan Cab Service in Magarpatta Pune",

description: "Organize professional and personal transportation with Sedan Cab Service in Magarpatta Pune for corporate employees, visiting executives and township residents. Customize economical sedan rentals for airport connectivity, scheduled meetings and extended intercity travel."

},

{

name: "Sedan Cab Service in Wagholi Pune",

description: "Connect Wagholi's expanding residential communities and Pune Nagar Road establishments with Sedan Cab Service in Wagholi Pune. Arrange private transportation for airport transfers, Ranjangaon MIDC appointments, family visits and personalized outstation vacations."

}

],

tableData: [

["Sedan Cab Service"],

["Sedan Cab Service in Pune"],

["Sedan Taxi Service Pune"],

["Sedan Cab Booking Pune"],

["Sedan Cab Hire Pune"],

["Sedan Taxi Booking Pune"],

["Sedan Outstation Cab Pune"],

["Sedan Airport Cab Pune"],

["Sedan One Way Cab Pune"],

["Sedan Round Trip Cab Pune"],

["AC Sedan Cab Pune"],

["Online Sedan Cab Booking Pune"],

["Corporate Sedan Cab Pune"],

["Affordable Sedan Cab Pune"],

["Luxury Sedan Cab Pune"],

["Sedan Tourist Cab Pune"],

["Private Sedan Taxi Pune"],

["Local Sedan Cab Service Pune"],

["Sedan Cab Service in Hinjewadi Pune"],

["Sedan Cab Service in Kharadi Pune"],

["Sedan Cab Service in Hadapsar Pune"],

["Sedan Cab Service in Baner Pune"],

["Sedan Cab Service in Wakad Pune"],

["Sedan Cab Service in Pimpri Chinchwad"],

["Sedan Cab Service in Viman Nagar Pune"],

["Sedan Cab Service in Kothrud Pune"],

["Sedan Cab Service in Magarpatta Pune"],

["Sedan Cab Service in Wagholi Pune"]

],

whychoose: [

{

WhyChooseheading: "Economical Sedan Rental Packages",

WhyChoosedescription: "Choose budget-conscious sedan transportation for everyday journeys, airport transfers and extended outstation trips without paying for unnecessary larger vehicle capacity."

},

{

WhyChooseheading: "Popular Sedan Vehicle Choices",

WhyChoosedescription: "Explore Maruti Dzire, Hyundai Aura, Honda Amaze and other available sedan models according to your passenger requirements and preferred travel comfort."

},

{

WhyChooseheading: "Ideal for Couples and Small Families",

WhyChoosedescription: "Enjoy private transportation with practical seating and luggage accommodation for romantic holidays, small-family vacations, religious journeys and personalized weekend excursions."

},

{

WhyChooseheading: "Dedicated Business Travel Solutions",

WhyChoosedescription: "Arrange professional sedan transportation for corporate meetings, executive appointments, client visits and scheduled journeys across Pune's prominent technology and industrial corridors."

},

{

WhyChooseheading: "Extensive Neighborhood Pickup Coverage",

WhyChoosedescription: "Request convenient sedan pickups across Kothrud, Wagholi, Hinjewadi, Kharadi, Baner, Wakad, Hadapsar, Viman Nagar, Magarpatta and Pimpri Chinchwad."

},

{

WhyChooseheading: "Independent Private Taxi Rentals",

WhyChoosedescription: "Reserve a dedicated chauffeur-driven sedan for personal journeys with flexible departure schedules, preferred destination stops and customized local or outstation itineraries."

},

{

WhyChooseheading: "Convenient Short and Long Journeys",

WhyChoosedescription: "Customize sedan transportation for quick city appointments, full-day sightseeing, airport connectivity and extended interstate journeys according to your travel requirements."

},

{

WhyChooseheading: "Straightforward Sedan Fare Quotations",

WhyChoosedescription: "Understand applicable kilometer rates, rental duration, driver allowances, toll expenses and additional transportation charges with Yatra Setu Cabs before confirming your booking."

}

]

};

const faqData = [
{
question: "Why is Sedan Cab Service in Pune a practical choice for everyday and outstation travel?",
answer: "Sedan cab rental offers economical transportation, comfortable seating, air-conditioned interiors, and convenient luggage space. Yatra Setu Cabs offers personalized sedan taxi packages for local journeys, airport transfers, corporate travel, and family outings."
},
{
question: "Which sedan cars can I book with Yatra Setu Cabs?",
answer: "Customers can enquire about Maruti Suzuki Dzire, Hyundai Aura, Hyundai Xcent, Honda Amaze, and Maruti Suzuki Ciaz according to vehicle availability, passenger requirements, luggage capacity, travel budget, and preferred journey comfort."
},
{
question: "What is the sedan cab rental per kilometre rate in Pune?",
answer: "Sedan taxi rental charges depend on travelling kilometres, destination, rental duration, minimum kilometre requirements, driver allowances, and applicable toll charges. Contact Yatra Setu Cabs for a competitive and personalized fare quotation."
},
{
question: "How many passengers can travel comfortably in a sedan taxi?",
answer: "Most sedan taxis accommodate up to four passengers excluding the driver. Sedan cars are particularly suitable for solo travellers, couples, business executives, and small families requiring comfortable transportation with moderate luggage."
},
{
question: "Can I book a sedan cab for Pune to Mumbai one-way travel?",
answer: "Customized sedan taxi packages can accommodate Pune to Mumbai, Thane, Navi Mumbai, Panvel, Mumbai International Airport, and Navi Mumbai International Airport transfers with flexible one-way and round-trip booking arrangements."
},
{
question: "Is sedan car rental available for affordable outstation trips from Pune?",
answer: "Personalized sedan outstation cab packages can cover Lonavala, Mahabaleshwar, Shirdi, Nashik, Kolhapur, Alibaug, Goa, Satara, Solapur, and other popular destinations for economical family holidays and business journeys."
},
{
question: "Can companies hire sedan cabs for executive and employee transportation?",
answer: "Corporate sedan rental enquiries can accommodate executive travel, employee pickup and drop, client meetings, airport transfers, office commutes, and industrial visits across Pune IT parks, business districts, and MIDC locations."
},
{
question: "Can I hire a sedan taxi for religious and pilgrimage tours from Pune?",
answer: "Customized sedan pilgrimage packages can cover Ashtavinayak Darshan, Bhimashankar, Trimbakeshwar, Grishneshwar, Shirdi, Pandharpur, Akkalkot, Tuljapur, and other sacred destinations with personalized temple visit schedules and flexible rest stops."
},
{
question: "Is hourly and full-day sedan cab rental available for Pune local travel?",
answer: "Flexible local sedan rental enquiries can accommodate shopping trips, hospital appointments, business meetings, family functions, Pune Darshan, and multiple destination transfers across residential and commercial areas of Pune and Pimpri Chinchwad."
},
{
question: "How can I book Sedan Cab Service online with Yatra Setu Cabs?",
answer: "Visit the Yatra Setu Cabs website and provide your travel date, pickup address, destination, passenger count, preferred sedan model, rental duration, and additional travel requirements to receive a personalized quotation and confirm availability."
}
];

const testimonials = [
{
id: 1,
name: "Mr. Nikhil Inamdar",
feedback:
"I booked a Maruti Dzire through Yatra Setu Cabs for a Pune to Mumbai business trip. Comfortable seating, convenient doorstep pickup, economical rental arrangements, and flexible office drop timings made my intercity corporate journey smooth and productive.",
rating: 5,
},
{
id: 2,
name: "Mrs. Sayali Bapat",
feedback:
"We hired a Hyundai Aura through Yatra Setu Cabs for our weekend Mahabaleshwar and Panchgani holiday. Comfortable air-conditioned travel, convenient luggage space, personalized sightseeing arrangements, and affordable transportation made our short family vacation relaxing and memorable.",
rating: 5,
},
];



const Images = [
  {
    place: "/images/keyword/1.jpg",
    text: "Innova Crysta Cab in Pune",
    link: "innova-crysta-cab-in-pune",
  },
  {
    place: "/images/keyword/2.jpg",
    text: "Innova Crysta On Rent in Pune",
    link: "innova-crysta-on-rent-in-pune",
  },
  {
    place: "/images/keyword/3.jpg",
    text: "Taxi Booking in Pune",
    link: "taxi-booking-in-pune",
  },
  {
    place: "/images/keyword/4.jpg",
    text: "Pune to Mahabaleshwar Innova Crysta Cab",
    link: "pune-to-mahabaleshwar-innova-crysta-cab",
  },
  {
    place: "/images/keyword/5.jpg",
    text: "Pune to Mumbai Airport Innova Crysta",
    link: "pune-to-mumbai-airport-innova-crysta",
  },
  {
    place: "/images/keyword/6.jpg",
    text: "Pune to Shirdi Innova Crysta",
    link: "pune-to-shirdi-innova-crysta",
  },
  {
    place: "/images/keyword/7.jpg",
    text: "Pune to Goa Innova Crysta Cab",
    link: "pune-to-goa-innova-crysta-cab",
  },
  {
    place: "/images/keyword/8.jpg",
    text: "Pune to Bangalore Innova Crysta Cab",
    link: "pune-to-bangalore-innova-crysta-cab",
  },
  {
    place: "/images/keyword/9.jpg",
    text: "Pune to Hyderabad Innova Crysta Rental Cab",
    link: "pune-to-hyderabad-innova-crysta-rental-cab",
  },
  {
    place: "/images/keyword/10.jpg",
    text: "Innova Crysta on Rent in Pune",
    link: "innova-crysta-on-rent-in-pune",
  },
  {
    place: "/images/keyword/11.jpg",
    text: "Pune Darshan Innova Crysta Cabs",
    link: "pune-darshan-innova-crysta-cabs",
  },
  {
    place: "/images/keyword/12.jpg",
    text: "Innova Crysta Cabs in Pune",
    link: "innova-crysta-cabs-in-pune",
  },
  {
    place: "/images/keyword/13.jpg",
    text: "Innova Car Rental in Pune",
    link: "innova-car-rental-in-pune",
  },
  {
    place: "/images/keyword/14.jpg",
    text: "Innova Taxi Service in Pune",
    link: "innova-taxi-service-in-pune",
  },
  {
    place: "/images/keyword/15.jpg",
    text: "Book Innova for Outstation Pune",
    link: "book-innova-for-outstation-pune",
  },
  {
    place: "/images/keyword/16.jpg",
    text: "Innova Crysta on Rent in Pune",
    link: "innova-crysta-on-rent-in-pune",
  },
  {
    place: "/images/keyword/17.jpg",
    text: "Pune to Mahabaleshwar Innova Crysta Cabs",
    link: "pune-to-mahabaleshwar-innova-crysta-cabs",
  },
  {
    place: "/images/keyword/18.jpg",
    text: "Pune to Outstation Innova Crysta Booking",
    link: "pune-to-outstation-innova-crysta-booking",
  },
  {
    place: "/images/keyword/19.jpg",
    text: "Pune to Mumbai Airport Innova Crysta Car Rental",
    link: "pune-to-mumbai-airport-innova-crysta-car-rental",
  },
  {
    place: "/images/keyword/20.jpg",
    text: "Pune to Shirdi Innova Crysta Cabs",
    link: "pune-to-shirdi-innova-crysta-cabs",
  },
  {
    place: "/images/keyword/21.jpg",
    text: "Pune to Pandharpur Crysta Cabs Service",
    link: "pune-to-pandharpur-crysta-cabs-service",
  },
  {
    place: "/images/keyword/22.jpg",
    text: "Innova Crysta Pune Airport Taxi",
    link: "innova-crysta-pune-airport-taxi",
  },
  {
    place: "/images/keyword/23.jpg",
    text: "Pune Aurangabad Innova Crysta Cab Service",
    link: "pune-aurangabad-innova-crysta-cab-service",
  },
  {
    place: "/images/keyword/24.jpg",
    text: "Pune to Hyderabad Innova Crysta Taxi Fare",
    link: "pune-to-hyderabad-innova-crysta-taxi-fare",
  },
  {
    place: "/images/keyword/25.jpg",
    text: "Pune to Surat Innova Cabs Booking",
    link: "pune-to-surat-innova-cabs-booking",
  },
];








const productSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  "name": "Sedan Cab Service",
  "image": "https://www.yatrasetucabs.com/assets/images/sedan-cab-service.webp",
  "description": "Sedan Cab Service in Pune by Yatra Setu Cabs offers comfortable travel options for airport transfers, corporate meetings, local journeys and outstation trips. Enquire about Swift Dzire, Hyundai Aura and Honda Amaze rentals for Mumbai, Lonavala, Shirdi, Nashik and Mahabaleshwar with flexible one-way and round-trip booking arrangements.",
  "serviceType": "Sedan Cab Service in Pune, AC Sedan Taxi Booking and Outstation Car Hire",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Yatra Setu Cabs",
    "url": "https://www.yatrasetucabs.com/",
    "telephone": "+91 7414947373"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "24786",
    "bestRating": "5",
    "worstRating": "1"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.yatrasetucabs.com/sedan-cab-service"
  }
};






  return (
    <div>



<Helmet>
  <title>Sedan Cab Service in Pune | Affordable AC Sedan Taxi for Local and Outstation Travel | +91 7414947373</title>

  <meta
    name="description"
    content="Book Sedan Cab Service in Pune with Yatra Setu Cabs for airport transfers, corporate travel, one-way taxis and outstation rentals. Call +91 7414947373."
  />

  <meta
    name="keywords"
    content="Sedan Cab Service in Pune, Sedan Taxi Service Pune, Sedan Cab Booking Pune, Sedan Cab Hire Pune, Sedan Taxi Booking Pune, Sedan Outstation Cab Pune, Sedan Airport Cab Pune, Sedan One Way Cab Pune, Sedan Round Trip Cab Pune, AC Sedan Cab Pune, Online Sedan Cab Booking Pune, Corporate Sedan Cab Service Pune, Sedan Car Rental Pune, Affordable Sedan Cab Pune, Swift Dzire Cab Service Pune, Hyundai Aura Cab Booking Pune, Honda Amaze Taxi Service Pune, Sedan Cab Service in Pimpri Chinchwad, Pune to Mumbai Sedan Cab, Sedan Car Hire with Driver Pune"
  />

  <link
    rel="canonical"
    href="https://www.yatrasetucabs.com/sedan-cab-service"
  />

  <script type="application/ld+json">
    {JSON.stringify(productSchema)}
  </script>
</Helmet>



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
           <h3> {cardData.keyword}</h3>
          </div>
        </div>
      </section>

     











      <section>
        <div className="container-fluid p-0" >
          <div className="row container-fluid px-md-2">
            <div className="col-12 col-md-7 bg-foootr">
              <img src='/images/keyword/124.jpg' alt='img' className='img-fluid' />
              <h3 className="py-1"
                style={{
                  color: '#183765', // Red color for the title 
                  textShadow: '5px 5px 10px rgba(255, 255, 255, 0.7)', // Light shadow effect
                  fontWeight: 'bold'
                }}


              >Yatra Setu Cabs: {cardData.keyword} </h3><p className='fw-bold '>{cardData.headingDescription}</p>

              <div className="topPlaces">

                <p className="sectionLead">Top Places to visit from {cardData.keyword} </p>
                {cardData.topPlaces.map((place, index) => (
                  <article key={index} className="placeCard borderr" tabIndex="0">
                    <span className="placeBadge">{String(index + 1).padStart(2, "0")}</span>

                    <div className="placeBody">
                      <h4 className="placeTitle">{place.title}</h4>
                      <p className="placeDesc">{place.description}</p>

                    </div>

                    <span className="placeArrow" aria-hidden>›</span>
                  </article>
                ))}
              </div>





              <div className="services-section">
                {cardData.services.map((service, index) => (
                  <div className="service-card" key={index}>
                    <div className="service-content">
                      <h4>{service.name}</h4>
                      <span className="line"></span>
                      <p>{service.description}</p>
                    </div>

                    <div className="service-icon">
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                ))}
              </div>

              <div className="keyword-grid">
                {cardData.tableData.flat().map((keyword, index) => (
                  <div key={index} className="keyword-item">
                    <span className="keyword-bullet">-</span>
                    {keyword}
                  </div>
                ))}
              </div>



              <div id="why-choose-section" className="why-choose-section">

                <h2 className="section-title text-dark">
                  Why Choose <span>Yatra Setu Cabs</span>
                </h2>

                <div className="bento-grid">
                  {cardData.whychoose.map((item, index) => (
                    <div className="bento-card" key={index}>

                      <div className="bento-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <h4>{item.WhyChooseheading}</h4>

                      <p>{item.WhyChoosedescription}</p>

                    </div>
                  ))}
                </div>

              </div>



              <div className="row twm-faq-section-1 m-b30">


                <div className=" col-md-12 wow fadeInDown" data-wow-delay="0.2">
                  <div className="twm-faq-info-wrap">

                    <div className="section-head left">
                      <h2 className="twm-large-title site-text-dark">FAQS {cardData.keyword} For Yatra Setu Cabs </h2>
                    </div>


                    <div className="twm-faq-info">
                      <div className="accordion twm-acdn" id="sf-faq-accordion">

                        <FaqSection
                          title=""
                          subtitle=""
                          items={faqData}
                        />

                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <TestimonialSectionKeyword
                testimonials={testimonials}
              />


              <ContactShowcase keyword={cardData.keyword} />
            </div>

            <div className='col-12 col-md-4' >
              <div className="routeList">
                {Images.map((e, i) => {
                  const isExternal = typeof e.link === "string" && /^https?:\/\//i.test(e.link);
                  const href = isExternal ? e.link : `/${String(e.link || "").replace(/^\/+/, "")}`;

                  return (
                    <a
                      key={e.link || i}
                      href={href}
                      className="routeItem"
                      aria-label={e.text}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <div className="routeThumb">
                        <img src={e.place} alt="" loading="lazy" />
                      </div>

                      <div className="routeMeta">
                        <h6 className="routeTitle">{e.text}</h6>
                        <span className="routeUnderline" />
                      </div>

                      <span className="routeArrow" aria-hidden>›</span>
                    </a>
                  );
                })}
              </div>




              <div>
                <FleetHighway />
              </div>
           <div className="pc-contact">

  <h4 className="pc-title">
    Contact Information
  </h4>

  <div className="pc-grid">

    <section className="pc-tile pc-phone-tile">

      <header className="pc-tile-head">
        <i className="fas fa-phone-alt"></i>
        <span>Phone Number</span>
      </header>

      <div className="pc-list">
        <a
          href="tel:+917414947373"
          className="pc-call"
        >
          +91 7414947373
        </a>
      </div>

      <div className="pc-cta">

        <a
          href="https://wa.me/917414947373"
          target="_blank"
          rel="noopener noreferrer"
          className="pc-whats"
        >
          <i className="fab fa-whatsapp"></i>
          WhatsApp
        </a>

        <a
          href="tel:+917414947373"
          className="pc-primary"
        >
          <i className="fas fa-phone-alt"></i>
          Call Now
        </a>

      </div>

    </section>

    <section className="pc-tile pc-email-tile">

      <header className="pc-tile-head">
        <i className="fas fa-envelope"></i>
        <span>Email Address</span>
      </header>

      <a
        href="mailto:booking@yatrasetucabs.com"
        className="pc-email"
      >
        booking@yatrasetucabs.com
      </a>

    </section>

    <section className="pc-tile pc-address-tile">

      <header className="pc-tile-head">
        <i className="fas fa-map-marker-alt"></i>
        <span>Office Address</span>
      </header>

      <address className="pc-address">

        <strong>Yatra Setu Cabs</strong>

        <br />

        Sr.No.24 Office No:103
                   Kalptaru Apartment Dhankawdi,
                   Pune, Maharashtra,India-  41104.

      </address>

    </section>

  </div>

</div>

            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

export default Sedancabservice ;