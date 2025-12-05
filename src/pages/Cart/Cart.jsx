import React from 'react'
import './Cart.css'
import Navbar from '../Navbar/Navbar'

function Cart() {
    return (
        <>
        <Navbar />
        <div className="cart-container">
            <h1>Your Cart</h1>

            <div className="cart-item">
                <img src="https://via.placeholder.com/80" alt="Product" />

                <div className="item-info">
                    <h3>Product Name</h3>
                    <p>Price: ₹499</p>
                </div>

                <div className="item-qty">
                    <button>-</button>
                    <span>1</span>
                    <button>+</button>
                </div>

                <p className="item-total">₹499</p>
            </div>

            <div className="cart-summary">
                <h2>Total: ₹499</h2>
                <button className="checkout-btn">Checkout</button>
            </div>
        </div>
        </>
    )
}

export default Cart
