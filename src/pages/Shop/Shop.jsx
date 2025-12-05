import React from "react";
import "./Shop.css";
import Navbar from "../Navbar/Navbar";

function Shop() {
  return (
    <>
      <Navbar />

      <section className="products-section">
        <h1>Featured Products</h1>

        <div className="product-grid">

          {/* 20 Static Products */}
          <div className="product">
            <img src="product_1.png" alt="" />
            <h3>Product 1</h3>
            <p>$10.00</p>
            <a href="#" className="btn">Add to Cart</a>
          </div>

          <div className="product">
            <img src="product_2.jpg" alt="" />
            <h3>Product 2</h3>
            <p>$15.00</p>
            <a href="#" className="btn">Add to Cart</a>
          </div>

          <div className="product">
            <img src="product_3.png" alt="" />
            <h3>Product 3</h3>
            <p>$20.00</p>
            <a href="#" className="btn">Add to Cart</a>
          </div>

          <div className="product">
            <img src="product_4.png" alt="" />
            <h3>Product 4</h3>
            <p>$25.00</p>
            <a href="#" className="btn">Add to Cart</a>
          </div>

          {/* 5–8 */}
          <div className="product"><img src="product_5.png" alt="" /><h3>Product 5</h3><p>$30.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_6.png" alt="" /><h3>Product 6</h3><p>$35.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_7.png" alt="" /><h3>Product 7</h3><p>$40.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_8.png" alt="" /><h3>Product 8</h3><p>$45.00</p><a className="btn" href="#">Add to Cart</a></div>

          {/* 9–12 */}
          <div className="product"><img src="product_9.png" alt="" /><h3>Product 9</h3><p>$50.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_10.png" alt="" /><h3>Product 10</h3><p>$55.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_11.png" alt="" /><h3>Product 11</h3><p>$60.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_12.png" alt="" /><h3>Product 12</h3><p>$65.00</p><a className="btn" href="#">Add to Cart</a></div>

          {/* 13–16 */}
          <div className="product"><img src="product_13.png" alt="" /><h3>Product 13</h3><p>$70.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_14.png" alt="" /><h3>Product 14</h3><p>$75.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_15.png" alt="" /><h3>Product 15</h3><p>$80.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_16.png" alt="" /><h3>Product 16</h3><p>$85.00</p><a className="btn" href="#">Add to Cart</a></div>

          {/* 17–20 */}
          <div className="product"><img src="product_17.png" alt="" /><h3>Product 17</h3><p>$90.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_18.png" alt="" /><h3>Product 18</h3><p>$95.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_19.png" alt="" /><h3>Product 19</h3><p>$100.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_20.png" alt="" /><h3>Product 20</h3><p>$105.00</p><a className="btn" href="#">Add to Cart</a></div>

          {/* 20–23 */}
          <div className="product"><img src="product_21.png" alt="" /><h3>Product 21</h3><p>$90.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_22.png" alt="" /><h3>Product 22</h3><p>$95.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_23.png" alt="" /><h3>Product 23</h3><p>$100.00</p><a className="btn" href="#">Add to Cart</a></div>
          <div className="product"><img src="product_5.png" alt="" /><h3>Product 24</h3><p>$105.00</p><a className="btn" href="#">Add to Cart</a></div>


        </div>
      </section>
    </>
  );
}

export default Shop;
