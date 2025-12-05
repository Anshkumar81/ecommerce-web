import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import About from './pages/About/About.jsx'
import Navbar from './pages/Navbar/Navbar.jsx'
import Shop from './pages/Shop/Shop.jsx'
import Cart from './pages/Cart/Cart.jsx'
import Login from './pages/Login/Login.jsx'
// import Front from './pages/Front/Front.jsx'
import SignUp from './pages/SignUp/Signup.jsx'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  )
}

export default App
