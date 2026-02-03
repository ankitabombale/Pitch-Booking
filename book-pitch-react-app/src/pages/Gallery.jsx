import { useEffect } from "react";

/* ================= IMAGES ================= */
import footerLogo from "../assets/image/app-logo_1_-removebg-preview.png";
import GroundBg from "../assets/image/ground_bg.jpg";
import g1 from "../assets/image/gallery/gallery-cricket-field.jpg";
import g2 from "../assets/image/gallery/gallery-cricket-field2.jpg";
import g3 from "../assets/image/gallery/gallery-resizeImage.jpg";
import g4 from "../assets/image/gallery/cricket-pitch.jpg";
import g5 from "../assets/image/gallery/gallery-our-facilities.jpg";
import g6 from "../assets/image/gallery/practise-net.jpg";
import g7 from "../assets/image/gallery/gallery-players.jpg";
import g8 from "../assets/image/gallery/gallery-match.jpg";
import g9 from "../assets/image/gallery/night-match-img.jpg";

const Gallery = () => {
  return (
    <>
      {/* ================= BREADCRUMB ================= */}

      <section className="breadcrumb_area">
        <div
          className="overlay bg-parallax"
          data-stellar-ratio="0.8"
          data-stellar-vertical-offset="0"
          data-background=""
        ></div>
        <div className="container">
          <div className="page-cover text-center">
            <h2 className="page-cover-tittle">Gallery</h2>
            <ol className="breadcrumb">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li className="active">Gallery</li>
            </ol>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="gallery_area section_gap">
        <div className="container">
          <div className="section_title text-center">
            <h2 class="title_color">Sunshine Cricket Ground Gallery</h2>
            <p>
              Explore our collection of high-quality images showcasing our
              cricket grounds, pitches, facilities, and live action moments.
              Whether you’re booking for a match, practice session, or
              tournament, our gallery helps you get a clear view of what to
              expect.
            </p>
          </div>

          <div className="container mb-5 text-center">
            <h3 className="mb-20 title_color_gallery_matter text-center">Why Our Gallery Matters</h3>
            <ul className="unordered-list two-column-list mx-auto mb-5">
              <li>Get a real feel of the ground before booking</li>
              <li>Check pitch quality, lighting, and overall environment</li>
              <li>Easily compare facilities and choose the ideal time slot</li>
              <li>Build trust & transparency for your upcoming session</li>
            </ul>
          </div>

          <div className="row imageGallery1" id="gallery">
            {[g1, g2, g3, g4, g6, g5, g7, g8, g9].map((img, i) => (
              <div className="col-md-4 gallery_item" key={i}>
                <div
                  className={`gallery_img ${
                    i === 4
                      ? "img1"
                      : i === 5
                      ? "img2"
                      : i === 3
                      ? "img3"
                      : i === 5
                      ? "img4"
                      : i === 7
                      ? "img5"
                      : ""
                  }`}
                >
                  <img src={img} alt="gallery" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WANT YOUR TEAM FEATURED ================= */}
      <div className="whole-wrap1">
        <div className="container">
          <div className="section-top-border1">
            <h2 className="mb-30 title_color text-center">
              Want Your Team Featured?
            </h2>
            <div className="row">
              <div className="col-lg-12">
                <blockquote className="generic-blockquote text-center">
                  Share your match photos with us at{" "}
                  <b>gallery@bookmypitch.com</b>, and we’ll proudly feature them
                  in our gallery.
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
