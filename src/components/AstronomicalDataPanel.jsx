export default function AstronomicalDataPanel({ current }) {
  if (!current?.sys) return null

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
  }

  const getMoonPhaseIcon = (phase) => {
    const phases = {
      "New Moon": "🌑",
      "Waxing Crescent": "🌒",
      "First Quarter": "🌓",
      "Waxing Gibbous": "🌔",
      "Full Moon": "🌕",
      "Waning Gibbous": "🌖",
      "Last Quarter": "🌗",
      "Waning Crescent": "🌘",
    }
    return phases[phase] || "🌙"
  }

  const moonPhase = current.moon?.phase || "Unknown"
  const moonIllumination = current.moon?.illumination || 0
  const isMoonUp = current.moon?.is_moon_up
  const isSunUp = current.moon?.is_sun_up

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Astronomical Data</h3>

        <div style={styles.mainGrid}>
          <div style={styles.solarPanel}>
            <div style={styles.panelTitle}>
              <span style={styles.panelIcon}>☀️</span>
              <span>Solar Data</span>
            </div>
            <div style={styles.panelContent}>
              <div style={styles.timeRow}>
                <span style={styles.label}>Sunrise</span>
                <span style={styles.time}>{formatTime(current.sys.sunrise)}</span>
              </div>
              <div style={styles.timeRow}>
                <span style={styles.label}>Sunset</span>
                <span style={styles.time}>{formatTime(current.sys.sunset)}</span>
              </div>
              <div style={styles.statusRow}>
                <span style={styles.label}>Sun Status</span>
                <span
                  style={{
                    ...styles.badge,
                    background: isSunUp ? "#fbbf24" : "#3b82f6",
                    color: "white",
                  }}
                >
                  {isSunUp ? "Up" : "Down"}
                </span>
              </div>
            </div>
          </div>

          <div style={styles.lunarPanel}>
            <div style={styles.panelTitle}>
              <span style={styles.panelIcon}>🌙</span>
              <span>Lunar Data</span>
            </div>
            <div style={styles.panelContent}>
              {current.sys.moonrise && (
                <div style={styles.timeRow}>
                  <span style={styles.label}>Moonrise</span>
                  <span style={styles.time}>{formatTime(current.sys.moonrise)}</span>
                </div>
              )}
              {current.sys.moonset && (
                <div style={styles.timeRow}>
                  <span style={styles.label}>Moonset</span>
                  <span style={styles.time}>{formatTime(current.sys.moonset)}</span>
                </div>
              )}
              <div style={styles.statusRow}>
                <span style={styles.label}>Moon Status</span>
                <span
                  style={{
                    ...styles.badge,
                    background: isMoonUp ? "#c084fc" : "#6b7280",
                    color: "white",
                  }}
                >
                  {isMoonUp ? "Up" : "Down"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.moonPhaseSection}>
          <div style={styles.moonPhaseContainer}>
            <div style={styles.moonPhaseIcon}>{getMoonPhaseIcon(moonPhase)}</div>
            <div style={styles.moonPhaseInfo}>
              <p style={styles.phaseLabel}>Moon Phase</p>
              <p style={styles.phaseName}>{moonPhase}</p>
              <p style={styles.illumination}>Illumination: {moonIllumination.toFixed(0)}%</p>
            </div>
            <div style={styles.illuminationBar}>
              <div
                style={{
                  ...styles.illuminationFill,
                  width: `${moonIllumination}%`,
                }}
              />
            </div>
          </div>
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
    background: "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(59,130,246,0.1) 100%)",
    border: "1px solid rgba(99,102,241,0.3)",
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
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  solarPanel: {
    background: "rgba(255,255,255,0.5)",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid rgba(251,191,36,0.2)",
  },
  lunarPanel: {
    background: "rgba(255,255,255,0.5)",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid rgba(192,132,250,0.2)",
  },
  panelTitle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "1rem",
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: "12px",
  },
  panelIcon: {
    fontSize: "1.3rem",
  },
  panelContent: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  timeRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "8px",
    borderBottom: "1px solid rgba(0,0,0,0.05)",
  },
  label: {
    fontSize: "0.9rem",
    color: "#666",
    fontWeight: "500",
  },
  time: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#1a1a2e",
  },
  statusRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "8px",
  },
  badge: {
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  moonPhaseSection: {
    background: "rgba(192,132,250,0.1)",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid rgba(192,132,250,0.3)",
  },
  moonPhaseContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  moonPhaseIcon: {
    fontSize: "3rem",
  },
  moonPhaseInfo: {
    flex: 1,
    minWidth: "150px",
  },
  phaseLabel: {
    margin: 0,
    fontSize: "0.85rem",
    color: "#666",
    fontWeight: "500",
  },
  phaseName: {
    margin: "4px 0",
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  illumination: {
    margin: "4px 0 0 0",
    fontSize: "0.9rem",
    color: "#999",
  },
  illuminationBar: {
    width: "100%",
    minWidth: "150px",
    height: "8px",
    background: "rgba(0,0,0,0.1)",
    borderRadius: "4px",
    overflow: "hidden",
  },
  illuminationFill: {
    height: "100%",
    background: "linear-gradient(90deg, #c084fc 0%, #a78bfa 100%)",
  },
}
