import React from 'react'

function celsius(k) {
  return k
}

function getGradientByWeather(weatherMain) {
  const gradients = {
    'Clear': 'linear-gradient(135deg, rgba(255, 179, 71, 0.3), rgba(255, 87, 34, 0.3))',
    'Clouds': 'linear-gradient(135deg, rgba(189, 189, 189, 0.3), rgba(158, 158, 158, 0.3))',
    'Rain': 'linear-gradient(135deg, rgba(66, 133, 244, 0.3), rgba(156, 39, 176, 0.3))',
    'Snow': 'linear-gradient(135deg, rgba(224, 242, 254, 0.3), rgba(173, 216, 230, 0.3))',
    'Thunderstorm': 'linear-gradient(135deg, rgba(103, 58, 183, 0.3), rgba(63, 81, 181, 0.3))',
    'Mist': 'linear-gradient(135deg, rgba(200, 200, 200, 0.3), rgba(150, 150, 150, 0.3))',
    'default': 'linear-gradient(135deg, rgba(100, 181, 246, 0.3), rgba(76, 175, 80, 0.3))'
  }
  return gradients[weatherMain] || gradients.default
}

export default function HeroSection({ data, city }) {
  if (!data) return null

  const { main, weather, wind, sys } = data
  const condition = weather[0]?.main || 'Unknown'
  const description = weather[0]?.description || ''
  const icon = weather[0]?.icon || ''
  const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  const sunset = new Date(sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const getAQIColor = (aqi) => {
    const colors = { 1: '#2ecc71', 2: '#f1c40f', 3: '#e74c3c', 4: '#c0392b', 5: '#8b0000' }
    return colors[aqi] || '#95a5a6'
  }

  return (
    <div
      className="hero-section"
      style={{
        background: `${getGradientByWeather(condition)}, url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><filter id="blur"><feGaussianBlur in="SourceGraphic" stdDeviation="3" /></filter></defs><circle cx="100" cy="100" r="80" fill="rgba(255,255,255,0.05)" filter="url(%23blur)" /><circle cx="1100" cy="700" r="120" fill="rgba(255,255,255,0.03)" filter="url(%23blur)" /></svg>')`,
        backgroundAttachment: 'fixed',
        minHeight: '600px',
        padding: '40px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .hero-section {
          animation: float 6s ease-in-out infinite;
        }
        .hero-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 30px;
          padding: 40px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          max-width: 600px;
          width: 100%;
        }
        .temp-display {
          font-size: 4rem;
          font-weight: 700;
          color: #1a1a2e;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .condition-text {
          font-size: 1.5rem;
          color: #16213e;
          text-transform: capitalize;
          margin: 15px 0;
        }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 25px;
        }
        .info-item {
          background: rgba(255, 255, 255, 0.4);
          padding: 15px;
          border-radius: 12px;
          text-align: center;
        }
        .info-label {
          font-size: 0.85rem;
          color: #555;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .info-value {
          font-size: 1.3rem;
          font-weight: 600;
          color: #1a1a2e;
          margin-top: 5px;
        }
      `}</style>

      <div className="hero-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <h2 style={{ margin: '0 0 10px 0', color: '#1a1a2e', fontSize: '2.5rem' }}>{city}</h2>
            <p style={{ margin: 0, color: '#555', fontSize: '0.95rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
          </div>
          {icon && <img src={`https://openweathermap.org/img/wn/${icon}@4x.png`} alt={description} style={{ width: '100px', height: '100px' }} />}
        </div>

        <div className="temp-display">{celsius(main.temp)}°</div>
        <div className="condition-text">{description}</div>

        <div className="info-grid">
          <div className="info-item">
            <div className="info-label">Feels Like</div>
            <div className="info-value">{celsius(main.feels_like)}°</div>
          </div>
          <div className="info-item">
            <div className="info-label">Humidity</div>
            <div className="info-value">{main.humidity}%</div>
          </div>
          <div className="info-item">
            <div className="info-label">Wind Speed</div>
            <div className="info-value">{wind.speed} m/s</div>
          </div>
          <div className="info-item">
            <div className="info-label">Pressure</div>
            <div className="info-value">{main.pressure} mb</div>
          </div>
          <div className="info-item">
            <div className="info-label">Sunrise</div>
            <div className="info-value">{sunrise}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Sunset</div>
            <div className="info-value">{sunset}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Visibility</div>
            <div className="info-value">{(main.visibility / 1000).toFixed(1)} km</div>
          </div>
          <div className="info-item">
            <div className="info-label">Cloudiness</div>
            <div className="info-value">{data.clouds?.all || 0}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
