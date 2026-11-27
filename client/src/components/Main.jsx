import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Main = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  const theEmail = localStorage.getItem('theEmail') || 'Guest';


  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://localhost:3003/cars');
        setCars(response.data);
        setFilteredCars(response.data); // Initially display all cars
      } catch (err) {
        console.error('Error fetching cars:', err);
        setError('Failed to load cars. Please try again later.');
      }
    };

    fetchCars();
  }, []);

  const filterCars = () => {
    let filtered = [...cars];

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(car => car.category === selectedCategory);
    }

    if (searchTerm) {
      const lowerCaseTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (car) =>
          car.cName.toLowerCase().includes(lowerCaseTerm) ||
          car.category.toLowerCase().includes(lowerCaseTerm) ||
          car.price.toString().includes(lowerCaseTerm)
      );
    }

    setFilteredCars(filtered);
  };

  const handleSearch = () => {
    filterCars();
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  useEffect(() => {
    filterCars();
  }, [selectedCategory]);

  const handlePay = (car) => {
    localStorage.setItem('ThecName', car.cName);
    localStorage.setItem('ThePrice', car.price);
    localStorage.setItem('TheImgUrl', car.imgUrl);
    navigate('/Payment', { state: { carInfo: car } });
  };

  return (
    <div style={{ backgroundColor: "#28344a", minHeight: "100vh" }}>
      <div className="container text-white">
        <div className="d-flex justify-content-between align-items-center mb-4 text-primary ">
          <h1>Cars List</h1><h4>{theEmail}</h4>
        </div>

        <div className="row mb-4">
          {/* Left side - Category dropdown */}
          <div className="col-md-3">
            <select
              className="form-select w-30 bg-dark text-white border-0"
              value={selectedCategory}
              onChange={handleCategoryChange}
            >
              <option value="All">All</option>
              <option value="Sedan">Sedan</option>
              <option value="Sport">Sport</option>
              <option value="SUV">SUV</option>
            </select>
          </div>
          
          {/* Right side - Search input and buttons */}
          <div className="col-md-9 d-flex text-white">
            <input
              type="text"
              className="text-white me-2 w-75 bg-dark border-0"
              placeholder="Search by name, category, or price"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-primary me-2" onClick={handleSearch}>
              Search
            </button>
            <button className="btn btn-outline-light" onClick={() => navigate("/booking")}>
              Booking
            </button>
          </div>
        </div>
          

        {error && <div className="alert alert-danger text-center">{error}</div>}
        {successMessage && <div className="alert alert-primary text-center">{successMessage}</div>}

        <div className="row">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <div className="col-md-4 mb-4" key={car.CID}>
                <div className="card h-100 bg-primary text-white">
                  <img
                    src={car.imgUrl}
                    className="card-img-top"
                    alt={car.cName}
                    style={{
                      height: '200px',
                      width: '100%',
                      objectFit: 'cover',
                      borderTopLeftRadius: '0.5rem',
                      borderTopRightRadius: '0.5rem'
                    }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{car.cName}</h5>
                    <p className="card-text"><strong>Category:</strong> {car.category}</p>
                    <p className="card-text"><strong>Price:</strong> OMR {car.price}</p>
                  </div>
                  <div className="card-footer d-flex justify-content-center">
                    <button
                      className="btn btn-secondary w-25"
                      style={{ backgroundColor: "#2C2E30" }}
                      onClick={() => handlePay(car)}
                    >
                      Pay
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center text-danger">
              <p>No cars found. Try adjusting your search or category!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Main;
