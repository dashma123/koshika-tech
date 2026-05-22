import React from 'react';
import { Link } from 'react-router-dom';
import { FiSun, FiMoon } from 'react-icons/fi';
import logo from '../assets/koshika.png';
import './Header.css';

const Header = ({ darkMode, toggleTheme }) => {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Koshika" />
        <h3>Koshika</h3>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/get-quote">Get Quote</Link>
        <Link to="/contact">Contact</Link>
        
        {/* Show sun icon in dark mode, moon icon in light mode */}
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
        </button>
      </nav>
    </header>
  );
};

export default Header;