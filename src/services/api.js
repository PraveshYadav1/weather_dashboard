// const BASE_URL = 'https://api.openweathermap.org/data/2.5'
// const ONE_CALL_URL = 'https://api.openweathermap.org/data/2.5/onecall'
// const GEO_URL = 'https://api.openweathermap.org/geo/1.0'
// const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

// function handleResp(res) {
//   if (!res.ok) throw new Error('Network response was not ok')
//   return res.json()
// }

// export async function fetchCurrentWeather(city) {
//   if (!KEY) throw new Error('API key not configured')
//   const q = encodeURIComponent(city)
//   const res = await fetch(`${BASE_URL}/weather?q=${q}&appid=${KEY}&units=metric`)
//   if (res.status === 404) throw new Error('City not found')
//   return handleResp(res)
// }

// export async function fetchOneCallWeather(lat, lon) {
//   if (!KEY) throw new Error('API key not configured')
//   const res = await fetch(`${ONE_CALL_URL}?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric`)
//   return handleResp(res)
// }

// export async function fetchAirPollution(lat, lon) {
//   if (!KEY) throw new Error('API key not configured')
//   const res = await fetch(`${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${KEY}`)
//   return handleResp(res)
// }

// export async function searchCities(query) {
//   if (!KEY) throw new Error('API key not configured')
//   const q = encodeURIComponent(query)
//   const res = await fetch(`${GEO_URL}/direct?q=${q}&limit=5&appid=${KEY}`)
//   return handleResp(res)
// }

// export async function getUserLocation() {
//   return new Promise((resolve, reject) => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           resolve({
//             lat: position.coords.latitude,
//             lon: position.coords.longitude
//           })
//         },
//         (error) => reject(error)
//       )
//     } else {
//       reject(new Error('Geolocation not supported'))
//     }
//   })
// }

// export async function fetchCompleteWeather(city) {
//   const current = await fetchCurrentWeather(city)
//   const { lat, lon } = current.coord
  
//   const [oneCall, airQuality] = await Promise.all([
//     fetchOneCallWeather(lat, lon),
//     fetchAirPollution(lat, lon)
//   ])

//   return {
//     current,
//     oneCall,
//     airQuality
//   }
// }

// const BASE_URL = 'https://api.openweathermap.org/data/2.5'
// const GEO_URL = 'https://api.openweathermap.org/geo/1.0'
// const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

// function handleResp(res) {
//   if (!res.ok) throw new Error('Network response was not ok')
//   return res.json()
// }

// // Current weather
// export async function fetchCurrentWeather(city) {
//   if (!KEY) throw new Error('API key not configured')
//   const q = encodeURIComponent(city)
//   const res = await fetch(`${BASE_URL}/weather?q=${q}&appid=${KEY}&units=metric`)
//   if (res.status === 404) throw new Error('City not found')
//   return handleResp(res)
// }

// // NEW — Free 5-day / 3-hour forecast API (replaces One Call)
// export async function fetchForecast(lat, lon) {
//   if (!KEY) throw new Error('API key not configured')
//   const res = await fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric`)
//   return handleResp(res)
// }

// // Air pollution
// export async function fetchAirPollution(lat, lon) {
//   if (!KEY) throw new Error('API key not configured')
//   const res = await fetch(`${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${KEY}`)
//   return handleResp(res)
// }

// // City search
// export async function searchCities(query) {
//   if (!KEY) throw new Error('API key not configured')
//   const q = encodeURIComponent(query)
//   const res = await fetch(`${GEO_URL}/direct?q=${q}&limit=5&appid=${KEY}`)
//   return handleResp(res)
// }

// // User location
// export async function getUserLocation() {
//   return new Promise((resolve, reject) => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           resolve({
//             lat: position.coords.latitude,
//             lon: position.coords.longitude
//           })
//         },
//         (error) => reject(error)
//       )
//     } else {
//       reject(new Error('Geolocation not supported'))
//     }
//   })
// }

// // Combined weather fetch (current + forecast + air quality)
// export async function fetchCompleteWeather(city) {
//   const current = await fetchCurrentWeather(city)
//   const { lat, lon } = current.coord

//   const [forecast, airQuality] = await Promise.all([
//     fetchForecast(lat, lon),
//     fetchAirPollution(lat, lon)
//   ])

//   return {
//     current,
//     forecast,
//     airQuality
//   }
// }

const BASE_URL = "https://api.weatherapi.com/v1"
const KEY = import.meta.env.VITE_WEATHER_API_KEY

function handleResp(res) {
  if (!res.ok) throw new Error("Network response was not ok")
  return res.json()
}

// Current weather + forecast in one call
export async function fetchCompleteWeather(city) {
  if (!KEY) throw new Error("API key not configured. Please add VITE_WEATHER_API_KEY")
  const q = encodeURIComponent(city)

  try {
    const res = await fetch(`${BASE_URL}/forecast.json?key=${KEY}&q=${q}&days=10&aqi=yes&alerts=no`)

    if (res.status === 400) throw new Error("City not found")
    if (!res.ok) throw new Error("Network response was not ok")

    const data = await res.json()
    console.log("[v0] API Response:", data)

    const current = transformCurrent(data)
    const forecast = transformForecast(data)
    const airQuality = transformAirQuality(data)

    console.log("[v0] Transformed current:", current)
    console.log("[v0] Transformed forecast:", forecast)
    console.log("[v0] Transformed airQuality:", airQuality)

    return {
      current,
      forecast,
      airQuality,
    }
  } catch (err) {
    console.error("[v0] API Error:", err)
    throw new Error(err.message || "Failed to fetch weather data")
  }
}

function transformCurrent(data) {
  const current = data.current
  const location = data.location
  const forecastDay = data.forecast.forecastday[0]

  const sunriseTime = new Date(`${forecastDay.date} ${forecastDay.astro.sunrise}`).getTime() / 1000
  const sunsetTime = new Date(`${forecastDay.date} ${forecastDay.astro.sunset}`).getTime() / 1000
  const moonriseTime = forecastDay.astro.moonrise
    ? new Date(`${forecastDay.date} ${forecastDay.astro.moonrise}`).getTime() / 1000
    : null
  const moonsetTime = forecastDay.astro.moonset
    ? new Date(`${forecastDay.date} ${forecastDay.astro.moonset}`).getTime() / 1000
    : null

  return {
    coord: {
      lat: location.lat,
      lon: location.lon,
    },
    main: {
      temp: current.temp_c,
      feels_like: current.feelslike_c,
      humidity: current.humidity,
      pressure: current.pressure_mb,
      visibility: current.vis_km * 1000,
    },
    weather: [
      {
        main: current.condition.text,
        description: current.condition.text.toLowerCase(),
        icon: getWeatherIcon(current.condition.code),
      },
    ],
    wind: {
      speed: (current.wind_kph / 3.6).toFixed(2),
      gust: current.gust_kph ? (current.gust_kph / 3.6).toFixed(2) : 0,
      deg: current.wind_degree,
    },
    clouds: {
      all: current.cloud,
    },
    sys: {
      sunrise: Math.floor(sunriseTime),
      sunset: Math.floor(sunsetTime),
      moonrise: moonriseTime ? Math.floor(moonriseTime) : null,
      moonset: moonsetTime ? Math.floor(moonsetTime) : null,
    },
    uv: {
      index: current.uv || 0,
    },
    wind_chill: current.windchill_c || current.temp_c,
    heat_index: current.heatindex_c || current.temp_c,
    dew_point: current.dewpoint_c || 0,
    precip: {
      rainfall: current.precip_mm || 0,
      chance: forecastDay.day.daily_chance_of_rain || 0,
    },
    moon: {
      phase: forecastDay.astro.moon_phase || "Unknown",
      illumination: forecastDay.astro.moon_illumination || 0,
      is_moon_up: forecastDay.astro.is_moon_up || false,
      is_sun_up: forecastDay.astro.is_sun_up || false,
    },
  }
}

function transformForecast(data) {
  const hourly = []
  const daily = []

  // Process all hours for hourly forecast
  data.forecast.forecastday.forEach((forecastDay, dayIdx) => {
    let dayTempMax = -999
    let dayTempMin = 999
    let dayCondition = ""
    let dayIcon = ""
    let dayPop = 0

    forecastDay.hour.forEach((hour) => {
      const dt = Math.floor(new Date(hour.time).getTime() / 1000)

      // Build hourly list
      hourly.push({
        dt,
        temp: hour.temp_c,
        humidity: hour.humidity,
        pop: hour.chance_of_rain / 100,
        weather: [
          {
            icon: getWeatherIcon(hour.condition.code),
            description: hour.condition.text,
          },
        ],
      })

      // Track min/max for the day
      if (hour.temp_c > dayTempMax) dayTempMax = hour.temp_c
      if (hour.temp_c < dayTempMin) dayTempMin = hour.temp_c
      dayCondition = hour.condition.text
      dayIcon = getWeatherIcon(hour.condition.code)
      dayPop = Math.max(dayPop, hour.chance_of_rain / 100)
    })

    // Add daily forecast with proper structure
    const dayDate = new Date(forecastDay.date)
    daily.push({
      dt: Math.floor(dayDate.getTime() / 1000),
      temp: {
        max: dayTempMax === -999 ? 0 : dayTempMax,
        min: dayTempMin === 999 ? 0 : dayTempMin,
      },
      pop: dayPop,
      weather: [
        {
          icon: dayIcon,
          description: dayCondition.toLowerCase(),
          main: dayCondition,
        },
      ],
    })
  })

  return {
    hourly,
    daily,
    list: hourly, // Fallback for components that might use 'list'
  }
}

function transformAirQuality(data) {
  const current = data.current
  const aqi = current.air_quality

  let aqiIndex = 1
  if (aqi?.us_epa_index) {
    aqiIndex = aqi.us_epa_index
  } else if (aqi?.gb_defra_index) {
    aqiIndex = aqi.gb_defra_index
  }

  return {
    list: [
      {
        main: {
          aqi: aqiIndex,
        },
        components: {
          pm2_5: aqi?.pm2_5 || 0,
          pm10: aqi?.pm10 || 0,
          no2: aqi?.no2 || 0,
          o3: aqi?.o3 || 0,
          so2: aqi?.so2 || 0,
          co: aqi?.co || 0,
        },
      },
    ],
  }
}

function getWeatherIcon(code) {
  const iconMap = {
    1000: "01d",
    1003: "02d",
    1006: "04d",
    1009: "04d",
    1030: "50d",
    1063: "09d",
    1066: "13d",
    1069: "13d",
    1072: "09d",
    1087: "11d",
    1114: "13d",
    1117: "13d",
    1135: "50d",
    1147: "50d",
    1150: "09d",
    1153: "09d",
    1168: "09d",
    1171: "09d",
    1180: "09d",
    1183: "09d",
    1186: "09d",
    1189: "10d",
    1192: "10d",
    1195: "10d",
    1198: "13d",
    1201: "13d",
    1204: "13d",
    1207: "13d",
    1210: "13d",
    1213: "13d",
    1216: "13d",
    1219: "13d",
    1222: "13d",
    1225: "13d",
    1228: "13d",
    1231: "13d",
    1237: "13d",
    1240: "09d",
    1243: "11d",
    1246: "11d",
    1249: "13d",
    1252: "13d",
    1255: "13d",
    1258: "13d",
    1261: "13d",
    1264: "13d",
  }
  return iconMap[code] || "01d"
}

export async function searchCities(query) {
  if (!KEY) throw new Error("API key not configured")
  const q = encodeURIComponent(query)

  try {
    const res = await fetch(`${BASE_URL}/current.json?key=${KEY}&q=${q}`)
    if (!res.ok) throw new Error("Search failed")
    const data = await res.json()

    // Return city suggestions in searchable format
    return [
      {
        name: data.location.name,
        country: data.location.country,
      },
    ]
  } catch (err) {
    throw new Error("Failed to search cities")
  }
}

export async function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          })
        },
        (error) => reject(error),
      )
    } else {
      reject(new Error("Geolocation not supported"))
    }
  })
}
