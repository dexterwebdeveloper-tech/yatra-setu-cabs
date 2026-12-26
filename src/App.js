
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header';
import HeroSection from './components/HeroSlider';
import Footer from './components/Footer';
import Innovacrystacabinpune from './pages/Innova Crysta Cab in Pune';
import ScrollToTop from './components/ScrollToTop';
import Innovacrystaonrentinpune from './pages/Innova Crysta On Rent in Pune';
import Taxibookinginpune from './pages/Taxi Booking in Pune';
import Punetomahabaleshwarinnovacrysta from './pages/Pune to Mahabaleshwar Innova Crysta Cab';
import Punetomumbaiairportinnovacrysta from './pages/Pune to Mumbai Airport Innova Crysta';
import Punetoshirdiinnovacrysta from './pages/Pune to Shirdi Innova Crysta';
import Punetogoainnovacrystacab from './pages/Pune to Goa Innova Crysta Cab';
import Punetobangloreinnvoacrysta from './pages/Pune to Bangalore Innova Crysta Cab';
import Punetohyderabdainnovacrysta from './pages/Pune to Hyderabad Innova Crysta Rental Cab';
import Punedarshaninnovacrystacabs from './pages/Pune Darshan Innova Crysta Cabs';
import Innovacrystacabsinpune from './pages/Innova Crysta Cabs in Pune';
import Innovacarrenntalinpune from './pages/Innova Car Rental In Pune';
import Innovataxiserviceinpune from './pages/Innova Taxi Service in Pune';
import Bookinnovaforoutstationpune from './pages/Book Innova for Outstation Pune';
import Punetooutstationinnovacrystabooking from './pages/Pune to Outstation Innova Crysta Booking';
import Punetomumbaiairpoertinnoa from './pages/Pune to Mumbai Airport Innova Crysta Car Rental';
import Punetoshirdiinnovacrystacabs from './pages/Pune to Shirdi Innova Crysta Cabs';
import Punetopandharpurcrsyta from './pages/Pune to Pandharpur Crysta Cabs Service';
import Innovacrystapuneairporttaxi from './pages/Innova Crysta Pune Airport Taxi';
import Puneaurangabadinnovacystacab from './pages/Pune Aurangabad Innova Crysta Cab Service';
import Punetohyderabadinnnovacrysta from './pages/Pune to Hyderabad Innova Crysta Taxi Fare';
import Punetosuratinnovacab from './pages/Pune to Surat Innova Cabs Booking';
import Punetoindoreinnovacrysta from './pages/Pune to Indore Innova Crysta Cabs Booking';
import Punetolonavalainnovacrystacabs from './pages/Pune to Lonavala Innova Crysta Cabs Taxi';
import Punetokolhapurinnovacrysta from './pages/Pune to Kolhapur Innova Crysta Cab Service';
import Punetogoainnovacrystacabservice from './pages/Pune to Goa Innova Crysta Cab Service';
import Innovacrystacarhireforevents from './pages/Innova Crysta Car Hire for Events Pune';
import Innovacrystacarrentalinvimannagar from './pages/Innova Crysta Car Rental in Viman Nagar';
import Punetoalibaugcab from './pages/Pune to Alibag Innova Crysta Cab Service';
import Punetorajsthancab from './pages/Pune to Rajasthan Innova Crysta Rental';
import Punetonagpurinnovacrystacar from './pages/Pune to Nagpur Innova Crysta Car Rental';
import Punesarshaninnovacrysta from './pages/Pune Darshan Innova Crysta Booking';
import Punetobhimashankarinnovacrysta from './pages/Pune to Bhimashankar Innova Crysta Taxi Service';
import Punetoashtavinayakdarshan from './pages/Pune to Ashtavinayak Darshan Innova Crysta Booking';
import Punetojyotilingayatrainnova from './pages/Pune to Jyotirlinga Yatra Innova Crysta Cab';
import Punetotrimbkeshwarinnovacrysta from './pages/Pune to Trimbakeshwar Innova Crysta Cab';
import Punetokonkandarshaninnova from './pages/Pune To Konkan Darshan Innova Crysta Cab';
import Punetomumbaiinnovacrysta from './pages/Pune to Mumbai Innova Crysta Cab';
import Punetooutstationcabs from './pages/Pune to Outstations Cabs';
import Punetomahabaleshwarcab from './pages/Pune to Mahabaleshwar Cab';
import Punetolonavalacab from './pages/Pune to Lonavala Cab';
import Punetomatherancabs from './pages/Pune to Matheran Cabs';
import Punetofivejyotilingadarshan from './pages/Pune to 5 Jyotirlinga Darshan Cab';
import Punetobhimashankarcabs from './pages/Pune to Bhimashankar Cab';
import Punetoaurangabadcab from './pages/Pune to Aurangabad Cab Service';
import Punetonashikcabservice from './pages/Pune to Nashik Cab Service';
import Punetokolhapurcabservice from './pages/Pune to Kolhapur Cab Service';
import Punetoalibaugcabservice from './pages/Pune to Alibaug Cab';
import Punetogoacabservice from './pages/Pune to Goa Cab Service';
import Goatopunecabs from './pages/Goa to Pune Cabs';
import Punetoashtavinayakcabs from './pages/Pune to Ashtavinayak Cabs';
import Punetogoacabs from './pages/Pune to Goa Cabs';
import Punetojyotilingadarshan from './pages/Pune to Jyotirlinga Darshan Package';
import Punetoakkalkotcabs from './pages/Pune to Akkalkot Cabs';
import Punetopandharpurcabs from './pages/Pune to Pandharpur Cab';
import Punetogrishneshwarjyotilinga from './pages/Pune to Grishneshwar Jyotirlinga Cab';
import Punetoalibagcabs from './pages/Pune to Alibag Cab';
import Punetojyotibacabs from './pages/Pune to Jyotiba Cab';
import Punetoshirdicabs from './pages/Pune to Shirdi Cab';
import Punetoayodhyatourpackages from './pages/Pune to Ayodhya Tour Package';
import Punetomahabaleshwarsedan from './pages/Pune to Mahabaleshwar Sedan Cab';
import Punetovidharbhcab from './pages/Pune to Vidarbha Cab Service';
import Punetohyderabadcab from './pages/Pune to Hyderabad Cab';
import Punetoujjaincabs from './pages/Pune to Ujjain Cab';
import Punerailwaystationcab from './pages/Pune Railway Station Cab Service';
import Cheapcabserviceinpune from './pages/Cheap Cab Service in Pune';
import Onlinecabbookingpune from './pages/Online Cab Booking Pune';
import Punetobanglorecab from './pages/Pune to Bangalore Cab';
import Punetogujratcab from './pages/Pune to Gujarat Cab Service';
import Punetonagpurcab from './pages/Pune to Nagpur Cab';
import Punetoahmednagarcab from './pages/Pune to Ahmednagar Cab';
import Punetolaturcab from './pages/Pune to Latur Cab';
import Punetosataracab from './pages/Pune to Satara Cab';
import Punetosanglicab from './pages/Pune to Sangli Cab';
import Punetosolapurcab from './pages/Pune to Solapur Cab';
import Puneairportcabs from './pages/Pune Airport Cab';
import Puneoutstationcabs from './pages/Pune to Outstation Cabs';
import Punetorajsthancabs from './pages/Pune to Rajasthan Cab';
import Punetosamhajinagarcabs from './pages/Pune to Sambhajinagar Cab';
import Punetoshulecab from './pages/Pune to Dhule Cab';
import Punetojalnacab from './pages/Pune to Jalna Cab';
import Punetoashtavinyakcabs from './pages/Pune to Ashtavinayak Cab';
import Punetotelanganacab from './pages/Pune to Telangana Cab';
import Punetoindorecab from './pages/Pune to Indore Cab';
import Punetaxiservice from './pages/Pune Taxi Service';
import Bestcabserviceinpune from './pages/Best Cab Service in Pune';
import Puneonewaycabservice from './pages/Pune One Way Cab Service';
import Punetolocalandoutstationcab from './pages/Pune Local and Outstation Cab';
import Punetojalgaoncabservice from './pages/Pune to Jalgaon Cab Service';
import Punetothanecab from './pages/Pune to Thane Cab';
import Punetopanvelcabs from './pages/Pune to Panvel Cabs';
import Punetonandedcabservice from './pages/Pune to Nanded Cab Service';
import Punetosuratcab from './pages/Pune to Surat Cab';
import Punetoahmdabadcab from './pages/Pune to Ahmedabad Cab';
import Punetomahabaleshwartaxi from './pages/Pune to Mahabaleshwar Taxi';
import Punetolgatpuritaxi from './pages/Pune to Igatpuri Taxi';
import Punetotaminighatcab from './pages/Pune to Tamhini Ghat Cab';
import Punetotrimbkeshwarcab from './pages/Pune to Trimbakeshwar Cab Service';
import Punetojejuricab from './pages/Pune to Jejuri Cab Service';
import Punetoaundhnagnathcab from './pages/Pune to Aundha Nagnath Cab';
import Punetokonkandarshancab from './pages/Pune to Konkan Darshan Cab';
import Bestoutstationcabservice from './pages/Best Outstation Cab Service in Pune';
import Punetopanchganicab from './pages/Pune to Panchgani Cabs';
import Hinjewadicabservice from './pages/Hinjewadi Cab Service';
import Cabserviceinkharadi from './pages/Cab Service in Kharadi';
import Cabserviceinwagholi from './pages/Cab Service in Wagholi';
import Cabserviceinmundhwa from './pages/Cab Service in Mundhwa';
import Cabserviceinjalyaninagar from './pages/Cab Service in Kalyani Nagar';
import Cabserviceinkothrud from './pages/Cab Service in Kothrud';
import Punetokhatushyamtour from './pages/Pune to Khatu Shyam Tour Package';
import Punetojaisalmertourpackages from './pages/Pune to Jaisalmer Tour Package';
import Puneairportcabservice from './pages/Pune Airport Cab Service';
import Cabserviceinlohegaon from './pages/Cab Service in Lohegaon';
import Ertigaonrentinpune from './pages/Ertiga On Rent in Pune';
import Ertigahireinpune from './pages/Ertiga Hire in Pune';
import Sedancabservice from './pages/Sedan Cab Service';
import Hyndudsixcentcabdinpune from './pages/Hyundai Xcent Cabs in Pune';
import Swiftdzireinrentinounent from './pages/Swift Dzire On Rent in Pune';
import Auracabserviceinpune from './pages/Aura Cab Service in Pune';
import Punedarshansedancab from './pages/Pune Darshan Sedan Cab Booking';
import Punetomumbaicabs from './pages/Pune to Mumbai Cabs';
import Punetomumbaiairportcabs from './pages/Pune to Mumbai Airport Cab';
import Punetomumbaiinternatinal from './pages/Pune to Mumbai International Airport Cab';
import Punetomumbaioneway from './pages/Pune to Mumbai One Way Cab';
import Punemumbaicarhire from './pages/Pune Mumbai Car Hire';
import Punetomumbaitaxifare from './pages/Pune to Mumbai Taxi Fare';
import Punetomumbaionlinecabbooking from './pages/Pune to Mumbai Online Cab Booking';
import Pimprichichwadtomumbai from './pages/Pimpri Chinchwad to Mumbai Cab';
import Banertomumbaicabs from './pages/Baner to Mumbai Cabs';
import Hinjewaditomumbaicabs from './pages/Hinjewadi to Mumbai Cabs';
import Pimplesaudagartomumbaicab from './pages/Pimple Saudagar to Mumbai Cab Service';
import Wakadtomumbaicabs from './pages/Wakad to Mumbai Cabs';
import Hadapsartomumbaicabs from './pages/Hadapsar to Mumbai Cabs';
import Kalyaninagartomumbaitaxi from './pages/Kalyani Nagar to Mumbai Taxi';
import Koregaonparktomumbaicacbd from './pages/Koregaon Park to Mumbai Cabs';
import Kothrudtomumbaicabs from './pages/Kothrud to Mumbai Cabs';
import Kharaditomumbaicabs from './pages/Kharadi to Mumbai Cabs';
import Shivajinagartomumbaicabs from './pages/Shivajinagar to Mumbai Cabs';
import Punetomumbaiertigacab from './pages/Pune to Mumbai Ertiga Cab';
import Punetomumbaisedancabs from './pages/Pune to Mumbai Sedan Cab';
import Kondhwatomumbaicabs from './pages/Kondhwa to Mumbai Cabs';
import Vimannagartomumbaicabs from './pages/Viman Nagar to Mumbai Cabs';
import Katrajtomumbaicabservice from './pages/Katraj to Mumbai Cab Service';
import Punestationtomumbaicasservice from './pages/Pune Station to Mumbai Cabs Service';
import Boatclubroadtomumbaicabs from './pages/Boat Club Road to Mumbai Cabs';
import Vishrantwaditomumbaicabs from './pages/Vishrantwadi to Mumbai Cabs';
import Alanditomumbaicabs from './pages/Alandi to Mumbai Cabs Service';
import Wagholitomumbaicabs from './pages/Wagholi to Mumbai Cabs';
import Cabserviceinpimprichichwad from './pages/Cab Service in Pimpri Chinchwad';
import Cheapestcabserviceinpune from './pages/Cheapest Cab Service in Pune';
import Punetomumbairoundtripcabfare from './pages/Pune to Mumbai Round Trip Cab Fare';
import Punetomumbaicabbooking from './pages/Pune to Mumbai Cab Booking';
import Bookcabfrompunetomumbai from './pages/Book Cab from Pune to Mumbai';
import Punetonavimumbaiairportcab from './pages/Pune to Navi Mumbai Airport Cab';
import Punetonavimumbaicab from './pages/Pune to Navi Mumbai Cab';
import Punetonavimumbaiinnovacrysta from './pages/Pune to Navi Mumbai Innova Crysta';
import Punetomumbaiairportddrop from './pages/Pune to Mumbai Airport Drop Innova';
import Punemulundcabservice from './pages/Pune Mulund Cab Service';
import Punetomumbaidarshancab from './pages/Pune to Mumbai Darshan Cab';
import Punetomumbaidarshanpackages from './pages/Pune to Mumbai Darshan Package';
import Punetodadarcab from './pages/Pune to Dadar Cab';
import Punetobadracab from './pages/Pune to Bandra Cab';
import Punetovasivirarcab from './pages/Pune to Vasai & Virar Cab';
import Punetopowaicab from './pages/Pune to Powai Cab';
import Punemumbaitaxiservice from './pages/Pune Mumbai Taxi Service';
import Onewaycabpunetomumbai from './pages/One Way Cab Pune to Mumbai';
import Punetomiraroadcab from './pages/Pune to Mira Road Cab';
import Punetomumbaiairportreturn from './pages/Pune to Mumbai Airport Return Cab';
import Punetoborivalicab from './pages/Pune to Borivali Cab';
import Punetokalyancabs from './pages/Pune to Kalyan Cab';
import Taxifrompunetomumbaiairport from './pages/Taxi From Pune to Mumbai Airport';
import Punetomumbaiairportertiga from './pages/Pune to Mumbai Airport Ertiga Cab';
import Bestcabservicepunetomumbai from './pages/Best Cab Service Pune to Mumbai';
import Puneairporttomumbaiairport from './pages/Pune Airport to Mumbai Airport Cab';
import Contact from './pages/Contact';
import AboutSection from './pages/AboutSection';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import Gallery from './components/Gallery';
import Career from './components/Career';
import Enquiry from './components/Enquiry';
import Services from './components/Services';
import OurFleet from './pages/OurFleet';
import Packages from './pages/Packages';
import OurNetwork from './components/OurNetwork';
import WebMCP from './components/WebMCP';
import BusinessSchema from './components/BusinessSchema';
import FloatingContact from './components/FloatingContact';

function App() {
  return (
    <Router>
      {/* <ContactButtons /> */}
      <ScrollToTop />
      <FloatingContact />
      <WebMCP/>
      <BusinessSchema/>
<Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/about-us" element={<AboutSection />} />
        <Route path="/term-condition" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/our-fleet" element={<OurFleet />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/OurNetwork" element={<OurNetwork />} />
        <Route path="/career" element={<Career />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/services" element={<Services/>} />
        <Route path="/innova-crysta-cab-in-pune" element={<Innovacrystacabinpune />} />
        <Route path="/innova-crysta-on-rent-in-pune" element={<Innovacrystaonrentinpune />} />
<Route path="/taxi-booking-in-pune" element={<Taxibookinginpune />} />
<Route path="/pune-to-mahabaleshwar-innova-crysta-cab" element={<Punetomahabaleshwarinnovacrysta />} />
<Route path="/pune-to-mumbai-airport-innova-crysta" element={<Punetomumbaiairportinnovacrysta />} />
<Route path="/pune-to-shirdi-innova-crysta" element={<Punetoshirdiinnovacrysta />} />
<Route path="/pune-to-goa-innova-crysta-cab" element={<Punetogoainnovacrystacab />} />
<Route path="/pune-to-bangalore-innova-crysta-cab" element={<Punetobangloreinnvoacrysta />} />
<Route path="/pune-to-hyderabad-innova-crysta-rental-cab" element={<Punetohyderabdainnovacrysta />} />
<Route path="/pune-darshan-innova-crysta-cabs" element={<Punedarshaninnovacrystacabs />} />
<Route path="/innova-crysta-cabs-in-pune" element={<Innovacrystacabsinpune />} />
<Route path="/innova-car-rental-in-pune" element={<Innovacarrenntalinpune />} />
<Route path="/innova-taxi-service-in-pune" element={<Innovataxiserviceinpune />} />
<Route path="/book-innova-for-outstation-pune" element={<Bookinnovaforoutstationpune />} />
<Route path="/pune-to-outstation-innova-crysta-booking" element={<Punetooutstationinnovacrystabooking />} />
<Route path="/pune-to-mumbai-airport-innova-crysta-car-rental" element={<Punetomumbaiairpoertinnoa />} />
<Route path="/pune-to-shirdi-innova-crysta-cabs" element={<Punetoshirdiinnovacrystacabs />} />
<Route path="/pune-to-pandharpur-crysta-cabs-service" element={<Punetopandharpurcrsyta />} />
<Route path="/innova-crysta-pune-airport-taxi" element={<Innovacrystapuneairporttaxi />} />
<Route path="/pune-aurangabad-innova-crysta-cab-service" element={<Puneaurangabadinnovacystacab />} />
<Route path="/pune-to-hyderabad-innova-crysta-taxi-fare" element={<Punetohyderabadinnnovacrysta />} />
<Route path="/pune-to-surat-innova-cabs-booking" element={<Punetosuratinnovacab />} />
<Route path="/pune-to-indore-innova-crysta-cabs-booking" element={<Punetoindoreinnovacrysta />} />
<Route path="/pune-to-lonavala-innova-crysta-cabs-taxi" element={<Punetolonavalainnovacrystacabs />} />
<Route path="/pune-to-kolhapur-innova-crysta-cab-service" element={<Punetokolhapurinnovacrysta />} />
<Route path="/pune-to-goa-innova-crysta-cab-service" element={<Punetogoainnovacrystacabservice />} />
<Route path="/innova-crysta-car-hire-for-events-pune" element={<Innovacrystacarhireforevents />} />
<Route path="/innova-crysta-car-rental-in-viman-nagar" element={<Innovacrystacarrentalinvimannagar />} />
<Route path="/pune-to-alibag-innova-crysta-cab-service" element={<Punetoalibaugcab />} />
<Route path="/pune-to-rajasthan-innova-crysta-rental" element={<Punetorajsthancab />} />
<Route path="/pune-to-nagpur-innova-crysta-car-rental" element={<Punetonagpurinnovacrystacar />} />
<Route path="/pune-darshan-innova-crysta-booking" element={<Punesarshaninnovacrysta />} />
<Route path="/pune-to-bhimashankar-innova-crysta-taxi-service" element={<Punetobhimashankarinnovacrysta />} />
<Route path="/pune-to-ashtavinayak-darshan-innova-crysta-booking" element={<Punetoashtavinayakdarshan />} />
<Route path="/pune-to-jyotirlinga-yatra-innova-crysta-cab" element={<Punetojyotilingayatrainnova />} />
<Route path="/pune-to-trimbakeshwar-innova-crysta-cab" element={<Punetotrimbkeshwarinnovacrysta />} />
<Route path="/pune-to-konkan-darshan-innova-crysta-cab" element={<Punetokonkandarshaninnova />} />
<Route path="/pune-to-mumbai-innova-crysta-cab" element={<Punetomumbaiinnovacrysta />} />
<Route path="/pune-to-outstations-cabs" element={<Punetooutstationcabs />} />
<Route path="/pune-to-mahabaleshwar-cab" element={<Punetomahabaleshwarcab />} />
<Route path="/pune-to-lonavala-cab" element={<Punetolonavalacab />} />
<Route path="/pune-to-matheran-cabs" element={<Punetomatherancabs />} />
<Route path="/pune-to-5-jyotirlinga-darshan-cab" element={<Punetofivejyotilingadarshan />} />
<Route path="/pune-to-bhimashankar-cab" element={<Punetobhimashankarcabs />} />
<Route path="/pune-to-aurangabad-cab-service" element={<Punetoaurangabadcab />} />
<Route path="/pune-to-nashik-cab-service" element={<Punetonashikcabservice />} />
<Route path="/pune-to-kolhapur-cab-service" element={<Punetokolhapurcabservice />} />
<Route path="/pune-to-alibaug-cab" element={<Punetoalibaugcabservice />} />
<Route path="/pune-to-goa-cab-service" element={<Punetogoacabservice />} />
<Route path="/goa-to-pune-cabs" element={<Goatopunecabs />} />
<Route path="/pune-to-ashtavinayak-cabs" element={<Punetoashtavinayakcabs />} />
<Route path="/pune-to-goa-cabs" element={<Punetogoacabs />} />
<Route path="/pune-to-jyotirlinga-darshan-package" element={<Punetojyotilingadarshan />} />
<Route path="/pune-to-akkalkot-cabs" element={<Punetoakkalkotcabs />} />
<Route path="/pune-to-pandharpur-cab" element={<Punetopandharpurcabs />} />
<Route path="/pune-to-grishneshwar-jyotirlinga-cab" element={<Punetogrishneshwarjyotilinga />} />
<Route path="/pune-to-alibag-cab" element={<Punetoalibagcabs />} />
<Route path="/pune-to-jyotiba-cab" element={<Punetojyotibacabs />} />
<Route path="/pune-to-shirdi-cab" element={<Punetoshirdicabs />} />
<Route path="/pune-to-ayodhya-tour-package" element={<Punetoayodhyatourpackages />} />
<Route path="/pune-to-mahabaleshwar-sedan-cab" element={<Punetomahabaleshwarsedan />} />
<Route path="/pune-to-vidarbha-cab-service" element={<Punetovidharbhcab />} />
<Route path="/pune-to-hyderabad-cab" element={<Punetohyderabadcab />} />
<Route path="/pune-to-ujjain-cab" element={<Punetoujjaincabs />} />
<Route path="/pune-railway-station-cab-service" element={<Punerailwaystationcab />} />

<Route path="/cheap-cab-service-in-pune" element={<Cheapcabserviceinpune />} />
<Route path="/online-cab-booking-pune" element={<Onlinecabbookingpune />} />
<Route path="/pune-to-bangalore-cab" element={<Punetobanglorecab />} />
<Route path="/pune-to-gujarat-cab-service" element={<Punetogujratcab />} />
<Route path="/pune-to-nagpur-cab" element={<Punetonagpurcab />} />
<Route path="/pune-to-ahmednagar-cab" element={<Punetoahmednagarcab />} />
<Route path="/pune-to-latur-cab" element={<Punetolaturcab />} />
<Route path="/pune-to-satara-cab" element={<Punetosataracab />} />
<Route path="/pune-to-sangli-cab" element={<Punetosanglicab />} />
<Route path="/pune-to-solapur-cab" element={<Punetosolapurcab />} />
<Route path="/pune-airport-cab" element={<Puneairportcabs />} />
<Route path="/pune-to-outstation-cabs" element={<Puneoutstationcabs />} />
<Route path="/pune-to-rajasthan-cab" element={<Punetorajsthancabs />} />
<Route path="/pune-to-sambhajinagar-cab" element={<Punetosamhajinagarcabs />} />
<Route path="/pune-to-dhule-cab" element={<Punetoshulecab />} />
<Route path="/pune-to-jalna-cab" element={<Punetojalnacab />} />
<Route path="/pune-to-ashtavinayak-cab" element={<Punetoashtavinyakcabs />} />
<Route path="/pune-to-telangana-cab" element={<Punetotelanganacab />} />
<Route path="/pune-to-indore-cab" element={<Punetoindorecab />} />
<Route path="/pune-taxi-service" element={<Punetaxiservice />} />
<Route path="/best-cab-service-in-pune" element={<Bestcabserviceinpune />} />
<Route path="/pune-one-way-cab-service" element={<Puneonewaycabservice />} />
<Route path="/pune-local-and-outstation-cab" element={<Punetolocalandoutstationcab />} />
<Route path="/pune-to-jalgaon-cab-service" element={<Punetojalgaoncabservice />} />
<Route path="/pune-to-thane-cab" element={<Punetothanecab />} />
<Route path="/pune-to-panvel-cabs" element={<Punetopanvelcabs />} />
<Route path="/pune-to-nanded-cab-service" element={<Punetonandedcabservice />} />
<Route path="/pune-to-surat-cab" element={<Punetosuratcab />} />
<Route path="/pune-to-ahmedabad-cab" element={<Punetoahmdabadcab />} />
<Route path="/pune-to-mahabaleshwar-taxi" element={<Punetomahabaleshwartaxi />} />
<Route path="/pune-to-igatpuri-taxi" element={<Punetolgatpuritaxi />} />
<Route path="/pune-to-tamhini-ghat-cab" element={<Punetotaminighatcab />} />
<Route path="/pune-to-trimbakeshwar-cab-service" element={<Punetotrimbkeshwarcab />} />
<Route path="/pune-to-jejuri-cab-service" element={<Punetojejuricab />} />
<Route path="/pune-to-aundha-nagnath-cab" element={<Punetoaundhnagnathcab />} />
<Route path="/pune-to-konkan-darshan-cab" element={<Punetokonkandarshancab />} />
<Route path="/best-outstation-cab-service-in-pune" element={<Bestoutstationcabservice />} />
<Route path="/pune-to-panchgani-cabs" element={<Punetopanchganicab />} />
<Route path="/hinjewadi-cab-service" element={<Hinjewadicabservice />} />
<Route path="/cab-service-in-kharadi" element={<Cabserviceinkharadi />} />
<Route path="/cab-service-in-wagholi" element={<Cabserviceinwagholi />} />
<Route path="/cab-service-in-mundhwa" element={<Cabserviceinmundhwa />} />
<Route path="/cab-service-in-kalyani-nagar" element={<Cabserviceinjalyaninagar />} />
<Route path="/cab-service-in-kothrud" element={<Cabserviceinkothrud />} />
<Route path="/pune-to-khatu-shyam-tour-package" element={<Punetokhatushyamtour />} />
<Route path="/pune-to-jaisalmer-tour-package" element={<Punetojaisalmertourpackages />} />
<Route path="/pune-airport-cab-service" element={<Puneairportcabservice />} />
<Route path="/cab-service-in-lohegaon" element={<Cabserviceinlohegaon />} />
<Route path="/ertiga-on-rent-in-pune" element={<Ertigaonrentinpune />} />
<Route path="/ertiga-hire-in-pune" element={<Ertigahireinpune />} />
<Route path="/sedan-cab-service" element={<Sedancabservice />} />
<Route path="/hyundai-xcent-cabs-in-pune" element={<Hyndudsixcentcabdinpune />} />
<Route path="/swift-dzire-on-rent-in-pune" element={<Swiftdzireinrentinounent />} />
<Route path="/aura-cab-service-in-pune" element={<Auracabserviceinpune />} />
<Route path="/pune-darshan-sedan-cab-booking" element={<Punedarshansedancab />} />
<Route path="/pune-to-mumbai-cabs" element={<Punetomumbaicabs />} />
<Route path="/pune-to-mumbai-airport-cab" element={<Punetomumbaiairportcabs />} />
<Route path="/pune-to-mumbai-international-airport-cab" element={<Punetomumbaiinternatinal />} />










<Route path="/pune-to-mumbai-one-way-cab" element={<Punetomumbaioneway />} />
<Route path="/pune-mumbai-car-hire" element={<Punemumbaicarhire />} />
<Route path="/pune-to-mumbai-taxi-fare" element={<Punetomumbaitaxifare />} />
<Route path="/pune-to-mumbai-online-cab-booking" element={<Punetomumbaionlinecabbooking />} />
<Route path="/pimpri-chinchwad-to-mumbai-cab" element={<Pimprichichwadtomumbai />} />
<Route path="/baner-to-mumbai-cabs" element={<Banertomumbaicabs />} />
<Route path="/hinjewadi-to-mumbai-cabs" element={<Hinjewaditomumbaicabs />} />
<Route path="/pimple-saudagar-to-mumbai-cab-service" element={<Pimplesaudagartomumbaicab />} />
<Route path="/wakad-to-mumbai-cabs" element={<Wakadtomumbaicabs />} />
<Route path="/hadapsar-to-mumbai-cabs" element={<Hadapsartomumbaicabs />} />
<Route path="/kalyani-nagar-to-mumbai-taxi" element={<Kalyaninagartomumbaitaxi />} />
<Route path="/koregaon-park-to-mumbai-cabs" element={<Koregaonparktomumbaicacbd />} />
<Route path="/kothrud-to-mumbai-cabs" element={<Kothrudtomumbaicabs />} />
<Route path="/kharadi-to-mumbai-cabs" element={<Kharaditomumbaicabs />} />
<Route path="/shivajinagar-to-mumbai-cabs" element={<Shivajinagartomumbaicabs />} />
<Route path="/pune-to-mumbai-ertiga-cab" element={<Punetomumbaiertigacab />} />
<Route path="/pune-to-mumbai-sedan-cab" element={<Punetomumbaisedancabs />} />
<Route path="/kondhwa-to-mumbai-cabs" element={<Kondhwatomumbaicabs />} />
<Route path="/viman-nagar-to-mumbai-cabs" element={<Vimannagartomumbaicabs />} />
<Route path="/katraj-to-mumbai-cab-service" element={<Katrajtomumbaicabservice />} />
<Route path="/pune-station-to-mumbai-cabs-service" element={<Punestationtomumbaicasservice />} />
<Route path="/boat-club-road-to-mumbai-cabs" element={<Boatclubroadtomumbaicabs />} />
<Route path="/vishrantwadi-to-mumbai-cabs" element={<Vishrantwaditomumbaicabs />} />
<Route path="/alandi-to-mumbai-cabs-service" element={<Alanditomumbaicabs />} />
<Route path="/wagholi-to-mumbai-cabs" element={<Wagholitomumbaicabs />} />
<Route path="/cab-service-in-pimpri-chinchwad" element={<Cabserviceinpimprichichwad />} />
<Route path="/cheapest-cab-service-in-pune" element={<Cheapestcabserviceinpune />} />
<Route path="/pune-to-mumbai-round-trip-cab-fare" element={<Punetomumbairoundtripcabfare />} />
<Route path="/pune-to-mumbai-cab-booking" element={<Punetomumbaicabbooking />} />
<Route path="/book-cab-from-pune-to-mumbai" element={<Bookcabfrompunetomumbai />} />
<Route path="/pune-to-navi-mumbai-airport-cab" element={<Punetonavimumbaiairportcab />} />
<Route path="/pune-to-navi-mumbai-cab" element={<Punetonavimumbaicab />} />
<Route path="/pune-to-navi-mumbai-innova-crysta" element={<Punetonavimumbaiinnovacrysta />} />
<Route path="/pune-to-mumbai-airport-drop-innova" element={<Punetomumbaiairportddrop />} />
<Route path="/pune-mulund-cab-service" element={<Punemulundcabservice />} />
<Route path="/pune-to-mumbai-darshan-cab" element={<Punetomumbaidarshancab />} />
<Route path="/pune-to-mumbai-darshan-package" element={<Punetomumbaidarshanpackages />} />
<Route path="/pune-to-dadar-cab" element={<Punetodadarcab />} />
<Route path="/pune-to-bandra-cab" element={<Punetobadracab />} />
<Route path="/pune-to-vasai-virar-cab" element={<Punetovasivirarcab />} />
<Route path="/pune-to-powai-cab" element={<Punetopowaicab />} />
<Route path="/pune-mumbai-taxi-service" element={<Punemumbaitaxiservice />} />
<Route path="/one-way-cab-pune-to-mumbai" element={<Onewaycabpunetomumbai />} />
<Route path="/pune-to-mira-road-cab" element={<Punetomiraroadcab />} />
<Route path="/pune-to-mumbai-airport-return-cab" element={<Punetomumbaiairportreturn />} />
<Route path="/pune-to-borivali-cab" element={<Punetoborivalicab />} />
<Route path="/pune-to-kalyan-cab" element={<Punetokalyancabs />} />
<Route path="/taxi-from-pune-to-mumbai-airport" element={<Taxifrompunetomumbaiairport />} />
<Route path="/pune-to-mumbai-airport-ertiga-cab" element={<Punetomumbaiairportertiga />} />
<Route path="/best-cab-service-pune-to-mumbai" element={<Bestcabservicepunetomumbai />} />
<Route path="/pune-airport-to-mumbai-airport-cab" element={<Puneairporttomumbaiairport />} />
      </Routes>



      <Footer />
    </Router>
  );
}

export default App;
