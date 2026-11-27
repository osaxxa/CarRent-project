import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const email = localStorage.getItem("email"); 

  const handleReset = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      alert("Please fill in both fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.put("http://localhost:3003/users/change-password", {
        email,
        newPassword,
      });

      alert("Password reset successful!");
      navigate("/login");
    } catch (error) {
      console.error("Reset error:", error);
      alert(
        error.response?.data?.message ||
        "Failed to reset password. Please try again."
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
        <div className="d-flex justify-content-center">
          <h2 className="p-5 text-white">Reset Password</h2>
        </div>

        <div className="col-4"></div>

        <div className="col-4">
          <form
            onSubmit={handleReset}
            className="p-4 text-white rounded shadow"
            style={{ backgroundColor: "#28344a" }}
          >
            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control bg-dark text-white border-0"
                id="psw"
                placeholder="Type your new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <label className="text-white" htmlFor="psw">
                Type your new Password
              </label>
            </div>
            <div className="form-floating mb-4">
              <input
                type="password"
                className="form-control bg-dark text-white border-0"
                id="retypepsw"
                placeholder="Retype your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <label className="text-white" htmlFor="retypepsw">
                Retype your new password
              </label>
            </div>

            <div className="d-flex">
              <Link
                to="/forgot-password"
                className="btn btn-outline-danger w-50 me-2"
              >
                Back
              </Link>
              <button type="submit" className="btn btn-primary w-50 ms-2">
                Reset Now
              </button>
            </div>
          </form>
        </div>

        <div className="col-4"></div>
      </div>
    </div>
  );
};

export default ResetPassword;
