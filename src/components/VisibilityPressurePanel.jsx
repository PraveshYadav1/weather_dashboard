export default function VisibilityPressurePanel({ current }) {
  if (!current?.main) return null

  const visibility = (current.main.visibility / 1000).toFixed(1)
  const pressure = current.main.pressure || 1013

  const getPressureStatus = (p) => {
    if (p < 1000) return { status: "Low", color: "#ef4444", icon: "📉" }
    if (p < 1013) return { status: "Falling", color: "#f97316", icon: "📊" }
    if (p <= 1027) return { status: "Stable", color: "#22c55e", icon: "📈" }
    return { status: "Rising", color: "#3b82f6", icon: "📊" }
  }

  const pressureInfo = getPressureStatus(pressure)

  const getVisibilityStatus = (vis) => {
    if (vis < 1) return "Very Poor"
    if (vis < 5) return "Poor"
    if (vis < 10) return "Moderate"
    return "Excellent"
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Visibility & Pressure</h3>

        <div style={styles.grid}>
          <div style={styles.panelItem}>
            <div style={styles.panelHeader}>
              <span style={styles.panelIcon}>👁️</span>
              <span style={styles.panelTitle}>Visibility</span>
            </div>
            <div style={styles.panelContent}>
              <p style={styles.mainValue}>{visibility} km</p>
              <p style={styles.status}>{getVisibilityStatus(Number.parseFloat(visibility))}</p>
              <div style={styles.description}>
                {visibility > 10
                  ? "Clear view - Perfect for outdoor activities"
                  : `Visibility reduced to ${visibility}km`}
              </div>
            </div>
          </div>

          <div style={styles.panelItem}>
            <div style={styles.panelHeader}>
              <span style={styles.panelIcon}>{pressureInfo.icon}</span>
              <span style={styles.panelTitle}>Pressure</span>
            </div>
            <div style={styles.panelContent}>
              <p style={styles.mainValue}>{pressure.toFixed(1)} mb</p>
              <p style={{ ...styles.status, color: pressureInfo.color }}>{pressureInfo.status}</p>
              <div style={styles.description}>
                {pressureInfo.status === "Falling" && "Weather deteriorating soon"}
                {pressureInfo.status === "Rising" && "Weather improving soon"}
                {pressureInfo.status === "Stable" && "Weather conditions stable"}
                {pressureInfo.status === "Low" && "Expect unsettled weather"}
              </div>
            </div>
          </div>
        </div>

        <div style={styles.info}>
          <p style={styles.infoText}>
            <strong>Visibility</strong> affects driving and flight safety. Low pressure typically brings rain or storms,
            while rising pressure usually means improving weather.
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
    background: "linear-gradient(135deg, rgba(168,85,247,0.1) 0%, rgba(139,92,246,0.1) 100%)",
    border: "1px solid rgba(168,85,247,0.3)",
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "16px",
    marginBottom: "20px",
  },
  panelItem: {
    background: "rgba(255,255,255,0.5)",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "12px",
  },
  panelIcon: {
    fontSize: "1.8rem",
  },
  panelTitle: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#1a1a2e",
  },
  panelContent: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  mainValue: {
    margin: 0,
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  status: {
    margin: 0,
    fontSize: "0.9rem",
    fontWeight: "600",
    color: "#22c55e",
  },
  description: {
    margin: "8px 0 0 0",
    fontSize: "0.85rem",
    color: "#666",
    lineHeight: "1.4",
  },
  info: {
    background: "rgba(255,255,255,0.4)",
    borderLeft: "4px solid #a855f7",
    borderRadius: "8px",
    padding: "12px 16px",
  },
  infoText: {
    margin: 0,
    fontSize: "0.9rem",
    color: "#1a1a2e",
    lineHeight: "1.5",
  },
}
