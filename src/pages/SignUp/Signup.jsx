import React, { useState } from 'react';
import './Signup.css';
import Footer from '../Footer/Footer';

export default function SignupWithItems() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = () => {
        if (!name || !email || !password) {
            alert("Please fill all fields!");
            return;
        }

        fetch("http://localhost:3001/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.message === "success fully") {
                alert("Signup Successful!");
                window.location.href = "/home";
            } else {
                alert("Signup Failed!");
            }
        })
        .catch(() => alert("Server Error!"));
    };

    return (
        <>
        <div className="signup-page">

            {/* LEFT SIDE */}
            <div className="site-info">
                <div className="hero-banner">
                    <h1>Join TrendyStore Today!</h1>
                    <p>Sign up to explore thousands of stylish gadgets.</p>
                    <span className="cta-badge">Exclusive Offers Await</span>
                </div>

                <div className="featured-items">
                    <h2>Featured Products</h2>
                    <div className="items-scroll">
                        <div className="item-card">
                            <h3>Product 1</h3>
                            <img src="/product_1.png" alt="Product 1" />
                            <p>Iphone 14 Pro</p>
                            <span>₹99999</span>
                        </div>

                        <div className="item-card">
                            <img src="/product_2.jpg" alt="Product 2" />
                            <h3>Product 2</h3>
                            <p>Gemini</p>
                            <span>₹3998</span>
                        </div>

                        <div className="item-card">
                            <img src="/product_3.png" alt="Product 3" />
                            <h3>Product 3</h3>
                            <p>Headphone</p>
                            <span>₹1997</span>
                        </div>

                        <div className="item-card">
                            <img src="/product_4.png" alt="Product 4" />
                            <h3>Product 4</h3>
                            <p>Smart Watch</p>
                            <span>₹2996</span>
                        </div>

                        <div className="item-card">
                            <img src="/product_20.png" alt="Product 5" />
                            <h3>Product 5</h3>
                            <p>Stylish & Trendy</p>
                            <span>₹4995</span>
                        </div>
                    </div>
                </div>

                <div className="categories">
                    <h2>Popular Categories</h2>
                    <div className="categories-grid">
                        <div className="category-card">Mobile</div>
                        <div className="category-card">Laptop</div>
                        <div className="category-card">Headphones</div>
                        <div className="category-card">Watches</div>
                        <div className="category-card">Accessories</div>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="signup-box">
                <h2>Create Account</h2>

                <input 
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleSignup}>Signup</button>

                <p>
                    Already have an account? <a href="/login">Login</a>
                </p>
            </div>

        </div>

        <div className='fffff'>
            <Footer />
        </div>
        </>
    );
}
