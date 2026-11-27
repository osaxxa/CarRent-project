import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Register = () => {
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3003/register", {
        email,
        phoneNumber,
        password,
      });

      if (res.status === 201) {
        alert("Registration successful");
        navigate("/login");
      }
    } catch (error) {
      if (error.response?.status === 409) {
        alert("User already exists with this email");
      } else {
        console.error("Registration error:", error);
        alert("Failed to register. Try again later.");
      }
    }
  };

  return (
    <div style={{ backgroundColor: "#28344a", minHeight: "100vh", position: "relative" }}>
      <div className="container-fluid row">
        <div className="d-flex justify-content-center">
          <h1 className="p-5 text-white">Registration</h1>
        </div>
        <div className="col-4"></div>
        <div className="col-4">
          <form onSubmit={handleRegister} className="p-4 text-white rounded shadow" style={{ backgroundColor: "#28344a" }}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control bg-dark text-white border-0"
                id="email"
                placeholder="Type your email here"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label className="text-white" htmlFor="email">Type your email here</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="number"
                className="form-control bg-dark text-white border-0"
                id="num"
                placeholder="Type your phone number here"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
              <label className="text-white" htmlFor="num">Type your phone number here</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control bg-dark text-white border-0"
                id="psw"
                placeholder="Type your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label className="text-white" htmlFor="psw">Type your password</label>
            </div>
            <div className="form-floating mb-4">
              <input
                type="password"
                className="form-control bg-dark text-white border-0"
                id="conpsw"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <label className="text-white" htmlFor="conpsw">Confirm your password</label>
            </div>
            <div className="d-flex">
              <Link to="/" className="btn btn-outline-danger w-50 me-2">Back</Link>
              <button type="submit" className="btn btn-primary w-50 ms-2">Register</button>
            </div>
          </form>
        </div>
        <div className="col-4"></div>
      </div>
    </div>
  );
};

export default Register;
