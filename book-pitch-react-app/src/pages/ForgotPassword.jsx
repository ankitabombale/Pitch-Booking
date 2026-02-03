import React, { useState } from "react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      setMessage(data.message || "If email exists, reset link sent.");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        backgroundColor: "#f9f9ff",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "70px",
      }}
    >
      <div
        className="login-container"
        style={{
          maxWidth: "420px",
          width: "100%",
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0px 5px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h3 className="text-center mb-4">Forgot Password</h3>

        <p className="text-muted mb-4" style={{ fontSize: "14px" }}>
          Enter your registered email address and we will send you reset
          instructions.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="form-label required">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-theme w-100"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className="text-center mt-3 text-muted" style={{ fontSize: "14px" }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
