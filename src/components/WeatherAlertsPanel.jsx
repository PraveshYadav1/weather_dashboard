export default function WeatherAlertsPanel({ current }) {
  // Check for extreme weather conditions based on available data
  const alerts = []

  if (current?.uv?.index > 8) {
    alerts.push({
      type: "UV Warning",
      severity: "high",
      message: `High UV Index (${current.uv.index}). Limit sun exposure 10am-4pm.`,
      icon: "☀️",
    })
  }

  if (current?.wind?.speed > 20) {
    alerts.push({
      type: "Wind Alert",
      severity: "medium",
      message: `Strong winds of ${current.wind.speed.toFixed(1)} m/s. Caution advised.`,
      icon: "💨",
    })
  }

  if (current?.main?.visibility < 1000) {
    alerts.push({
      type: "Visibility Alert",
      severity: "medium",
      message: `Low visibility (${(current.main.visibility / 1000).toFixed(1)}km). Exercise caution.`,
      icon: "👁️",
    })
  }

  if (current?.precip?.chance > 0.8) {
    alerts.push({
      type: "Rain Alert",
      severity: "medium",
      message: `High chance of rain (${Math.round(current.precip.chance * 100)}%). Carry an umbrella.`,
      icon: "🌧️",
    })
  }

  if (current?.main?.humidity > 90) {
    alerts.push({
      type: "High Humidity",
      severity: "low",
      message: `Extremely humid conditions. Stay hydrated.`,
      icon: "💧",
    })
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high":
        return "#ef4444"
      case "medium":
        return "#f97316"
      default:
        return "#3b82f6"
    }
  }

  if (alerts.length === 0) {
    return (
      <div style={styles.container}>
        <div
          style={{
            ...styles.card,
            background: "linear-gradient(135deg, rgba(34,197,94,0.1) 0%, rgba(52,211,153,0.1) 100%)",
          }}
        >
          <h3 style={styles.title}>Weather Status</h3>
          <div style={styles.noAlerts}>
            <span style={styles.noAlertsIcon}>✓</span>
            <p style={styles.noAlertsText}>No active weather alerts. Conditions are favorable!</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Active Weather Alerts</h3>
        <div style={styles.alertsList}>
          {alerts.map((alert, index) => (
            <div
              key={index}
              style={{
                ...styles.alert,
                borderLeftColor: getSeverityColor(alert.severity),
              }}
            >
              <span style={styles.alertIcon}>{alert.icon}</span>
              <div style={styles.alertContent}>
                <p style={{ ...styles.alertType, color: getSeverityColor(alert.severity) }}>{alert.type}</p>
                <p style={styles.alertMessage}>{alert.message}</p>
              </div>
            </div>
          ))}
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
    background: "linear-gradient(135deg, rgba(239,68,68,0.05) 0%, rgba(249,115,22,0.05) 100%)",
    border: "1px solid rgba(239,68,68,0.2)",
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
  noAlerts: {
    textAlign: "center",
    padding: "30px 20px",
  },
  noAlertsIcon: {
    display: "block",
    fontSize: "2rem",
    marginBottom: "12px",
  },
  noAlertsText: {
    margin: 0,
    fontSize: "1rem",
    color: "#22c55e",
    fontWeight: "500",
  },
  alertsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  alert: {
    display: "flex",
    gap: "12px",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.5)",
    borderRadius: "10px",
    borderLeft: "4px solid #ef4444",
  },
  alertIcon: {
    fontSize: "1.3rem",
    display: "flex",
    alignItems: "center",
  },
  alertContent: {
    flex: 1,
  },
  alertType: {
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "#ef4444",
  },
  alertMessage: {
    margin: "4px 0 0 0",
    fontSize: "0.9rem",
    color: "#1a1a2e",
    lineHeight: "1.4",
  },
}
