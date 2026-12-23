import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Taxibookinginpune() {




const cardData = {

keyword: "Taxi Booking in Pune",

headingDescription: "Simplify your travel plans with Taxi Booking in Pune from Yatra Setu Cabs, offering convenient chauffeur-driven transportation for local journeys, airport transfers, corporate travel and outstation vacations. Choose from comfortable Sedan, SUV, Ertiga and Innova Crysta vehicles according to your passenger count, luggage requirements and travel budget. Book a taxi from Hinjewadi, Wakad, Baner, Kharadi, Hadapsar, Pimpri Chinchwad and surrounding Pune locations with personalized doorstep pickup arrangements. Whether you are planning a one-way journey to Mumbai Airport, a family vacation in Goa, Shirdi darshan or a weekend trip to Mahabaleshwar, Yatra Setu Cabs helps you arrange flexible taxi rental packages, customized sightseeing itineraries and transparent fare quotations for convenient road transportation.",

topPlaces: [

{

title: "Pune to Shirdi",

description: "Plan a peaceful pilgrimage to Shri Sai Baba Samadhi Mandir with convenient taxi booking from Pune. Customize your religious journey covering Dwarkamai, Shani Shingnapur and nearby spiritual destinations with same-day or overnight return arrangements."

},

{

title: "Pune to Harihareshwar",

description: "Discover Harihareshwar's beautiful coastline, sacred Shiva temple and peaceful surroundings with Yatra Setu Cabs. Arrange comfortable family transportation covering nearby Shrivardhan, coastal villages and selected accommodation destinations for a refreshing weekend vacation."

},

{

title: "Pune to Bangalore",

description: "Book comfortable interstate taxi transportation from Pune to Bangalore for corporate assignments, family visits and leisure journeys. Arrange direct transfers to Electronic City, Whitefield, Manyata Tech Park and other preferred residential or commercial destinations."

},

{

title: "Pune to Panchgani",

description: "Experience the refreshing atmosphere of Panchgani with personalized taxi transportation from Pune. Explore Table Land, Sydney Point, Parsi Point, Mapro Garden and nearby Mahabaleshwar attractions with flexible sightseeing and return travel arrangements."

},

{

title: "Pune to Narsobachi Wadi",

description: "Embark on a spiritual journey to Shri Datta Temple at Narsobachi Wadi with comfortable chauffeur-driven taxi transportation. Customize your pilgrimage itinerary covering Audumbar, Kolhapur Mahalaxmi Temple and nearby religious destinations."

},

{

title: "Pune to Ahmedabad",

description: "Connect with Ahmedabad's commercial establishments, historical attractions and residential neighborhoods through convenient outstation taxi booking. Arrange personalized business transportation or family sightseeing covering Sabarmati Ashram, Kankaria Lake and nearby Gandhinagar destinations."

},

{

title: "Pune to Igatpuri",

description: "Enjoy a refreshing escape to Igatpuri's scenic mountains, peaceful resorts and beautiful countryside with private taxi transportation. Customize weekend journeys covering Bhavali Dam, Tringalwadi and accessible sightseeing destinations according to seasonal conditions."

},

{

title: "Pune to Devgad",

description: "Explore Devgad's scenic beaches, historic fort and traditional Konkan villages with comfortable outstation taxi services. Yatra Setu Cabs helps families arrange extended coastal vacations covering nearby Kunkeshwar Temple and selected sightseeing destinations."

},

{

title: "Pune to Shegaon",

description: "Visit Shri Gajanan Maharaj Sansthan in Shegaon with personalized pilgrimage taxi booking from Pune. Arrange comfortable transportation for families and senior citizens with convenient travel breaks, accommodation transfers and flexible return schedules."

},

{

title: "Pune to Hampi",

description: "Discover Hampi's remarkable historical monuments, ancient temples and beautiful landscapes with customized interstate taxi packages. Arrange comfortable multi-day transportation covering Virupaksha Temple, Vittala Temple, Hospet and accessible heritage sightseeing destinations."

}

],

services: [

{

name: "Taxi Booking in Pune",

description: "Taxi Booking in Pune from Yatra Setu Cabs provides convenient chauffeur-driven transportation for local travel, airport transfers, business appointments and outstation holidays. Choose suitable vehicles with personalized pickup arrangements and flexible rental packages."

},

{

name: "Online Taxi Booking Pune",

description: "Arrange your upcoming journey through Online Taxi Booking Pune by sharing your travel dates, pickup address, destination and passenger requirements. Request suitable vehicle options and personalized fare quotations before confirming your taxi reservation."

},

{

name: "Cab Booking in Pune",

description: "Experience convenient Cab Booking in Pune for everyday transportation, family outings, corporate meetings and long-distance journeys. Yatra Setu Cabs helps passengers select appropriate Sedan, SUV and premium MPV vehicles according to their travel preferences."

},

{

name: "Taxi Service in Pune",

description: "Taxi Service in Pune offers personalized transportation for residential passengers, working professionals, tourists and corporate executives. Arrange comfortable chauffeur-driven journeys covering city destinations, airport terminals and popular outstation routes."

},

{

name: "Book a Taxi in Pune",

description: "Book a Taxi in Pune for convenient doorstep transportation during shopping trips, family functions, business meetings and weekend vacations. Customize your vehicle selection, departure timing and rental duration according to your journey requirements."

},

{

name: "Pune Taxi Booking Service",

description: "Pune Taxi Booking Service from Yatra Setu Cabs helps travelers organize comfortable city and interstate transportation. Arrange advance reservations for airport connectivity, religious pilgrimages, corporate appointments and customized family holiday packages."

},

{

name: "Pune Cab Booking Service",

description: "Choose Pune Cab Booking Service for personalized transportation across residential neighborhoods, commercial establishments and nearby cities. Select suitable chauffeur-driven vehicles with flexible pickup schedules, destination arrangements and customized travel quotations."

},

{

name: "Best Taxi Service in Pune",

description: "Passengers searching for the Best Taxi Service in Pune can explore Yatra Setu Cabs for comfortable vehicles, flexible transportation packages and personalized booking assistance. Arrange local, airport and outstation journeys according to your individual requirements."

},

{

name: "Affordable Taxi Booking Pune",

description: "Manage your transportation budget with Affordable Taxi Booking Pune for personal and professional journeys. Request customized fare quotations based on vehicle category, travel distance, rental duration and applicable additional charges."

},

{

name: "Taxi Hire in Pune",

description: "Choose Taxi Hire in Pune for convenient private transportation during sightseeing tours, corporate assignments, wedding functions and extended vacations. Arrange flexible hourly rentals, direct destination transfers and multi-day chauffeur-driven travel packages."

},

{

name: "Car Rental with Driver Pune",

description: "Enjoy comfortable transportation without driving responsibilities through Car Rental with Driver Pune. Yatra Setu Cabs helps passengers arrange chauffeur-driven vehicles for business journeys, family vacations, airport transfers and personalized outstation sightseeing."

},

{

name: "Local Taxi Booking Pune",

description: "Complete your everyday transportation requirements with Local Taxi Booking Pune for shopping, healthcare appointments, city sightseeing and workplace transfers. Customize hourly rental durations and multiple destination visits according to your daily schedule."

},

{

name: "Outstation Taxi Booking Pune",

description: "Explore Maharashtra and neighboring states with Outstation Taxi Booking Pune for family vacations, religious tours and business assignments. Choose personalized one-way transfers, round-trip transportation and extended sightseeing packages based on your itinerary."

},

{

name: "Airport Taxi Booking Pune",

description: "Simplify your flight transportation with Airport Taxi Booking Pune for domestic and international passengers. Arrange suitable vehicles, convenient pickup timings, practical luggage accommodation and designated airport terminal transfers according to confirmed flight schedules."

},

{

name: "Pune Airport Cab Booking",

description: "Pune Airport Cab Booking from Yatra Setu Cabs helps arriving and departing passengers arrange comfortable transportation. Customize residential pickups, hotel transfers, corporate destination drops and direct outstation journeys from Pune Airport."

},

{

name: "One Way Taxi Booking Pune",

description: "Choose One Way Taxi Booking Pune when you require direct transportation without a return journey. Arrange personalized destination drops to Mumbai, Nashik, Shirdi, Surat, Goa and other cities according to route availability."

},

{

name: "Round Trip Taxi Booking Pune",

description: "Organize complete onward and return transportation with Round Trip Taxi Booking Pune for family holidays, business meetings and pilgrimage journeys. Customize departure schedules, sightseeing stops and return timings according to your travel plans."

},

{

name: "Full Day Taxi Booking Pune",

description: "Arrange dedicated transportation throughout your planned travel day with Full Day Taxi Booking Pune. Visit multiple business establishments, shopping destinations, tourist attractions and family locations within the confirmed rental duration and kilometer allowance."

},

{

name: "Corporate Taxi Booking Pune",

description: "Support professional transportation requirements with Corporate Taxi Booking Pune for executive meetings, client visits, corporate events and business travel. Arrange suitable chauffeur-driven vehicles for IT companies, industrial establishments and commercial organizations."

},

{

name: "Family Taxi Booking Pune",

description: "Enjoy comfortable private transportation with Family Taxi Booking Pune for vacations, religious pilgrimages, wedding functions and weekend outings. Select suitable Sedan, Ertiga, Innova Crysta or SUV vehicles according to passenger and luggage requirements."

},

{

name: "24 Hours Taxi Service Pune",

description: "Passengers requiring early morning departures, late-night airport transfers or overnight outstation journeys can enquire about 24 Hours Taxi Service Pune. Advance reservations help coordinate suitable vehicles and chauffeur availability for preferred travel timings."

},

{

name: "Cheap Taxi Booking Pune",

description: "Travel within your planned budget with Cheap Taxi Booking Pune for local transportation and intercity journeys. Compare available vehicle categories and personalized rental quotations while reviewing included services and applicable additional travel expenses."

},

{

name: "AC Taxi Booking Pune",

description: "Experience comfortable air-conditioned transportation with AC Taxi Booking Pune for city journeys, airport transfers and extended road trips. Choose suitable vehicles for family vacations, corporate assignments and personalized sightseeing packages."

},

{

name: "Sedan Taxi Booking Pune",

description: "Select Sedan Taxi Booking Pune for individual passengers, couples, small families and corporate professionals. Arrange suitable Sedan vehicles for economical airport transfers, local appointments, business journeys and comfortable outstation transportation."

},

{

name: "SUV Taxi Booking Pune",

description: "Choose SUV Taxi Booking Pune for spacious passenger transportation during family holidays, group outings and extended highway journeys. Request suitable SUV or MPV options according to passenger count, luggage requirements and preferred travel comfort."

},

{

name: "7 Seater Taxi Booking Pune",

description: "Arrange comfortable group transportation with 7 Seater Taxi Booking Pune for family vacations, wedding functions and religious tours. Confirm actual passenger seating capacity, excluding the driver, and available luggage space before completing your reservation."

},

{

name: "Taxi Booking Near Me Pune",

description: "Travelers searching for Taxi Booking Near Me Pune can arrange personalized pickups from residential societies, workplaces, hotels and commercial locations. Yatra Setu Cabs helps coordinate suitable taxi reservations according to confirmed vehicle availability."

},

{

name: "Pune to Mumbai Taxi Booking",

description: "Connect Pune and Mumbai conveniently with Pune to Mumbai Taxi Booking for corporate appointments, family visits and personal commitments. Arrange direct one-way drops or complete round-trip transportation covering preferred Mumbai and Navi Mumbai destinations."

},

{

name: "Pune to Mumbai Airport Taxi",

description: "Arrange comfortable Pune to Mumbai Airport Taxi transportation for domestic and international flight departures. Coordinate doorstep pickups, suitable baggage accommodation and designated terminal drop-offs with sufficient travel time based on your flight schedule."

},

{

name: "Pune to Lonavala Taxi Booking",

description: "Enjoy a refreshing hill station getaway with Pune to Lonavala Taxi Booking for family outings and weekend holidays. Customize sightseeing journeys covering Khandala, Karla Caves, Lion's Point, Pawna Lake and accessible nearby attractions."

},

{

name: "Pune to Mahabaleshwar Taxi Booking",

description: "Explore beautiful mountain landscapes with Pune to Mahabaleshwar Taxi Booking for family vacations and leisure journeys. Arrange comfortable sightseeing transportation covering Venna Lake, Mapro Garden, Panchgani and popular hill station viewpoints."

},

{

name: "Pune to Nashik Taxi Booking",

description: "Plan religious, corporate and leisure journeys with Pune to Nashik Taxi Booking. Customize transportation covering Trimbakeshwar Jyotirlinga Temple, Panchavati, Nashik industrial establishments, vineyards and selected nearby sightseeing destinations."

},

{

name: "Pune to Shirdi Taxi Booking",

description: "Experience a comfortable devotional journey with Pune to Shirdi Taxi Booking for Sai Baba darshan and family pilgrimages. Arrange personalized transportation covering Shani Shingnapur, nearby temples and convenient same-day or overnight return schedules."

},

{

name: "Pune to Goa Taxi Booking",

description: "Discover Goa's scenic beaches, historical landmarks and coastal resorts with Pune to Goa Taxi Booking. Choose personalized one-way transportation or extended round-trip holiday packages covering North Goa and South Goa sightseeing destinations."

},

{

name: "Pune to Kolhapur Taxi Booking",

description: "Visit Kolhapur's sacred temples and historical attractions with Pune to Kolhapur Taxi Booking. Arrange customized family transportation covering Shri Mahalaxmi Ambabai Temple, Jyotiba Temple, Panhala Fort, Rankala Lake and nearby sightseeing destinations."

},

{

name: "Taxi Booking in Hinjewadi",

description: "Arrange convenient Taxi Booking in Hinjewadi for IT professionals, corporate executives and residential passengers. Customize transportation across Hinjewadi Phase 1, Phase 2, Phase 3 and surrounding technology parks for local and outstation journeys."

},

{

name: "Taxi Booking in Wakad",

description: "Start your journey conveniently with Taxi Booking in Wakad for airport transfers, family outings and corporate appointments. Yatra Setu Cabs helps passengers coordinate residential pickups and personalized transportation across Pune and neighboring cities."

},

{

name: "Taxi Booking in Baner",

description: "Experience convenient Taxi Booking in Baner for business meetings, restaurant visits, airport connectivity and family vacations. Arrange chauffeur-driven transportation from Baner, Balewadi, surrounding residential societies and nearby commercial establishments."

},

{

name: "Taxi Booking in Kharadi",

description: "Simplify professional and residential transportation with Taxi Booking in Kharadi for EON IT Park employees, World Trade Center visitors and local residents. Arrange personalized airport transfers, corporate journeys and extended outstation taxi rentals."

},

{

name: "Taxi Booking in Hadapsar",

description: "Choose Taxi Booking in Hadapsar for Magarpatta City professionals, Amanora Park Town residents and surrounding residential passengers. Customize convenient city transportation, business appointments, airport transfers and family outstation travel packages."

},

{

name: "Taxi Booking in Pimpri Chinchwad",

description: "Arrange comfortable Taxi Booking in Pimpri Chinchwad for industrial visits, corporate assignments, family vacations and airport journeys. Coordinate personalized pickups across Pimpri, Chinchwad, Akurdi, Nigdi, Bhosari and surrounding PCMC locations."

}

],

tableData: [

["Taxi Booking in Pune"],

["Online Taxi Booking Pune"],

["Cab Booking in Pune"],

["Taxi Service in Pune"],

["Book a Taxi in Pune"],

["Pune Taxi Booking Service"],

["Pune Cab Booking Service"],

["Best Taxi Service in Pune"],

["Affordable Taxi Booking Pune"],

["Taxi Hire in Pune"],

["Car Rental with Driver Pune"],

["Local Taxi Booking Pune"],

["Outstation Taxi Booking Pune"],

["Airport Taxi Booking Pune"],

["Pune Airport Cab Booking"],

["One Way Taxi Booking Pune"],

["Round Trip Taxi Booking Pune"],

["Full Day Taxi Booking Pune"],

["Corporate Taxi Booking Pune"],

["Family Taxi Booking Pune"],

["24 Hours Taxi Service Pune"],

["Cheap Taxi Booking Pune"],

["AC Taxi Booking Pune"],

["Sedan Taxi Booking Pune"],

["SUV Taxi Booking Pune"],

["7 Seater Taxi Booking Pune"],

["Taxi Booking Near Me Pune"],

["Pune to Mumbai Taxi Booking"],

["Pune to Mumbai Airport Taxi"],

["Pune to Lonavala Taxi Booking"],

["Pune to Mahabaleshwar Taxi Booking"],

["Pune to Nashik Taxi Booking"],

["Pune to Shirdi Taxi Booking"],

["Pune to Goa Taxi Booking"],

["Pune to Kolhapur Taxi Booking"],

["Taxi Booking in Hinjewadi"],

["Taxi Booking in Wakad"],

["Taxi Booking in Baner"],

["Taxi Booking in Kharadi"],

["Taxi Booking in Hadapsar"],

["Taxi Booking in Pimpri Chinchwad"]

],

whychoose: [

{

WhyChooseheading: "Easy and Convenient Taxi Booking",

WhyChoosedescription: "Yatra Setu Cabs simplifies taxi reservations with personalized booking assistance, suitable vehicle recommendations and convenient pickup arrangements for local and outstation journeys."

},

{

WhyChooseheading: "Multiple Vehicle Rental Options",

WhyChoosedescription: "Choose from Sedan, Ertiga, SUV and Innova Crysta vehicles according to your passenger count, luggage requirements, travel preferences and transportation budget."

},

{

WhyChooseheading: "Transparent and Affordable Taxi Fares",

WhyChoosedescription: "Request customized taxi quotations with clearly explained rental charges, kilometer rates, driver allowances, highway tolls and applicable additional travel expenses."

},

{

WhyChooseheading: "Convenient Pune Airport Connectivity",

WhyChoosedescription: "Arrange personalized airport pickup and drop services for Pune Airport, Mumbai Airport and Navi Mumbai Airport according to your confirmed flight schedule."

},

{

WhyChooseheading: "Flexible One Way and Round Trips",

WhyChoosedescription: "Select direct one-way destination drops, complete round-trip transportation or extended multi-day taxi rental packages according to your individual travel plans."

},

{

WhyChooseheading: "Doorstep Pickup Across Pune",

WhyChoosedescription: "Arrange convenient taxi pickups across Hinjewadi, Wakad, Baner, Kharadi, Hadapsar, Pimpri Chinchwad and other residential or commercial locations in Pune."

},

{

WhyChooseheading: "Personalized Family and Corporate Travel",

WhyChoosedescription: "Enjoy suitable chauffeur-driven transportation for family vacations, corporate meetings, wedding functions, religious pilgrimages and professional interstate journeys with customized travel schedules."

},

{

WhyChooseheading: "Flexible Early Morning and Night Travel",

WhyChoosedescription: "Plan early morning departures, late-night airport transfers and overnight outstation journeys through advance taxi reservations, subject to confirmed vehicle and driver availability."

}

]

};


const faqData = [
{
question: "How does Taxi Booking in Pune with Yatra Setu Cabs simplify your travel plans?",
answer: "From everyday city transportation to extended outstation holidays, Yatra Setu Cabs offers customized taxi booking options for families, working professionals, tourists, and corporate travellers."
},
{
question: "Can I book a taxi online in Pune for an upcoming journey?",
answer: "Customers can submit their travel requirements through the Yatra Setu Cabs website, including pickup address, destination, journey date, and preferred vehicle, to request a personalized fare quotation."
},
{
question: "Which vehicles are available for taxi booking in Pune?",
answer: "Travellers can enquire about Swift Dzire, Maruti Ertiga, Toyota Innova Crysta, and Innova Hycross according to their passenger count, luggage requirements, and transportation budget."
},
{
question: "Is one-way taxi booking available from Pune to other cities?",
answer: "One-way taxi packages can be requested for Mumbai, Nashik, Shirdi, Surat, Kolhapur, Goa, Hyderabad, and other destinations without requiring return transportation."
},
{
question: "How much does it cost to book a taxi in Pune?",
answer: "Taxi booking charges depend on vehicle category, travel distance, rental duration, and journey type. Customers should confirm applicable tolls, parking fees, and driver allowances before reservation."
},
{
question: "Can I book a taxi for early morning airport transfers in Pune?",
answer: "Advance taxi arrangements can accommodate early morning and late-night transfers to Pune Airport, Mumbai Airport, and Navi Mumbai International Airport according to passenger flight schedules."
},
{
question: "Are full-day taxi rental packages available for Pune Darshan?",
answer: "Personalized local sightseeing packages can cover Dagdusheth Ganpati Temple, Shaniwar Wada, Parvati Hill, Pataleshwar Cave Temple, Aga Khan Palace, and other popular city attractions."
},
{
question: "Can companies arrange regular taxi bookings for corporate employees?",
answer: "Business organizations can enquire about customized taxi packages for employee commuting, office pickup and drop, executive transportation, corporate events, and industrial visits across Pune."
},
{
question: "Which locations are covered for doorstep taxi booking in Pune?",
answer: "Pickup arrangements can be requested from Shivajinagar, Kothrud, Baner, Kharadi, Hadapsar, Wagholi, Hinjewadi, Chakan, Pimpri Chinchwad, and surrounding residential areas."
},
{
question: "How can I confirm an outstation taxi booking with Yatra Setu Cabs?",
answer: "Share your departure date, pickup address, destination, passenger count, preferred vehicle, and return journey requirements with Yatra Setu Cabs to receive a customized quotation and reservation details."
}
];

const testimonials = [
{
id: 1,
name: "Mr. Nikhil Bhalerao",
feedback:
"Booking a taxi through Yatra Setu Cabs for my Pune to Mumbai business trip was convenient. Comfortable sedan transportation, coordinated pickup timings, and flexible return arrangements suited my professional travel schedule.",
rating: 5,
},
{
id: 2,
name: "Mrs. Ashwini Jadhav",
feedback:
"Our family booked an Innova Crysta through Yatra Setu Cabs for a weekend trip to Nashik and Trimbakeshwar. Spacious seating, doorstep pickup, and personalized sightseeing arrangements made our pilgrimage comfortable and enjoyable.",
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
  "name": "Taxi Booking in Pune",
  "image": "https://www.yatrasetucabs.com/assets/images/taxi-booking-in-pune.webp",
  "description": "Taxi Booking in Pune becomes convenient with Yatra Setu Cabs, offering personalised transportation options for local journeys, airport transfers, business meetings, family vacations and outstation trips. Customers can enquire about online taxi booking, chauffeur-driven car rentals, one-way cab services, round-trip journeys and customised travel packages. Vehicle options include Swift Dzire, Hyundai Aura, Maruti Ertiga, Kia Carens, Toyota Innova Crysta, Innova Hycross, Tempo Traveller and Force Urbania, subject to availability. Doorstep pickup arrangements can be requested across Pune, including Swargate, Shivajinagar, Deccan Gymkhana, Viman Nagar, Kharadi, Wagholi, Hadapsar, Kalyani Nagar, Baner, Hinjewadi, Wakad, Nigdi and Pimpri Chinchwad. Passengers can enquire about Pune Airport taxi booking, Mumbai Airport transfers, railway station pickups, hotel transportation and corporate car rentals. Popular outstation routes include Pune to Mumbai, Goa, Nashik, Shirdi, Lonavala, Mahabaleshwar, Alibaug, Kolhapur, Satara, Surat and Hyderabad. Yatra Setu Cabs also assists with customised pilgrimage transportation for Ashtavinayak Darshan, Bhimashankar, Trimbakeshwar, Jejuri, Pandharpur and Maharashtra Jyotirlinga tours. Customers can request preferred pickup timings, suitable vehicle categories, intermediate stops and flexible return journey arrangements. Taxi booking charges in Pune may vary depending on vehicle selection, travel distance, rental duration, pickup location and availability. Detailed fare quotations can be requested to understand per-kilometre rates, driver allowances, toll charges, parking expenses and package inclusions. Choose Yatra Setu Cabs for convenient online taxi booking in Pune with flexible rental options, comfortable vehicles and personalised transportation for local and long-distance travel.",
  "serviceType": "Taxi Booking in Pune, Online Cab Reservation, Airport Transfers and Outstation Taxi Rental",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Yatra Setu Cabs",
    "url": "https://www.yatrasetucabs.com/",
    "telephone": "+91 7414947373"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "19482",
    "bestRating": "5",
    "worstRating": "1"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.yatrasetucabs.com/taxi-booking-in-pune"
  }
};









  return (
    <div>

<Helmet>
  <title>Taxi Booking in Pune | Online Local and Outstation Cab Reservation | +91 7414947373</title>

  <meta
    name="description"
    content="Book Taxi in Pune with Yatra Setu Cabs for local rides, airport transfers, one-way journeys and outstation travel packages. Call +91 7414947373."
  />

  <meta
    name="keywords"
    content="Taxi Booking in Pune, Online Taxi Booking Pune, Cab Booking in Pune, Taxi Service in Pune, Book a Taxi in Pune, Pune Taxi Booking Service, Pune Cab Booking Service, Best Taxi Service in Pune, Affordable Taxi Booking Pune, Taxi Hire in Pune, Car Rental with Driver Pune, Local Taxi Booking Pune, Outstation Taxi Booking Pune, Airport Taxi Booking Pune, One Way Taxi Booking Pune, Round Trip Taxi Booking Pune, Corporate Taxi Booking Pune, Innova Crysta Taxi Booking Pune, Taxi Booking in Pimpri Chinchwad, Private Taxi Booking Pune"
  />

  <link
    rel="canonical"
    href="https://www.yatrasetucabs.com/taxi-booking-in-pune"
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
              <img src='/images/keyword/3.jpg' alt='img' className='img-fluid' />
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

export default Taxibookinginpune ;