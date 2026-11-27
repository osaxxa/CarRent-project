import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!email || !phoneNumber) {
      alert("Please enter both email and phone number.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3003/verify-user", {
        email,
        phoneNumber,
      });

      alert("Verification successful!");
      localStorage.setItem("email", email);
      navigate("/reset-password");
    } catch (error) {
      console.error("Verification failed:", error);
      alert(
        error.response?.data?.message ||
        "Verification failed. Please check your details."
      );
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#28344a",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <div className="container-fluid row">
        <div className="col-4"></div>

        <div className="col-4">
          <form
            onSubmit={handleVerify}
            className="rounded shadow p-4 mt-5"
            style={{ backgroundColor: "#28344a" }}
          >
            <div className="d-flex justify-content-center">
              <h2 className="text-white">Forgot Password</h2>
            </div>

            <div className="form-floating mt-3">
              <input
                type="email"
                className="form-control bg-dark text-white border-0"
                id="email"
                placeholder="Type your email here"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="email" className="text-white">
                Type your email here
              </label>
            </div>

            <div className="form-floating mt-3">
              <input
                type="text"
                className="form-control bg-dark text-white border-0"
                id="num"
                placeholder="Type your phone number here"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
              <label htmlFor="num" className="text-white">
                Type your phone number here
              </label>
            </div>

            <div className="d-flex justify-content-between mt-4">
              <Link to="/login" className="btn btn-outline-danger w-50 me-2">
                Back
              </Link>
              <button type="submit" className="btn btn-primary w-50 ms-2">
                Check Now
              </button>
            </div>
          </form>
        </div>

        <div className="col-4"></div>
      </div>
    </div>
  );
};

export default ForgotPassword;
