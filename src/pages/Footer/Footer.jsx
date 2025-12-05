import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">

        {/* Brand / Intro */}
        <div className="footer-section about">
          <h2>ShopPro</h2>
          <p>Your trusted modern marketplace for smart gadgets & stylish products.</p>

          <div className="footer-social">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Latest Offers</li>
            <li>Support</li>
          </ul>
        </div>

        {/* Customer Section */}
        <div className="footer-section">
          <h3>Customer Care</h3>
          <ul>
            <li>My Account</li>
            <li>Track Order</li>
            <li>Returns</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* Your Details Section */}
        <div className="footer-section contact-section">
          <h3>Contact Developer</h3>

          <div className="contact-item">
            <FaEnvelope />
            <span>anshsuryvanshi@gmail.com</span>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <span>+91 8171337251</span>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>Harduaganj, Aligarh, Uttar Pradesh, 202125</span>
          </div>

          <p className="dev-name">Made by <strong>Anshik Suryvanshi</strong></p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 ShopPro • Crafted with ❤️ by Anshik Suryvanshi
      </div>
    </footer>
  );
};

export default Footer;
