import React, { useEffect, useRef, useState } from "react";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import Navbar from "../components/Navbar";


const Profile = () => {
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    full_name: "",
    mobile: "",
    email: "",
    gender: "",
    address: "City Address",
    state: "",
    country: "",
    profile_pic: "",
  });

  /* ================= OPEN FILE ================= */
  const openFile = () => {
    fileInputRef.current.click();
  };

  /* ================= IMAGE PREVIEW ================= */
  const handleImageChange = e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = ev => {
      document.getElementById("profileImage").src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  /* ================= FETCH PROFILE ================= */
useEffect(() => {
  const userId = localStorage.getItem("userID");


  if (!userId) return;

  fetch(`http://localhost:5000/api/auth/profile/${userId}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setProfile(data.user);

        if (data.user.profile_pic) {
          document.getElementById("profileImage").src =
            `http://localhost:5000${data.user.profile_pic}`;
        }
      }
    });
}, []);

  /* ================= UPDATE PROFILE ================= */
  const saveProfile = () => {
   const userId = localStorage.getItem("userID");

    const formData = new FormData();

    formData.append("full_name", profile.full_name);
    formData.append("mobile", profile.mobile);
    formData.append("email", profile.email);
    formData.append("gender", profile.gender);
    formData.append("address", profile.address);
    formData.append("state", profile.state);
    formData.append("country", profile.country);

    if (fileInputRef.current.files[0]) {
      formData.append("profile_pic", fileInputRef.current.files[0]);
    }

    fetch(`http://localhost:5000/api/auth/profile/${userId}`, {
      method: "PUT",
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          toastr.success("Profile updated successfully");

          if (data.profile_pic) {
            document.getElementById("profileImage").src =
              `http://localhost:5000${data.profile_pic}`;
          }
        } else {
          toastr.error(data.message);
        }
      })
      .catch(() => toastr.error("Server error"));
  };

  return (
    <div style={{ backgroundColor: "#f9f9ff", minHeight: "100vh" }}>
      <div id="profile" className="profile-section">
        <div className="profile-card">
          {/* HEADER */}
          <div className="profile-header">
            <div className="photo-wrapper">
              <img
                id="profileImage"
                src="./image/logo-2.png"
                alt="Profile"
              />
              <button className="photo-btn" onClick={openFile}>
                +
              </button>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </div>

            <div className="profile-info">
              <h2>{profile.full_name || "User"}</h2>
              <p>{profile.email}</p>
            </div>
          </div>

          {/* FORM */}
          <div className="profile-form">
            <div className="form-group">
              <label className="form-label required">Name</label>
              <input
                type="text"
                value={profile.full_name}
                onChange={e =>
                  setProfile({ ...profile, full_name: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label required">Mobile</label>
              <input
                type="text"
                value={profile.mobile}
                onChange={e =>
                  setProfile({ ...profile, mobile: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label required">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={e =>
                  setProfile({ ...profile, email: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">Gender</label>
              <select
                value={profile.gender}
                onChange={e =>
                  setProfile({ ...profile, gender: e.target.value })
                }
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group full">
              <label className="form-label required">Address</label>
              <textarea
                value={profile.address}
                onChange={e =>
                  setProfile({ ...profile, address: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label required">State</label>
              <input
                type="text"
                value={profile.state}
                onChange={e =>
                  setProfile({ ...profile, state: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label required">Country</label>
              <input
                type="text"
                value={profile.country}
                onChange={e =>
                  setProfile({ ...profile, country: e.target.value })
                }
              />
            </div>
          </div>

          {/* BUTTON */}
          <div className="center">
            <button
              className="btn theme_btn button_hover"
              onClick={saveProfile}
            >
              Save Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
