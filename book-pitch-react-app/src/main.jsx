import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import "./App.css";

import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap first
import "@fortawesome/fontawesome-free/css/all.min.css";
import "toastr/build/toastr.min.css";

import "./assets/vendors/owl-carousel/owl.carousel.min.css";
import "./assets/vendors/owl-carousel/owl.carousel.min.js";

import "./assets/css/bootstrap.css"; // if you have overrides in your copy
import "./assets/css/style.css";     // YOUR custom styles last
import "./assets/css/_elements.css";
import "./assets/css/_footer.css";
import "./assets/css/_testimonial.css";
import "./assets/css/_variables.css";
import "./assets/css/responsive.css";
import "./assets/css/font-awesome.min.css";
import "./assets/vendors/linericon/style.css";
// import "./assets/css/style (Mohammad Rocky's conflicted copy 2018-05-08).css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);