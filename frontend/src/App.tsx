import Navigation from "./components/Navigation"

import Footer from "./sections/Footer"
import Gallery from "./sections/Gallery"
import Hero from "./sections/Hero"
import Promotions from "./sections/Promotions"
import SignatureExperience from "./sections/SignatureExperience"
import WhyChooseUs from "./sections/WhyChooseUs"
import { Outlet } from "react-router-dom"

function App() {

  return (
   <div className="w-full flex flex-col justify-center items-center">
      <Navigation />
        <div className="w-full flex flex-col justify-center items-center">
          <Outlet />
        </div>
      <Footer />
      
   </div>
  )
}

export default App
