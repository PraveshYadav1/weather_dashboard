// import React, { useState } from "react";

// function toCelsius(v) {
//   if (v == null || isNaN(v)) return "–";
//   return v > 200 ? (v - 273.15).toFixed(1) : v.toFixed(1);
// }

// export default function HourlyForecast({ hourly }) {
//   const [hoveredIdx, setHoveredIdx] = useState(null);

//   if (!hourly || hourly.length === 0) return null;

//   return (
//     <div className="hourly-section">
//       <style>{`
//         .hourly-section {
//           padding: 40px 20px;
//           background: linear-gradient(135deg, #d8efff 0%, #eaf7e9 100%);
//         }
        
//         .hourly-title {
//           font-size: 2rem;
//           font-weight: 800;
//           color: #222;
//           text-align: center;
//           margin-bottom: 25px;
//         }

//         .hourly-scroll {
//           display: flex;
//           gap: 14px;
//           overflow-x: auto;
//           padding: 10px 5px;
//           scroll-behavior: smooth;
//           -webkit-overflow-scrolling: touch;
//         }

//         .hourly-scroll::-webkit-scrollbar {
//           height: 6px;
//         }
//         .hourly-scroll::-webkit-scrollbar-thumb {
//           background: rgba(0,0,0,0.3);
//           border-radius: 10px;
//         }

//         .hourly-bubble {
//           flex-shrink: 0;
//           background: rgba(255, 255, 255, 0.85);
//           backdrop-filter: blur(12px);
//           padding: 18px;
//           min-width: 110px;
//           border-radius: 18px;
//           border: 1px solid rgba(255,255,255,0.4);
//           text-align: center;
//           cursor: pointer;
//           transition: all 0.25s ease;
//           box-shadow: 0 6px 20px rgba(0,0,0,0.05);
//         }

//         .hourly-bubble:hover {
//           transform: translateY(-6px);
//           box-shadow: 0 12px 25px rgba(0,0,0,0.12);
//           background: rgba(255,255,255,0.95);
//         }

//         .hourly-time {
//           font-size: 0.9rem;
//           font-weight: 700;
//           color: #555;
//           margin-bottom: 6px;
//         }

//         .hourly-icon {
//           width: 48px;
//           height: 48px;
//         }

//         .hourly-temp {
//           font-size: 1.25rem;
//           font-weight: 800;
//           color: #222;
//           margin-top: 6px;
//         }

//         .hourly-tooltip {
//           font-size: 0.75rem;
//           color: #666;
//           margin-top: 8px;
//           opacity: 0;
//           transition: opacity 0.3s ease;
//         }

//         .hourly-bubble:hover .hourly-tooltip {
//           opacity: 1;
//         }

//         @media (max-width: 500px) {
//           .hourly-bubble {
//             min-width: 95px;
//             padding: 15px;
//           }
//           .hourly-title {
//             font-size: 1.6rem;
//           }
//         }
//       `}</style>

//       <h3 className="hourly-title">Hourly Forecast</h3>

//       <div className="hourly-scroll">
//         {hourly.slice(0, 48).map((hour, idx) => {
//           const time = new Date(hour.dt * 1000);
//           const timeStr = time.toLocaleTimeString("en-US", {
//             hour: "numeric",
//             hour12: true,
//           });

//           const icon = hour.weather?.[0]?.icon || "";
//           const temp = toCelsius(hour.temp);
//           const humidity = hour.humidity ?? "–";
//           const rain = hour.pop != null ? (hour.pop * 100).toFixed(0) : "–";

//           return (
//             <div
//               key={idx}
//               className="hourly-bubble"
//               onMouseEnter={() => setHoveredIdx(idx)}
//               onMouseLeave={() => setHoveredIdx(null)}
//             >
//               <div className="hourly-time">{timeStr}</div>

//               {icon && (
//                 <img
//                   src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
//                   alt="weather"
//                   className="hourly-icon"
//                 />
//               )}

//               <div className="hourly-temp">{temp}°</div>

//               {hoveredIdx === idx && (
//                 <div className="hourly-tooltip">
//                   Humidity: {humidity}% · Rain: {rain}%
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

"use client"

import { useState } from "react"

function toCelsius(v) {
  if (v == null || isNaN(v)) return "–"
  return v > 200 ? (v - 273.15).toFixed(1) : v.toFixed(1)
}

export default function HourlyForecast({ hourly }) {
  const [hoveredIdx, setHoveredIdx] = useState(null)

  if (!hourly || hourly.length === 0) return null

  return (
    <div className="hourly-section">
      <style>{`
        .hourly-section {
          padding: 40px 20px;
          background: linear-gradient(135deg, #d8efff 0%, #eaf7e9 100%);
          min-height: 280px;
        }
        
        .hourly-title {
          font-size: 2rem;
          font-weight: 800;
          color: #1a1a2e;
          text-align: center;
          margin-bottom: 30px;
          letter-spacing: -0.5px;
        }

        .hourly-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 16px;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 10px;
        }

        .hourly-card {
          position: relative;
          background: linear-gradient(135deg, rgba(76, 175, 80, 0.15) 0%, rgba(100, 181, 246, 0.15) 100%);
          backdrop-filter: blur(16px);
          padding: 20px 16px;
          border-radius: 16px;
          border: 1.5px solid rgba(255, 255, 255, 0.6);
          text-align: center;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }

        .hourly-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .hourly-card:hover::before {
          left: 100%;
        }

        .hourly-card:hover {
          transform: translateY(-12px) scale(1.06);
          box-shadow: 0 16px 48px rgba(76, 175, 80, 0.25);
          background: linear-gradient(135deg, rgba(76, 175, 80, 0.25) 0%, rgba(100, 181, 246, 0.25) 100%);
          border-color: rgba(255, 255, 255, 0.8);
        }

        .hourly-time {
          font-size: 0.9rem;
          font-weight: 700;
          color: #2c5f3f;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .hourly-icon {
          width: 50px;
          height: 50px;
          margin: 8px auto;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.05));
        }

        .hourly-temp {
          font-size: 1.4rem;
          font-weight: 900;
          background: linear-gradient(135deg, #2c5f3f 0%, #1565c0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-top: 8px;
        }

        .hourly-details {
          font-size: 0.75rem;
          color: #555;
          margin-top: 10px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.4);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .hourly-card:hover .hourly-details {
          opacity: 1;
        }

        .detail-row {
          display: flex;
          justify-content: space-around;
          gap: 8px;
          margin-top: 6px;
        }

        .detail-item {
          flex: 1;
        }

        .detail-label {
          font-weight: 600;
          color: #666;
          display: block;
          font-size: 0.65rem;
        }

        .detail-value {
          color: #1a1a2e;
          font-weight: 700;
          display: block;
        }

        @media (max-width: 768px) {
          .hourly-grid {
            grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
            gap: 12px;
          }

          .hourly-card {
            padding: 16px 12px;
          }

          .hourly-title {
            font-size: 1.6rem;
          }

          .hourly-temp {
            font-size: 1.2rem;
          }
        }

        @media (max-width: 480px) {
          .hourly-section {
            padding: 30px 15px;
          }

          .hourly-grid {
            grid-template-columns: repeat(auto-fit, minmax(85px, 1fr));
            gap: 10px;
          }

          .hourly-card {
            padding: 14px 10px;
          }

          .hourly-title {
            font-size: 1.4rem;
            margin-bottom: 20px;
          }

          .hourly-time {
            font-size: 0.8rem;
          }

          .hourly-temp {
            font-size: 1.1rem;
          }
        }
      `}</style>

      <h3 className="hourly-title">Hourly Forecast</h3>

      <div className="hourly-grid">
        {hourly.slice(0, 24).map((hour, idx) => {
          const time = new Date(hour.dt * 1000)
          const timeStr = time.toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
          })

          const icon = hour.weather?.[0]?.icon || ""
          const temp = toCelsius(hour.temp)
          const humidity = hour.humidity ?? "–"
          const rain = hour.pop != null ? (hour.pop * 100).toFixed(0) : "–"

          return (
            <div
              key={idx}
              className="hourly-card"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="hourly-time">{timeStr}</div>

              {icon && (
                <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="weather" className="hourly-icon" />
              )}

              <div className="hourly-temp">{temp}°</div>

              <div className="hourly-details">
                <div className="detail-row">
                  <div className="detail-item">
                    <span className="detail-label">Humidity</span>
                    <span className="detail-value">{humidity}%</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Rain</span>
                    <span className="detail-value">{rain}%</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
