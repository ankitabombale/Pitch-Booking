import React from "react";
import footerLogo from "../assets/image/app-logo_1_-removebg-preview.png";

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        
        {/* About */}
        <div className="footer-col">
          <img src={footerLogo} alt="Logo" className="footer-logo" />
          <h3>About Us</h3>
          <p>
            <b>BookMyPitch</b> helps you book premium cricket grounds with ease.
            Top-quality pitches, night lighting, and best-in-class facilities.
          </p>
        </div>

        {/* Contact */}
        <div className="footer-col foot-2">
          <h3>Contact</h3>
          <p>
            <i className="lnr lnr-envelope"></i>
            <a href="mailto:support@belbasket.in">
              &nbsp; support@belbasket.in
            </a>
          </p>
          <p>
            <i className="lnr lnr-phone-handset"></i> &nbsp;+91 9876543210
          </p>
          <p>
            <i className="lnr lnr-map-marker"></i> &nbsp;Pune, Maharashtra, India
          </p>
        </div>

        {/* Explore */}
        <div className="footer-col foot-2">
          <h3>Explore</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/ground">Ground</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/booking">Booking</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 BookMyPitch. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
