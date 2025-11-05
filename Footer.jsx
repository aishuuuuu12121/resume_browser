import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">


        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/resume-generator">Generator</a></li>
            <li><a href="/form">Form</a></li>
            <li><a href="/history">History</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Resume Tips</a></li>
            <li><a href="#">Career Guide</a></li>
            <li><a href="#">Templates</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 ResumeBuilder | All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
