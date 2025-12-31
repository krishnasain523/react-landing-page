import { useState } from "react";
import "./navbar.css";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="container">
      <nav className="navbar">
        {/* Logo */}
        <img
          src="./public/images/sammunat.png"
          alt="logo"
          className="logo rounded-4xl lg:ml-50"
        />

        {/* Hamburger Button */}
        <div
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
          <li className="mobile-login">
            <button>Login</button>
          </li>
        </ul>

        <button className="login-btn bg-white">Login</button>
      </nav>
    </div>
  );
}
