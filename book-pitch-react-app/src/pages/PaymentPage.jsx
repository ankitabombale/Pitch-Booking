import React, { useEffect, useState } from "react";

const PaymentPage = () => {
  const [selectedPayment, setSelectedPayment] = useState("cod");
  const [userName, setUserName] = useState("");
  const [userMobile, setUserMobile] = useState("");
  const [paymentSummary, setPaymentSummary] = useState(null);
  const [confirmDisabled, setConfirmDisabled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // ------------------------------
  // 1️⃣ Check login on page load
  // ------------------------------
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const userId = localStorage.getItem("userID");

    if (!isLoggedIn || !userId) {
      alert("Please login first!");
      window.location.href = "/login"; // redirect to login
      return;
    }

    // populate user info
    setUserName(localStorage.getItem("userName") || "User");
    setUserMobile(localStorage.getItem("userMobile") || "");
  }, []);

  // ------------------------------
  // 2️⃣ Generate payment summary
  // ------------------------------
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pitch = params.get("pitch");
    const start = params.get("start");
    const end = params.get("end");
    const price = parseFloat(params.get("price")) || 0;

    if (!pitch || !start || !end || price === 0) {
      setPaymentSummary(
        <p style={{ color: "red" }}>Invalid booking details</p>,
      );
      return;
    }

    const timeToMinutes = (time) => {
      const [h, m] = time.split(":").map(Number);
      return h * 60 + m;
    };

    const durationHours = (timeToMinutes(end) - timeToMinutes(start)) / 60;
    const gst = price * 0.18;
    const total = price + gst;

    setPaymentSummary(
      <div>
        <div>
          <span>
            {pitch} ({start} - {end})
          </span>
          <span>₹{price.toFixed(2)}</span>
        </div>
        <div>
          <span>GST (18%)</span>
          <span>₹{gst.toFixed(2)}</span>
        </div>
        <div className="payment-total">
          <strong>Total</strong>
          <strong>₹{total.toFixed(2)}</strong>
        </div>
      </div>,
    );
  }, []);

  // ------------------------------
  // 3️⃣ Payment option selection
  // ------------------------------
  const handlePaymentOption = (target) => {
    setSelectedPayment(target);
  };

  // ------------------------------
  // 4️⃣ Logout
  // ------------------------------
  const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  };

  // ------------------------------
  // 5️⃣ Close popup and redirect
  // ------------------------------
  const closePopup = () => {
    const userId = localStorage.getItem("userID");
    // if (!userId) {
    //   alert("Please login first!");
    //   window.location.href = "/login";
    //   return;
    // }
    setShowPopup(false);
    window.location.href = "/mybooking"; // redirect to bookings page
  };

  // ------------------------------
  // 6️⃣ Confirm COD
  // ------------------------------
  const confirmCOD = async () => {
    const params = new URLSearchParams(window.location.search);
    const bookingId = params.get("id");

    const price = parseFloat(params.get("price")) || 0;
    const gst = price * 0.18;
    const totalPrice = price + gst;

    if (!bookingId) {
      alert("Booking ID missing. Please book again.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/confirm-cod", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_id: Number(bookingId),
          price: totalPrice, // ✅ SEND GST-INCLUDED PRICE
        }),
      });

      const data = await res.json();

      if (data.success) {
        setShowPopup(true);
        setConfirmDisabled(true);
      } else {
        alert(data.message || "Failed to confirm booking");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="container payment-container">
      <h2 className="payment-title">Choose Payment Method</h2>

      <div className="row">
        {/* LEFT OPTIONS */}
        <div className="col-md-4 payment-left">
          <div
            className={`payment-option ${selectedPayment === "cod" ? "payment-active" : ""}`}
            onClick={() => handlePaymentOption("cod")}
          >
            <i className="fa-solid fa-truck"></i> Pay at Venue
          </div>
          <div
            className={`payment-option ${selectedPayment === "upi" ? "payment-active" : ""}`}
            onClick={() => handlePaymentOption("upi")}
          >
            <i className="fa-brands fa-google-pay"></i> UPI / Google Pay
          </div>
          <div
            className={`payment-option ${selectedPayment === "card" ? "payment-active" : ""}`}
            onClick={() => handlePaymentOption("card")}
          >
            <i className="fa-solid fa-credit-card"></i> Credit / Debit Card
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-md-8 payment-right">
          {selectedPayment === "upi" && (
            <div className="payment-box">
              <h3>Pay Using UPI</h3>
              <input
                type="text"
                className="form-control payment-input"
                placeholder="Enter UPI ID (example@upi)"
              />
              <button className="btn payment-btn mt-3" disabled>
                Pay Now (Disabled)
              </button>
            </div>
          )}
          {selectedPayment === "card" && (
            <div className="payment-box">
              <h3>Card Payment</h3>
              <input
                type="text"
                className="form-control payment-input"
                placeholder="Card Number"
              />
              <input
                type="text"
                className="form-control payment-input mt-2"
                placeholder="Expiry (MM/YY)"
              />
              <input
                type="text"
                className="form-control payment-input mt-2"
                placeholder="CVV"
              />
              <button className="btn payment-btn mt-3" disabled>
                Pay Now (Disabled)
              </button>
            </div>
          )}
          {selectedPayment === "cod" && (
            <div className="payment-box">
              <h3>Pay at Venue</h3>
              <p>No online payment required. Please pay at the ground.</p>
            </div>
          )}
        </div>
      </div>

      {/* SUMMARY */}
      <div className="payment-summary mt-4">{paymentSummary}</div>
      <button
        className="btn payment-btn"
        onClick={confirmCOD}
        disabled={confirmDisabled}
      >
        Confirm Booking
      </button>

      {/* POPUP */}
      {showPopup && (
        <div className="popup" style={{ display: "flex" }}>
          <div className="popup-content">
            <h2 className="text-success">
              <i className="bi bi-check-lg success-icon"></i> Booking Confirmed!
            </h2>
            <p>Your booking has been successfully confirmed.</p>
            <button className="btn theme_btn button_hover" onClick={closePopup}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
