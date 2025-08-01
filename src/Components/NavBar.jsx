import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaCogs, FaEnvelope } from 'react-icons/fa';
import './NavBar.css';
import logo from '../Assets/logo.png';

function NavBar() {
  const location = useLocation();

  return (
    <>
      <div className="top-bar">
        <a href="h2sys.tech@gmail.com">Email Us</a>
      </div>

      <nav className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="Logo" className="navbar-logo" />
          <h1 className="navbar-title">H2SYS Technologies</h1>
        </div>
        <ul className="navbar-links">
          <li className={location.pathname === '/' ? 'active' : ''}>
            <Link to="/"><FaHome className="icon" />Home</Link>
          </li>
          <li className={location.pathname === '/about' ? 'active' : ''}>
            <Link to="/about"><FaInfoCircle className="icon" />About</Link>
          </li>
          <li className={location.pathname === '/services' ? 'active' : ''}>
            <Link to="/services"><FaCogs className="icon" />Services</Link>
          </li>
          <li className={location.pathname === '/contact' ? 'active' : ''}>
            <Link to="/contact"><FaEnvelope className="icon" />Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default NavBar;
