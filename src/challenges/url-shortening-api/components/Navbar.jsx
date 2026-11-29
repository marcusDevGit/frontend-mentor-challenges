import { useState } from "react";
import logo from "../assets/images/logo.svg";
import "./Navbar.css";


export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function handlePlaceholderClick(e) {
        e.preventDefault();
    }

    return (
        <nav className="usa-navbar">
      <div className="usa-container usa-navbar__inner">
        <img src={logo} alt="Shortly" className="usa-navbar__logo" />

        <button
          className="usa-navbar__hamburger"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`usa-navbar__menu ${isMenuOpen ? "is-open" : ""}`}>
          <ul className="usa-navbar__links">
            <li><a href="#features" onClick={handlePlaceholderClick}>Features</a></li>
            <li><a href="#pricing" onClick={handlePlaceholderClick}>Pricing</a></li>
            <li><a href="#resources" onClick={handlePlaceholderClick}>Resources</a></li>
          </ul>

          <div className="usa-navbar__auth">
            <a href="#login" className="usa-navbar__login" onClick={handlePlaceholderClick}>Login</a>
            <a href="#signup" className="usa-btn usa-navbar__signup" onClick={handlePlaceholderClick}>Sign Up</a>
          </div>
        </div>
      </div>
    </nav>
    )
}