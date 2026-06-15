import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <div className="hero">
        <h1>Task Workflow Management System</h1>

        <p>
          A centralized platform to create, manage and
          track tasks efficiently between Admin and Users.
          Admin can manage users and assign tasks while
          Users can view and update their task progress.
        </p>
      </div>

      {/* Roles Section */}
      <div className="roles-section">

        <div className="features">

          {/* Admin Card */}
          <div className="feature-card">
            <h2>👨‍💼 Admin</h2>
            <p>
              Manage users, assign tasks and monitor
              workflow operations efficiently.
            </p>
          </div>

          {/* User Card */}
          <div className="feature-card">
            <h2>✅ User</h2>
            <p>
              View assigned tasks and update
              task progress easily.
            </p>
          </div>

        </div>
      </div>

      {/* Login Signup Buttons */}
      {/* <div className="hero-buttons">
        <Link to="/login">
          <button className="btn">Login</button>
        </Link>

        <Link to="/signup">
          <button className="btn">Signup</button>
        </Link>
      </div> */}

    </div>
  );
}

export default Home;  