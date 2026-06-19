import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Stats.css'

const Stats = ({ stats, delay = 2500 }) => {
  const statRefs = useRef([]);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      stats.forEach((stat, index) => {
        if (statRefs.current[index]) {
          gsap.to(statRefs.current[index], {
            innerText: stat.value,
            duration: stat.duration || 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            delay: index * 0.15
          });
        }
      });
    }, delay);
    
    return () => clearTimeout(timer);
  }, [stats, delay]);
  
  return (
    <div className="stats-container">
      {stats.map((stat, index) => (
        <div className="stat-item" key={index}>
          <span 
            className="stat-number" 
            ref={el => statRefs.current[index] = el}
            data-target={stat.value}
          >
            0
          </span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}

export default Stats