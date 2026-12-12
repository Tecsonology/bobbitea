import AboutUs from "./sections/AboutUs"
import BestSeller from "./sections/BestSeller"
import CallToAction from "./sections/CallToAction"
import FeaturedCategories from "./sections/FeaturedCategories"
import Hero from './sections/Hero'


function Homepage() {
  return (
    <div className='w-full'>
      <Hero />
      <FeaturedCategories />
      <BestSeller />
      <AboutUs />
      
    
      <CallToAction />
      
    </div>
  )
}

export default Homepage
