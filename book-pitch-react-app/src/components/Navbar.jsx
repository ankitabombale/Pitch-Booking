import React, { useEffect, useState } from "react";
import appLogo from "../assets/image/app-logo(1).jpg";
import { NavLink } from "react-router-dom";
import LogoutPopup from "../components/LogoutPopup";
 
const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false); // Logout popup state
  useEffect(() => {
    const token = localStorage.getItem("token");
 
    if (token) {
      setIsLoggedIn(true);
      setUserName(localStorage.getItem("userName") || "User");
      setUserEmail(localStorage.getItem("userEmail") || "");
    } else {
      setIsLoggedIn(false);
    }
  }, []);
 
  // Confirm logout
  const handleLogoutConfirm = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
 
    setShowLogoutPopup(false);
    window.location.href = "/login";
  };
 
  // Cancel logout
  const handleLogoutCancel = () => {
    setShowLogoutPopup(false);
  };
 
  // const logout = () => {
  //   localStorage.removeItem("token");
  //   localStorage.removeItem("isLoggedIn");
  //   localStorage.removeItem("userName");
  //   localStorage.removeItem("userEmail");
  //   window.location.href = "/login";
  // };
 
  return (
    <header className="header_area">
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light">
          <NavLink className="navbar-brand logo_h" to="/">
            <img src={appLogo} alt="" />
            BookMyPitch
          </NavLink>
 
          <div className="collapse navbar-collapse offset">
            <ul className="nav navbar-nav menu_nav ml-auto">
              <li className="nav-item submenu dropdown">
                <NavLink
                  to="/index"
                  className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? "#28a745" : undefined,
                  })}
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item submenu dropdown">
                <NavLink
                  className="nav-link dropdown-toggle"
                  to="/"
                  style={({ isActive }) => ({
                    color: isActive ? "#28a745" : undefined,
                  })}
                >
                  Bookpitches
                </NavLink>
                <ul className="dropdown-menu">
                  <li className="nav-item">
                    <NavLink
                      className="nav-link"
                      to="/pitch1"
                      style={({ isActive }) => ({
                        color: isActive ? "#28a745" : undefined,
                      })}
                    >
                      Pitch 1
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      className="nav-link"
                      to="/pitch2"
                      style={({ isActive }) => ({
                        color: isActive ? "#28a745" : undefined,
                      })}
                    >
                      Pitch 2
                    </NavLink>
                  </li>
                </ul>
              </li>
 
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/gallery"
                  style={({ isActive }) => ({
                    color: isActive ? "#28a745" : undefined,
                  })}
                >
                  Gallery
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/about_us"
                  style={({ isActive }) => ({
                    color: isActive ? "#28a745" : undefined,
                  })}
                >
                  About us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/contact"
                  style={({ isActive }) => ({
                    color: isActive ? "#28a745" : undefined,
                  })}
                >
                  Contact
                </NavLink>
              </li>
 
              <li className="nav-item profile-hover">
                <a className="nav-link profile-icon">
                  <i className="fa fa-user"></i>
                </a>
 
                <div className="profile-dropdown-box">
                  {!isLoggedIn ? (
                    <div>
                      <h6 className="title">Welcome</h6>
                      <p className="subtitle">
                        To access account and manage bookings
                      </p>
                      <NavLink to="/login" className="login-btn">
                        LOGIN / SIGNUP
                      </NavLink>
                    </div>
                  ) : (
                    <>
                      <div className="user-info">
                        <h6 className="title">Welcome {userName}</h6>
                        <p className="subtitle user-email">{userEmail}</p>
                      </div>
 
                      <div className="profile-menu">
                        <NavLink to="/profile">Profile</NavLink>
                        <NavLink to="/mybooking">My Bookings</NavLink>
                        {/* <NavLink to="/settings">Settings</NavLink> */}
                        <NavLink to="/help">Help</NavLink>
                        <NavLink
                          to=""
                          onClick={(e) => {
                            e.preventDefault();
                            setShowLogoutPopup(true);
                          }}
                        >
                          Logout
                        </NavLink>
                      </div>
                    </>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <LogoutPopup
  show={showLogoutPopup}
  onConfirm={handleLogoutConfirm}
  onCancel={handleLogoutCancel}
/>
 
    </header>
  );
};
 
export default Navbar;
 
 