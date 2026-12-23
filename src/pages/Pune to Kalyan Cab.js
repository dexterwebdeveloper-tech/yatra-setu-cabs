import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Punetokalyancabs() {

const cardData = {

keyword: "Pune to Kalyan Cab",

headingDescription: "Yatra Setu Cabs brings convenient road connectivity between Pune and Kalyan for railway passengers, business professionals, families and individuals traveling across the Mumbai Metropolitan Region. Pune to Kalyan Cab packages cover Kalyan East, Kalyan West, Khadakpada, Shahad, Adharwadi, Titwala and neighboring destinations. Passengers can select available Swift Dzire, Hyundai Aura, Maruti Ertiga, Kia Carens and Toyota Innova Crysta vehicles for direct one-way drops, round-trip journeys and scheduled Kalyan to Pune return transportation. Whether catching an express train from Kalyan Junction, attending a family celebration or visiting industrial establishments near Dombivli, customize your rental according to your travel schedule. Get vehicle-specific cab fare estimates, convenient doorstep pickup arrangements and advance booking assistance from Yatra Setu Cabs for comfortable intercity transportation.",

topPlaces: [

{

title: "Pune to Kalyan Junction Railway Station Cab",

description: "Reach Kalyan Junction for onward express and long-distance railway journeys across India. Plan your private cab departure according to confirmed train timings, passenger luggage requirements and suitable railway station access arrangements."

},

{

title: "Pune to Khadakpada Kalyan Cab",

description: "Travel to Khadakpada's modern residential townships, shopping destinations and commercial establishments in Kalyan West. Private vehicle rentals accommodate family gatherings, residential visits, professional appointments and convenient return transportation."

},

{

title: "Pune to Durgadi Fort Kalyan Cab",

description: "Explore the historical significance of Durgadi Fort and its religious surroundings through a customized heritage journey. Include nearby cultural attractions and traditional markets within your personalized Kalyan sightseeing itinerary."

},

{

title: "Pune to Titwala Ganesh Temple Cab",

description: "Visit the revered Shri Siddhivinayak Mahaganapati Temple in Titwala with private pilgrimage transportation. Coordinate your journey around temple darshan timings, family requirements and convenient return arrangements to Pune."

},

{

title: "Pune to Adharwadi Kalyan Cab",

description: "Reach Adharwadi's residential developments, commercial establishments and surrounding Kalyan West neighborhoods. Flexible cab rental packages accommodate property visits, family celebrations, personal appointments and direct residential transfers."

},

{

title: "Pune to Shahad Kalyan Cab",

description: "Connect Pune with Shahad's industrial establishments, residential communities and railway facilities. Suitable chauffeur-driven vehicle rentals accommodate manufacturing industry visits, business assignments, family journeys and personalized return schedules."

},

{

title: "Pune to Metro Junction Mall Kalyan Cab",

description: "Plan a shopping and recreational outing to Metro Junction Mall in Kalyan. Private transportation accommodates family entertainment visits, dining experiences, shopping excursions and convenient onward journeys to nearby residential destinations."

},

{

title: "Pune to Tisgaon Kalyan East Cab",

description: "Travel directly to Tisgaon's established residential neighborhoods, local markets and commercial establishments in Kalyan East. Available sedan and MPV rentals accommodate family visits, personal commitments and extended residential stays."

},

{

title: "Pune to Birla Mandir Shahad Cab",

description: "Discover the spiritual atmosphere and architectural beauty of Birla Mandir in Shahad near Kalyan. Customize a religious sightseeing journey with suitable private transportation, preferred temple visits and flexible return arrangements."

},

{

title: "Pune to Dombivli MIDC Cab",

description: "Arrange corporate transportation to Dombivli MIDC and its surrounding manufacturing establishments near Kalyan. Personalized vehicle rentals accommodate factory inspections, supplier appointments, engineering assignments and scheduled business return journeys."

}

],

services: [

{

name: "Pune to Kalyan Cab",

description: "Pune to Kalyan Cab from Yatra Setu Cabs connects Pune with Kalyan's residential neighborhoods, railway facilities and commercial destinations. Choose private transportation for family visits, industrial appointments, religious journeys and convenient onward travel."

},

{

name: "Pune to Kalyan Cab Booking",

description: "Complete Pune to Kalyan Cab Booking by providing your departure date, pickup address, destination and passenger count. Receive personalized vehicle recommendations and rental quotations based on your specific intercity transportation requirements."

},

{

name: "Pune to Kalyan Cab Fare",

description: "Request Pune to Kalyan Cab Fare estimates for your preferred vehicle category and destination. Compare one-way and round-trip quotations while reviewing applicable expressway tolls, driver allowances and additional transportation expenses."

},

{

name: "Pune to Kalyan Taxi",

description: "Reserve Pune to Kalyan Taxi for direct transportation to Khadakpada, Tisgaon, Shahad, Adharwadi and surrounding neighborhoods. Available private vehicles accommodate individual passengers, business executives, senior citizens and families."

},

{

name: "Pune to Kalyan Taxi Fare",

description: "Pune to Kalyan Taxi Fare depends on the selected vehicle, pickup location, destination distance and rental duration. Obtain complete transportation quotations to compare economical sedan and spacious MPV rental options."

},

{

name: "Kalyan to Pune Cab",

description: "Travel from Kalyan to Pune with convenient private transportation from residential societies, railway stations and commercial establishments. Kalyan to Pune Cab packages accommodate direct drops across Hinjewadi, Wakad, Kharadi, Hadapsar and PCMC."

},

{

name: "Kalyan to Pune Cab Charges",

description: "Review Kalyan to Pune Cab Charges before arranging your return journey. Request details of vehicle rental rates, applicable kilometer allowances, expressway toll expenses, driver allowances and conditions for additional waiting or destination stops."

},

{

name: "Kalyan to Pune Cab Fare",

description: "Obtain Kalyan to Pune Cab Fare quotations according to your pickup neighborhood, preferred Pune destination and vehicle requirements. Compare available rental packages for direct one-way transportation or customized round-trip journeys."

},

{

name: "Kalyan to Pune Car Rental",

description: "Kalyan to Pune Car Rental offers chauffeur-driven vehicle options for corporate professionals, students, families and individual passengers. Select available Swift Dzire, Hyundai Aura, Ertiga, Kia Carens or Innova Crysta according to your travel needs."

},

{

name: "Kalyan to Pune Taxi",

description: "Choose Kalyan to Pune Taxi for personalized transportation from Kalyan East, Kalyan West, Shahad and nearby destinations. Flexible departure arrangements accommodate business commitments, family visits, educational journeys and residential transfers."

},

{

name: "Kalyan to Pune Taxi Fare",

description: "Compare Kalyan to Pune Taxi Fare estimates for different vehicle categories and passenger requirements. Actual transportation costs depend on journey distance, rental duration, applicable toll expenses and agreed booking conditions."

},

{

name: "Kalyan to Pune Taxi Service",

description: "Kalyan to Pune Taxi Service provides convenient return connectivity for railway passengers, working professionals and families. Customize private transportation with residential pickups, suitable luggage arrangements and direct drops across Pune and Pimpri Chinchwad."

},

{

name: "Pune to Kalyan Cab Service",

description: "Pune to Kalyan Cab Service accommodates intercity journeys for business meetings, family celebrations, railway departures and religious visits. Flexible vehicle rental packages cover Kalyan East, Kalyan West and surrounding commercial or residential destinations."

},

{

name: "Pune to Kalyan Taxi Service",

description: "Plan your upcoming intercity journey with Pune to Kalyan Taxi Service from Yatra Setu Cabs. Choose suitable chauffeur-driven vehicles with personalized pickup schedules, preferred destination arrangements and flexible return transportation."

},

{

name: "Online Pune to Kalyan Cab Booking",

description: "Online Pune to Kalyan Cab Booking enquiries simplify advance travel arrangements for personal and professional journeys. Submit your pickup location, destination address, passenger requirements and preferred vehicle category to receive customized reservation assistance."

},

{

name: "Book Pune to Kalyan Cab",

description: "Book Pune to Kalyan Cab ahead of scheduled railway departures, wedding celebrations, factory visits and family appointments. Confirm suitable vehicle availability, complete rental quotations and convenient departure timings before finalizing your journey."

},

{

name: "Pune to Kalyan One Way Cab",

description: "Pune to Kalyan One Way Cab is ideal for passengers requiring direct destination transportation without scheduling a return journey. Compare suitable rental packages for railway connections, residential relocation and extended family visits."

},

{

name: "Pune to Kalyan Round Trip Cab",

description: "Combine onward and return transportation with Pune to Kalyan Round Trip Cab for corporate meetings, family occasions and temple visits. Customize your itinerary with agreed waiting durations, selected destination stops and convenient return schedules."

},

{

name: "Pune to Kalyan Outstation Cab",

description: "Pune to Kalyan Outstation Cab provides flexible private transportation for extended suburban visits, industrial assignments and personalized sightseeing journeys. Select suitable vehicle rentals according to passenger requirements, travel duration and preferred destinations."

},

{

name: "Pune to Kalyan Car Rental",

description: "Explore Pune to Kalyan Car Rental options for economical sedan travel, practical family transportation and premium MPV journeys. Available Swift Dzire, Hyundai Aura, Ertiga, Kia Carens and Innova Crysta vehicles accommodate different passenger requirements."

},

{

name: "Pune to Kalyan Private Cab",

description: "Enjoy exclusive transportation with Pune to Kalyan Private Cab without sharing your vehicle with unrelated passengers. Personalize your departure schedule, passenger seating, preferred refreshment stops and direct destination arrangements."

},

{

name: "Pune to Kalyan AC Cab",

description: "Pune to Kalyan AC Cab offers air-conditioned private transportation for comfortable intercity journeys. Choose suitable sedan and MPV rental options for senior citizens, children, business professionals and families traveling between Pune and Kalyan."

},

{

name: "Pune to Kalyan Intercity Cab",

description: "Pune to Kalyan Intercity Cab connects Pune's technology parks, industrial establishments and residential communities with Kalyan's suburban destinations. Personalized transportation packages accommodate professional commitments, railway transfers, family visits and convenient return journeys."

},

{

name: "Pune to Kalyan Drop Taxi",

description: "Schedule Pune to Kalyan Drop Taxi for direct transportation to your preferred railway station, residential society, industrial establishment or hotel. Request suitable vehicle selection with destination-specific fare quotations and convenient doorstep pickups."

},

{

name: "Pune to Kalyan Travel Cab",

description: "Pune to Kalyan Travel Cab accommodates religious excursions, heritage sightseeing, family gatherings and professional appointments. Customize private vehicle rentals with selected destinations such as Durgadi Fort, Titwala Ganesh Temple and Birla Mandir Shahad."

},

{

name: "Pune to Kalyan Taxi Booking",

description: "Arrange Pune to Kalyan Taxi Booking in advance for important personal or professional commitments. Confirm passenger count, luggage requirements, vehicle availability, pickup timings and complete rental conditions before your scheduled departure."

},

{

name: "Pune to Kalyan Cab Hire",

description: "Pune to Kalyan Cab Hire offers chauffeur-driven transportation for individual travelers, corporate teams and family groups. Compare available sedan and MPV rental categories according to passenger seating, luggage capacity, journey duration and transportation budget."

},

{

name: "Pune to Kalyan Rental Cab",

description: "Pune to Kalyan Rental Cab provides customized transportation for residential visits, railway connections, industrial assignments and recreational outings. Select suitable one-way or round-trip rental packages according to your preferred journey schedule."

},

{

name: "Pune to Kalyan East Cab",

description: "Pune to Kalyan East Cab provides direct transportation to Tisgaon, Kolsewadi, Chinchpada, Katemanivali and surrounding residential communities. Convenient private vehicle rentals accommodate family functions, property visits, personal appointments and residential transfers."

},

{

name: "Pune to Kalyan West Cab",

description: "Reach Khadakpada, Adharwadi, Rambaug, Gandhare and nearby neighborhoods with Pune to Kalyan West Cab. Personalized transportation packages accommodate business meetings, shopping excursions, family gatherings and flexible return journeys to Pune."

}

],

tableData: [

["Pune to Kalyan Cab"],

["Pune to Kalyan Cab Booking"],

["Pune to Kalyan Cab Fare"],

["Pune to Kalyan Taxi"],

["Pune to Kalyan Taxi Fare"],

["Kalyan to Pune Cab"],

["Kalyan to Pune Cab Charges"],

["Kalyan to Pune Cab Fare"],

["Kalyan to Pune Car Rental"],

["Kalyan to Pune Taxi"],

["Kalyan to Pune Taxi Fare"],

["Kalyan to Pune Taxi Service"],

["Pune to Kalyan Cab Service"],

["Pune to Kalyan Taxi Service"],

["Online Pune to Kalyan Cab Booking"],

["Book Pune to Kalyan Cab"],

["Pune to Kalyan One Way Cab"],

["Pune to Kalyan Round Trip Cab"],

["Pune to Kalyan Outstation Cab"],

["Pune to Kalyan Car Rental"],

["Pune to Kalyan Private Cab"],

["Pune to Kalyan AC Cab"],

["Pune to Kalyan Intercity Cab"],

["Pune to Kalyan Drop Taxi"],

["Pune to Kalyan Travel Cab"],

["Pune to Kalyan Taxi Booking"],

["Pune to Kalyan Cab Hire"],

["Pune to Kalyan Rental Cab"],

["Pune to Kalyan East Cab"],

["Pune to Kalyan West Cab"]

],

whychoose: [

{

WhyChooseheading: "Dedicated Kalyan Junction Transfers",

WhyChoosedescription: "Plan railway station drops and pickups according to confirmed express train schedules, passenger luggage requirements and convenient departure arrangements."

},

{

WhyChooseheading: "Extensive Kalyan Neighborhood Coverage",

WhyChoosedescription: "Travel directly to Khadakpada, Tisgaon, Adharwadi, Kolsewadi, Rambaug and surrounding residential communities across Kalyan East and Kalyan West."

},

{

WhyChooseheading: "Personalized Titwala Temple Journeys",

WhyChoosedescription: "Customize family pilgrimage transportation to Titwala Ganesh Temple, Birla Mandir Shahad and nearby spiritual destinations with flexible return arrangements."

},

{

WhyChooseheading: "Industrial Business Travel Support",

WhyChoosedescription: "Organize chauffeur-driven transportation for manufacturing unit inspections, supplier appointments and corporate assignments across Shahad, Dombivli MIDC and surrounding industrial areas."

},

{

WhyChooseheading: "Convenient Reverse Route Connectivity",

WhyChoosedescription: "Reserve Kalyan to Pune transportation for residential transfers, corporate commitments, railway passenger pickups and convenient drops across Pune and PCMC."

},

{

WhyChooseheading: "Practical Passenger Vehicle Selection",

WhyChoosedescription: "Choose available Swift Dzire, Hyundai Aura, Ertiga, Kia Carens and Innova Crysta rentals according to passenger count and luggage requirements."

},

{

WhyChooseheading: "Clear Vehicle Wise Rental Charges",

WhyChoosedescription: "Compare personalized cab fare estimates, applicable expressway tolls, driver allowances and additional rental conditions before selecting your preferred transportation package."

},

{

WhyChooseheading: "Simple Advance Journey Reservations",

WhyChoosedescription: "Visit www.yatrasetucabs.com or call +91 7414947373 for customized Kalyan cab quotations, suitable vehicle availability and convenient onward or return reservations."

}

]

};



const faqData = [
{
question: "Why should I choose Yatra Setu Cabs for Pune to Kalyan taxi travel?",
answer: "Yatra Setu Cabs offers personalized Pune to Kalyan cab rental packages for family visits, railway station transfers, corporate meetings, religious outings, and residential travel with convenient doorstep pickup, flexible departure schedules, and comfortable vehicle options."
},
{
question: "What is the Pune to Kalyan cab booking fare?",
answer: "Pune to Kalyan taxi fares depend on vehicle category, travelling distance, rental duration, pickup and drop locations, driver allowances, and applicable highway toll charges. Passengers can request a customized quotation from Yatra Setu Cabs."
},
{
question: "How far is Kalyan from Pune by cab?",
answer: "The road distance from Pune to Kalyan is approximately 140 to 160 kilometres, with an estimated travelling time of three to four hours, depending on the selected highway route, traffic conditions, and destination address."
},
{
question: "Can I book a Pune to Kalyan Railway Station cab for onward train travel?",
answer: "Advance railway station taxi enquiries can accommodate passengers travelling to Kalyan Junction for onward train journeys with personalized departure scheduling, convenient residential pickup, suitable luggage arrangements, and direct station-area drop transportation."
},
{
question: "Which cars are available for Pune to Kalyan taxi booking?",
answer: "Travellers can enquire about Swift Dzire, Hyundai Aura, Hyundai Xcent, Honda Amaze, Maruti Ertiga, Toyota Rumion, Innova Crysta, and Innova Hycross according to passenger count, luggage requirements, seating preferences, and travel budget."
},
{
question: "Which locations around Kalyan are covered by Pune cab services?",
answer: "Direct taxi drop enquiries can cover Kalyan East, Kalyan West, Khadakpada, Adharwadi, Shahad, Rambaug, Kolsewadi, Dombivli, Ulhasnagar, Ambivli, Titwala, and nearby residential societies, hotels, and commercial establishments."
},
{
question: "Can I hire a Pune to Kalyan cab for industrial and corporate travel?",
answer: "Customized corporate taxi packages can accommodate business meetings, employee transfers, factory inspections, and commercial appointments across Kalyan, Dombivli MIDC, Bhiwandi logistics hubs, Ulhasnagar, and nearby industrial establishments."
},
{
question: "Is a Pune to Kalyan one-way cab suitable for affordable intercity travel?",
answer: "One-way taxi rental enquiries can accommodate passengers requiring direct transportation to Kalyan without return journey arrangements. Travellers can compare sedan and SUV rental quotations according to their transportation requirements and preferred budget."
},
{
question: "Can I arrange a Pune to Kalyan round-trip cab for religious sightseeing?",
answer: "Personalized round-trip taxi packages can accommodate visits to Titwala Siddhivinayak Mahaganapati Temple, Durgadi Fort, Birla Mandir in Shahad, and nearby religious attractions with flexible sightseeing schedules and planned return transportation."
},
{
question: "How can I book Pune to Kalyan Cab online with Yatra Setu Cabs?",
answer: "Visit the Yatra Setu Cabs website and submit your Pune pickup address, Kalyan drop location, travel date, departure timing, passenger count, preferred vehicle, and one-way or round-trip requirements to receive a personalized quotation and confirm availability."
}
];

const testimonials = [
{
id: 1,
name: "Mr. Pranav Karmarkar",
feedback:
"I booked a Maruti Ertiga through Yatra Setu Cabs for a journey from Kothrud to Kalyan Railway Station. Comfortable seating, convenient luggage arrangements, personalized departure scheduling, and direct station drop made our onward railway journey convenient and well organized.",
rating: 5,
},
{
id: 2,
name: "Mrs. Ashwini Bhalerao",
feedback:
"Our family hired an Innova Crysta through Yatra Setu Cabs for a Kalyan and Titwala Ganpati Temple trip from Pune. Spacious interiors, comfortable highway transportation, flexible temple visit schedules, and convenient return arrangements made our religious journey peaceful and enjoyable.",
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
  "name": "Pune to Kalyan Cab",
  "image": "https://www.yatrasetucabs.com/assets/images/pune-to-kalyan-cab.webp",
  "description": "Whether visiting relatives, attending business meetings or catching a train, Pune to Kalyan Cab from Yatra Setu Cabs provides flexible travel options. Enquire about sedan, Ertiga, Innova Crysta and Hycross rentals to Kalyan East, Kalyan West, Dombivli and Ulhasnagar. Request suitable taxi fare estimates for onward and return journeys.",
  "serviceType": "Pune to Kalyan Cab, Outstation Taxi Reservation and Railway Station Transfer Service",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Yatra Setu Cabs",
    "url": "https://www.yatrasetucabs.com/",
    "telephone": "+91 7414947373"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "23852",
    "bestRating": "5",
    "worstRating": "1"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "url": "https://www.yatrasetucabs.com/pune-to-kalyan-cab"
  }
};






  return (
    <div>


<Helmet>
  <title>Pune to Kalyan Cab | Economical Intercity Taxi Booking and Railway Station Transfers | +91 7414947373</title>

  <meta
    name="description"
    content="Book Pune to Kalyan Cab with Yatra Setu Cabs for affordable taxi fares, private car rentals, one-way trips and return journeys. Call +91 7414947373."
  />

  <meta
    name="keywords"
    content="Pune to Kalyan Cab, Pune to Kalyan Cab Booking, Pune to Kalyan Cab Fare, Pune to Kalyan Taxi, Pune to Kalyan Taxi Fare, Kalyan to Pune Cab, Kalyan to Pune Cab Charges, Kalyan to Pune Cab Fare, Kalyan to Pune Taxi Service, Pune to Kalyan Cab Service, Pune to Kalyan Taxi Service, Pune to Kalyan One Way Cab, Pune to Kalyan Round Trip Cab, Pune to Kalyan Innova Crysta Cab, Pune to Kalyan Ertiga Cab, Pune to Kalyan Sedan Cab, Pune to Kalyan Railway Station Cab, Pune to Kalyan East Cab, Pune to Kalyan West Cab, Online Pune to Kalyan Cab Booking"
  />

  <link
    rel="canonical"
    href="https://www.yatrasetucabs.com/pune-to-kalyan-cab"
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
              <img src='/images/keyword/182.jpg' alt='img' className='img-fluid' />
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

export default Punetokalyancabs ;