import React, { useState, useEffect, useRef } from "react";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { useNavigate, Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;
const Login = () => {
  const navigate = useNavigate();
  const googleBtnRef = useRef(null); //  GOOGLE LOGIN

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  toastr.options = {
    closeButton: true,
    progressBar: true,
    timeOut: 3000,
    positionClass: "toast-top-center",
    preventDuplicates: true,
  };

  //  GOOGLE LOGIN INIT
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.google && googleBtnRef.current) {
        window.google.accounts.id.initialize({
          client_id:
            "816043075157-p2erkeot183mhe108nlo973jcm80kktm.apps.googleusercontent.com",
          callback: handleGoogleResponse,
        });

        window.google.accounts.id.renderButton(googleBtnRef.current, {
          theme: "outline",
          size: "large",
          width: 520,
        });

        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  //  GOOGLE LOGIN HANDLER
  const handleGoogleResponse = async (response) => {
    try {
      const res = await fetch(`http://localhost:5000/api//auth/google-auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });

      const data = await res.json();

      if (!res.ok || !data.token) {
        toastr.error("Google login failed");
        return;
      }

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("token", data.token);

      toastr.success("Login successful!");
      //  Save auth data
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("userID", data.user.user_id);

      //  ROLE BASED REDIRECT (THIS PART)
      if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      toastr.error("Google login error");
    }
  };

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.token) {
        toastr.error(data.message || "Invalid login credentials");
        return;
      }

      // Save auth data
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("userID", data.user.user_id);
      localStorage.setItem("userName", data.user.full_name);
      localStorage.setItem("userMobile", data.user.mobile);
      localStorage.setItem("userEmail", data.user.email);
      console.log("LOGIN RESPONSE:", data);
      console.log("ROLE VALUE:", `"${data.user.role}"`);

      toastr.success("Login successful!");

      // ROLE BASED REDIRECT
      const role = data.user.role?.trim().toLowerCase();

      if (role === "admin") {
        console.log("LOGIN RESPONSE:", data);
        console.log("ROLE VALUE:", `"${data.user.role}"`);
        navigate("/pitch1");
      } else {
        console.log("LOGIN RESPONSE:", data);
        console.log("ROLE VALUE:", `"${data.user.role}"`);
        navigate("/");
      }
    } catch (err) {
      toastr.error("Server not reachable. Please try again later.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f9f9ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="login-container shadow"
        style={{
          width: "600px",
          background: "#fff",
          padding: "40px",
          borderRadius: "8px",
        }}
      >
        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={loginUser}>
          <div className="form-group mb-3">
            <label className="form-label required">Email</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group mb-3 position-relative">
            <label className="form-label required">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <i
              className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
              style={{
                position: "absolute",
                right: "15px",
                top: "42px",
                cursor: "pointer",
                color: "#777",
              }}
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input
                type="checkbox"
                id="rememberMe"
                className="form-check-input"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <label className="form-check-label">Remember Me</label>
            </div>

            <Link to="/forgot-password" style={{ fontSize: "14px" }}>
              Forgot Password?
            </Link>
          </div>

          <button className="btn btn-theme w-100 mb-3">Login</button>

          {/* GOOGLE BUTTON */}
          <div className="text-center my-3">
            <div ref={googleBtnRef}></div>
          </div>

          <p className="text-center">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
