// // import React, { useState } from 'react'
// // import SearchBar from './components/SearchBar'
// // import HeroSection from './components/HeroSection'
// // import HourlyForecast from './components/HourlyForecast'
// // import DailyForecast from './components/DailyForecast'
// // import AirQualityPanel from './components/AirQualityPanel'
// // import { fetchCompleteWeather } from './services/api'

// // export default function App() {
// //   const [city, setCity] = useState('')
// //   const [current, setCurrent] = useState(null)
// //   const [oneCall, setOneCall] = useState(null)
// //   const [airQuality, setAirQuality] = useState(null)
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState('')

// //   async function handleSearch(q) {
// //     if (!q || q.trim() === '') {
// //       setError('Please enter a city name.')
// //       return
// //     }
// //     setError('')
// //     setLoading(true)
// //     setCurrent(null)
// //     setOneCall(null)
// //     setAirQuality(null)
// //     try {
// //       const { current: currentWeather, oneCall: oneCallData, airQuality: aqData } = await fetchCompleteWeather(q)
// //       setCurrent(currentWeather)
// //       setOneCall(oneCallData)
// //       setAirQuality(aqData)
// //       setCity(q)
// //     } catch (err) {
// //       setError(err.message || 'Failed to fetch weather.')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   return (
// //     <div style={{ background: '#f5f7fa', minHeight: '100vh' }}>
// //       <SearchBar onSearch={handleSearch} loading={loading} />
// //       {error && (
// //         <div style={{
// //           margin: '20px',
// //           padding: '15px',
// //           background: '#ffebee',
// //           border: '1px solid #ef5350',
// //           borderRadius: '8px',
// //           color: '#c62828',
// //           textAlign: 'center'
// //         }}>
// //           {error}
// //         </div>
// //       )}
// //       {loading && <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.2rem', color: '#666' }}>Loading weather data...</div>}
// //       {current && <HeroSection data={current} city={city} />}
// //       {oneCall && <HourlyForecast hourly={oneCall.hourly} />}
// //       {oneCall && <DailyForecast daily={oneCall.daily} />}
// //       {airQuality && <AirQualityPanel airQuality={airQuality} />}
// //       {!current && !loading && (
// //         <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999' }}>
// //           <p style={{ fontSize: '1.2rem' }}>Search for a city to get started</p>
// //         </div>
// //       )}
// //       <footer style={{ textAlign: 'center', padding: '30px 20px', color: '#999', fontSize: '0.9rem', borderTop: '1px solid #e0e0e0', marginTop: '40px' }}>
// //         Built with OpenWeatherMap API | Weather Data Updated in Real-Time
// //       </footer>
// //     </div>
// //   )
// // }
// import React, { useState } from 'react'
// import SearchBar from './components/SearchBar'
// import HeroSection from './components/HeroSection'
// import HourlyForecast from './components/HourlyForecast'
// import DailyForecast from './components/DailyForecast'
// import AirQualityPanel from './components/AirQualityPanel'
// import { fetchCompleteWeather } from './services/api'

// export default function App() {
//   const [city, setCity] = useState('')
//   const [current, setCurrent] = useState(null)
//   const [forecast, setForecast] = useState(null)
//   const [airQuality, setAirQuality] = useState(null)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   async function handleSearch(q) {
//     if (!q || q.trim() === '') {
//       setError('Please enter a city name.')
//       return
//     }

//     setError('')
//     setLoading(true)
//     setCurrent(null)
//     setForecast(null)
//     setAirQuality(null)

//     try {
//       // Fetch all weather data
//       const {
//         current: currentWeather,
//         forecast: forecastData,
//         airQuality: aqData
//       } = await fetchCompleteWeather(q)

//       setCurrent(currentWeather)

//       // ------------------------------
//       // Convert 3-hour forecast → Hourly + Daily
//       // ------------------------------

//       // 48-hour hourly forecast (3-hour steps)
//       const hourlyData = forecastData.list.slice(0, 16) // 16 × 3 hrs = 48 hrs

//       // 7-day daily forecast (pick first entry of each day)
//       const dailyMap = {}
//       forecastData.list.forEach(item => {
//         const date = new Date(item.dt * 1000).toLocaleDateString()
//         if (!dailyMap[date]) {
//           dailyMap[date] = item
//         }
//       })

//       const dailyData = Object.values(dailyMap).slice(0, 7)

//       setForecast({
//         hourly: hourlyData,
//         daily: dailyData
//       })

//       setAirQuality(aqData)
//       setCity(q)
//     } catch (err) {
//       setError(err.message || 'Failed to fetch weather.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div style={{ background: '#f5f7fa', minHeight: '100vh' }}>
//       <SearchBar onSearch={handleSearch} loading={loading} />

//       {error && (
//         <div
//           style={{
//             margin: '20px',
//             padding: '15px',
//             background: '#ffebee',
//             border: '1px solid #ef5350',
//             borderRadius: '8px',
//             color: '#c62828',
//             textAlign: 'center'
//           }}
//         >
//           {error}
//         </div>
//       )}

//       {loading && (
//         <div
//           style={{
//             textAlign: 'center',
//             padding: '40px',
//             fontSize: '1.2rem',
//             color: '#666'
//           }}
//         >
//           Loading weather data...
//         </div>
//       )}

//       {current && <HeroSection data={current} city={city} />}

//       {/* Hourly + Daily Forecast */}
//       {forecast && <HourlyForecast hourly={forecast.hourly} />}
//       {forecast && <DailyForecast daily={forecast.daily} />}

//       {/* Air Quality */}
//       {airQuality && <AirQualityPanel airQuality={airQuality} />}

//       {!current && !loading && (
//         <div
//           style={{
//             textAlign: 'center',
//             padding: '60px 20px',
//             color: '#999'
//           }}
//         >
//           <p style={{ fontSize: '1.2rem' }}>Search for a city to get started</p>
//         </div>
//       )}

//       <footer
//         style={{
//           textAlign: 'center',
//           padding: '30px 20px',
//           color: '#999',
//           fontSize: '0.9rem',
//           borderTop: '1px solid #e0e0e0',
//           marginTop: '40px'
//         }}
//       >
//         Built with OpenWeatherMap API | Weather Data Updated in Real-Time
//       </footer>
//     </div>
//   )
// }

"use client"

import { useState } from "react"
import SearchBar from "./components/SearchBar"
import HeroSection from "./components/HeroSection"
import HourlyForecast from "./components/HourlyForecast"
import DailyForecast from "./components/DailyForecast"
import AirQualityPanel from "./components/AirQualityPanel"
import UVIndexPanel from "./components/UVIndexPanel"
import FeelTemperaturePanel from "./components/FeelTemperaturePanel"
import WindDetailsPanel from "./components/WindDetailsPanel"
import VisibilityPressurePanel from "./components/VisibilityPressurePanel"
import AstronomicalDataPanel from "./components/AstronomicalDataPanel"
import WeatherAlertsPanel from "./components/WeatherAlertsPanel"
import { fetchCompleteWeather } from "./services/api"

export default function App() {
  const [city, setCity] = useState("")
  const [current, setCurrent] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [airQuality, setAirQuality] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSearch(q) {
    if (!q || q.trim() === "") {
      setError("Please enter a city name.")
      return
    }

    setError("")
    setLoading(true)
    setCurrent(null)
    setForecast(null)
    setAirQuality(null)

    try {
      // Fetch all weather data
      const result = await fetchCompleteWeather(q)

      console.log("[v0] Result from API:", result)

      setCurrent(result.current)
      setForecast({
        hourly: result.forecast.hourly,
        daily: result.forecast.daily,
      })
      setAirQuality(result.airQuality)
      setCity(q)
    } catch (err) {
      console.error("[v0] Search error:", err)
      setError(err.message || "Failed to fetch weather.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: "#f5f7fa", minHeight: "100vh" }}>
      <SearchBar onSearch={handleSearch} loading={loading} />

      {error && (
        <div
          style={{
            margin: "20px",
            padding: "15px",
            background: "#ffebee",
            border: "1px solid #ef5350",
            borderRadius: "8px",
            color: "#c62828",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      {loading && (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            fontSize: "1.2rem",
            color: "#666",
          }}
        >
          Loading weather data...
        </div>
      )}

      {current && <HeroSection data={current} city={city} />}

      {current && <WeatherAlertsPanel current={current} />}
      {current && <UVIndexPanel current={current} />}
      {current && <FeelTemperaturePanel current={current} />}
      {current && <WindDetailsPanel current={current} />}
      {current && <VisibilityPressurePanel current={current} />}
      {current && <AstronomicalDataPanel current={current} />}

      {/* Hourly + Daily Forecast */}
      {forecast && <HourlyForecast hourly={forecast.hourly} />}
      {forecast && <DailyForecast daily={forecast.daily} />}

      {/* Air Quality */}
      {airQuality && <AirQualityPanel airQuality={airQuality} />}

      {!current && !loading && (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            color: "#999",
          }}
        >
          <p style={{ fontSize: "1.2rem" }}>Search for a city to get started</p>
        </div>
      )}

      <footer
        style={{
          textAlign: "center",
          padding: "30px 20px",
          color: "#999",
          fontSize: "0.9rem",
          borderTop: "1px solid #e0e0e0",
          marginTop: "40px",
        }}
      >
        © 2025 Pravesh Kumar Yadav.All rights reserved.
      </footer>
    </div>
  )
}
