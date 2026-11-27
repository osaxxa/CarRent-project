import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const UpdateCar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    CID: '',
    category: '',
    cName: '',
    price: '',
    imgUrl: '',
  });

  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    if (location.state && location.state.car) {
      setFormData(location.state.car);
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3003/car/update/${formData.CID}`, formData);
      setSuccessMessage('Car updated successfully!');
      setTimeout(() => navigate('/admin'), 1500);
    } catch (err) {
      console.error('Error updating car:', err);
      setError('Failed to update car. Please try again.');
    }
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
          onSubmit={handleSubmit}
        >
          <h3 className="text-center mb-4 text-white">Update Car</h3>

          {error && <div className="alert alert-danger">{error}</div>}
          {successMessage && <div className="alert alert-success">{successMessage}</div>}

          <input
            type="text"
            name="CID"
            className="form-control mb-3 bg-dark border-0 text-white"
            value={formData.CID}
            readOnly
            placeholder="Car ID"
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
            required
          >
            <option value="">Select Category</option>
            <option value="All">All</option>
            <option value="Sedan">Sedan</option>
            <option value="Sport">Sport</option>
            <option value="SUV">SUV</option>
          </select>
          <input
            type="text"
            name="cName"
            value={formData.cName}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
            placeholder="Car Name"
            required
          />
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="form-control mb-3 bg-dark border-0 text-white"
            placeholder="Price/Day"
          />
          <input
            type="text"
            name="imgUrl"
            value={formData.imgUrl}
            onChange={handleChange}
            className="form-control mb-4 bg-dark border-0 text-white"
            placeholder="Picture URL"
            required
          />

          <div className="d-flex justify-content-between mb-3">
            <Link to="/admin" className="btn btn-outline-danger w-50">
              Back
            </Link>
            <button type="submit" className="btn btn-outline-primary w-100 ms-1">
              Update Car
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default UpdateCar;
