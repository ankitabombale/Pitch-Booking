import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const PitchDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pitch, setPitch] = useState(null);
  const [date, setDate] = useState("");
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [price, setPrice] = useState(0);
  const [error, setError] = useState("");

  const PRICE_PER_HOUR = Number(pitch?.price || 0);

  const timeSlots = [
    "01:00","02:00","03:00","04:00","05:00","06:00","07:00","08:00",
    "09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00",
    "17:00","18:00","19:00","20:00","21:00","22:00","23:00"
  ];

  /* ================= FETCH PITCH ================= */
  useEffect(() => {
    fetch(`http://localhost:5000/api/pitches/${id}`)
      .then(res => res.json())
      .then(data => {
        if (!data.success) return;

        const p = data.pitch;
       p.sports = Array.isArray(p.sports) ? p.sports : JSON.parse(p.sports || "[]");
p.amenities = Array.isArray(p.amenities) ? p.amenities : JSON.parse(p.amenities || "[]");
p.rules = Array.isArray(p.rules) ? p.rules : JSON.parse(p.rules || "[]");

        setPitch(p);
      })
      .catch(console.error);
  }, [id]);

  /* ================= FETCH BOOKED SLOTS ================= */
  useEffect(() => {
    if (!date || !pitch) {
      setBookedSlots([]);
      return;
    }

    fetch("http://localhost:5000/api/auth/check-slot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pitch: pitch.name,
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
  }, [date, pitch]);

  /* ================= SLOT LOGIC ================= */
  const isSlotBooked = (slot) => {
    const h = parseInt(slot);
    return bookedSlots.some(r => {
      const [s, e] = r.split("-");
      return h >= parseInt(s) && h < parseInt(e);
    });
  };

  const handleSlotSelection = (slot) => {
    setError("");
    let updated = [...selectedSlots];

    updated.includes(slot)
      ? updated = updated.filter(s => s !== slot)
      : updated.push(slot);

    updated.sort((a,b)=>parseInt(a)-parseInt(b));

    for (let i=0;i<updated.length-1;i++) {
      if (parseInt(updated[i+1]) - parseInt(updated[i]) !== 1) {
        setError("Please select consecutive slots only");
        return;
      }
    }

    setSelectedSlots(updated);
    setPrice(updated.length * PRICE_PER_HOUR);
  };

  const bookSlot = () => {
    if (!date || selectedSlots.length === 0) {
      setError("Please select date and time slot");
      return;
    }

    navigate("/bookingcard", {
      state: {
        pitch: pitch.name,
        date,
        start: selectedSlots[0],
        end: `${parseInt(selectedSlots.at(-1)) + 1}:00`,
        price,
      },
    });
  };

  if (!pitch) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Navbar />

      {/* ================= BREADCRUMB ================= */}
      <section className="breadcrumb_area">
        <div className="overlay bg-parallax"></div>
        <div className="container">
          <div className="page-cover text-center">
            <h2 className="page-cover-tittle">{`Pitch ${id}`}</h2>
          </div>
        </div>
      </section>

      {/* ================= PITCH INFO ================= */}
      <section className="about_history_area section_gap">
        <div className="container">

          {/* RATINGS */}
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
              <img
  src={`http://localhost:5000/${pitch.image}`}
  alt={pitch.name}
  className="img-fluid rounded shadow-sm"
  style={{
    width: "100%",
    height: "360px",
    objectFit: "cover",
  }}
/>

            </div>

            <div className="col-md-6 d_flex align-items-center">
              <div className="pitch_content">
                <h2 className="title title_color">{pitch.name}</h2>
                <h5 className="price-color">₹{pitch.price}/hour</h5>

                <div className="right-card">
                  <h3><i className="lnr lnr-clock"></i> Timing</h3>
                  <p>6 AM – 10 PM</p>
                </div>

                <div className="right-card">
                  <h3><i className="lnr lnr-map-marker"></i> Location</h3>
                  <p>{pitch.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXTRA SECTIONS ================= */}
      <div className="left-extra-sections">

        <div className="info-box">
          <h4><i className="fa-solid fa-running"></i> Available Sports</h4>
          <ul className="unordered-list two-column-list">
            {pitch.sports.map((s,i)=><li key={i}>{s}</li>)}
          </ul>
        </div>

        <div className="info-box">
          <h4><i className="lnr lnr-apartment"></i> Amenities</h4>
          <ul className="unordered-list two-column-list">
            {pitch.amenities.map((a,i)=><li key={i}>{a}</li>)}
          </ul>
        </div>

        <div className="info-box">
          <h4><i className="lnr lnr-warning"></i> Venue Rules</h4>
          <ul className="unordered-list two-column-list">
            {pitch.rules.map((r,i)=><li key={i}>{r}</li>)}
          </ul>
        </div>

        <div className="info-box">
          <h4><i className="lnr lnr-file-empty"></i> About the Venue</h4>
          <p>{pitch.description}</p>
        </div>
      </div>

      {/* ================= SLOT BOOKING ================= */}
      {/* ================= SLOT BOOKING ================= */}
<div className="info-box available-time-slot">
  <h4 className="text-center mb-3">Book a Time Slot</h4>

  <input
    type="date"
    className="form-control w-25 mx-auto mb-3"
    min={new Date().toISOString().split("T")[0]}
    value={date}
    onChange={e => {
      setDate(e.target.value);
      setSelectedSlots([]);
      setPrice(0);
      setError("");
    }}
  />

  {/* 👇 SHOW ONLY AFTER DATE IS SELECTED */}
  {date && (
    <>
      <div className="d-flex flex-wrap justify-content-center gap-2">
        {timeSlots.map(slot => {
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
                background: booked
                  ? "#dc3545"
                  : selected
                  ? "#28a745"
                  : "#fff",
                color: booked || selected ? "#fff" : "#0d6efd",
                border: "1px solid",
                cursor: booked ? "not-allowed" : "pointer",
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
              backgroundColor: "#f8f9fa",
              borderRadius: "10px",
              border: "1px solid #dee2e6",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <span>⏱ <strong>{selectedSlots.length}</strong> Hour(s)</span>
            <span style={{ color: "#aaa" }}>|</span>
            <span style={{ color: "#28a745", fontSize: "16px" }}>
              ₹{price}
            </span>
          </div>
        </div>
      )}

      <div className="text-center mt-3">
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

export default PitchDetails;
