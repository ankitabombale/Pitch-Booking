import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
 
const pitchPrices = {
  "Pitch 1": 1000,
  "Pitch 2": 1000,
};
 
const BookingCard = () => {
  const location = useLocation();
  const navigate = useNavigate();
 
  const bookingState = location.state || {};
 
  const [user, setUser] = useState({ name: "", email: "", mobile: "" });
  const [formData, setFormData] = useState({
    pitch: bookingState.pitch || "",
    booking_date: bookingState.date || "",
    start_time: bookingState.start || "",
    end_time: bookingState.end || "",
    price: bookingState.price || "",
  });
  const [timeError, setTimeError] = useState("");
 
  // ✅ SINGLE LOGIN CHECK (FIXED)
  useEffect(() => {
    const userID = localStorage.getItem("userID");
 
    if (!userID) {
      navigate("/login");
      return;
    }
 
    setUser({
      name: localStorage.getItem("userName") || "",
      email: localStorage.getItem("userEmail") || "",
      mobile: localStorage.getItem("userMobile") || "",
    });
  }, [navigate]);
 
  // ✅ Price calculation (UNCHANGED)
  useEffect(() => {
    const { pitch, start_time, end_time } = formData;
 
    if (!pitch || !start_time || !end_time) {
      setFormData((prev) => ({ ...prev, price: "" }));
      setTimeError("");
      return;
    }
 
    const [sh, sm] = start_time.split(":").map(Number);
    const [eh, em] = end_time.split(":").map(Number);
    const hours = eh + em / 60 - (sh + sm / 60);
 
    if (hours <= 0) {
      setFormData((prev) => ({ ...prev, price: "" }));
      setTimeError("End time must be after start time");
    } else {
      setTimeError("");
      const calculatedPrice = (hours * pitchPrices[pitch]).toFixed(2);
      setFormData((prev) => ({ ...prev, price: calculatedPrice }));
    }
  }, [formData.pitch, formData.start_time, formData.end_time]);
 
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (timeError) return;
 
    const userID = localStorage.getItem("userID");
 
    const payload = {
      user_id: parseInt(userID),
      pitch: formData.pitch,
      date: formData.booking_date,
      start: formData.start_time,
      end: formData.end_time,
      price: parseFloat(formData.price),
      payment_method: "CASH",
    };
 
    try {
      const res = await fetch("http://localhost:5000/api/auth/groundbooking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
 
      const data = await res.json();
 
      if (!data.success) {
        alert("Booking failed: " + data.message);
        return;
      }
 
      // ✅ GO TO PAYMENT PAGE
      navigate(
        `/paymentpage?id=${data.booking_id}&pitch=${formData.pitch}&date=${formData.booking_date}&start=${formData.start_time}&end=${formData.end_time}&price=${formData.price}`,
      );
    } catch (err) {
      alert("Server error");
    }
  };
 
  return (
    <>
      <Navbar />
      <div className="booking-card container my-5">
        <h3 className="text-center mb-4">Book Your Ground</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              value={user.name}
              disabled
            />
          </div>
 
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={user.email}
                disabled
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Mobile</label>
              <input
                type="text"
                className="form-control"
                value={user.mobile}
                disabled
              />
            </div>
          </div>
 
          <div className="mb-3">
            <label className="form-label">Select Pitch</label>
            <select
              className="form-select"
              id="pitch"
              value={formData.pitch}
              onChange={handleChange}
              required
            >
              <option value="">Choose Pitch</option>
              <option value="Pitch 1">Pitch 1</option>
              <option value="Pitch 2">Pitch 2</option>
            </select>
          </div>
 
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Booking Date</label>
              <input
                type="date"
                id="booking_date"
                className="form-control"
                value={formData.booking_date}
                onChange={handleChange}
                required
              />
            </div>
 
            <div className="col-md-4 mb-3">
              <label className="form-label">Start Time</label>
              <input
                type="time"
                id="start_time"
                className="form-control"
                value={formData.start_time}
                onChange={handleChange}
                required
              />
            </div>
 
            <div className="col-md-4 mb-3">
              <label className="form-label">End Time</label>
              <input
                type="time"
                id="end_time"
                className="form-control"
                value={formData.end_time}
                onChange={handleChange}
                required
              />
              {timeError && <small className="text-danger">{timeError}</small>}
            </div>
          </div>
 
          <div className="mb-3">
            <label className="form-label">Price (₹)</label>
            <input
              type="text"
              className="form-control"
              value={formData.price}
              disabled
            />
          </div>
 
          <div className="d-flex justify-content-center">
            <button type="submit" className="btn theme_btn">
              Continue
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
 
export default BookingCard;
 
 