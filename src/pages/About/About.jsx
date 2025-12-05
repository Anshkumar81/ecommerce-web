import React from "react";
import "./About.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

function About() {
  return (
    <>
      <Navbar />

      {/* Top Banner */}
      <section className="about-hero">
        <h1>About Anshik Electronics</h1>
        <p>Delivering Quality • Trust • Innovation</p>
      </section>

      {/* Main About Content */}
      <section className="about-wrapper">

        <div className="about-section">
          <h2>Who We Are</h2>
          <p>
            Anshik Electronics is a modern online electronics store dedicated to offering the 
            latest and finest selection of devices including smartphones, laptops, headphones, 
            smartwatches and high-quality accessories.  
            <br /><br />
            We believe technology should be accessible, reliable and affordable — and we work 
            every day to make that possible.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Vision</h2>
          <p>
            To become a trusted digital electronics store known for quality, transparency, 
            and customer-first service. We aim to bring the newest tech trends to your home 
            with a smooth and premium shopping experience.
          </p>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <ul>
            <li>Latest Smartphones & Flagship Devices</li>
            <li>Fast & Efficient Laptops</li>
            <li>Premium Headphones and Earbuds</li>
            <li>Smartwatches & Wearables</li>
            <li>Chargers, Cases & Accessories</li>
          </ul>
        </div>

        <div className="about-section owner-box">
          <h2>Store Owner</h2>
          <p><strong>Anshik Suryvanshi</strong></p>
          <p>Harduaganj, Aligarh (UP) – 202125</p>
          <p>Email: <strong>anshsuryvanshi@gmail.com</strong></p>
          <p>Phone: <strong>8171337251</strong></p>
        </div>

        <div className="about-section">
          <h2>Why People Choose Us</h2>
          <ul>
            <li>Genuine & High-Quality Electronics</li>
            <li>Modern Shopping Experience</li>
            <li>Fast Delivery & Smooth Support</li>
            <li>Affordable Prices</li>
            <li>We value our customers above everything</li>
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default About;
