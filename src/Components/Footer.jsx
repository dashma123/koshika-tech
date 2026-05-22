import React from "react";
import { useNavigate } from 'react-router-dom';
import logo from '../assets/koshika.png'
import './Footer.css'

const Footer = () => {
  const navigate = useNavigate();

  // Smoothly scrolls page to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer>
      <div className="footer-container">
        {/* Company logo and name */}
        <div className="footer-logo">
          <img src={logo} alt="Koshika" className="koshika-img" />
          <h2>Koshika<br/>Technologies</h2>
        </div>

        {/* About Us section with navigation links */}
        <div className="footer-section">
          <h3>About Us</h3>
          <p onClick={() => { navigate('/'); setTimeout(() => {
            const element = document.querySelector('.about');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }, 100); }}>About</p>
          <p onClick={() => { navigate('/'); setTimeout(() => {
            const element = document.querySelector('.founders-section');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }, 100); }}>Founders</p>
          <p onClick={() => navigate('/contact')}>Contact Us</p>
          <p onClick={() => navigate('/blog')}>Blog</p>
        </div>

        {/* Company section with main page links */}
        <div className="footer-section">
          <h3>Company</h3>
          <p onClick={() => { navigate('/'); setTimeout(() => scrollToTop(), 100); }}>Home</p>
          <p onClick={() => { navigate('/'); setTimeout(() => {
            const element = document.querySelector('.customers-section');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }, 100); }}>Clients</p>
          <p onClick={() => { navigate('/'); setTimeout(() => {
            const element = document.querySelector('.services-section');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }, 100); }}>Services</p>
          <p onClick={() => navigate('/get-quote')}>Get Quote</p>
        </div>

        {/* Social media links and contact */}
        <div className="footer-section">
          <h3>Social</h3>
          <p>LinkedIn</p>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>+977 9764606018</p>
        </div>
      </div>

      {/* Copyright and back to top button */}
      <div className="footer-bottom">
        <p>© 2025 All Rights Reserved</p>
        <div className="back-to-top" onClick={scrollToTop}>Back To Top <span>↑</span></div>
      </div>
    </footer>
  )
};

export default Footer;