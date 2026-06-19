import React from 'react'
import Hero from '../../components/Hero/Hero'
import './LandingPage.css'
import Features from '../../components/Features/Features'
import Footer from '../../components/Footer/Footer'
import Navbar from '../../components/Navbar/Navbar'

const LandingPage = () => {
  return (
    <div className="landing-page">
     
       <Hero/>
       
      <Features/>
     <Footer/>
    </div>
    
  )
}

export default LandingPage