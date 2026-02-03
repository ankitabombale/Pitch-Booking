import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { ToastContainer } from "react-toastify";

const AllPitches = () => {
  const [pitches, setPitches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/pitches")
      .then(res => res.json())
      .then(data => {
        if (data.success) setPitches(data.pitches);
      });
  }, []);

  return (
    <>
      <Navbar />
      <ToastContainer />
      <div className="container" style={{ marginTop: "135px", maxWidth: "800px" }}>
        <h3 className="mb-4 text-success fw-bold" style={{ textAlign: "center" }}>All Pitches</h3>
        <ul className="list-group" style={{ marginBottom: "50px" }}>
          {pitches.map(p => (
            <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
              {/* Display name and ID */}
              {p.name} - pitch {p.id}
              <button
                className="btn btn-sm btn-success"
                onClick={() => navigate(`/editpitch/${p.id}`)}
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default AllPitches;
