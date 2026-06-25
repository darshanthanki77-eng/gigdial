import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll listener to add a shadow/background when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo */}
        <a href="/" className="navbar-logo">
          <svg
            className="logo-icon"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer location pin in Orange */}
            <path
              d="M50 6C30.1 6 14 22.1 14 42C14 62 34 82 50 94C66 82 86 62 86 42C86 22.1 69.9 6 50 6Z"
              fill="#FF7A00"
            />
            {/* Cutouts: top circle and bottom handset */}
            <circle cx="50" cy="36" r="9" fill="white" />
            <path
              d="M30 52C34 64 42 70 50 70C58 70 66 64 70 52C72 48 76 50 74 54C70 68 58 76 50 76C42 76 30 68 26 54C24 50 28 48 30 52Z"
              fill="white"
            />
          </svg>
          <span className="logo-text">
            <span className="logo-gig">Gig</span>
            <span className="logo-dial">Dial</span>
          </span>
        </a>

        {/* Desktop Menu Links */}
        <ul className="navbar-links">
          <li>
            <a href="#home" className="nav-link active">Home</a>
          </li>
          <li>
            <a href="#services" className="nav-link">Services</a>
          </li>
          <li>
            <a href="#customers" className="nav-link">For Customers</a>
          </li>
          <li>
            <a href="#professionals" className="nav-link">For Professionals</a>
          </li>
          <li>
            <a href="#how-it-works" className="nav-link">How It Works</a>
          </li>
          <li>
            <a href="#about" className="nav-link">About Us</a>
          </li>
          <li>
            <a href="#contact" className="nav-link">Contact Us</a>
          </li>
        </ul>

        {/* Desktop Actions */}
        <div className="navbar-actions">
          <a href="#login" className="btn btn-login">Login</a>
          <a href="#register" className="btn btn-register">Register</a>
        </div>

        {/* Mobile Hamburger Menu Icon */}
        <button
          className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={toggleMobileMenu}></div>
      )}

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <a href="/" className="navbar-logo" onClick={toggleMobileMenu}>
            <svg
              className="logo-icon"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 6C30.1 6 14 22.1 14 42C14 62 34 82 50 94C66 82 86 62 86 42C86 22.1 69.9 6 50 6Z"
                fill="#FF7A00"
              />
              <circle cx="50" cy="36" r="9" fill="white" />
              <path
                d="M30 52C34 64 42 70 50 70C58 70 66 64 70 52C72 48 76 50 74 54C70 68 58 76 50 76C42 76 30 68 26 54C24 50 28 48 30 52Z"
                fill="white"
              />
            </svg>
            <span className="logo-text">
              <span className="logo-gig">Gig</span>
              <span className="logo-dial">Dial</span>
            </span>
          </a>
          <button
            className="drawer-close"
            onClick={toggleMobileMenu}
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>
        <ul className="mobile-links">
          <li>
            <a href="#home" className="mobile-link active" onClick={toggleMobileMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#services" className="mobile-link" onClick={toggleMobileMenu}>
              Services
            </a>
          </li>
          <li>
            <a href="#customers" className="mobile-link" onClick={toggleMobileMenu}>
              For Customers
            </a>
          </li>
          <li>
            <a href="#professionals" className="mobile-link" onClick={toggleMobileMenu}>
              For Professionals
            </a>
          </li>
          <li>
            <a href="#how-it-works" className="mobile-link" onClick={toggleMobileMenu}>
              How It Works
            </a>
          </li>
          <li>
            <a href="#about" className="mobile-link" onClick={toggleMobileMenu}>
              About Us
            </a>
          </li>
          <li>
            <a href="#contact" className="mobile-link" onClick={toggleMobileMenu}>
              Contact Us
            </a>
          </li>
        </ul>
        <div className="mobile-actions">
          <a href="#login" className="btn btn-login" onClick={toggleMobileMenu}>
            Login
          </a>
          <a href="#register" className="btn btn-register" onClick={toggleMobileMenu}>
            Register
          </a>
        </div>
      </div>
    </nav>
  );
}
