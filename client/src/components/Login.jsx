import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Admin login check
    if (email === "admin@admin.com" && password === "admin") {
      alert("Admin login successful");
      navigate("/admin");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3003/login", {
        email,
        password,
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("theEmail", email);
        alert("Login successful");
        navigate("/main");
      }
    } catch (error) {
      if (error.response?.status === 404) {
        alert("User not found");
      } else if (error.response?.status === 400) {
        alert("Invalid credentials");
      } else {
        console.error("Login error:", error);
        alert("Login failed. Please try again later.");
      }
    }
  };

  return (
    <div style={{ backgroundColor: "#28344a", minHeight: "100vh" }} className="d-flex justify-content-center align-items-center">
      <form onSubmit={handleLogin} className="col-md-6 col-lg-4 p-4 rounded shadow" style={{ backgroundColor: "#28344a", color: "white" }}>
        <h2 className="text-center mb-4">Login</h2>
        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control bg-dark text-white border-0"
            id="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="text-white" htmlFor="email">Email</label>
        </div>
        <div className="form-floating mb-4">
          <input
            type="password"
            className="form-control bg-dark text-white border-0"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label className="text-white" htmlFor="password">Password</label>
        </div>
        <div className="d-flex justify-content-between mb-3">
          <button type="submit" className="btn btn-primary w-50 me-1">Log in</button>
          <Link to="/register" className="btn btn-outline-primary w-50 ms-1">Register</Link>
        </div>
        <div className="mb-3">
          <Link to="/" className="btn btn-outline-danger w-100">Back</Link>
        </div>
        <div className="text-center">
          <Link to="/forgot-password" className="text-light text-decoration-none">Forgot Password? Click here to reset</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
