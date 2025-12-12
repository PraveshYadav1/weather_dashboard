export default function FeelTemperaturePanel({ current }) {
  if (!current) return null

  const feelTemp = current.main?.feels_like || current.temp
  const actualTemp = current.main?.temp || 0
  const humidity = current.main?.humidity || 0
  const windChill = current.wind_chill || actualTemp
  const heatIndex = current.heat_index || actualTemp
  const dewPoint = current.dew_point || 0

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Feel Temperature</h3>

        <div style={styles.mainDisplay}>
          <div style={styles.tempSection}>
            <span style={styles.label}>Actual Temp</span>
            <span style={styles.tempValue}>{actualTemp.toFixed(1)}°C</span>
          </div>
          <div style={styles.tempSection}>
            <span style={styles.label}>Feels Like</span>
            <span style={styles.tempValueHighlight}>{feelTemp.toFixed(1)}°C</span>
          </div>
        </div>

        <div style={styles.grid}>
          <div style={styles.gridItem}>
            <div style={styles.gridIcon}>❄️</div>
            <div>
              <p style={styles.gridLabel}>Wind Chill</p>
              <p style={styles.gridValue}>{windChill.toFixed(1)}°C</p>
            </div>
          </div>

          <div style={styles.gridItem}>
            <div style={styles.gridIcon}>🔥</div>
            <div>
              <p style={styles.gridLabel}>Heat Index</p>
              <p style={styles.gridValue}>{heatIndex.toFixed(1)}°C</p>
            </div>
          </div>

          <div style={styles.gridItem}>
            <div style={styles.gridIcon}>💧</div>
            <div>
              <p style={styles.gridLabel}>Dew Point</p>
              <p style={styles.gridValue}>{dewPoint.toFixed(1)}°C</p>
            </div>
          </div>

          <div style={styles.gridItem}>
            <div style={styles.gridIcon}>💨</div>
            <div>
              <p style={styles.gridLabel}>Humidity</p>
              <p style={styles.gridValue}>{humidity}%</p>
            </div>
          </div>
        </div>

        <div style={styles.explanation}>
          <p style={styles.explanationText}>
            The "feels like" temperature accounts for wind chill and humidity, making you feel warmer or colder than the
            actual temperature.
          </p>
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
    background: "linear-gradient(135deg, rgba(52,211,153,0.1) 0%, rgba(34,197,94,0.1) 100%)",
    border: "1px solid rgba(52,211,153,0.3)",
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
  mainDisplay: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  tempSection: {
    background: "rgba(255,255,255,0.6)",
    borderRadius: "12px",
    padding: "16px",
    textAlign: "center",
  },
  label: {
    display: "block",
    fontSize: "0.9rem",
    color: "#666",
    fontWeight: "500",
    marginBottom: "8px",
  },
  tempValue: {
    display: "block",
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  tempValueHighlight: {
    display: "block",
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#22c55e",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "12px",
    marginBottom: "20px",
  },
  gridItem: {
    background: "rgba(255,255,255,0.5)",
    borderRadius: "10px",
    padding: "12px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  gridIcon: {
    fontSize: "1.5rem",
  },
  gridLabel: {
    margin: 0,
    fontSize: "0.85rem",
    color: "#666",
    fontWeight: "500",
  },
  gridValue: {
    margin: "4px 0 0 0",
    fontSize: "1.2rem",
    color: "#1a1a2e",
    fontWeight: "600",
  },
  explanation: {
    background: "rgba(52,211,153,0.1)",
    borderLeft: "4px solid #22c55e",
    borderRadius: "8px",
    padding: "12px 16px",
  },
  explanationText: {
    margin: 0,
    fontSize: "0.9rem",
    color: "#1a1a2e",
    lineHeight: "1.5",
  },
}
