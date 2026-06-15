import { Link, useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Dashboard</h2>

      <div className="dashboard-cards" style={{ marginTop: "30px" }}>
        <Link to="/my-tasks">
          <div className="dashboard-card">My Tasks</div>
        </Link>
      </div>

      {/* 🔥 LOGOUT AT END */}
      <div style={{ marginTop: "40px", textAlign: "right" }}>
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 18px",
            backgroundColor: "white",
            color: "black",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserDashboard;