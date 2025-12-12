import React from 'react'

export default function AirQualityPanel({ airQuality }) {
  if (!airQuality || !airQuality.list || airQuality.list.length === 0) return null

  const aqi = airQuality.list[0].main.aqi
  const components = airQuality.list[0].components

  const aqiLevels = {
    1: { label: 'Good', color: '#2ecc71', bg: 'rgba(46, 204, 113, 0.1)' },
    2: { label: 'Moderate', color: '#f1c40f', bg: 'rgba(241, 196, 15, 0.1)' },
    3: { label: 'Unhealthy for Sensitive', color: '#e74c3c', bg: 'rgba(231, 76, 60, 0.1)' },
    4: { label: 'Unhealthy', color: '#c0392b', bg: 'rgba(192, 57, 43, 0.1)' },
    5: { label: 'Very Unhealthy', color: '#8b0000', bg: 'rgba(139, 0, 0, 0.1)' }
  }

  const aqiData = aqiLevels[aqi] || aqiLevels[1]

  return (
    <div className="aqi-section">
      <style>{`
        .aqi-section {
          padding: 40px 20px;
          background: linear-gradient(180deg, rgba(156, 39, 176, 0.05), rgba(233, 30, 99, 0.05));
        }
        .aqi-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 30px;
          text-align: center;
        }
        .aqi-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 25px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .aqi-gauge {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        }
        .aqi-circle {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: 700;
          color: white;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        }
        .aqi-label {
          font-size: 1.3rem;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 10px;
        }
        .aqi-description {
          font-size: 0.9rem;
          color: #666;
        }
        .pollutants-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 20px;
        }
        .pollutant-item {
          background: rgba(0, 0, 0, 0.03);
          border-radius: 10px;
          padding: 12px;
        }
        .pollutant-name {
          font-size: 0.8rem;
          color: #999;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 5px;
        }
        .pollutant-value {
          font-size: 1rem;
          font-weight: 700;
          color: #1a1a2e;
        }
      `}</style>

      <h3 className="aqi-title">Air Quality & Pollutants</h3>
      <div className="aqi-container">
        <div className="aqi-gauge">
          <div className="aqi-circle" style={{ background: aqiData.color }}>
            {aqi}
          </div>
          <div className="aqi-label">{aqiData.label}</div>
          <div className="aqi-description">Air Quality Index</div>

          <div className="pollutants-grid">
            <div className="pollutant-item">
              <div className="pollutant-name">PM2.5</div>
              <div className="pollutant-value">{components.pm2_5?.toFixed(1)} µg/m³</div>
            </div>
            <div className="pollutant-item">
              <div className="pollutant-name">PM10</div>
              <div className="pollutant-value">{components.pm10?.toFixed(1)} µg/m³</div>
            </div>
            <div className="pollutant-item">
              <div className="pollutant-name">NO₂</div>
              <div className="pollutant-value">{components.no2?.toFixed(1)} µg/m³</div>
            </div>
            <div className="pollutant-item">
              <div className="pollutant-name">O₃</div>
              <div className="pollutant-value">{components.o3?.toFixed(1)} µg/m³</div>
            </div>
            <div className="pollutant-item">
              <div className="pollutant-name">SO₂</div>
              <div className="pollutant-value">{components.so2?.toFixed(1)} µg/m³</div>
            </div>
            <div className="pollutant-item">
              <div className="pollutant-name">CO</div>
              <div className="pollutant-value">{components.co?.toFixed(1)} µg/m³</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
