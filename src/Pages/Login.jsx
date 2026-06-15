import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setLoginData({
      ...loginData,
      [e.target.name]:
      e.target.value,
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response =
      await axios.post(
        "http://localhost:8000/api/auth/login",
        loginData
      );

      const role =
      response.data.role?.toUpperCase();

      // Save JWT Token
      localStorage.setItem(
        "token",
        response.data.access_token
      );

      // Save Email
      localStorage.setItem(
        "email",
        response.data.email
      );

      // Save Role
      localStorage.setItem(
        "role",
        role
      );

      alert(
        "Login Successful"
      );

      // Redirect
      if (role === "ADMIN") {

        navigate("/admin");

      } else {

        navigate("/user");
      }

    } catch (error) {

      console.log(error);

      // No popup error
    }
  };

  return (
    <div className="signup-page">

      <div className="signup-card">

        <h1>
          Welcome Back
        </h1>

        <p className="subtitle">
          Login to continue managing tasks
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="bottom-text">
          Don't have an account?{" "}
          <Link to="/signup">
            Signup
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;