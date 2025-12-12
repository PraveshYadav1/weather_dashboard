// import React from 'react'

// function celsius(k) {
//   return (k - 273.15).toFixed(1)
// }

// export default function DailyForecast({ daily }) {
//   if (!daily || daily.length === 0) return null

//   return (
//     <div className="daily-section">
//       <style>{`
//         .daily-section {
//           padding: 40px 20px;
//           background: linear-gradient(180deg, rgba(76, 175, 80, 0.1), rgba(156, 39, 176, 0.05));
//         }
//         .daily-title {
//           font-size: 1.8rem;
//           font-weight: 700;
//           color: #1a1a2e;
//           margin-bottom: 30px;
//           text-align: center;
//         }
//         .daily-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
//           gap: 15px;
//           max-width: 1200px;
//           margin: 0 auto;
//         }
//         .daily-card {
//           background: rgba(255, 255, 255, 0.9);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.3);
//           border-radius: 20px;
//           padding: 20px;
//           text-align: center;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
//           transform: rotate(-1deg);
//         }
//         .daily-card:nth-child(even) {
//           transform: rotate(1deg);
//         }
//         .daily-card:hover {
//           transform: rotate(0deg) translateY(-5px);
//           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
//           background: rgba(255, 255, 255, 1);
//         }
//         .daily-day {
//           font-size: 0.9rem;
//           color: #666;
//           font-weight: 600;
//           margin-bottom: 10px;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }
//         .daily-icon {
//           width: 50px;
//           height: 50px;
//           margin: 0 auto 10px;
//         }
//         .daily-temps {
//           display: flex;
//           justify-content: space-around;
//           margin: 12px 0;
//           font-size: 1rem;
//         }
//         .daily-high {
//           font-weight: 700;
//           color: #ff6b6b;
//         }
//         .daily-low {
//           color: #999;
//         }
//         .daily-rain {
//           font-size: 0.8rem;
//           color: #4a90e2;
//           margin-top: 8px;
//           font-weight: 500;
//         }
//         .daily-condition {
//           font-size: 0.75rem;
//           color: #999;
//           text-transform: capitalize;
//           margin-top: 8px;
//         }
//       `}</style>

//       <h3 className="daily-title">8-Day Forecast</h3>
//       <div className="daily-grid">
//         {daily.slice(0, 8).map((day, idx) => {
//           const date = new Date(day.dt * 1000)
//           const dayStr = idx === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })
//           const icon = day.weather?.[0]?.icon || ''
//           const condition = day.weather?.[0]?.description || ''
//           return (
//             <div key={idx} className="daily-card">
//               <div className="daily-day">{dayStr}</div>
//               {icon && <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={condition} className="daily-icon" />}
//               <div className="daily-temps">
//                 <span className="daily-high">{celsius(day.temp.max)}°</span>
//                 <span className="daily-low">{celsius(day.temp.min)}°</span>
//               </div>
//               <div className="daily-rain">Rain: {(day.pop * 100).toFixed(0)}%</div>
//               <div className="daily-condition">{condition}</div>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

import React from "react";

function toCelsius(v) {
  if (v == null || isNaN(v)) return "–";
  // Detect Kelvin or Celsius
  return v > 200 ? (v - 273.15).toFixed(1) : v.toFixed(1);
}

export default function DailyForecast({ daily }) {
  if (!daily || daily.length === 0) {
    return (
      <p style={{ textAlign: "center", marginTop: "20px", color: "#777" }}>
        Missing daily forecast data
      </p>
    );
  }

  return (
    <div className="daily-section">
      <style>{`
        .daily-section {
          padding: 40px 20px;
          background: linear-gradient(135deg, #e4f5f7 0%, #f7e9ff 100%);
        }

        .daily-title {
          font-size: 2rem;
          font-weight: 800;
          color: #222;
          margin-bottom: 30px;
          text-align: center;
          letter-spacing: 0.5px;
        }

        .daily-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .daily-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(14px);
          border-radius: 20px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          border: 1px solid rgba(255,255,255,0.5);
          transform: translateY(0px);
        }

        .daily-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 30px rgba(0,0,0,0.1);
          background: rgba(255,255,255,0.95);
        }

        .daily-day {
          font-size: 1rem;
          font-weight: 700;
          color: #444;
          margin-bottom: 10px;
        }

        .daily-icon {
          width: 60px;
          height: 60px;
          margin-bottom: 10px;
        }

        .daily-temps {
          display: flex;
          justify-content: space-evenly;
          margin: 12px 0;
          font-size: 1.1rem;
        }

        .daily-high {
          font-weight: 700;
          color: #ff5e5e;
        }

        .daily-low {
          color: #6c6c6c;
          font-weight: 600;
        }

        .daily-rain {
          font-size: 0.85rem;
          color: #4a90e2;
          margin-top: 8px;
          font-weight: 500;
        }

        .daily-condition {
          font-size: 0.8rem;
          color: #666;
          margin-top: 4px;
          text-transform: capitalize;
        }

        @media (max-width: 480px) {
          .daily-card {
            padding: 16px;
          }
          .daily-title {
            font-size: 1.6rem;
          }
        }
      `}</style>

      <h3 className="daily-title">8-Day Forecast</h3>

      <div className="daily-grid">
        {daily.slice(0, 8).map((day, idx) => {
          const date = new Date(day.dt * 1000);
          const dayStr =
            idx === 0
              ? "Today"
              : date.toLocaleDateString("en-US", { weekday: "short" });

          const icon = day?.weather?.[0]?.icon || "";
          const condition = day?.weather?.[0]?.description || "";

          const max = toCelsius(day?.temp?.max);
          const min = toCelsius(day?.temp?.min);
          const rain = day?.pop != null ? (day.pop * 100).toFixed(0) : "–";

          return (
            <div key={idx} className="daily-card">
              <div className="daily-day">{dayStr}</div>

              {icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                  alt={condition}
                  className="daily-icon"
                />
              )}

              <div className="daily-temps">
                <span className="daily-high">{max}°</span>
                <span className="daily-low">{min}°</span>
              </div>

              <div className="daily-rain">Rain: {rain}%</div>
              <div className="daily-condition">{condition}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
