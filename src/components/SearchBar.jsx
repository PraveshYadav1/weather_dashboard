// import React, { useState } from 'react'
// import { searchCities, getUserLocation } from '../services/api'

// export default function SearchBar({ onSearch, loading }) {
//   const [q, setQ] = useState('')
//   const [suggestions, setSuggestions] = useState([])
//   const [showSuggestions, setShowSuggestions] = useState(false)

//   async function handleInput(e) {
//     const value = e.target.value
//     setQ(value)

//     if (value.length > 2) {
//       try {
//         const results = await searchCities(value)
//         setSuggestions(results.slice(0, 5))
//         setShowSuggestions(true)
//       } catch (err) {
//         setSuggestions([])
//       }
//     } else {
//       setSuggestions([])
//       setShowSuggestions(false)
//     }
//   }

//   function submit(e) {
//     e.preventDefault()
//     if (q.trim()) {
//       onSearch(q)
//       setShowSuggestions(false)
//     }
//   }

//   async function handleLocation() {
//     try {
//       const { lat, lon } = await getUserLocation()
//       onSearch(`${lat},${lon}`)
//     } catch (err) {
//       alert('Could not get location: ' + err.message)
//     }
//   }

//   function selectCity(city) {
//     setQ(city)
//     setSuggestions([])
//     setShowSuggestions(false)
//     onSearch(city)
//   }

//   return (
//     <div className="search-section">
//       <style>{`
//         .search-section {
//           padding: 30px 20px;
//           background: linear-gradient(135deg, rgba(100, 181, 246, 0.15), rgba(76, 175, 80, 0.15));
//           position: relative;
//         }
//         .search-container {
//           max-width: 600px;
//           margin: 0 auto;
//           position: relative;
//         }
//         .search-form {
//           display: flex;
//           gap: 10px;
//           margin-bottom: 15px;
//         }
//         .search-input {
//           flex: 1;
//           padding: 12px 18px;
//           border: 1px solid rgba(255, 255, 255, 0.3);
//           border-radius: 25px;
//           background: rgba(255, 255, 255, 0.9);
//           backdrop-filter: blur(10px);
//           font-size: 1rem;
//           font-family: inherit;
//           outline: none;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
//         }
//         .search-input:focus {
//           background: rgba(255, 255, 255, 1);
//           border-color: rgba(100, 181, 246, 0.5);
//           box-shadow: 0 6px 20px rgba(100, 181, 246, 0.2);
//         }
//         .search-btn {
//           padding: 12px 25px;
//           background: linear-gradient(135deg, #64b5f6, #4caf50);
//           color: white;
//           border: none;
//           border-radius: 25px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
//         }
//         .search-btn:hover:not(:disabled) {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
//         }
//         .search-btn:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }
//         .location-btn {
//           padding: 12px 18px;
//           background: linear-gradient(135deg, #e91e63, #ff6f00);
//           color: white;
//           border: none;
//           border-radius: 25px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-weight: 600;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
//         }
//         .location-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
//         }
//         .suggestions {
//           position: absolute;
//           top: 48px;
//           left: 0;
//           right: 0;
//           background: rgba(255, 255, 255, 0.95);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.3);
//           border-radius: 15px;
//           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
//           z-index: 10;
//           max-height: 250px;
//           overflow-y: auto;
//         }
//         .suggestion-item {
//           padding: 12px 18px;
//           cursor: pointer;
//           border-bottom: 1px solid rgba(0, 0, 0, 0.05);
//           transition: all 0.2s ease;
//         }
//         .suggestion-item:hover {
//           background: rgba(100, 181, 246, 0.1);
//           padding-left: 25px;
//         }
//         .suggestion-city {
//           font-weight: 600;
//           color: #1a1a2e;
//         }
//         .suggestion-country {
//           font-size: 0.85rem;
//           color: #999;
//         }
//       `}</style>

//       <div className="search-container">
//         <form onSubmit={submit} className="search-form">
//           <input
//             type="text"
//             className="search-input"
//             placeholder="Search city... (e.g., London, Tokyo)"
//             value={q}
//             onChange={handleInput}
//             disabled={loading}
//             autoComplete="off"
//           />
//           <button className="search-btn" type="submit" disabled={loading}>
//             {loading ? 'Loading...' : 'Search'}
//           </button>
//           <button className="location-btn" type="button" onClick={handleLocation} disabled={loading}>
//             📍
//           </button>
//         </form>

//         {showSuggestions && suggestions.length > 0 && (
//           <div className="suggestions">
//             {suggestions.map((city, idx) => (
//               <div
//                 key={idx}
//                 className="suggestion-item"
//                 onClick={() => selectCity(city.name)}
//               >
//                 <div className="suggestion-city">{city.name}</div>
//                 <div className="suggestion-country">{city.country}</div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

"use client"

import { useState } from "react"
import { searchCities, getUserLocation } from "../services/api"

export default function SearchBar({ onSearch, loading }) {
  const [q, setQ] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  async function handleInput(e) {
    const value = e.target.value
    setQ(value)

    if (value.length > 2) {
      try {
        const results = await searchCities(value)
        setSuggestions(results.slice(0, 5))
        setShowSuggestions(true)
      } catch (err) {
        setSuggestions([])
      }
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  function submit(e) {
    e.preventDefault()
    if (q.trim()) {
      onSearch(q)
      setShowSuggestions(false)
    }
  }

  async function handleLocation() {
    try {
      const { lat, lon } = await getUserLocation()
      onSearch(`${lat},${lon}`)
    } catch (err) {
      alert("Could not get location: " + err.message)
    }
  }

  function selectCity(city) {
    setQ(city)
    setSuggestions([])
    setShowSuggestions(false)
    onSearch(city)
  }

  return (
    <div className="search-section">
      <style>{`
        .search-section {
          padding: 20px 16px;
          background: linear-gradient(135deg, rgba(100, 181, 246, 0.15), rgba(76, 175, 80, 0.15));
          position: relative;
        }
        
        /* Responsive padding for mobile */
        @media (min-width: 640px) {
          .search-section {
            padding: 30px 20px;
          }
        }
        
        .search-container {
          max-width: 600px;
          margin: 0 auto;
          position: relative;
          width: 100%;
        }
        
        .search-form {
          display: flex;
          gap: 8px;
          margin-bottom: 15px;
          flex-wrap: wrap;
        }
        
        /* Mobile-first responsive layout */
        @media (max-width: 480px) {
          .search-form {
            gap: 6px;
          }
        }
        
        .search-input {
          flex: 1;
          min-width: 0;
          padding: 10px 14px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 25px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          font-family: inherit;
          outline: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        }
        
        .search-input:focus {
          background: rgba(255, 255, 255, 1);
          border-color: rgba(100, 181, 246, 0.5);
          box-shadow: 0 6px 20px rgba(100, 181, 246, 0.2);
        }
        
        /* Responsive search button padding */
        .search-btn {
          padding: 10px 16px;
          background: linear-gradient(135deg, #64b5f6, #4caf50);
          color: white;
          border: none;
          border-radius: 25px;
          font-weight: 600;
          font-size: clamp(0.75rem, 2vw, 0.95rem);
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          white-space: nowrap;
          flex-shrink: 0;
        }
        
        .search-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }
        
        .search-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        /* Responsive location button - icon sizing */
        .location-btn {
          padding: 10px 12px;
          background: linear-gradient(135deg, #e91e63, #ff6f00);
          color: white;
          border: none;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
          font-size: clamp(1rem, 3vw, 1.2rem);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          flex-shrink: 0;
          min-width: 44px;
          height: auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .location-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }
        
        /* Responsive suggestions dropdown */
        .suggestions {
          position: absolute;
          top: 48px;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 15px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          z-index: 10;
          max-height: 250px;
          overflow-y: auto;
        }
        
        .suggestion-item {
          padding: 12px 14px;
          cursor: pointer;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.2s ease;
        }
        
        .suggestion-item:hover {
          background: rgba(100, 181, 246, 0.1);
          padding-left: 20px;
        }
        
        .suggestion-city {
          font-weight: 600;
          color: #1a1a2e;
          font-size: clamp(0.875rem, 2vw, 1rem);
        }
        
        .suggestion-country {
          font-size: clamp(0.75rem, 1.5vw, 0.85rem);
          color: #999;
        }
      `}</style>

      <div className="search-container">
        <form onSubmit={submit} className="search-form">
          <input
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={q}
            onChange={handleInput}
            disabled={loading}
            autoComplete="off"
          />
          <button className="search-btn" type="submit" disabled={loading}>
            {loading ? "Loading..." : "Search"}
          </button>
          <button
            className="location-btn"
            type="button"
            onClick={handleLocation}
            disabled={loading}
            title="Use my location"
          >
            📍
          </button>
        </form>

        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map((city, idx) => (
              <div key={idx} className="suggestion-item" onClick={() => selectCity(city.name)}>
                <div className="suggestion-city">{city.name}</div>
                <div className="suggestion-country">{city.country}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
