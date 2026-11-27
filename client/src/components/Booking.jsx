import React, { useEffect, useState } from "react";
import axios from "axios";

const Booking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const theEmail = localStorage.getItem("theEmail"); 

  useEffect(() => {
    if (!theEmail) {
      alert("User not logged in.");
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await axios.get(`http://localhost:3003/payment/${theEmail}`);
        setBookings(res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          alert("No bookings found for this user.");
        } else {
          alert("Server error. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="container mt-5">
      <p className="display-4 text-center text-primary">Booking Details</p>
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Email</th>
              <th>Car</th>
              <th>Pick-up</th>
              <th>Drop-off</th>
              <th>Card Holder</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((book, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{book.email}</td>
                  <td>{book.carName}</td> 
                  <td>{new Date(book.pickUpDate).toLocaleDateString()}</td>
                  <td>{new Date(book.dropOffDate).toLocaleDateString()}</td>
                  <td>{book.cardHolder}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-danger">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
      <h4 className="text-primary">If you have any problems or inquiries, contact 99999999 on WhatsApp.</h4>
    </div>
  );
};

export default Booking;
