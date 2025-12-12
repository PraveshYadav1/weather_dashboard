import React from 'react'

function celsius(k){
  return (k - 273.15).toFixed(1)
}

export default function WeatherCard({ data, city }){
  const { weather, main, wind } = data
  const condition = weather && weather[0] ? weather[0].description : ''
  const icon = weather && weather[0] ? `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png` : ''

  return (
    <div className="card mt-4">
      <div className="card-body d-flex gap-3 align-items-center">
        <div>
          <h4 className="card-title mb-1">{city}</h4>
          <p className="mb-1 text-capitalize">{condition}</p>
          <p className="mb-0">Temperature: <strong>{celsius(main.temp)}°C</strong></p>
          <p className="mb-0">Humidity: <strong>{main.humidity}%</strong></p>
          <p className="mb-0">Wind: <strong>{wind.speed} m/s</strong></p>
        </div>
        {icon && <img src={icon} alt={condition} />}
      </div>
    </div>
  )
}
