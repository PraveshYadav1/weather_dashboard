export default function UVIndexPanel({ current }) {
  if (!current?.uv) return null

  const uv = current.uv.index

  const getUVLevel = (index) => {
    if (index < 3) return { level: "Low", color: "rgb(76, 175, 80)", advice: "Safe - No protection required" }
    if (index < 6) return { level: "Moderate", color: "rgb(255, 193, 7)", advice: "Wear SPF 30+" }
    if (index < 8) return { level: "High", color: "rgb(255, 152, 0)", advice: "Wear SPF 50+, limit sun time" }
    if (index < 11) return { level: "Very High", color: "rgb(244, 67, 54)", advice: "Avoid sun 10am-4pm" }
    return { level: "Extreme", color: "rgb(156, 39, 176)", advice: "Extreme caution required" }
  }

  const uvInfo = getUVLevel(uv)

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h3 style={styles.title}>UV Index</h3>
          <span style={styles.badge}>{uvInfo.level}</span>
        </div>

        <div style={styles.content}>
          <div style={styles.indexDisplay}>
            <div
              style={{
                ...styles.indexCircle,
                background: `conic-gradient(${uvInfo.color} 0deg ${(uv / 11) * 360}deg, rgba(0,0,0,0.1) ${(uv / 11) * 360}deg)`,
              }}
            >
              <span style={styles.indexValue}>{uv.toFixed(1)}</span>
            </div>
          </div>

          <div style={styles.advice}>
            <p style={styles.adviceText}>{uvInfo.advice}</p>
          </div>

          <div style={styles.stats}>
            <div style={styles.stat}>
              <span style={styles.statLabel}>Exposure Risk</span>
              <span style={styles.statValue}>{uvInfo.level}</span>
            </div>
            <div style={styles.stat}>
              <span style={styles.statLabel}>Recommended SPF</span>
              <span style={styles.statValue}>{uv < 3 ? "15+" : uv < 6 ? "30+" : "50+"}</span>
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
    background: "linear-gradient(135deg, rgba(255,152,0,0.1) 0%, rgba(255,193,7,0.1) 100%)",
    border: "1px solid rgba(255,152,0,0.3)",
    borderRadius: "16px",
    padding: "24px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  title: {
    fontSize: "clamp(1rem, 3vw, 1.5rem)",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: 0,
  },
  badge: {
    background: "#ff9800",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  content: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    alignItems: "center",
  },
  indexDisplay: {
    display: "flex",
    justifyContent: "center",
  },
  indexCircle: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  indexValue: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  advice: {
    padding: "16px",
    background: "rgba(255,255,255,0.5)",
    borderRadius: "12px",
    borderLeft: "4px solid #ff9800",
  },
  adviceText: {
    margin: 0,
    color: "#1a1a2e",
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  stats: {
    display: "flex",
    gap: "16px",
    flexDirection: "column",
  },
  stat: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    background: "rgba(255,255,255,0.5)",
    borderRadius: "8px",
  },
  statLabel: {
    color: "#666",
    fontSize: "0.9rem",
    fontWeight: "500",
  },
  statValue: {
    color: "#1a1a2e",
    fontSize: "1.1rem",
    fontWeight: "600",
  },
}
