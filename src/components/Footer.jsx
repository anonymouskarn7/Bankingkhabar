// src/components/Footer.jsx

import React from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaGlobe,
  FaPhoneAlt,
  FaEnvelope,
  FaNewspaper,
  FaChevronUp,
} from "react-icons/fa";

import "./footer.css";
import Logo from "../assets/logo.jpg";

function Footer() {
  return (
    <>
      <footer className="footer-section">

        <div className="container">

          <div className="row gy-4">

            {/* LEFT */}
            <div className="col-lg-4 col-md-6">

              <img
                src={Logo}
                alt="Banking Khabar"
                className="footer-logo img-fluid"
              />

              <p className="footer-desc">
                Banking Khabar (बैंकिङ खबर) is Nepal's leading financial
                news portal covering banking, finance, insurance,
                and capital markets.
              </p>

              <div className="footer-social d-flex gap-3">

                <a href="/">
                  <FaFacebookF />
                </a>

                <a href="/">
                  <FaYoutube />
                </a>

                <a href="/">
                  EN
                </a>

              </div>

            </div>

            {/* CENTER */}
            <div className="col-lg-4 col-md-6">

              <h5 className="footer-title">सम्पर्क</h5>

              <div className="footer-contact">

                <div className="contact-item">
                  <FaNewspaper />
                  <span>सूचना विभाग दर्ता नं: २९६/०७३-७४</span>
                </div>

                <div className="contact-item">
                  <FaPhoneAlt />
                  <span>9851215417</span>
                </div>

                <div className="contact-item">
                  <FaPhoneAlt />
                  <span>01-5908911</span>
                </div>

                <div className="contact-item align-items-start">
                  <FaEnvelope className="mt-1" />

                  <div>
                    <small>समाचार:</small>
                    <p>bankingkhabar72@gmail.com</p>
                  </div>
                </div>

                <div className="contact-item align-items-start">
                  <FaEnvelope className="mt-1" />

                  <div>
                    <small>विज्ञापन:</small>
                    <p>bankingkhabaradv@gmail.com</p>
                  </div>
                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className="col-lg-4 col-md-12">

              <h5 className="footer-title">टीम</h5>

              <div className="team-card">
                <small>CHIEF EDITOR</small>
                <h6>Madhav Nirdosh</h6>
              </div>

              <div className="team-card mt-3">
                <small>MANAGING DIRECTOR</small>
                <h6>Bishnu GC</h6>
              </div>

            </div>

          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">

          <div className="container footer-container">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

              <p>
                © 2026 Banking Khabar. All rights reserved.
              </p>

              <div className="bottom-right d-flex align-items-center gap-4">

                <span className="english-edition">
                  <FaGlobe />
                  English Edition
                </span>

                <button className="scroll-top">
                  <FaChevronUp />
                </button>

              </div>

            </div>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;