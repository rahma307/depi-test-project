import React from 'react'
import Navbar from '../Navbar/Navbar.jsx'
import AutoSlider from '../AutoSlider/AutoSlider.jsx';
import Carousel from './sec1.jsx';
import FeaturedBooks from './sec2.jsx';
 

export default function LandingPage() {
  return (<>
  <Navbar/>
  <Carousel />
  <AutoSlider/>
  <FeaturedBooks/>
  </>
  )
}
