import React from 'react'
import './Navbar.css'

function Navbar() {
  return (
    <div>
        <nav className="navbar">
        <div className="logo">MyStore</div>
        <ul className="nav-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/shop">Shop</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar