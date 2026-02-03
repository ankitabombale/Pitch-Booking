import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Index from "./pages/Index";
import Pitch1 from "./pages/Pitch1";
import Pitch2 from "./pages/Pitch2";
import Aboutus from "./pages/Aboutus";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import "./App.css";
import BookingCard from "./pages/BookingCard";
import PaymentPage from "./pages/PaymentPage";
import Help from "./pages/Help";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import MyBooking from "./pages/MyBooking";

import AdminAddPitch from "./pages/AdminAddPitch";
import PitchDetails from "./pages/PitchDetails";
import AllPitches from "./pages/AllPitches";

function App() {
  return (
    <Routes>
      {/* Signup → No Navbar, No Footer */}
      <Route path="/signup" element={<Signup />} />

      {/* Login → Navbar YES, Footer NO */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Pages WITH navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Index />} />
        <Route path="/index" element={<Index />} />
        <Route path="/pitch1" element={<Pitch1 />} />
        <Route path="/pitch2" element={<Pitch2 />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about_us" element={<Aboutus />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/bookingcard" element={<BookingCard/>} />
        <Route path="/paymentpage" element={<PaymentPage/>} />
        <Route path="/help" element={<Help/>} />
        <Route path="/profile" element={<Profile/>} />
                <Route path="/forgot-password" element={<ForgotPassword/>} />
                <Route path="/reset-password" element={<ResetPassword/>} />
              <Route path="/adminaddpitch" element={<AdminAddPitch />} />
           <Route path="/pitchdetails/:id" element={<PitchDetails />} />
  <Route path="/editpitch/:id" element={<AdminAddPitch />} />
  <Route path="/allpitches" element={<AllPitches />} />
   


      </Route>
    </Routes>
  );
}

export default App;
