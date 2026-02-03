import React, { useEffect } from "react";

import appLogo from "../assets/image/app-logo(1).jpg";
import pitch1Img from "../assets/image/cricket-pitch.jpg";
import pitch2Img from "../assets/image/resizeImage.jpg";
import aboutImg from "../assets/image/about_us_crick.jpg";
import viratImg from "../assets/image/Virat-Kohli.jpg";
import testo2 from "../assets/image/testo2.jpg";
import testo3 from "../assets/image/testo3.jpg";
import testo4 from "../assets/image/testtimonial-1.jpg";
import bannerImg from "../assets/image/ground2.jpg";
import "../assets/vendors/owl-carousel/owl.carousel.min.css";
import $ from "jquery";
import Navbar from "../components/Navbar";


window.$ = window.jQuery = $;// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";

const Index = () => {
useEffect(() => {
  if (window.$ && $(".testimonial_slider").length) {
    $(".testimonial_slider").owlCarousel({
      loop: true,
      margin: 30,
      autoplay: true,
      autoplayTimeout: 4000,
      nav: false,
      dots: true,
      responsive: {
        0: { items: 1 },
        768: { items: 2 },
      },
    });
  }
}, []);

  return (
    <>
      {/* ================= Header Area ================= */}
    <Navbar/>
      

      {/* ================= Banner Area ================= */}
      <section className="banner_area">
        {/* Background overlay */}
        <div
          className="bg-parallax"
          style={{
            background: `url(${bannerImg}) no-repeat 0 / cover`,
            opacity: 0.5,
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 1,
          }}
        ></div>

        {/* Content */}
        <div
          className="booking_table d_flex align-items-center"
          style={{ position: "relative", zIndex: 2 }}
        >
          <div className="container">
            <div className="banner_content text-center">
              <h6>Step onto the field with confidence.</h6>
              <h2>Book Your Ground</h2>
              <p>
                Instant cricket ground bookings at your fingertips. Select your
                slot, confirm, and get ready to smash your goals.
              </p>
              <a href="#accomodation" className="btn theme_btn button_hover">
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Accommodation ================= */}
      <section className="accomodation_area section_gap" id="accomodation">
        <div className="container">
          <div className="section_title text-center">
            <h2 className="title_color">Book Your Ground</h2>
          </div>

          <div className="row mb_30">
            <div className="col-lg-6 col-sm-6">
              <div className="accomodation_item text-center">
                <div className="hotel_img">
                  <img src={pitch1Img} alt="" />
                  <a href="http://localhost:5173/pitch1" className="btn theme_btn button_hover">
                    Book Now
                  </a>
                </div>
                <h4 className="home_title_pitch">Pitch 1</h4>
                <h5>
                  ₹1000/hour <small>onwards</small>
                </h5>
              </div>
            </div>

            <div className="col-lg-6 col-sm-6">
              <div className="accomodation_item text-center">
                <div className="hotel_img">
                  <img src={pitch2Img} alt="" />
                  <a href="http://localhost:5173/pitch2" className="btn theme_btn button_hover">
                    Book Now
                  </a>
                </div>
                <h4 className="home_title_pitch">Pitch 2</h4>
                <h5>
                  ₹1000/hour <small>onwards</small>
                </h5>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Facilities ================= */}
      <section className="facilities_area section_gap">
        {/* Overlay (REQUIRED) */}
        <div
          className="overlay bg-parallax"
          data-stellar-ratio="0.8"
          data-stellar-vertical-offset="0"
        ></div>

        <div className="container">
          <div className="section_title text-center">
            <h2 className="title_w">Our Facilities</h2>
            <p>
              Top-class facilities designed to give every match a perfect
              environment.
            </p>
          </div>

          <div className="row mb_30">
            <div className="col-lg-4 col-md-6">
              <div className="facilities_item">
                <h4 className="sec_h4">
                  <i className="lnr lnr-map"></i> Maintained Pitches
                </h4>
                <p>
                  High-quality turf/matting pitches with proper boundary
                  markings for smooth and safe gameplay.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="facilities_item">
                <h4 className="sec_h4">
                  <i className="lnr lnr-sun"></i> Floodlights
                </h4>
                <p>
                  Bright, reliable lighting setup for evening practice and full
                  night matches so, players can focus on their game.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="facilities_item">
                <h4 className="sec_h4">
                  <i className="lnr lnr-star"></i> Practice Nets
                </h4>
                <p>
                  Dedicated net area for warm-ups, bowling practice, and
                  pre-match training.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="facilities_item">
                <h4 className="sec_h4">
                  <i className="lnr lnr-home"></i> Changing Rooms
                </h4>
                <p>
                  Spacious and hygienic changing rooms equipped with lockers,
                  seating, mirrors, and fresh-water washrooms.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="facilities_item">
                <h4 className="sec_h4">
                  <i className="lnr lnr-users"></i> Seating & Spectator Area
                </h4>
                <p>
                  Well-arranged seating with shaded areas and clear visibility
                  for players and spectators.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="facilities_item">
                <h4 className="sec_h4">
                  <i className="lnr lnr-car"></i> Parking & Security
                </h4>
                <p>
                  Spacious parking area with CCTV surveillance for safety and
                  convenience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= About ================= */}
      <section className="about_history_area section_gap">
        <div className="container">
          <div className="row">
            <div className="col-md-6 d_flex align-items-center">
              <div className="about_content">
                <h2 className="title title_color">About Us</h2>
                <p>
                  At <b>BookMyPitch</b>, we make cricket easy and accessible for
                  everyone. Our platform lets you find and book the best cricket
                  grounds in your city with just a few clicks. We provide{" "}
                  <b>
                    well-maintained pitches, top-notch facilities, and a
                    seamless booking experience
                  </b>{" "}
                  so players of all levels can focus on the game. Our mission is
                  to offer simple, fast, and hassle-free ground booking, and our
                  vision is to create a community of cricket lovers playing
                  anytime, anywhere.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <img className="img-fluid" src={aboutImg} alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= Testimonials ================= */}
       <section className="testimonial_area section_gap">
        <div className="container">
          <div className="section_title text-center">
            <h2 className="title_color">Testimonial from our Clients</h2>
            <p>
              <i>
                "Fast bookings, top-quality pitches, and a seamless
                experience—our players love every moment on the field!"
              </i>
            </p>
          </div>

          <div className="testimonial_slider owl-carousel">
            {/* Testimonial 1 */}
            <div className="media testimonial_item">
              <img className="rounded-circle" src={viratImg} alt="" />
              <div className="media-body">
                <p>
                  Booking cricket grounds has never been easier! The app makes
                  finding available pitches fast and hassle-free, and the
                  facilities at every ground are top-notch. My team and I can
                  focus on playing without worrying about logistics.
                </p>
                <a href="#">
                  <h4 className="sec_h4">Rohit S., Amateur Cricketer</h4>
                </a>
                <div className="star">
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star-half-o"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="media testimonial_item">
              <img className="rounded-circle" src={testo2} alt="" />
              <div className="media-body">
                <p>
                  Amazing experience! We booked a ground for our weekend match
                  in just a few clicks. The pitches are well-maintained, and the
                  staff is very helpful. The app saves so much time compared to
                  calling around. Highly recommended for cricket lovers.
                </p>
                <a href="#">
                  <h4 className="sec_h4">Anjali K., Cricket Enthusiast</h4>
                </a>
                <div className="star">
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star-half-o"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="media testimonial_item">
              <img className="rounded-circle" src={testo3} alt="" />
              <div className="media-body">
                <p>
                  The app is super convenient. From checking ground availability
                  to making payments, everything is smooth. It’s great to have a
                  reliable platform to book quality cricket grounds anytime and
                  the experience was seamless from start to finish.
                </p>
                <a href="#">
                  <h4 className="sec_h4">Vikram P., Team Captain</h4>
                </a>
                <div className="star">
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star-half-o"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="media testimonial_item">
              <img className="rounded-circle" src={testo4} alt="" />
              <div className="media-body">
                <p>
                  We love the convenience and quality of the cricket grounds
                  booked through your app. From easy online booking to
                  well-maintained pitches and top-notch facilities, players
                  enjoy a seamless experience every time they step onto the
                  field.
                </p>
                <a href="#">
                  <h4 className="sec_h4">Priya S., Amateur Player</h4>
                </a>
                <div className="star">
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-star-half-o"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Index;