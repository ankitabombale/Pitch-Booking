import React, { useEffect, useState } from "react";
import { jsPDF } from "jspdf"; // note the named import
import autoTable from "jspdf-autotable"; // default import works in Vite
import appLogo from "../assets/image/app-logo(1).jpg";

import { Modal, Button } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfFileName, setPdfFileName] = useState("");

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setShowCancelModal(true);
  };

  // Fetch bookings
  useEffect(() => {
    const userId = localStorage.getItem("userID");

    // If not logged in, just show empty table
    if (!userId) {
      setBookings([]);
      setLoading(false);
      return;
    }

    fetch(`http://localhost:5000/api/auth/getMyBookings/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.bookings)) {
          setBookings(data.bookings);
        } else {
          setBookings([]);
        }
      })
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Badge class for status
  const getBadgeClass = (status) => {
    if (!status) return "badge-secondary";
    status = status.toLowerCase();
    if (status === "pending") return "badge-warning";
    if (status === "cancelled") return "badge-danger";
    return "badge-success";
  };
  const getBase64FromUrl = async (url) => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  };

  // Download PDF
  const previewBookingPDF = async (booking) => {
    if (!booking) return toast.error("No booking selected");

    const doc = new jsPDF("p", "mm", "a4");

    // ===== Header =====
    const logoBase64 = await getBase64FromUrl(appLogo);

    // Add logo
    doc.addImage(
      logoBase64,
      "JPEG", // or "PNG" depending on image
      20, // x
      6, // y
      18, // width
      18, // height
    );

    // Title text (shifted right to make space for logo)
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");

    doc.setTextColor(33, 37, 41);
    doc.text("BookMyPitch", 42, 18);

    // Divider
    doc.setDrawColor(40, 167, 69);
    doc.line(20, 25, 190, 25);

    // ===== Booking Info Box =====
    doc.setFillColor(249, 249, 249);
    doc.setDrawColor(40, 167, 69);
    doc.roundedRect(
      20, // x
      30, // y
      170, // width
      35, // height
      3, // rx
      3, // ry
      "FD", // F = fill, D = draw border
    );
    doc.setFontSize(12);

    // Title style (orange + bold)
    const titleColor = [255, 165, 0];
    const valueColor = [0, 0, 0];

    // ---------- Row 1 ----------
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...titleColor);
    doc.text("Booking ID:", 25, 38);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...valueColor);
    doc.text(`${booking.id || booking.booking_id}`, 55, 38);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...titleColor);
    doc.text("Name:", 110, 38);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...valueColor);
    doc.text(`${booking.full_name}`, 135, 38);

    // ---------- Row 2 ----------
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...titleColor);
    doc.text("Email:", 25, 46);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...valueColor);
    doc.text(`${booking.email || "-"}`, 55, 46);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...titleColor);
    doc.text("Mobile:", 110, 46);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...valueColor);
    doc.text(`${booking.mobile || "-"}`, 135, 46);

    // ---------- Row 3 ----------
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...titleColor);
    doc.text("Pitch:", 25, 54);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...valueColor);
    doc.text(`${booking.pitch}`, 55, 54);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...titleColor);
    doc.text("Payment Method:", 110, 54);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...valueColor);
    doc.text(`${booking.payment_method || "Cash at Venue"}`, 155, 54);

    // ===== Table =====
    autoTable(doc, {
      startY: 75,
      theme: "grid",
      headStyles: {
        fillColor: [40, 167, 69],
        textColor: [255, 255, 255],
        halign: "center",
        cellPadding: 4,
      },
      styles: {
        fontSize: 12, // 🔥 sets font size for entire table
        valign: "middle",
      },
      bodyStyles: { halign: "center", valign: "middle", cellPadding: 4 },
      head: [
        ["Date", "Time Slot", "Amount", "Payment Status", "Booking Status"],
      ],
      body: [
        [
          formatDate(booking.booking_date),
          booking.timeSlot || booking.timeslot,
          `₹${booking.price}`,
          (booking.payment_status || "Pending").toUpperCase(),
          (booking.booking_status || "-").toUpperCase(),
        ],
      ],
    });

    // ===== Footer =====
    doc.setFontSize(14);
    doc.setTextColor(40, 167, 69);
    doc.text(
      "Thank you for booking with BookMyPitch!",
      105,
      doc.lastAutoTable.finalY + 15,
      { align: "center" },
    );

    // ===== Preview =====
    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);

    setPdfUrl(url);
    setPdfFileName(`Booking_${booking.id || booking.booking_id}.pdf`);
    setShowPdfModal(true);
  };

  const confirmCancelBooking = () => {
    if (!selectedBooking) return;

    const bookingId = selectedBooking.id || selectedBooking.booking_id;

    fetch(`http://localhost:5000/api/auth/cancelBooking/${bookingId}`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success("Booking cancelled successfully!");
          setBookings((prev) =>
            prev.map((b) =>
              b.id === bookingId || b.booking_id === bookingId
                ? { ...b, booking_status: "Cancelled" }
                : b,
            ),
          );
        } else {
          toast.error(data.message || "Failed to cancel booking");
        }
      })
      .catch(() => toast.error("Error cancelling booking"))
      .finally(() => {
        setShowCancelModal(false);
        setSelectedBooking(null);
      });
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Breadcrumb */}
      <section className="breadcrumb_area">
        <div
          className="overlay bg-parallax"
          data-stellar-ratio="0.8"
          data-stellar-vertical-offset="0"
        ></div>
        <div className="container">
          <div className="page-cover text-center">
            <h2 className="page-cover-tittle">My Bookings</h2>
            <ol className="breadcrumb">
              <li>
                <a href="/">Home</a>
              </li>
              <li className="active">My Bookings</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Bookings Table */}
      <section className="section_gap">
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-lg-8 text-center">
              <p>View all your ground booking details below</p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="table-responsive">
                <table className="table table-bordered text-center">
                  <thead className="bg-success text-white">
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Pitch</th>
                      <th>Date</th>
                      <th>Time Slot</th>
                      <th>Amount</th>
                      <th>Payment Status</th>
                      <th>Booking Status</th>
                      <th>Download PDF</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="10">Loading...</td>
                      </tr>
                    )}
                    {!loading && bookings.length === 0 && (
                      <tr>
                        <td colSpan="10">No bookings found</td>
                      </tr>
                    )}
                    {!loading &&
                      bookings.map((booking, index) => (
                        <tr key={booking.id || booking.booking_id || index}>
                          <td>{index + 1}</td>
                          <td>{booking.full_name || "-"}</td>
                          <td>{booking.pitch || "-"}</td>
                          <td>{formatDate(booking.booking_date)}</td>
                          <td>{booking.timeSlot || booking.timeslot || "-"}</td>
                          <td>{booking.price ? `₹${booking.price}` : "-"}</td>
                          <td>
                            <span
                              className={`badge ${getBadgeClass(booking.payment_status)}`}
                              style={{ WebkitTextFillColor: "white" }}
                            >
                              {(booking.payment_status || "-").toUpperCase()}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`badge ${getBadgeClass(
                                booking.booking_status,
                              )}`}
                              style={{ WebkitTextFillColor: "white" }}
                            >
                              {(booking.booking_status || "-").toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <button
                              className={`btn btn-sm ${
                                booking.booking_status?.toLowerCase() ===
                                "cancelled"
                                  ? "btn-danger" // full red background for cancelled
                                  : "btn-success" // green for booked/confirmed
                              }`}
                              style={{
                                // ensure background color is applied if btn-danger is not taking it
                                backgroundColor:
                                  booking.booking_status?.toLowerCase() ===
                                  "cancelled"
                                    ? "#dc3545" // Bootstrap danger color
                                    : "#28a745", // Bootstrap success color
                                borderColor:
                                  booking.booking_status?.toLowerCase() ===
                                  "cancelled"
                                    ? "#dc3545"
                                    : "#28a745",
                              }}
                              onClick={() => previewBookingPDF(booking)}
                              disabled={
                                booking.booking_status?.toLowerCase() ===
                                "cancelled"
                              }
                              title={
                                booking.booking_status?.toLowerCase() ===
                                "cancelled"
                                  ? "Cannot download cancelled booking"
                                  : "Download PDF"
                              }
                            >
                              📄
                            </button>
                          </td>

                          <td>
                            {booking.booking_status?.toLowerCase() !==
                            "cancelled" ? (
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleCancelClick(booking)}
                              >
                                ❌
                              </button>
                            ) : (
                              <span style={{ color: "#888" }}>–</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cancel Modal */}
      <Modal
        show={showCancelModal}
        onHide={() => setShowCancelModal(false)}
        centered
      >
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Cancel Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Cancel this booking?</p>
          <ul>
            <li>Your slot will be released</li>
            <li>Refund (if paid) will be initiated</li>
            <li>This action cannot be undone</li>
          </ul>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShowCancelModal(false);
              setSelectedBooking(null);
            }}
          >
            No
          </Button>
          <Button
            variant="danger"
            onClick={confirmCancelBooking}
            disabled={!selectedBooking} // safe guard
          >
            Yes, Cancel
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        show={showPdfModal}
        onHide={() => setShowPdfModal(false)}
        size="lg"
        centered
        style={{ maxHeight: "80vh" }} // adjust as needed
      >
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Booking Bill Preview</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ padding: 0 }}>
          {/* Download Button */}
          <div
            style={{
              padding: "12px",
              textAlign: "right",
              background: "#f8f9fa",
              borderBottom: "1px solid #ddd",
            }}
          >
            <a href={pdfUrl} download={pdfFileName} className="btn btn-success">
              DOWNLOAD PDF
            </a>
          </div>

          {/* PDF Preview */}
          <iframe
            src={pdfUrl}
            title="PDF Preview"
            style={{
              width: "100%",
              height: "80vh",
              border: "none",
            }}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default MyBooking;
