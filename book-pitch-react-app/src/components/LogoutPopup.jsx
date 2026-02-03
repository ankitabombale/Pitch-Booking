import React from "react";
 
const LogoutPopup = ({ show, onConfirm, onCancel }) => {
  if (!show) return null;
 
  return (
    // <div className="popup-overlay">
    //   <div className="popup-content">
    //     <h3>Confirm Logout</h3>
    //     <p>Are you sure you want to logout?</p>
 
    //     <div className="popup-actions">
    //       <button className="btn btn-danger" onClick={onConfirm}>
    //         Yes
    //       </button>
    //       <button className="btn btn-secondary" onClick={onCancel}>
    //         No
    //       </button>
    //     </div>
    //   </div>
    // </div>
    <div className="popup" style={{ display: "flex" }}>
      <div className="popup-content">
        <h2 className="text-success">
          <i className="bi bi-check-lg success-icon"></i> Booking Logout!
        </h2>
        <p>Are you sure you want to logout?</p>
        <div className="popup-actions">
          <button className="btn btn-danger mr-4" onClick={onConfirm}>
            Yes
          </button>
          <button className="btn btn-secondary" onClick={onCancel}>
            No
          </button>
        </div>
      </div>
    </div>
  );
};
 
export default LogoutPopup;
 
 