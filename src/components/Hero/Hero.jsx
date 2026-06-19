import Stats from '../Stats/Stats'
import { useEffect } from 'react'
import './Hero.css'
import { init } from '../../utils/initDroneLayer'

const Hero = () => {

  useEffect(() => {
    init();
  }, []);

  const statsData = [
    { value: 150, label: 'Drones Deployed', duration: 2 },
    { value: 98, label: '% Success Rate', duration: 1.5 },
    { value: 24, label: 'Hours Coverage', duration: 1.8 },
    { value: 500, label: '+ Clients', duration: 2.2 }
  ];

  return (
    <section className="hero">

      {/* ThreeJS Canvas Mount */}
      <div id="drone-container"></div>

      <div className="hero-content">

        <h1 className="hero-tag">
          Drone Intelligence Platform
        </h1>

        <h1 className="title">
          Project Scout
        </h1>

        <p className="text">
          Transforming aerial surveillance with cutting-edge drone technology.
          Awesome drone-based surveillance platform for real-time monitoring
          and data insights.
        </p>

        <button className="cta-button">
          Get Started
        </button>

        <Stats stats={statsData} delay={2500} />

      </div>

      {/* Floating Cards */}

      <div className="floating-card battery">
        🔋 Battery 98%
      </div>

      <div className="floating-card ai">
        🤖 AI Tracking
      </div>

      <div className="floating-card gps">
        📍 GPS Locked
      </div>

      {/* Scan Rings */}

      <div className="scan-ring ring1"></div>
      <div className="scan-ring ring2"></div>

    </section>
  )
}

export default Hero