import React from "react";
import Navbar from "../components/Navbar";

const Help = () => {
  return (
    <div
      style={{
        backgroundColor: "#c9c9cf",
        minHeight: "100vh",
        paddingTop: "40px",
        paddingBottom: "40px",
      }}
    >
      <div id="help" className="help-container">
        {/* FAQs Card */}
        <div className="help-card">
          <h3>FAQs</h3>

          <div className="help-faq">
            <strong>How do I book a ground?</strong>
            <p>Choose a ground, select date & time, and confirm payment.</p>
          </div>

          <div className="help-faq">
            <strong>Can I cancel a booking?</strong>
            <p>Yes, cancellations are allowed up to 24 hours before the booking.</p>
          </div>

          <div className="help-faq">
            <strong>How do I get a refund?</strong>
            <p>Refunds are processed within 5–7 working days.</p>
          </div>
        </div>

        {/* Contact Support Card */}
        <div className="help-card">
          <h3>Contact Support</h3>
          <p>
            <strong>Email:</strong> support@groundbooking.com
          </p>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Working Hours:</strong> 9 AM – 7 PM
          </p>
        </div>
      </div>
    </div>
  );
};

export default Help;
