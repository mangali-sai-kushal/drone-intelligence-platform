import './Features.css'
import gsap from 'gsap'

const Features = () => {
   

  return (
      <section className="cards">
  <div className="card">
    <img
      src="https://images.unsplash.com/photo-1473968512647-3e447244af8f"
      alt="Drone Surveillance"
      className="card-image"
    />

    <div className="card-content">
      <h2 className="card-title">AI Threat Detection</h2>

      <p className="card-text">
        Detect humans, vehicles, and suspicious activities in real time using
        advanced AI-powered surveillance.
      </p>
    </div>
  </div>

  <div className="card">
    <img
      src="https://images.unsplash.com/photo-1473968512647-3e447244af8f"
      alt="GPS Navigation"
      className="card-image"
    />

    <div className="card-content">
      <h2 className="card-title">GPS Navigation</h2>

      <p className="card-text">
        Accurate positioning and route planning for intelligent autonomous
        missions.
      </p>
    </div>
  </div>

  <div className="card">
    <img
      src="https://images.unsplash.com/photo-1508615070457-7baeba4003ab"
      alt="Live Monitoring"
      className="card-image"
    />

    <div className="card-content">
      <h2 className="card-title">Live Monitoring</h2>

      <p className="card-text">
        Monitor telemetry, video feeds, and mission status from a centralized
        dashboard.
      </p>
    </div>
  </div>
  <div className="card">
    <img
      src="https://images.unsplash.com/photo-1508615070457-7baeba4003ab"
      alt="Live Monitoring"
      className="card-image"
    />

    <div className="card-content">
      <h2 className="card-title">Live Monitoring</h2>

      <p className="card-text">
        Monitor telemetry, video feeds, and mission status from a centralized
        dashboard.
      </p>
    </div>
  </div>
</section>
  )
}

export default Features