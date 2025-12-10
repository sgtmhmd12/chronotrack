export default function HrDashboardPage() {
  const summary = {
    totalEmployees: 32,
    presentToday: 27,
    absentToday: 5,
    onLeave: 3,
    pendingRequests: 4,
  };

  const fakeRequests = [
    {
      id: 1,
      name: "Elie Saad",
      type: "Annual Leave",
      date: "2025-01-09",
      status: "Pending",
    },
    {
      id: 2,
      name: "Maria Youssef",
      type: "Sick Leave",
      date: "2025-01-08",
      status: "Approved",
    },
    {
      id: 3,
      name: "Rami Khoury",
      type: "Unpaid Leave",
      date: "2025-01-07",
      status: "Rejected",
    },
  ];

  const fakeOverview = [
    { label: "Full-Time", value: 21 },
    { label: "Part-Time", value: 7 },
    { label: "Contract", value: 4 },
  ];

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>HR Dashboard</h1>

      {/* Summary Cards */}
      <div style={styles.summaryGrid}>
        <Card title="Total Employees" value={summary.totalEmployees} />
        <Card title="Present Today" value={summary.presentToday} />
        <Card title="Absent Today" value={summary.absentToday} />
        <Card title="On Leave" value={summary.onLeave} />
        <Card title="Pending Requests" value={summary.pendingRequests} />
      </div>

      {/* Employee Type Overview */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Employee Overview</h2>

        <div style={styles.overviewGrid}>
          {fakeOverview.map((item, i) => (
            <div key={i} style={styles.overviewItem}>
              <p style={styles.overviewLabel}>{item.label}</p>
              <p style={styles.overviewValue}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leave Requests */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Recent Leave Requests</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {fakeRequests.map((req) => (
              <tr key={req.id}>
                <td>{req.name}</td>
                <td>{req.type}</td>
                <td>{req.date}</td>
                <td>{req.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={styles.summaryCard}>
      <h3 style={styles.cardTitleSmall}>{title}</h3>
      <p style={styles.cardValue}>{value}</p>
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
  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "15px",
    marginBottom: "25px",
  },
  summaryCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  cardTitleSmall: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
  },
  cardValue: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#2563eb",
  },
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
  overviewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "15px",
  },
  overviewItem: {
    padding: "15px",
    background: "#f9fafb",
    borderRadius: "12px",
    textAlign: "center",
  },
  overviewLabel: {
    fontSize: "16px",
    color: "#6b7280",
  },
  overviewValue: {
    fontSize: "22px",
    fontWeight: "700",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
};
