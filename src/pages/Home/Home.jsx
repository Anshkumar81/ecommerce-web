import React from "react";
import "./Home.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const App = () => {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Upgrade Your Lifestyle</h1>
            <p>
              Premium HeadPhone at just 
              <span className="offer-price"> $149 </span>  
              – Grab the Festival Deal Now!
            </p>
            <button className="hero-btn">Shop Now</button>
          </div>

          <div className="hero-image">
            <img src="/banner_1.png" alt="Hero Banner" />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="cat-card">
            <img src="/product_4.png" />
            <h3>Smart Watches</h3>
          </div>

          <div className="cat-card">
            <img src="/product_21.png" />
            <h3>Wireless Earbuds</h3>
          </div>

          <div className="cat-card">
            <img src="product_22.png" />
            <h3>Smart Camera</h3>
          </div>
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="offer-banner">
        <h2>🔥 Mega Sale – Flat 50% OFF 🔥</h2>
        <p>On all latest electronics. Limited stock!</p>
        <button>Grab Offer</button>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="related-products">
        <h2>Trending Products</h2>
        <div className="product-grid">

          <div className="product-card">
            <img src="product_9.png" />
            <h3>Smart Watch Series 2</h3>
            <p>$129</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="product_10.png" />
            <h3>Wireless Earbuds</h3>
            <p>$59</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="product_11.png" />
            <h3>Fitness Tracker</h3>
            <p>$99</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="product_14.png" />
            <h3>Smartphone Holder</h3>
            <p>$19</p>
            <button>Add to Cart</button>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default App;
