const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

module.exports = function generateBillPDF(booking) {
  const billDir = "uploads/bills";

  if (!fs.existsSync(billDir)) {
    fs.mkdirSync(billDir, { recursive: true });
  }

  const fileName = `bill_booking_${booking.id}.pdf`;
  const filePath = path.join(billDir, fileName);

  const doc = new PDFDocument({ margin: 50 });

  doc.pipe(fs.createWriteStream(filePath));

  // 🔷 Header
  doc
    .fontSize(20)
    .text("BookMyPitch - Booking Invoice", { align: "center" })
    .moveDown(2);

  // 🔷 Booking Info
  doc.fontSize(12);
  doc.text(`Invoice No: BMP-${booking.id}`);
  doc.text(`Booking Date: ${booking.booking_date}`);
  doc.text(`Customer Name: ${booking.full_name}`);
  doc.text(`Email: ${booking.email}`);
  doc.text(`Mobile: ${booking.mobile}`);

  doc.moveDown();

  // 🔷 Pitch Details
  doc.fontSize(14).text("Pitch Details", { underline: true });
  doc.moveDown(0.5);

  doc.fontSize(12);
  doc.text(`Pitch Name: ${booking.pitch_name}`);
  doc.text(`Date: ${booking.play_date}`);
  doc.text(`Time Slot: ${booking.time_slot}`);
  doc.text(`Hours: ${booking.hours}`);
  doc.text(`Price per Hour: ₹${booking.price_per_hour}`);

  doc.moveDown();

  // 🔷 Total
  doc.fontSize(14);
  doc.text(`Total Amount: ₹${booking.total_amount}`, {
    align: "right",
  });

  doc.moveDown(2);

  doc
    .fontSize(10)
    .text("Thank you for booking with BookMyPitch!", {
      align: "center",
    });

  doc.end();

  return `/uploads/bills/${fileName}`;
};
