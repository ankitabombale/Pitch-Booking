import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
import { useParams, useNavigate } from "react-router-dom";

import "../assets/css/style.css";

const Required = () => <span style={{ color: "red" }}> *</span>;

const AdminAddPitch = () => {
  const { id } = useParams(); // present if editing
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    location: "",
    sports: "",
    amenities: "",
    rules: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(Boolean(id)); // track if currently editing

  // ===== Handle input changes =====
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleImage = (e) => setImage(e.target.files[0]);

  // ===== Prefill form if editing =====
 useEffect(() => {
  if (id) {
    fetch(`http://localhost:5000/api/pitches/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const p = data.pitch;

          // Parse JSON strings for array fields
          setForm({
            name: p.name || "",
            price: p.price || "",
            location: p.location || "",
            sports: Array.isArray(p.sports) ? p.sports : JSON.parse(p.sports || "[]"),
            amenities: Array.isArray(p.amenities) ? p.amenities : JSON.parse(p.amenities || "[]"),
            rules: Array.isArray(p.rules) ? p.rules : JSON.parse(p.rules || "[]"),
            description: p.description || "",
          });

          setEditing(true);
        } else {
          toast.error("Pitch not found");
        }
      })
      .catch(console.error);
  }
}, [id]);


  // ===== Save or Update Pitch =====
 const savePitch = async () => {
  // ===== Validation =====
  if (!editing && (!image || Object.values(form).some(v => !v))) {
    toast.error("All fields are required!");
    return;
  }

  setLoading(true);
  const formData = new FormData();
  Object.entries(form).forEach(([k, v]) => formData.append(k, v));
  if (image) formData.append("image", image);

  try {
    const url = editing
      ? `http://localhost:5000/api/pitches/update/${id}`
      : "http://localhost:5000/api/pitches";

    const res = await fetch(url, { method: "POST", body: formData });
    const data = await res.json();

    if (data.success) {
      toast.success(editing ? "Pitch updated!" : `Pitch added! ID: ${data.id}`);

      // ===== After Add =====
      if (!editing) {
        setForm({
          name: "",
          price: "",
          location: "",
          sports: "",
          amenities: "",
          rules: "",
          description: "",
        });
        setImage(null);
        // Go to PitchDetails of newly added pitch
        setTimeout(() => navigate(`/pitchdetails/${data.id}`), 1500);
      }

      // ===== After Update =====
      if (editing) {
        setImage(null); // clear image only
        // Optionally, refresh form with latest updated data from server
        fetch(`http://localhost:5000/api/pitches/${id}`)
          .then(res => res.json())
          .then(resData => {
            if (resData.success) setForm(resData.pitch);
          });

        // Go to PitchDetails of updated pitch
        setTimeout(() => navigate(`/pitchdetails/${id}`), 1500);
      }

    } else {
      toast.error("Failed to save pitch");
    }

  } catch (err) {
    toast.error("Error connecting to server");
    console.error(err);
  } finally {
    setLoading(false);
  }
};

      

  return (
    <>
      <Navbar />

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        style={{ zIndex: 99999 }}
      />

      <div className="container" style={{ marginTop: "135px", maxWidth: "1050px" }}>
        <div className="card shadow-lg border-0 rounded-4 p-4">

          <h3 className="text-center mb-4 fw-bold text-success">
            {editing ? "Edit Pitch" : "Add New Pitch"}
          </h3>

          {/* ===== FORM ===== */}
          <label className="form-label">Pitch Name <Required /></label>
          <input className="form-control mb-3" name="name" value={form.name} onChange={handleChange} />

          <div className="row">
            <div className="col-md-6">
              <label className="form-label">Price / Hour <Required /></label>
              <input type="number" className="form-control mb-3" name="price" value={form.price} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Location <Required /></label>
              <input className="form-control mb-3" name="location" value={form.location} onChange={handleChange} />
            </div>
          </div>

          <label className="form-label">Pitch Image { !editing && <Required /> }</label>
          <input type="file" className="form-control mb-3" onChange={handleImage} />

          <div className="row">
            <div className="col-md-6">
              <label className="form-label">Sports <Required /></label>
              <input className="form-control mb-3" name="sports" value={form.sports} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Amenities <Required /></label>
              <input className="form-control mb-3" name="amenities" value={form.amenities} onChange={handleChange} />
            </div>
          </div>

          <label className="form-label">Rules <Required /></label>
          <input className="form-control mb-3" name="rules" value={form.rules} onChange={handleChange} />

          <label className="form-label">Description <Required /></label>
          <textarea className="form-control mb-4" rows="4" name="description" value={form.description} onChange={handleChange} />

          {/* ===== BUTTONS ROW ===== */}
          <div className="d-flex gap-2">
            <button
              className="btn btn-success flex-fill"
              onClick={savePitch}
              disabled={loading}
            >
              {loading ? (editing ? "Updating..." : "Saving...") : (editing ? "Update Pitch" : "Add Pitch")}
            </button>

            <button
              className="btn btn-success flex-fill"
              onClick={() => navigate("/allpitches")}
            >
              Edit Pitches
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default AdminAddPitch;
