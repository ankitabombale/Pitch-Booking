import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import pitch2Img from "../assets/image/resizeImage.jpg";
import "../assets/vendors/owl-carousel/owl.carousel.min.css";

import Navbar from "../components/Navbar";

const Pitch2 = () => {
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [price, setPrice] = useState(0);
  const [error, setError] = useState("");

  const PRICE_PER_HOUR = 1000;

  const timeSlots = [
    "01:00","02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00","10:00","11:00",
    "12:00","13:00","14:00","15:00","16:00","17:00",
    "18:00","19:00","20:00","21:00","22:00","23:00","24:00"
  ];

  /* ================= FETCH BOOKED SLOTS ================= */
  useEffect(() => {
    if (!date) {
      setBookedSlots([]);
      return;
    }

    fetch("http://localhost:5000/api/auth/check-slot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pitch: "Pitch 2",
        booking_date: date,
        start_time: "00:00",
        end_time: "23:59",
      }),
    })
      .then(res => res.json())
      .then(data => {
        if (!data.available && data.bookedSlots) {
          setBookedSlots(data.bookedSlots);
        } else {
          setBookedSlots([]);
        }
      })
      .catch(console.error);
  }, [date]);

  /* ================= SLOT HELPERS ================= */
 const isSlotBooked = (slot) => {
  const slotHour = parseInt(slot.split(":")[0], 10);
  return bookedSlots.some((range) => {
    const [startStr, endStr] = range.split("-");
    const startHour = parseInt(startStr.split(":")[0], 10);
    const endHour = parseInt(endStr.split(":")[0], 10);
    return slotHour >= startHour && slotHour < endHour;
  });
};
// Handles slot selection ensuring only consecutive slots
const handleSlotSelection = (slot) => {
  setError("");
  let updated = [...selectedSlots];

  if (updated.includes(slot)) {
    updated = updated.filter((s) => s !== slot);
  } else {
    updated.push(slot);
  }

  // Sort numerically by hour
  updated.sort((a, b) => parseInt(a.split(":")[0], 10) - parseInt(b.split(":")[0], 10));

  // Check for consecutive slots
  for (let i = 0; i < updated.length - 1; i++) {
    const a = parseInt(updated[i].split(":")[0], 10);
    const b = parseInt(updated[i + 1].split(":")[0], 10);
    if (b - a !== 1) {
      setError("Please select consecutive time slots only");
      return;
    }
  }

  setSelectedSlots(updated);
  setPrice(updated.length * PRICE_PER_HOUR);
};


  /* ================= BOOK SLOT ================= */
  const bookSlot = async () => {
    if (!date || selectedSlots.length === 0) {
      setError("Please select date and time slot");
      return;
    }

    const sorted = [...selectedSlots].sort();
    const start = sorted[0];
    const lastHour = parseInt(sorted[sorted.length - 1]);
    const end = `${lastHour + 1}:00`.padStart(5, "0");

    const user_id = localStorage.getItem("userID");
    const user_name = localStorage.getItem("userName") || "";
    const user_email = localStorage.getItem("userEmail") || "";

    if (!user_id) {
      navigate("/login");
      return;
    }

    // const res = await fetch("http://localhost:5000/api/auth/groundbooking", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     user_id: Number(user_id),
    //     pitch: "Pitch 2",
    //     date,
    //     start,
    //     end,
    //     price,
    //     payment_method: "CASH",
    //   }),
    // });

    // const data = await res.json();
    // if (!data.success) {
    //   setError(data.message || "Booking failed");
    //   return;
    // }

    navigate("/bookingcard", {
      state: {
        user_id,
        user_name,
        user_email,
        pitch: "Pitch 2",
        date,
        start,
        end,
        price,
        payment_method: "CASH",
      },
    });
  };

  return (
    <>
      <Navbar />

      {/* ================= BREADCRUMB ================= */}
      <section className="breadcrumb_area">
        <div className="overlay bg-parallax"></div>
        <div className="container">
          <div className="page-cover text-center">
            <h2 className="page-cover-tittle">Pitch 2</h2>
            <ol className="breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="active">Bookpitches</li>
              <li className="active">Pitch 2</li>
            </ol>
          </div>
        </div>
      </section>

      {/* ================= PITCH INFO ================= */}
      <section className="about_history_area section_gap">
        <div className="container">
          <div className="ratings-row mb-3">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fas fa-star-half-alt"></i>
            <span className="rating-value">4.4 Ratings</span>
          </div>

          <div className="row">
            <div className="col-md-6">
              <img className="img-fluid img2" src={pitch2Img} alt="Pitch 2" />
            </div>

            <div className="col-md-6 d_flex align-items-center">
              <div className="pitch_content">
                <h2 className="title title_color">Pitch 2</h2>
                <h5 className="price-color">₹1000/hour</h5>

                <div className="right-card">
                  <h3><i className="lnr lnr-clock"></i> Timing</h3>
                  <p>6 AM – 10 PM</p>
                </div>

                <div className="right-card">
                  <h3><i className="lnr lnr-map-marker"></i> Location</h3>
                  <p>Sunshine Cricket Ground, Laxmi Nagar, Pune</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXTRA SECTIONS ================= */}
      <div className="left-extra-sections">

       <div className="info-box">
            <h4><i className="fa-solid fa-running"></i>Available Sports</h4>
            <ul className="unordered-list two-column-list mx-auto mb-5">
                <li>Cricket</li>
            </ul>
        </div>

        <div className="info-box">
        <h4><i className="lnr lnr-apartment"></i> Amenities</h4>                      
        <ul className="amenities-list">
            <li><i className="lnr lnr-drop"></i> Drinking Water</li>
                <li><i className="lnr lnr-car"></i> Parking</li>
                <li><i className="lnr lnr-shirt"></i> Changing Room</li>
                <li><i className="lnr lnr-home"></i> Sitting Area</li>
                <li><i className="lnr lnr-bubble"></i> Washrooms</li>
          </ul>
        </div>

        <div className="info-box">
            <h4><i className="lnr lnr-warning"></i> Venue Rules</h4>
            <ul className="unordered-list two-column-list mx-auto mb-5">
            <li>No smoking</li>
            <li>No chewing gum</li>
            <li>Report 10 mins early</li>
            <li>Maintain cleanliness</li>
          </ul>
        </div>

        <div className="info-box">
            <h4><i className="lnr lnr-file-empty"></i> About the Venue</h4>
            <p><b>Sunshine Cricket Ground</b> is a <b>premium</b>, <b>well-maintained</b> cricket pitch located in <b>Pune, Maharashtra, India</b>. Designed for <b>cricket enthusiasts</b> of all levels, the ground features <b>high-quality turf, accurate boundary markings,</b> and <b>excellent day-to-day maintenance</b>. The venue provides <b>a smooth and consistent playing surface</b>, making it ideal for <b>practice sessions</b>, <b>friendly matches, corporate tournaments, and coaching activities</b>. </p>
        </div>
      </div>
      {/* ================= SLOT BOOKING (BUTTON UI) ================= */}
    <div className="info-box available-time-slot">
        <h4 className="text-center mb-3">Book a Time Slot</h4>

        <div className="text-center mb-3">
          <input
            type="date"
            className="form-control w-25 mx-auto"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => {
              setDate(e.target.value);
              setSelectedSlots([]);
              setPrice(0);
            }}
          />
        </div>

        {date && (
          <>
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-3">
              {timeSlots.map((slot) => {
  const booked = isSlotBooked(slot);
  const selected = selectedSlots.includes(slot);

  return (
   <button
  key={slot}
  disabled={booked}
  onClick={() => handleSlotSelection(slot)}
  style={{
    width: "64px",
    height: "38px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    backgroundColor: booked
      ? "#dc3545"
      : selected
      ? "#28a745"
      : "#fff",
    color: booked || selected ? "#fff" : "#0d6efd",
    border: "1px solid " + (booked ? "#dc3545" : selected ? "#28a745" : "#0d6efd"),
    cursor: booked ? "not-allowed" : "pointer",
    boxShadow: selected
      ? "0 4px 10px rgba(40,167,69,0.35)"
      : "none",
    transition: "all 0.2s ease",
  }}
>
  {slot}
</button>
  );
})}

            </div>

          {selectedSlots.length > 0 && (
  <div className="d-flex justify-content-center mt-3 mb-4">
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "12px 22px",
        backgroundColor: "#f8f9fa",   // light card look
        color: "#333",
        fontSize: "15px",
        fontWeight: "600",
        borderRadius: "10px",
        border: "1px solid #dee2e6",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <span>
        ⏱ <strong>{selectedSlots.length}</strong> Hour(s)
      </span>

      <span style={{ color: "#aaa" }}>|</span>

      <span style={{ color: "#28a745", fontSize: "16px" }}>
        ₹{price}
      </span>
    </div>
  </div>
)}


           <div className="text-center ">
              <button className="btn theme_btn me-3" onClick={bookSlot}>
                Continue
              </button>
              <button
    className="btn theme_btn"
    onClick={() => {
      setSelectedSlots([]);
      setPrice(0);
    }}
  >
    Reset
  </button>
            </div>
          </>
        )}

        {error && <p className="text-danger text-center mt-2">{error}</p>}
      </div>
    </>
  );
};

export default Pitch2;
