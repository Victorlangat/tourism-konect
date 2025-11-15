// components/Header.jsx (Updated with horizontal layout and modern design)
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          <span className="logo-text">TourismKonnect</span>
        </Link>

        {/* Desktop Navigation - Horizontal */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/homestays" className="nav-link">Homestays</Link></li>
            <li><Link to="/experiences" className="nav-link">Experiences</Link></li>
            <li><Link to="/guides" className="nav-link">Guides</Link></li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/contact" className="nav-link">Contact</Link></li>
          </ul>
        </nav>

        {/* Auth Buttons - Desktop */}
        <div className="auth-buttons">
          <Link to="/login" className="btn btn-outline">Login</Link>
          <Link to="/signup" className="btn btn-primary">Sign Up</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
        <nav className="mobile-nav-content">
          <ul className="mobile-nav-links">
            <li><Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>Home</Link></li>
            <li><Link to="/homestays" className="mobile-nav-link" onClick={closeMobileMenu}>Homestays</Link></li>
            <li><Link to="/experiences" className="mobile-nav-link" onClick={closeMobileMenu}>Experiences</Link></li>
            <li><Link to="/guides" className="mobile-nav-link" onClick={closeMobileMenu}>Guides</Link></li>
            <li><Link to="/about" className="mobile-nav-link" onClick={closeMobileMenu}>About</Link></li>
            <li><Link to="/contact" className="mobile-nav-link" onClick={closeMobileMenu}>Contact</Link></li>
          </ul>
          
          <div className="mobile-auth-buttons">
            <Link to="/login" className="btn btn-outline btn-full" onClick={closeMobileMenu}>Login</Link>
            <Link to="/signup" className="btn btn-primary btn-full" onClick={closeMobileMenu}>Sign Up</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;