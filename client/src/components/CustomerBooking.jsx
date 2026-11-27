import React, { useEffect, useState } from "react";
import axios from "axios";

const CustomerBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllBookings = async () => {
      try {
        const res = await axios.get("http://localhost:3003/payment");
        setBookings(res.data);
      } catch (err) {
        alert("Error fetching bookings. Try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    try {
      await axios.delete(`http://localhost:3003/payment/${id}`);
      setBookings(bookings.filter(b => b._id !== id));
      alert("Booking deleted.");
    } catch (err) {
      alert("Failed to delete booking.");
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <p className="display-4 text-center text-primary">Customer Bookings</p>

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
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((book, i) => (
                <tr key={book._id}>
                  <td>{i + 1}</td>
                  <td>{book.email}</td>
                  <td>{book.carName}</td>
                  <td>{new Date(book.pickUpDate).toLocaleDateString()}</td>
                  <td>{new Date(book.dropOffDate).toLocaleDateString()}</td>
                  <td>{book.cardHolder}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(book._id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-danger">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CustomerBooking;
