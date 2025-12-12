export default function WindDetailsPanel({ current }) {
  if (!current?.wind) return null

  const windSpeed = Number.parseFloat(current.wind.speed) || 0
  const windGust = Number.parseFloat(current.wind.gust) || 0
  const windDeg = current.wind.deg || 0

  const getWindDirection = (degree) => {
    const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"]
    return dirs[Math.round(degree / 22.5) % 16]
  }

  const getWindDescription = (speed) => {
    if (speed < 2) return "Calm"
    if (speed < 5) return "Light Air"
    if (speed < 11) return "Light Breeze"
    if (speed < 20) return "Gentle Breeze"
    if (speed < 29) return "Moderate Wind"
    if (speed < 39) return "Fresh Wind"
    if (speed < 50) return "Strong Wind"
    return "Severe Wind"
  }

  const windDirection = getWindDirection(windDeg)
  const windDesc = getWindDescription(windSpeed)

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Wind Details</h3>

        <div style={styles.compass}>
          <div style={styles.compassCircle}>
            <div
              style={{
                ...styles.needle,
                transform: `rotate(${windDeg}deg)`,
              }}
            />
            <span style={styles.compassLabel}>{windDirection}</span>
          </div>
        </div>

        <div style={styles.grid}>
          <div style={styles.gridItem}>
            <p style={styles.label}>Wind Speed</p>
            <p style={styles.value}>{windSpeed.toFixed(1)} m/s</p>
            <p style={styles.secondary}>{(windSpeed * 3.6).toFixed(1)} km/h</p>
          </div>

          <div style={styles.gridItem}>
            <p style={styles.label}>Wind Gust</p>
            <p style={styles.value}>{windGust.toFixed(1)} m/s</p>
            <p style={styles.secondary}>{(windGust * 3.6).toFixed(1)} km/h</p>
          </div>

          <div style={styles.gridItem}>
            <p style={styles.label}>Direction</p>
            <p style={styles.value}>{windDeg}°</p>
            <p style={styles.secondary}>{windDirection}</p>
          </div>

          <div style={styles.gridItem}>
            <p style={styles.label}>Condition</p>
            <p style={styles.value}>{windDesc}</p>
            <p style={styles.secondary}>Beaufort Scale</p>
          </div>
        </div>

        <div style={styles.speedBar}>
          <div
            style={{
              ...styles.speedFill,
              width: `${Math.min((windSpeed / 30) * 100, 100)}%`,
            }}
          />
          <span style={styles.speedBarLabel}>Wind Speed Scale</span>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    background: "linear-gradient(135deg, rgba(59,130,246,0.1) 0%, rgba(99,102,241,0.1) 100%)",
    border: "1px solid rgba(59,130,246,0.3)",
    borderRadius: "16px",
    padding: "24px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: "clamp(1rem, 3vw, 1.5rem)",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: "0 0 20px 0",
  },
  compass: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "24px",
  },
  compassCircle: {
    position: "relative",
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.3) 100%)",
    border: "2px solid rgba(59,130,246,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  needle: {
    position: "absolute",
    width: "3px",
    height: "50px",
    background: "#3b82f6",
    borderRadius: "2px",
    bottom: "50%",
    left: "50%",
    marginLeft: "-1.5px",
    transformOrigin: "center bottom",
    transition: "transform 0.3s ease",
  },
  compassLabel: {
    position: "relative",
    zIndex: 1,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
    gap: "12px",
    marginBottom: "20px",
  },
  gridItem: {
    background: "rgba(255,255,255,0.5)",
    borderRadius: "10px",
    padding: "12px",
  },
  label: {
    margin: 0,
    fontSize: "0.85rem",
    color: "#666",
    fontWeight: "500",
    marginBottom: "4px",
  },
  value: {
    margin: "4px 0",
    fontSize: "1.2rem",
    color: "#1a1a2e",
    fontWeight: "600",
  },
  secondary: {
    margin: 0,
    fontSize: "0.8rem",
    color: "#999",
  },
  speedBar: {
    position: "relative",
    height: "8px",
    background: "rgba(255,255,255,0.4)",
    borderRadius: "4px",
    overflow: "hidden",
    marginTop: "16px",
  },
  speedFill: {
    height: "100%",
    background: "linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)",
    transition: "width 0.3s ease",
  },
  speedBarLabel: {
    position: "absolute",
    bottom: "-20px",
    left: "0",
    fontSize: "0.75rem",
    color: "#999",
  },
}
