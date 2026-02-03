import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch(`http://localhost:5000/api/auth/contact-form`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setShowPopup(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("❌ Failed to send message");
      }
    } catch (err) {
      setStatus("❌ Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================= Breadcrumb ================= */}
      <section className="breadcrumb_area">
        <div
          className="overlay bg-parallax"
          data-stellar-ratio="0.8"
          data-stellar-vertical-offset="0"
          data-background=""
        ></div>
        <div className="container">
          <div className="page-cover text-center">
            <h2 className="page-cover-tittle">Contact</h2>
            <ol className="breadcrumb">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li className="active">Contact</li>
            </ol>
          </div>
        </div>
      </section>

      {/* ================= Contact Area ================= */}
      <section className="contact_area">
        <div className="container">
          <h2 className="text-heading1 title_color text-center mt-5">
            Get in Touch
          </h2>
          <p className="sample-text text-center mb-5">
            Have a query or need assistance? Our team is ready to respond and
            guide you.
          </p>

          <div className="row">
            <div className="col-md-3">
              <div className="contact_info">
                <div className="info_item">
                  <i className="lnr lnr-home"></i>
                  <h6>Pune, Maharashtra</h6>
                  <p>Baner–Balewadi High Street</p>
                </div>
                <div className="info_item">
                  <i className="lnr lnr-phone-handset"></i>
                  <h6>+91 98765 43210</h6>
                  <p>Mon to Sun 7:00 AM to 10:00 PM</p>
                </div>
                <div className="info_item">
                  <i className="lnr lnr-envelope"></i>
                  <h6>bookmypitch@gmail.com</h6>
                  <p>Send us your query anytime!</p>
                </div>
              </div>
            </div>

            <div className="col-md-9">
              <form
                className="row contact_form"
                onSubmit={handleSubmit}
                method="post"
              >
                <div className="col-md-6">
                  <input
                    className="form-control mb-3"
                    name="name"
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                  <input
                    className="form-control mb-3"
                    name="email"
                    onChange={handleChange}
                    placeholder="Enter email address"
                  />
                  <input
                    className="form-control"
                    name="subject"
                    onChange={handleChange}
                    placeholder="Enter Subject"
                  />
                </div>
                <div className="col-md-6">
                  <textarea
                    className="form-control"
                    name="message"
                    onChange={handleChange}
                    placeholder="Enter Message"
                  />
                </div>
                <div className="col-md-12 text-right mb-5">
                  <button className="btn theme_btn button_hover">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          <MapContainer
            center={[18.5204, 73.8567]} // Pune coordinates
            zoom={15}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[18.5204, 73.8567]}>
              <Popup>BookMyPitch Pune Location</Popup>
            </Marker>
          </MapContainer>
        </div>
      </section>

      {/* ================= Social Section ================= */}

      <section className="facilities_area1 section_gap mt-2">
        <div
          className="overlay bg-parallax"
          data-stellar-ratio="0.8"
          data-stellar-vertical-offset="0"
          data-background=""
        ></div>

        <div className="container">
          <div className="section_title1 text-center">
            <h2 className="title_w">Connect with Us Online</h2>
            <p>
              Stay connected and get updates about grounds, matches, and special
              offers.
            </p>
          </div>

          <div className="social-icons d-flex justify-content-center gap-4 mb-2">
            <a href="#" className="social-circle">
              <FaFacebookF />
            </a>
            <a href="#" className="social-circle">
              <FaInstagram />
            </a>
            <a href="#" className="social-circle">
              <FaTwitter />
            </a>
            <a href="#" className="social-circle">
              <FaLinkedinIn />
            </a>
          </div>

          <p className="title_w2 text-center fst-italic mt-5">
            "At <b>BookMyPitch</b>, we’re committed to making cricket easy, fun,
            and accessible for everyone. Your feedback helps us keep the game
            going!"
          </p>
        </div>
      </section>
      {showPopup && (
        <div style={overlayStyle}>
          <div style={popupStyle}>
            <h4 style={{ marginBottom: "10px" }}>✅ Message Sent</h4>
            <p>Your message has been sent successfully.</p>
            <button
              className="btn theme_btn button_hover mt-3"
              onClick={() => setShowPopup(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const popupStyle = {
  backgroundColor: "#fff",
  padding: "25px",
  borderRadius: "8px",
  textAlign: "center",
  width: "300px",
};
export default Contact;
