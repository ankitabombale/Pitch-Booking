import React, { useEffect } from "react";

import aboutImg from "../assets/image/about_us_crick.jpg";
import bgImage from "../assets/image/why-choose-us.jpg";
import groundImg from "../assets/image/cricket-field2 (1).jpg";
import practiceNetImg from "../assets/image/practise-net.jpg";
import facilitiesImg from "../assets/image/our-facilities.jpg";
import nightMatchImg from "../assets/image/night-match-img.jpg";
import viratImg from "../assets/image/Virat-Kohli.jpg";
import testo2 from "../assets/image/testo2.jpg";
import testo3 from "../assets/image/testo3.jpg";
import testo4 from "../assets/image/testtimonial-1.jpg";
import "../assets/vendors/owl-carousel/owl.carousel.min.css";
import $ from "jquery";
window.$ = window.jQuery = $;

const AboutUs = () => {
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
      {/* Breadcrumb */}
      <section className="breadcrumb_area">
        <div className="overlay bg-parallax"></div>
        <div className="container">
          <div className="page-cover text-center">
            <h2 className="page-cover-tittle">About Us</h2>
            <ol className="breadcrumb">
              <li>
                <a href="/">Home</a>
              </li>
              <li className="active">About Us</li>
            </ol>
          </div>
        </div>
      </section>

      {/* About Section */}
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
                  so players of all levels can focus on the game.
                </p>

                <p>
                  <b>Our mission</b> is to provide a fast, simple, and
                  hassle-free way for players to reserve grounds, while{" "}
                  <b>our vision</b> is to build a connected cricket community
                  where anyone can play anytime, anywhere.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <img className="img-fluid" src={aboutImg} alt="Anout Us" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="facilities_area1 section_gap">
        <div
          className="overlay bg-parallax"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.35,
          }}
        ></div>
        <div className="container">
          <div className="section_title text-center">
            <h2 className="title_w">Why Choose Us?</h2>
          </div>
          <div className="row">
            {[
              [
                "Instant Ground Booking",
                "Book your favorite cricket ground within seconds—no calls, no waiting. Secure your slot instantly.",
              ],
              [
                "Well-Maintained Pitches",
                "We partner with trusted owners to ensure clean pitches, lush outfields, and safe environments.",
              ],
              [
                "Affordable Pricing",
                "Transparent pricing with hourly bookings that fit every team’s budget and flexible options.",
              ],
              [
                "Night Play Lights",
                "Bright, uniform floodlights for evening practice and thrilling night games, ensuring perfect visibility always.",
              ],
              [
                "Real-Time Availability",
                "See available slots and confirm bookings instantly with smooth, hassle-free scheduling.",
              ],
              [
                "Secure Payments",
                "Pay online with trusted gateways or choose pay-at-ground options (if enabled).",
              ],
            ].map((item, i) => (
              <div className="col-lg-4 col-md-6" key={i}>
                <div className="facilities_item">
                  <h4 className="sec_h4">
                    <i className="lnr lnr-checkmark-circle text-success"></i>{" "}
                    {item[0]}
                  </h4>
                  <p>{item[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="blog_categorie_area">
        <div className="container">
          <div className="section_title text-center">
            <h2 className="title_w1">What We Offer</h2>
          </div>

          <div className="row">
            {/* Cricket Grounds */}
            <div className="col-lg-4">
              <div className="categories_post">
                <img src={groundImg} alt="Cricket Grounds" />
                <div className="categories_details">
                  <div className="categories_text">
                    <h5 className="offer-title-text">
                      <i className="lnr lnr-map"></i> Cricket Grounds
                    </h5>
                    <div className="border_line"></div>
                    <p>
                      Premium turf and matting pitches for all types of matches.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Practice Nets */}
            <div className="col-lg-4">
              <div className="categories_post">
                <img src={practiceNetImg} alt="Practice Nets" />
                <div className="categories_details">
                  <div className="categories_text">
                    <h5 className="offer-title-text">
                      <i className="lnr lnr-apartment"></i> Practice Nets
                    </h5>
                    <div className="border_line"></div>
                    <p>High-quality nets for individual and group practice.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Night Facilities */}
            <div className="col-lg-4">
              <div className="categories_post">
                <img src={facilitiesImg} alt="Night Facilities" />
                <div className="categories_details">
                  <div className="categories_text">
                    <h5 className="offer-title-text">
                      <i className="lnr lnr-sun"></i> Night Match Facilities
                    </h5>
                    <div className="border_line"></div>
                    <p>
                      Floodlit grounds with clear visibility for night games.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* App Experience */}
            <div className="col-lg-4">
              <div className="categories_post">
                <img src={nightMatchImg} alt="App Experience" />
                <div className="categories_details">
                  <div className="categories_text">
                    <h5 className="offer-title-text">
                      <i className="lnr lnr-smartphone"></i> Easy App Experience
                    </h5>
                    <div className="border_line"></div>
                    <p>Smooth UI, quick filters, and instant booking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <div className="whole-wrap1">
        <div className="container">
          <div className="section-top-border1">
            <h2 className="mb-30 title_color text-center">Our Story</h2>
            <div className="row">
              <div className="col-lg-12">
                <blockquote className="generic-blockquote">
                  Cricket is more than a sport—it’s a passion. <br /> We noticed
                  how players struggled with finding available grounds, calling
                  multiple owners, handling schedules, and managing payments.
                  That’s why we created <b>BookMyPitch</b>, a smart and reliable
                  platform built to solve all these problems. <br /> Today, we
                  help hundreds of teams and players enjoy hassle-free cricket
                  sessions every week—and we’re just getting started!
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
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

export default AboutUs;
