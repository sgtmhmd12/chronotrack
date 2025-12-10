import { useState } from "react";

export default function DashboardEmployee() {
  const [punchedIn, setPunchedIn] = useState(false);
  const [punchTime, setPunchTime] = useState(null);
  const [workHours, setWorkHours] = useState("00:00");

  const fakeAttendance = [
    { date: "2025-01-10", status: "Present", in: "08:00", out: "16:00" },
    { date: "2025-01-09", status: "Late", in: "08:23", out: "16:05" },
    { date: "2025-01-08", status: "Present", in: "08:05", out: "16:00" },
  ];

  const handlePunch = () => {
    if (!punchedIn) {
      const now = new Date();
      setPunchTime(now);
      setPunchedIn(true);
    } else {
      const now = new Date();
      const diff = now - punchTime;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setWorkHours(`${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`);
      setPunchedIn(false);
      setPunchTime(null);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Welcome, Employee</h1>

      {/* Punch Button */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Work Status</h2>
        <p style={styles.status}>
          {punchedIn ? "You are currently PUNCHED IN" : "You are currently PUNCHED OUT"}
        </p>

        <button
          onClick={handlePunch}
          style={{
            ...styles.button,
            background: punchedIn ? "#ef4444" : "#10b981",
          }}
        >
          {punchedIn ? "Punch Out" : "Punch In"}
        </button>

        <p style={styles.info}>
          Total Hours Today: <strong>{workHours}</strong>
        </p>
      </div>

      {/* Summary cards */}
      <div style={styles.summaryGrid}>
        <div style={styles.summaryCard}>
          <h3>Worked Days</h3>
          <p className="value">22 days</p>
        </div>
        <div style={styles.summaryCard}>
          <h3>Absences</h3>
          <p className="value">2 days</p>
        </div>
        <div style={styles.summaryCard}>
          <h3>Late Arrivals</h3>
          <p className="value">4 times</p>
        </div>
      </div>

      {/* Attendance Table */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Recent Attendance</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th>Punch In</th>
              <th>Punch Out</th>
            </tr>
          </thead>
          <tbody>
            {fakeAttendance.map((row, i) => (
              <tr key={i}>
                <td>{row.date}</td>
                <td>{row.status}</td>
                <td>{row.in}</td>
                <td>{row.out}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    background: "#f3f4f6",
    minHeight: "100vh",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "25px",
  },

  // Cards
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    marginBottom: "25px",
  },
  cardTitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "15px",
  },
  status: {
    fontSize: "18px",
    marginBottom: "15px",
  },

  button: {
    padding: "12px 18px",
    fontSize: "16px",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    width: "150px",
    marginBottom: "15px",
  },

  info: {
    fontSize: "16px",
  },

  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "25px",
  },

  summaryCard: {
    padding: "20px",
    background: "#fff",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    fontSize: "18px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};
