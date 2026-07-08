import React from 'react'
import { init } from './utils/initDroneLayer'

import { useEffect } from 'react'
import './App.css'
import Footer from './components/Footer/Footer'
import Features from './components/Features/Features'
import Hero from './components/Hero/Hero'
import LandingPage from './pages/LandingPage/LandingPage'
import Navbar from './components/Navbar/Navbar'
import Dashboard from './pages/Dashboard/Dashboard'
import { Route,Routes } from 'react-router-dom'
import FleetOperations from './pages/FleetOperations/FleetOperations'
import Alerts from './pages/Alerts/Alerts'
import Media from './pages/Media/Media'
import Logs from './pages/Logs/Logs'
const App = () => {

 
  return (
   <>
      <Navbar />
      <div className='sep'></div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path='/FleetOperations' element={<FleetOperations/>}></Route>
        <Route path='Alerts' element={<Alerts/>}></Route>
              <Route path='Media' element={<Media/>}></Route>
        <Route path='Logs' element={<Logs/>}></Route>

      </Routes>
   </>
  )
}
export default App
