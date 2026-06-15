import { Link, useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={styles.page}>

      <h2 style={styles.title}>Admin Dashboard</h2>

      {/* GRID 2x2 */}
      <div style={styles.grid}>

        <Link to="/create-task" style={styles.card}>
          <h2>➕ Create Task</h2>
          <p>Add and manage new tasks</p>
        </Link>

        <Link to="/assign-task" style={styles.card}>
          <h2>👤 Assign Task</h2>
          <p>Assign tasks to users</p>
        </Link>

        <Link to="/view-tasks" style={styles.card}>
          <h2>📋 View Tasks</h2>
          <p>Check all tasks status</p>
        </Link>

        <Link to="/view-users" style={styles.card}>
          <h2>👥 View Users</h2>
          <p>Manage system users</p>
        </Link>

      </div>

      {/* LOGOUT AT END */}
      <div style={styles.logoutContainer}>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    background: "",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  title: {
    marginBottom: "25px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)", // 2 columns
    gap: "25px",
  },

  card: {
    background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
    padding: "40px",
    borderRadius: "15px",
    textDecoration: "none",
    color: "#333",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    transition: "0.3s",
    minHeight: "160px",
  },

  logoutContainer: {
    marginTop: "40px",
    textAlign: "right",
  },

  logoutBtn: {
    padding: "12px 20px",
    background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default AdminDashboard;