import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://localhost:3003/cars');
        setCars(response.data);
        setFilteredCars(response.data);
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

  const handleDelete = async (CID) => {
    try {
      const response = await axios.delete(`http://localhost:3003/car/${CID}`);
      setSuccessMessage(response.data.message);
      const updatedCars = cars.filter((car) => car.CID !== CID);
      setCars(updatedCars);
      setFilteredCars(updatedCars);
    } catch (err) {
      console.error('Error deleting car:', err);
      setError('Failed to delete the car. Please try again later.');
    }
  };

  const handleUpdate = (car) => {
    navigate('/admin/updata-car', { state: { car } });
  };

  return (
    <div style={{ backgroundColor: "#28344a", minHeight: "100vh" }}>
      <div className="container text-white">
        <div className="d-flex justify-content-between align-items-center mb-4 text-primary">
          <h1>Admin Cars</h1>
        </div>

        <div className="row mb-4">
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

          <div className="col-md-9 d-flex text-white">
            <input
              type="text"
              className="text-white me-2 w-50 bg-dark border-0"
              placeholder="Search by name, category, or price"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-primary me-2" onClick={handleSearch}>
              Search
            </button>
            <button className="btn btn-primary me-2" onClick={() => navigate('/admin/add-car')}>
              Add Car
            </button>
            <button className="btn btn-primary me-2" onClick={() => navigate('/admin/bopking')}>
              Customer Booking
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
                  <div className="card-footer d-flex justify-content-between">
                    <button className="btn btn-danger" onClick={() => handleDelete(car.CID)}>
                      Delete
                    </button>
                    <button
                      className="btn btn-secondary"
                      style={{ backgroundColor: "#2C2E30" }}
                      onClick={() => handleUpdate(car)}
                    >
                      Update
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

export default Admin;
