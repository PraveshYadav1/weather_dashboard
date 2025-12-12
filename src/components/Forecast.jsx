import React from 'react'

function celsius(k){
  return (k - 273.15).toFixed(1)
}

// items expected: [{date, temp_k, weather:{icon,description}}...]
export default function Forecast({ items }){
  return (
    <div className="mt-4">
      <h5>3-Day Forecast</h5>
      <div className="d-flex gap-3 flex-wrap">
        {items.map((it, idx) => (
          <div key={idx} className="card p-2" style={{minWidth: '140px'}}>
            <div className="text-muted" style={{fontSize:'0.9rem'}}>{it.date}</div>
            <img src={it.icon} alt={it.description} />
            <div className="text-capitalize">{it.description}</div>
            <div><strong>{celsius(it.temp_k)}°C</strong></div>
          </div>
        ))}
      </div>
    </div>
  )
}
