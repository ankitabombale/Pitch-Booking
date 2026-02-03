import React, { useState, useEffect } from "react";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { Link } from "react-router-dom";
import Select from "react-select";



const Signup = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile: "",
    address: "",
    state: "",
    district: "",
    country: "India",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
const stateOptions = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
].map(state => ({
  value: state,
  label: state,
}));

  toastr.options = {
    closeButton: true,
    timeOut: 3000,
    positionClass: "toast-top-center",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const signUp = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        toastr.error(data.message || "Signup failed");
        return;
      }

      toastr.success("Signup successful!");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (err) {
      console.error(err);
      toastr.error("Server not reachable");
    }
  };

  const handleGoogleLogin = (response) => {
    fetch("http://localhost:5000/api/auth/google-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: response.credential }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.token) {
          toastr.success("Google Signup Successful");
          localStorage.setItem("token", data.token);
          window.location.href = "/dashboard";
        } else {
          toastr.error("Google Signup Failed");
        }
      })
      .catch(() => toastr.error("Google Signup Failed"));
  };

  useEffect(() => {
    window.handleGoogleLogin = handleGoogleLogin;
  }, []);

  return (
    <div
      className="signup-wrapper row mx-auto"
      style={{ backgroundColor: "#f9f9ff"}}
    >
      <div className="col-md-6 signup-image"></div>
      <div className="col-md-6 signup-content text-start">
        <h3>Create an Account</h3>
        <form onSubmit={signUp}>
          <div className="mb-3">
            <label htmlFor="full_name" className="form-label required">
              Full Name
            </label>
            <input
              className="form-control"
              id="full_name"
              placeholder="Enter your full name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label required">
              Email
            </label>
            <input
              className="form-control"
              id="email"
              type="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="mobile" className="form-label required">
              Mobile
            </label>
            <input
              className="form-control"
              id="mobile"
              placeholder="Enter your mobile number"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="address" className="form-label required">
              Address
            </label>
            <textarea
              className="form-control"
              id="address"
              placeholder="Enter your address"
              onChange={handleChange}
              required
            />
          </div>

          {/* ROW 1: State + District */}
<div className="row">
  <div className="col-md-6 mb-3">
    <label className="form-label required">State</label>

    <Select
      options={stateOptions}
      placeholder="Select State"
      value={stateOptions.find(
        (opt) => opt.value === formData.state
      )}
      onChange={(selected) =>
        setFormData({ ...formData, state: selected.value })
      }
      menuPlacement="bottom"
      menuPosition="fixed"
      menuPortalTarget={document.body}
      styles={{
        control: (base) => ({
          ...base,
          minHeight: "38px",
          borderColor: "#ced4da",
          boxShadow: "none",
        }),
        placeholder: (base) => ({
          ...base,
          fontSize: "16px",
          color: "#6c757d",
        }),
        menuPortal: (base) => ({
          ...base,
          zIndex: 9999,
        }),
      }}
    />

    {/* Required validation */}
    <input type="hidden" value={formData.state} required />
  </div>

  <div className="col-md-6 mb-3">
    <label htmlFor="district" className="form-label required">
      District
    </label>
    <input
      className="form-control"
      id="district"
      placeholder="District"
      onChange={handleChange}
      required
    />
  </div>
</div>

{/* ROW 2: Country + Password */}
<div className="row">
  <div className="col-md-6 mb-3">
    <label htmlFor="country" className="form-label required">
      Country
    </label>
    <input
      className="form-control"
      id="country"
      value="India"
      readOnly
    />
  </div>

  <div className="col-md-6 mb-3 position-relative">
    <label htmlFor="password" className="form-label required">
      Password
    </label>
    <input
      type={showPassword ? "text" : "password"}
      className="form-control"
      id="password"
      placeholder="Enter password"
      onChange={handleChange}
      required
    />
    <i
      className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
      style={{
        position: "absolute",
        right: 20,
        top: 44,
        cursor: "pointer",
      }}
      onClick={() => setShowPassword(!showPassword)}
    ></i>
  </div>
</div>

          <button type="submit" className="btn btn-theme w-100">
            Sign Up
          </button>

          <div className="text-center my-3 fw-bold text-muted">OR</div>

          <div
            id="g_id_onload"
            data-client_id="816043075157-p2erkeot183mhe108nlo973jcm80kktm.apps.googleusercontent.com"
            data-context="signup"
            data-callback="handleGoogleLogin"
            data-auto_prompt="false"
          ></div>

          <div
            className="g_id_signin"
            data-type="standard"
            data-shape="rectangular"
            data-theme="outline"
            data-text="signup_with"
            data-size="large"
            data-width="100%"
          ></div>

          <p className="link-text mt-3 text-center">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
