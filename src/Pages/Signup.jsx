import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
      e.target.value,
    });
  };

  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      const response =
      await axios.post(
        "http://localhost:8000/signup",
        formData
      );

      console.log(
        response.data
      );

      alert(
        "Account Created Successfully"
      );

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Signup failed"
      );
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1 style={styles.title}>
          Create Account
        </h1>

        <p style={styles.subtitle}>
          Join TaskFlow and manage tasks easily
        </p>

        <form
          onSubmit={handleSignup}
          style={styles.form}
        >

          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="user">
              User
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

          <button
            type="submit"
            style={styles.button}
          >
            Sign Up
          </button>

        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={styles.link}
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
    "linear-gradient(135deg,#141e30,#243b55)",
    fontFamily: "Arial",
  },

  card: {
    width: "380px",
    padding: "35px",
    borderRadius: "15px",
    background:
    "rgba(255,255,255,0.08)",
    backdropFilter:
    "blur(10px)",
    boxShadow:
    "0 10px 30px rgba(0,0,0,0.4)",
    textAlign: "center",
    color: "white",
  },

  title: {
    marginBottom: "5px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#ccc",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
  },

  input: {
    margin: "10px 0",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    background: "#00c853",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  footer: {
    marginTop: "15px",
    fontSize: "13px",
  },

  link: {
    color: "#00aaff",
    textDecoration: "none",
  },
};

export default Signup;