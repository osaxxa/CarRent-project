import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddCar = () => {
  const navigate = useNavigate();

  const [carData, setCarData] = useState({
    CID: '',
    cName: '',
    category: '',
    price: '',
    imgUrl: ''
  });

  const handleChange = (e) => {
    setCarData({ ...carData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3003/cars/add", carData);
      alert("Car added successfully!");
      console.log("Response:", response.data);
      setCarData({ CID: '', cName: '', category: '', price: '', imgUrl: '' });
      navigate('/admin');
    } catch (error) {
      console.error("Error adding car:", error);
      alert("Failed to add car. Please try again.");
    }
  };

  const handleBack = (e) => {
    e.preventDefault();
    navigate('/admin');
  };

  return (
    <>
      <style>
        {`
          input::placeholder {
            color: white !important;
            opacity: 1;
          }
        `}
      </style>

      <div
        style={{
          backgroundColor: "#28344a",
          minHeight: "100vh",
        }}
        className="d-flex justify-content-center align-items-center"
      >
        <form
          className="col-md-6 col-lg-4 p-4 rounded shadow"
          style={{ backgroundColor: "#28344a", color: "white" }}
        >
          <h3 className="text-center mb-4 text-white">Add Car</h3>

          <input
            type="text"
            name="CID"
            value={carData.CID}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
            placeholder="Car ID"
          />
          <input
            type="text"
            name="cName"
            value={carData.cName}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
            placeholder="Car Name"
          />
          <select
            name="category"
            value={carData.category}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
          >
            <option value="">Select Category</option>
            <option value="All">All</option>
            <option value="Sedan">Sedan</option>
            <option value="Sport">Sport</option>
            <option value="SUV">SUV</option>
          </select>
          <input
            type="text"
            name="price"
            value={carData.price}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
            placeholder="Price/Day"
          />
          <input
            type="text"
            name="imgUrl"
            value={carData.imgUrl}
            onChange={handleChange}
            className="form-control mb-4 bg-dark border-0 text-white"
            placeholder="Picture URL"
          />

          <div className="d-flex justify-content-between mb-3">
            <button className="btn btn-outline-danger w-50" onClick={handleBack}>
              Back
            </button>
            <button className="btn btn-outline-primary w-100 ms-1" onClick={handleAdd}>
              Add
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddCar;
