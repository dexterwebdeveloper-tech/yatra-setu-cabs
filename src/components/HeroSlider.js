import React from 'react';
import Carousel from './Carousel';
import FeaturedBikes from '../pages/FeaturedBikes';
import ChooseUs from '../pages/ChooseUs';
import WorkSection from '../pages/WorkSection';
import PopularBikes from '../pages/PopularBikes';
import FeaturedDestinations from '../pages/FeaturedDestinations';
import FAQSection from '../pages/FAQSection';
import BikeListingBanner from '../pages/BikeListingBanner';
import Testimonials from '../pages/Testimonials';
import BlogSection from '../pages/BlogSection';
import VideoSlider from './VideoSlider';

const HeroSection = () => {
  
  return (

    <div className="th-hero-wrapper hero-1" id="hero">
              {/* <Carousel/> */}
              <VideoSlider/>
              <FeaturedBikes/>
<ChooseUs/>
<WorkSection/>
<PopularBikes/>
<FeaturedDestinations/>
<FAQSection/>
{/* <BikeListingBanner/> */}
<Testimonials/>
<BlogSection></BlogSection>
    </div>
  );
};

export default HeroSection;
