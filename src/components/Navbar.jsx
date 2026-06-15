import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  // Check login status
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (token) {
      setIsLoggedIn(true);
      setRole(storedRole || "");
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    setIsLoggedIn(false);
    setRole("");

    alert("Logged out successfully");

    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <h2>TaskFlow</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* Show only when NOT logged in */}
        {!isLoggedIn && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}

        {/* Show only when logged in */}
        {isLoggedIn && (
          <>
            <span className="role-badge">
              {role}
            </span>

            {/* Admin link */}
            {role === "ADMIN" && (
              <Link to="/admin">Admin Panel</Link>
            )}

            {/* User link */}
            {role === "USER" && (
              <Link to="/user">User Dashboard</Link>
            )}

            {/* Logout button */}
            <button
              onClick={handleLogout}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;