import React from 'react'
import { init } from './utils/initDroneLayer'

import { useEffect } from 'react'
import './App.css'
import Footer from './components/Footer/Footer'
import Features from './components/Features/Features'
import Hero from './components/Hero/Hero'
import LandingPage from './pages/LandingPage/LandingPage'
import Navbar from './components/Navbar/Navbar'
import { Route,Routes } from 'react-router-dom'
import FleetOperations from './pages/FleetOperations/FleetOperations'
const App = () => {

 
  return (
   <>
      <Navbar />
      <div className='sep'></div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<LandingPage />} />
        <Route path='/FleetOperations' element={<FleetOperations/>}></Route>
      
      </Routes>
   </>
  )
}
export default App