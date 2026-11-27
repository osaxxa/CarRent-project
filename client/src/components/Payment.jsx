import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const carInfo = location.state?.carInfo;

  const [formData, setFormData] = useState({
    email: localStorage.getItem("theEmail") || "Guest",
    carName: localStorage.getItem("ThecName"),
    pickUpDate: "",
    dropOffDate: "",
    CardNumber: "",
    ExpirationDate: "",
    cardHolder: "",
    CVV: ""
  });

  const [imgUrl, setImgUrl] = useState("");
  const [price, setPrice] = useState("");
  const [cName, setCName] = useState("");

  useEffect(() => {
    if (carInfo) {
      setImgUrl(carInfo.imgUrl);
      setPrice(carInfo.price);
      setCName(carInfo.cName);
    }
  }, [carInfo]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePay = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3003/payment", formData);
      alert("Payment successful!");
      navigate("/main");
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <div style={{ backgroundColor: "#28344a", minHeight: "75vh" }}>
      <div className="row">
        {/* Left Side Form */}
        <div className="col-7">
          <form onSubmit={handlePay} className="p-4 rounded shadow" style={{ backgroundColor: "#28344a", color: "white" }}>
            <div className="p-4 rounded shadow" style={{ backgroundColor: "#28344a", color: "white" }}>
              <h2>Personal Info</h2>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control bg-dark text-white border-0 m-2 w-75"
                  name="username"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Type your name here"
                />
                <label className="text-white">Name</label>
              </div>

              <h2>Rental Info</h2>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control bg-dark text-white border-0 m-2 w-75"
                  name="username"
                  value={formData.carName}
                  onChange={handleChange}
                  placeholder="Name of the car"
                />
                <label className="text-white">The selected car</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="date"
                  className="form-control bg-dark text-white border-0 m-2 w-50"
                  name="pickUpDate"
                  value={formData.pickUpDate}
                  onChange={handleChange}
                />
                <label className="text-white">Pick up date</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="date"
                  className="form-control bg-dark text-white border-0 m-2 w-50"
                  name="dropOffDate"
                  value={formData.dropOffDate}
                  onChange={handleChange}
                />
                <label className="text-white">Drop off date</label>
              </div>
            </div>

            <div className="p-4 rounded shadow" style={{ backgroundColor: "#28344a", color: "white" }}>
              <h2>Payment</h2>
              <div className="form-floating mb-3">
                <input
                  type="number"
                  className="form-control bg-dark text-white border-0 m-2 w-75"
                  name="CardNumber"
                  value={formData.CardNumber}
                  onChange={handleChange}
                  placeholder="Card number"
                />
                <label className="text-white">Card number</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="date"
                  className="form-control bg-dark text-white border-0 m-2 w-75"
                  name="ExpirationDate"
                  value={formData.ExpirationDate}
                  onChange={handleChange}
                  placeholder="Expiration Date"
                />
                <label className="text-white">Expiration Date</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control bg-dark text-white border-0 m-2 w-75"
                  name="cardHolder"
                  value={formData.cardHolder}
                  onChange={handleChange}
                  placeholder="Card Holder"
                />
                <label className="text-white">Card Holder</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="number"
                  className="form-control bg-dark text-white border-0 m-2 w-75"
                  name="CVV"
                  value={formData.CVV}
                  onChange={handleChange}
                  placeholder="CVC"
                />
                <label className="text-white">CVV</label>
              </div>
            </div>

            <div className="mb-4 d-flex justify-content-center align-items-center">
              <button type="submit" className="btn btn-success w-50 m-1 p-2">Pay</button>
              <button type="button" className="btn btn-outline-danger p-2 w-50" onClick={() => navigate("/main")}>Back</button>
            </div>
          </form>
        </div>

        {/* Right Side Card */}
        <div className="col-5">
          <div
            className="card border-0 shadow mt-4"
            style={{ width: "18rem", backgroundColor: "#28344a", color: "white" }}
          >
            <img src={imgUrl} className="card-img-top" alt={cName} />
            <div className="card-body">
              <h5 className="card-title">{cName}</h5>
              <p className="card-text">Price: OMR {price}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
