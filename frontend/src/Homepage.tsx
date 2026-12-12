import React from 'react'
import AboutUs from "./sections/AboutUs"
import BestSeller from "./sections/BestSeller"
import CallToAction from "./sections/CallToAction"
import CustomerReviews from "./sections/CustomerReviews"
import FeaturedCategories from "./sections/FeaturedCategories"
import Hero from './sections/Hero'
import WhyChooseUs from './sections/WhyChooseUs'
import SignatureExperience from './sections/SignatureExperience'
import Gallery from './sections/Gallery'
import Promotions from './sections/Promotions'

function Homepage() {
  return (
    <div className='w-full'>
      <Hero />
      <FeaturedCategories />
      <AboutUs />
      <BestSeller />
      <WhyChooseUs />
      <SignatureExperience />
      <Gallery />
      <Promotions />
      <CustomerReviews />
      <CallToAction />
      
    </div>
  )
}

export default Homepage
